---
lesson: debugging
---

# 实用编程：调试与测试

<div class="goal">

告别“满屏 `print` 盲猜”和“跑完十小时才发现保存路径写错”，用最小工程习惯大幅减少科研代码隐蔽 Bug。

</div>

## 1. 科研代码为什么更怕“静默错误”

普通业务软件写错了通常会直接崩溃报错；而科研数值计算和机器学习代码最致命的 Bug 往往**根本不报错**——程序顺利跑完，损失曲线也在下降，但因为张量广播维度错位、评估集发生数据泄漏、或者单位换算少乘了一个系数，最后得出一个看似漂亮却完全错误的结论。

```mermaid
flowchart TD
  S["发现报错或指标异常"] --> T{"先跑 1 分钟冒烟测试<br/>(极小样本 + 固定种子)"}
  T --> A["核查关键断言<br/>维度 / 取值范围 / NaN / 数据泄漏"]
  A --> B["二分缩小为 20 行 MRE<br/>+ VS Code / breakpoint() 单步检查"]
  B --> F["定位并修复根因"]
  F --> U["补一条 pytest 回归测试<br/>防止日后重构再次复发"]
```

写好科研代码不需要照搬大型互联网架构，坚持四条实用原则就够用：

1. **拆分职责**：把“数据读取”“核心模型/算法”“训练或求解循环”“结果可视化”拆成独立模块，别把 1000 行全塞在一个 Notebook 里上下乱跳执行。
2. **拒绝魔法数字与硬编码路径**：所有超参数和路径统一收口到命令行参数或 YAML 配置文件。
3. **关键假设写进 `assert`**：在数据进入核心计算前，显式断言维度、取值范围和无 `NaN`：
   ```python
   assert x.ndim == 3 and x.shape[1] == seq_len, f"unexpected shape: {x.shape}"
   assert torch.isfinite(loss).all(), f"non-finite loss detected: {loss}"
   ```
4. **先跑 1 分钟的冒烟测试（Smoke Test）**：每次上卡跑 10 小时前，先用 `--max_steps 10` 把**训练 → 验证 → 保存权重 → 读取权重推理**完整链路跑通一遍，避免第 9 小时保存模型时才报 `FileNotFoundError`。

## 2. 系统化断点调试配置

### 在 VS Code 中带参数单步调试（`.vscode/launch.json`）

在项目根目录创建 `.vscode/launch.json`，就能直接按 `F5` 带完整命令行参数启动断点调试，并随时在 Debug Console 里查看任意张量数值与维度：

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Train (Smoke Test)",
      "type": "debugpy",
      "request": "launch",
      "program": "${workspaceFolder}/src/train.py",
      "console": "integratedTerminal",
      "args": ["--config", "configs/base.yaml", "--max_steps", "5", "--debug"],
      "env": {
        "CUDA_VISIBLE_DEVICES": "0"
      }
    }
  ]
}
```

### 纯终端快速交互调试（Python 内置 `breakpoint()`）

在纯远程终端或 `tmux` 里，直接在可疑行前插入一行 `breakpoint()`，运行到该行即自动暂停进入 `pdb` 交互模式：

- `n`（next）：单步执行下一行；
- `s`（step）：进入函数内部；
- `p x.shape, x.min(), x.max()`：打印变量形状与极值；
- `c`（continue）：继续运行直到下一个断点；`q`：退出调试。

## 3. 轻量自动化测试与代码体检

不需要追求 100% 测试覆盖率，但对**核心评估指标、数据归一化、物理量换算或自定义算子**，花 5 分钟写几条 `pytest` 单元测试能救你无数次：

```python
# tests/test_metrics.py
import numpy as np
import pytest
from src.metrics import compute_f1, normalize_features

def test_compute_f1_perfect():
    y_true = np.array([0, 1, 1, 0])
    y_pred = np.array([0, 1, 1, 0])
    assert np.isclose(compute_f1(y_true, y_pred), 1.0)

def test_normalize_zero_std_safe():
    arr = np.ones((4, 3), dtype=np.float32)
    out = normalize_features(arr)
    assert np.isfinite(out).all()
```

把代码风格检查也交给 `ruff`，在 `pyproject.toml` 里放极简配置即可：

```toml
[tool.ruff]
line-length = 100
target-version = "py311"

[tool.ruff.lint]
select = ["E", "F", "I", "UP"]
```

```bash
ruff check src/ && ruff format src/ && pytest -q
```

::: details 自查清单
- [ ] 在本地或远程 VS Code 中成功打过一次断点并查看变量值
- [ ] 跑长时实验前养成先跑短周期“冒烟测试（含保存与评估）”的习惯
- [ ] 为项目中至少一个核心数据处理或指标函数写过 `assert` 或 `pytest` 验证
:::

## 延伸资源

- [pytest 官方快速入门](https://docs.pytest.org/en/stable/getting-started.html)：Python 单元测试与回归验证标准框架。
- [Ruff 官方文档](https://docs.astral.sh/ruff/)：极速 Python 代码检查与自动格式化工具。
- [MIT Missing Semester: Debugging and Profiling](https://missing.csail.mit.edu/2020/debugging-profiling/)：调试与性能剖析系统方法课。
- [Python `pdb` 官方文档](https://docs.python.org/zh-cn/3/library/pdb.html)：纯终端交互式断点调试参考。
