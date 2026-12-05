---
lesson: python-env
---

# Python 环境管理：uv 与 Conda

<div class="goal">

讲透 Python 虚拟环境隔离原理，熟练掌握现代极速工具 uv 与传统科学计算主力 Miniforge/Conda 的完整日常操作，彻底告别依赖冲突与复现失败。

</div>

## 1. 为什么必须按项目隔离环境

很多科研新人配环境的第一步，就是直接往系统自带 Python 或 Conda 的 `base` 环境里猛敲 `pip install`。跑通第一篇论文没问题，但一个月后复现第二篇论文时，新库顺手把 `numpy` 或 `torch` 升了级，原本能跑的代码瞬间全崩。

正确做法是**一个课题 / 一篇复现论文对应一个独立[虚拟环境](/glossary#venv)**，彼此彻底隔离：

```mermaid
flowchart LR
  OS["宿主机 / 服务器<br/>（保持全局干净）"]
  OS --> E1["环境 A · paper_2023<br/>Python 3.9 + PyTorch 1.13"]
  OS --> E2["环境 B · my_thesis<br/>Python 3.11 + PyTorch 2.5"]
  OS --> E3["环境 C · plotting<br/>Python 3.12 + Matplotlib"]
```

## 2. `uv` vs `Miniforge / Conda` 怎么选

不需要全盘背诵所有包管理器，按下面这张表二选一即可覆盖 95% 科研场景（剩下涉及底层系统库/glibc 冲突的交给 [第 14 节 Docker / Apptainer](/guide/containers)）：

| 对比维度 | **uv**（Rust 编写的现代主力） | **Miniforge / Conda** |
| --- | --- | --- |
| **速度与体积** | **极快**（比 pip/conda 快 10–100 倍），全局硬链接缓存省磁盘 | 较慢（配合 `mamba` 或内置 `libmamba` 求解器会好很多） |
| **可复现性** | 原生 `pyproject.toml` + 跨平台精确锁文件 **`uv.lock`** | `environment.yml`（需加 `--from-history` 否则跨平台失败） |
| **管理范围** | Python 解释器本身 + 全部 PyPI/PyTorch 包 | Python + 非 Python 的 C/C++/Fortran/CUDA/R 预编译库 |
| **推荐场景** | **新项目默认首选**、常规深度学习、脚本工具、数据分析 | 必须依赖 `conda-forge` 里的复杂科学库（如 GDAL、RDKit、OpenMM、FEniCS） |

::: tip 为什么推荐 Miniforge 而不是 Anaconda？
Anaconda 安装包庞大、默认渠道商业许可受限且经常卡求解。**Miniforge** 安装包极小，默认使用社区维护最全、完全开源免费的 `conda-forge` 频道，命令与 Conda 100% 通用。
:::

## 3. `uv` 核心操作一站式讲透

### 3.1 安装与配置国内镜像

::: code-group
```bash [Linux / macOS / WSL2]
curl -LsSf https://astral.sh/uv/install.sh | sh
```

```powershell [Windows PowerShell]
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```
:::

在国内网络环境下，将清华 PyPI 镜像设为默认源（写入 `~/.bashrc` 或 `pyproject.toml`）：

```bash
export UV_DEFAULT_INDEX="https://pypi.tuna.tsinghua.edu.cn/simple"
```

### 3.2 `uv` 日常高频工作流（6 条命令打天下）

```bash
# 1. 新建项目并指定 Python 版本（本机没装 3.11？uv 会自动帮你下载！）
uv init my-research --python 3.11
cd my-research

# 2. 添加核心依赖与开发测试依赖（自动更新 pyproject.toml 与 uv.lock）
uv add numpy pandas scipy matplotlib
uv add --dev pytest ruff

# 3. 无需手动激活环境，直接用锁定环境运行脚本
uv run python train.py --seed 42
uv run pytest

# 4. 换一台新电脑/服务器复现：一行命令按 uv.lock 100% 还原
uv sync

# 5. 只想临时建一个传统虚拟环境（兼容旧项目 requirements.txt）
uv venv .venv --python 3.10
uv pip install -r requirements.txt
```

安装 GPU 版 PyTorch 时，可以直接在 `pyproject.toml` 指定专用 CUDA 索引源，或者用 `uv pip install` 指向官方 CUDA wheel 源：

```bash
uv pip install torch torchvision --index-url https://download.pytorch.org/whl/cu121
```

## 4. `Miniforge / Conda` 核心操作讲透

如果课题组现有脚本或专业计算包强依赖 Conda，按下面这套标准动作管理即可：

```bash
# 1. 创建独立环境并指定 Python 版本
conda create -n exp_gnn python=3.11 -y

# 2. 激活 / 退出 / 查看全部环境
conda activate exp_gnn
conda deactivate
conda env list

# 3. 优先通过 conda-forge 安装含复杂底层库的包
conda install -c conda-forge numpy scipy rdkit -y

# 4. 导出干净的可移植依赖文件（务必加 --from-history！）
conda env export --from-history > environment.yml

# 5. 在另一台机器按清单复现
conda env create -f environment.yml

# 6. 废弃实验环境及时删除并清理包缓存释放磁盘
conda env remove -n old_exp
conda clean --all -y
```

### 避坑：`conda` 配置镜像源（`~/.condarc`）

在用户主目录创建 `~/.condarc`，关闭每次打开终端自动激活 `base`（避免干扰其他项目），并配置高校镜像：

```yaml [~/.condarc]
auto_activate_base: false
channels:
  - conda-forge
show_channel_urls: true
default_channels:
  - https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/main
custom_channels:
  conda-forge: https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud
```

::: warning 为什么导出 `environment.yml` 一定要加 `--from-history`？
不加 `--from-history` 会把几十个当前操作系统独有的底层动态库（如 Linux 专属的 `ld_impl_linux-64` 或 Windows 专属包）全写进去，发给用 macOS 或 Windows 的合作者时 100% 报错装不上。
:::

## 5. 其他科研编程环境按需速览

若课题涉及工程仿真、高性能数值求解或传统工科工具，常会遇到 C/C++ 或 MATLAB：

- **C/C++ 标准 CMake 构建三步**：
  ```bash
  cmake -B build -DCMAKE_BUILD_TYPE=Release
  cmake --build build -j
  ./build/my_solver
  ```
- **Linux 无 `sudo` 按需安装 MATLAB**：不必手动拖几十 GB 整包，用官方 **MPM（MATLAB Package Manager）** 只勾选所需工具箱装到个人目录：
  ```bash
  mkdir -p "$HOME/.cache/mathworks-mpm"
  curl -fL --continue-at - https://www.mathworks.com/mpm/glnxa64/mpm -o "$HOME/.cache/mathworks-mpm/mpm"
  chmod u+x "$HOME/.cache/mathworks-mpm/mpm"
  "$HOME/.cache/mathworks-mpm/mpm" install \
    --release=R2026b \
    --destination="$HOME/.local/opt/MATLAB/R2026b" \
    --products=MATLAB
  ```

## 6. 环境损坏与高频报错排错表

| 报错 / 现象 | 根因分析 | 推荐处理 |
| --- | --- | --- |
| `conda` 与 `pip` 混装后突然报 `ImportError` / ABI 不兼容 | 两者互相覆盖了 NumPy/SciPy 底层 C 扩展 | **先 `conda` 后 `pip`**，绝不反过来；已经装坏的虚拟环境别硬修，直接删掉重建最快 |
| `torch.cuda.is_available()` 返回 `False` | 装成了 CPU 版 PyTorch，或 CUDA 版本高于宿主机驱动上限 | 先在终端跑 `nvidia-smi` 看右上角最高支持 CUDA 版本，再重装对应 `cu118` / `cu121` / `cu124` 轮子 |
| 终端敲 `python` 跑的是老版本，明明激活了环境 | 命令行缓存或 Windows `PATH` 里系统 Python 排在前面 | 用 `which python`（Linux/macOS）或 `where python`（Windows）确认真实调用路径 |

::: details 自查清单
- [ ] 我已养成“一项目一独立环境”的习惯，不再往全局 Python 或 `base` 里乱装包
- [ ] 我会用 `uv init` / `uv add` / `uv run` / `uv sync`（或 `conda create` + `conda env export --from-history`）交付可复现依赖
- [ ] 我知道如何检查 `nvidia-smi` 与 `which python` 来排查 PyTorch GPU 不可用或路径错位问题
:::

## 延伸资源

- [uv 官方文档](https://docs.astral.sh/uv/)：现代 Python 环境、锁文件与 PyTorch 源配置手册。
- [Miniforge 官方仓库](https://github.com/conda-forge/miniforge)：轻量开源的 `conda-forge` 发行版安装与说明。
- [PyTorch 本地安装配置器](https://pytorch.org/get-started/locally/)：按系统与 CUDA 版本生成精确安装命令。
- [Python Packaging User Guide](https://packaging.python.org/)：`pyproject.toml` 与依赖管理官方规范。
