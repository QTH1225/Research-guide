---
lesson: editors
---

# 编辑器与编程环境管理

<div class="goal">

配好顺手的现代编辑器与互相隔离的编程语言环境，彻底告别依赖冲突与“在我电脑上明明能跑”。

</div>

## 1. 主力编辑器推荐：VS Code

对绝大多数科研方向，**VS Code** 是最省心的跨平台主力编辑器，核心优势在于插件生态和远程开发能力。建议优先安装以下精简插件集：

- **远程开发**：`Remote - SSH`、`WSL`（直接在本地界面无缝编辑服务器与 WSL 里的代码）；
- **Python 栈**：`Python`、`Pylance`、`Jupyter`、`Ruff`（代码格式化与静态检查）；
- **文档与排版**：`LaTeX Workshop`、`Tinymist Typst`、`Markdown All in One`；
- **版本辅助**：`Git Graph` 或 `GitLens`（直观查看提交树和逐行变更作者）。

一份轻量实用的工作区 `.vscode/settings.json`（统一使用 LF 换行、保存自动格式化、固定标尺线）：

```json
{
  "files.eol": "\n",
  "files.autoSave": "onFocusChange",
  "editor.formatOnSave": true,
  "editor.rulers": [100],
  "python.terminal.activateEnvironment": true,
  "[python]": {
    "editor.defaultFormatter": "charliermarsh.ruff"
  }
}
```

记住三个立刻提效的快捷键（macOS 把 `Ctrl` 换为 `Cmd`）：`Ctrl + Shift + P`（命令面板）、`Ctrl + P`（按文件名跳转）、`Ctrl + Shift + F`（全仓库搜索）。

## 2. Python 虚拟环境：为什么要按项目隔离

**永远不要**把所有论文复现所需的包都直接装进系统自带 Python 或 Conda 的 `base` 环境里（见[虚拟环境](/glossary#venv)）。按项目隔离后，旧基线与新课题的依赖互不打架：

```mermaid
flowchart LR
  OS["宿主机 / 服务器<br/>（不污染系统 Python）"]
  OS --> E1["环境 A：paper_2023<br/>Python 3.9 + PyTorch 1.13"]
  OS --> E2["环境 B：my_thesis<br/>Python 3.11 + PyTorch 2.5"]
  OS --> E3["环境 C：plotting<br/>Python 3.12 + Matplotlib"]
```

两套主流工具按场景二选一即可：

::: code-group
```bash [uv（现代极速，轻量项目首选）]
# 1. 初始化项目并指定 Python 版本
uv init my-exp --python 3.11
cd my-exp

# 2. 添加依赖（自动维护 pyproject.toml 与精确锁文件 uv.lock）
uv add numpy pandas matplotlib scipy
uv add --dev pytest ruff

# 3. 无需手动激活环境，直接用锁定环境运行
uv run python main.py
```

```bash [Miniforge / Conda（含复杂 C/C++ 或 CUDA 库）]
# 1. 创建并激活独立环境
conda create -n paper_a python=3.11 -y
conda activate paper_a

# 2. 安装核心科学计算库
conda install numpy scipy matplotlib -y

# 3. 仅导出手动安装的顶层依赖，方便跨平台复现
conda env export --from-history > environment.yml
```
:::

## 3. 编译型语言与工程软件常识（按需选读）

如果课题涉及高性能数值计算、工程仿真或底层系统，常会接触 C/C++ 或 MATLAB：

- **C/C++（CMake 标准构建三步）**：
  ```bash
  cmake -B build -DCMAKE_BUILD_TYPE=Release
  cmake --build build -j
  ./build/my_solver
  ```
- **Linux 下无 `sudo` 安装 MATLAB**：如果需要在 Linux 桌面或服务器上装 MATLAB，不必手动拖几十 GB 的整包压缩文件，优先使用官方命令行工具 **MPM（MATLAB Package Manager）**，只勾选实际需要的工具箱并安装到用户目录：
  ```bash
  mkdir -p "$HOME/.cache/mathworks-mpm"
  curl -fL --continue-at - https://www.mathworks.com/mpm/glnxa64/mpm -o "$HOME/.cache/mathworks-mpm/mpm"
  chmod u+x "$HOME/.cache/mathworks-mpm/mpm"

  "$HOME/.cache/mathworks-mpm/mpm" install \
    --release=R2026b \
    --destination="$HOME/.local/opt/MATLAB/R2026b" \
    --products=MATLAB
  ```

## 4. 现代 AI 编程助手协作工作流

如今 VS Code（Copilot / Cline）、Cursor 以及终端代理工具（如 Claude Code）已成科研日常标配，但很多新人把整个仓库直接丢给 AI 一顿“帮我改好”，结果核心评估逻辑被悄悄改坏、指标虚高却毫无察觉。用好 AI 编程助手只需守住四条工程习惯：

1. **在仓库根目录放一份精简项目说明（如 `AGENTS.md` / `CLAUDE.md`）**：用 20–30 行写清目录职责、启动命令、数据路径红线（例如“`data/raw/` 只读”“评估脚本 `src/eval.py` 不可擅自修改口径”），AI 每次会话都能一眼看懂边界。
2. **先让 AI 列方案，再小步修改**：复杂改动先让它读懂相关文件并给出修改计划，不要一次让它同时改十几个文件。
3. **每次修改必跑 `git diff` 与测试**：在提交前逐行核对 AI 改了哪里，配合 `pytest` 与 1 分钟冒烟测试验证数值和维度无静默回归。
4. **绝不让 AI 代替你“编造或美化结果”**：数据清洗、绘图样板与报错排查可以放心交给它，但实验结论、消融设置与论文数字必须由你亲自验证。

## 5. 常见坑与排错

| 现象 | 常见原因 | 排查方式 |
|---|---|---|
| 终端能 `import torch`，VS Code 报找不到模块 | VS Code 右下角选成了系统默认 Python | 按 `Ctrl+Shift+P` → `Python: Select Interpreter` 切到目标虚拟环境 |
| `pip` 下载极慢或超时 | 默认连国外 PyPI 源 | 临时加 `-i https://pypi.tuna.tsinghua.edu.cn/simple` 或配置全局镜像 |
| `conda` 与 `pip` 混装后环境损坏 | 两者互相覆盖了 NumPy/PyTorch 等底层依赖 | 先用 `conda` 装完底层大包，最后再用 `pip` 装纯 Python 包；真坏了直接删环境重建 |

::: details 自查清单
- [ ] 已为当前正在做的项目创建独立虚拟环境，而不是直接污染 `base` 环境
- [ ] 能在 VS Code 中正确切换 Python 解释器并配置统一换行符 `LF`
- [ ] 会将当前环境依赖导出为 `requirements.txt`、`environment.yml` 或 `uv.lock`
:::

## 延伸资源

- [VS Code Python 官方教程](https://code.visualstudio.com/docs/python/python-tutorial)
- [uv 官方文档](https://docs.astral.sh/uv/)
