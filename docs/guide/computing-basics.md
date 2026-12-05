---
lesson: computing-basics
---

# 编码、内存与计算效率

<div class="goal">

补齐几条科研编程中最常撞墙的计算机底层常识：字符编码、换行符、浮点数精度、存储层级、向量化与性能瓶颈定位。

</div>

## 1. 字符编码与换行符：为什么文件跨系统就乱码

- **统一使用 UTF-8**：英文字符占 1 字节，常见中文在 [UTF-8](/glossary#encoding) 中占 3 字节。Windows 旧版软件导出的 CSV 常默认 GBK，传到 Linux 读就会报 `UnicodeDecodeError`。代码里始终显式写 `encoding="utf-8"`；若要让中文 Excel 直接双击不乱码，导出时写 `encoding="utf-8-sig"`。
- **注意换行符差异（CRLF vs LF）**：Windows 默认 `\r\n`，Linux 是 `\n`。把 Windows 写的 `.sh` 脚本传到服务器常报 `$'\r': command not found`。修复只需要一条命令：

```bash
# 检测文件编码与换行类型
file scripts/run.sh

# 批量把 CRLF (\r\n) 转为 Linux 标准 LF (\n)
sed -i 's/\r$//' scripts/run.sh
# 或安装了 dos2unix 时直接运行：dos2unix scripts/run.sh
```

## 2. 浮点数精度与数值稳定性

计算机用二进制科学计数法（IEEE 754）近似表示实数，`0.1 + 0.2 == 0.3` 在绝大多数语言中都是 `False`：

- **比较浮点数不要用 `==`**：统一用容差判断（`math.isclose(a, b, rel_tol=1e-6)` 或 `np.allclose`）。
- **警惕数值上溢与下溢**：直接算 $\exp(x)$ 在 $x > 88$（FP32）或 $x > 11$（FP16）时就会溢出成 `inf` 进而变 `NaN`。概率连乘改取对数（Log-space），Softmax 与交叉熵优先调用框架内置的数值稳定实现（如 `logsumexp`、`CrossEntropyLoss`）。
- **混合精度选型（FP32 / FP16 / BF16）**：

| 精度格式 | 位宽 | 指数位（动态范围） | 尾数位（有效精度） | 科研训练建议 |
| --- | --- | --- | --- | --- |
| **FP32** | 32 bit | 8 bit | 23 bit | 数值仿真、精细验证与默认基准 |
| **FP16** | 16 bit | 5 bit（易上溢/下溢） | 10 bit | 老卡加速，通常需配 GradScaler 防溢出 |
| **BF16** | 16 bit | 8 bit（与 FP32 一致） | 7 bit | **RTX 30/40、A100/H100 深度学习训练首选** |

## 3. 存储层级与 I/O 瓶颈：为什么 GPU 利用率只有 5%

计算机内部不同存储介质的访问延迟相差数个数量级：

```mermaid
flowchart TD
  subgraph FAST["片上与主存（纳秒级 · 极快）"]
    direction LR
    L1["CPU 寄存器 / 缓存<br/>~0.5 - 15 ns"] --> RAM["主内存 / GPU 显存<br/>~100 ns"]
  end
  subgraph SLOW["外存与网络盘（毫秒级 · 常见 I/O 瓶颈）"]
    direction LR
    SSD["本地 NVMe SSD<br/>~0.05 ms"] --> NFS["机械盘 / 网络盘 NFS<br/>~5 - 50 ms（慢数万倍）"]
  end
  FAST --> SLOW
```

科研跑实验最常见的慢，往往**不是算力不够，而是数据喂得太慢（I/O Bound）**：

- **零碎小文件陷阱**：把 100 万张图片直接散存在网络共享盘（NFS）里，每次训练随机读文件会把 95% 的时间耗在寻址和网络延迟上。把海量小文件打包成连续块（如 WebDataset `.tar`、HDF5、LMDB 或 Parquet）或缓存到本地 NVMe SSD，训练速度常能直接提升 5–10 倍。
- **先定位瓶颈再优化（Profile First）**：永远不要凭感觉盲改代码，用一行剖析命令先看时间到底花在哪个函数里：

```bash
# 快速定位 Python 脚本中最耗时的前 15 个函数（按累计时间排序）
python -m cProfile -s cumtime src/preprocess.py | head -n 25
```

## 4. 向量化与并发的务实原则

1. **能用向量化绝不写 Python 嵌套 `for` 循环**：把逐元素循环改成 NumPy / PyTorch 矩阵运算，底层调用高度优化的 C/BLAS/CUDA 库，代码更短且通常快 20–100 倍：

```python
import time
import numpy as np

x = np.random.randn(2_000_000)
y = np.random.randn(2_000_000)

# ❌ 慢：纯 Python 逐元素循环
t0 = time.perf_counter()
res_loop = [a * a + 2.0 * b for a, b in zip(x, y)]
t1 = time.perf_counter()

# ✅ 快：NumPy 向量化（通常快 30-80 倍，内存占用也更低）
res_vec = x * x + 2.0 * y
t2 = time.perf_counter()

print(f"Python loop: {t1 - t0:.3f}s | NumPy vectorized: {t2 - t1:.4f}s")
```

2. **分清 I/O 密集与 CPU 密集**：
   - 下载数据、批量读文件、调 API 属于 **I/O 密集**，用多线程（`ThreadPoolExecutor`）或 `asyncio` 即可大幅提速；
   - 纯 Python 数值预处理属于 **CPU 密集**（受 GIL 限制），应改用多进程（`ProcessPoolExecutor`）、向量化或 Numba/C++ 扩展：

```python
from concurrent.futures import ProcessPoolExecutor

def process_one_sample(path: str) -> float:
    # 独立 CPU 密集型计算函数（需定义在模块顶层以便多进程序列化）
    ...

if __name__ == "__main__":
    with ProcessPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(process_one_sample, file_list))
```

::: details 自查清单
- [ ] 知道如何用 `sed` / `dos2unix` 修复 Windows 传到 Linux 的 `.sh` 脚本换行符报错
- [ ] 写浮点对比时不再直接用 `==`，并理解 FP16 与 BF16 的核心差异
- [ ] 遇到实验跑得慢时，会先用 `nvidia-smi`、`htop` 或 `cProfile` 判断卡在计算还是卡在数据 I/O
:::

## 延伸资源

- [What Every Programmer Should Know About Floating-Point Arithmetic](https://floating-point-gui.de/)：通俗理解浮点数精度误差与科学计算陷阱。
- [The Absolute Minimum About Unicode（Joel Spolsky）](https://www.joelonsoftware.com/2003/10/08/the-absolute-minimum-every-software-developer-absolutely-positively-must-know-about-unicode-and-character-sets-no-excuses/)：彻底搞懂 UTF-8 与跨平台乱码根因。
- [PyTorch Performance Tuning Guide](https://pytorch.org/tutorials/recipes/recipes/tuning_guide.html)：混合精度、数据加载与训练加速官方指南。
- [NumPy Broadcasting 指南](https://numpy.org/doc/stable/user/basics.broadcasting.html)：用向量化替代低效 Python 循环。
