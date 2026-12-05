---
lesson: vscode
---

# VS Code 科研配置指南

<div class="goal">

把 VS Code 从“普通记事本”打造成集本地编码、WSL2 / 远程 GPU 服务器开发、交互式调试、论文排版与 AI 协作于一体的科研主力工作台。

</div>

## 1. 为什么科研主力首选 VS Code

很多同学刚上手会同时装 PyCharm、Spyder、TeXstudio 和一堆轻量文本编辑器，切换项目时快捷键和配置全乱套。VS Code 最大的科研优势在于“**本地统一界面 + 远端/容器无缝接管**”——无论代码在 Windows 本机、WSL2、实验室 Linux GPU 服务器还是 Docker 容器里，操作手感完全一致：

```mermaid
flowchart TD
  subgraph LOCAL["本地 VS Code 界面（主题·快捷键·预览）"]
    direction LR
    UI["编辑器 / 调试器 / 终端"] --> EXT["本地 UI 插件<br/>Git Graph · 预览"]
  end
  subgraph TARGET["后端执行环境（一键无缝切换）"]
    direction LR
    WSL["WSL2 Linux<br/>本机子系统"]
    SSH["Remote - SSH<br/>实验室 GPU 服务器"]
    DEV["Dev Containers<br/>Docker 容器内开发"]
  end
  LOCAL --> TARGET
```

## 2. 界面分区与高频快捷键（每天省半小时）

不要再用鼠标一层层点菜单找文件或逐行选中替换，记住下面这组跨平台高频快捷键（macOS 把 `Ctrl` 换为 `Cmd`），两天就能形成肌肉记忆：

| 快捷键 | 功能 | 高频科研场景 |
| --- | --- | --- |
| `Ctrl + Shift + P` | **命令面板** | 忘掉任何按钮位置时，直接搜关键词（如 `Select Interpreter`、`Reload Window`） |
| `Ctrl + P` | **按文件名秒跳** | 在几百个源码文件里输入局部字母直接打开 `train.py` 或 `base.yaml` |
| `Ctrl + Shift + F` | **全仓库文本搜索** | 全局查某个超参数名、函数调用点或 LaTeX 标签在哪里出现 |
| `` Ctrl + ` `` | **开关集成终端** | 不离开编辑器直接跑实验、看 `git diff` 或切换虚拟环境 |
| `Ctrl + D` | **多光标选中同名词** | 连续按多次，同时批量改写多处相同变量名或配置键 |
| `Alt + ↑ / ↓` | **整行上下移动** | 调整代码顺序、Markdown 列表或 LaTeX 表格行 |
| `F12` / `Alt + ←` | **跳转定义 / 返回原处** | 读开源论文基线源码时，顺着函数调用链一层层追进去再跳回来 |
| `Ctrl + /` | **切换行注释** | 快速临时屏蔽或恢复几行实验代码 |

## 3. 精简必装科研插件清单

切忌一口气装五六十个花哨插件导致启动卡顿。按需只装这四类核心插件，既快又全：

| 类别 | 推荐插件 | 核心作用 |
| --- | --- | --- |
| **远程与容器** | `Remote - SSH`、`WSL`、`Dev Containers` | 直接用本地窗口编辑服务器、WSL2 与 Docker 容器里的项目 |
| **Python 科研栈** | `Python`、`Pylance`、`Jupyter`、`Ruff` | 代码补全、类型提示、Notebook 交互运行与毫秒级格式化检查 |
| **文档与排版** | `LaTeX Workshop`、`Tinymist Typst`、`Markdown All in One` | 本地写 LaTeX / Typst / Markdown 并排实时预览 PDF |
| **版本与排错** | `Git Graph`、`Error Lens` | 图形化查看 Git 分支提交树；把报错和警告直接标在代码行尾 |

::: tip 把配置分成「用户级」与「项目级」
个人偏好（主题、字号、字体）放在全局 User Settings，而团队协作约定（换行符 `LF`、缩进、格式化工具）放进仓库里的 `.vscode/settings.json`，提交到 Git 后所有合作者打开自动统一规范。
:::

## 4. 一份拿来即用的 `.vscode/settings.json`

在项目根目录新建 `.vscode/settings.json`，能一次性避开 Windows CRLF 换行乱码、忘记保存代码就跑实验、代码格式混乱三大常见坑：

```json [.vscode/settings.json]
{
  "files.eol": "\n",
  "files.autoSave": "onFocusChange",
  "editor.formatOnSave": true,
  "editor.rulers": [100],
  "editor.renderWhitespace": "boundary",
  "python.terminal.activateEnvironment": true,
  "[python]": {
    "editor.defaultFormatter": "charliermarsh.ruff",
    "editor.codeActionsOnSave": {
      "source.organizeImports.ruff": "explicit"
    }
  }
}
```

如果经常在多台电脑（台式机、笔记本、实验室工位）之间切换，建议在左下角齿轮开启 **Settings Sync（设置同步）**，绑定 GitHub 账号后插件和快捷键配置自动漫游。

## 5. 远程开发（Remote - SSH）与断点调试

### 5.1 用 Remote - SSH 把服务器当本机用

配好 [第 13 节 SSH 密钥与 `~/.ssh/config`](/guide/ssh) 后：

1. 点击 VS Code 左下角蓝色远程图标 `><` → 选择 **Connect to Host...** → 选中你的服务器别名（如 `gpu-node`）；
2. 连接成功后点击 **Open Folder** 打开服务器上的项目目录；
3. 按 `` Ctrl + ` `` 打开的终端直接就在远端服务器上，且可以在端口面板（Ports）一键转发远端 Jupyter / TensorBoard 端口到本地浏览器。

::: warning 远程开发务必检查扩展安装位置
连上服务器后，像 `Python`、`Pylance`、`Ruff` 这类语言服务需要在扩展面板点一下 **Install in SSH: gpu-node** 装到远端后端，否则代码跳转和虚拟环境识别不会生效。
:::

### 5.2 用 `launch.json` 替代满屏 `print()`

在左侧调试栏点「创建 `launch.json` 文件」，把常用训练参数写死，按 `F5` 即可打断点单步检查张量形状（Shape）和数值异常（配合 [第 15 节调试方法](/guide/debugging)）：

```json [.vscode/launch.json]
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Smoke Train",
      "type": "debugpy",
      "request": "launch",
      "program": "${workspaceFolder}/train.py",
      "args": ["--config", "configs/smoke.yaml", "--seed", "42"],
      "console": "integratedTerminal",
      "justMyCode": true
    }
  ]
}
```

## 6. 现代 AI 编程助手协作工作流

如今在 VS Code 里搭配 Copilot / Cline 或使用 Cursor、终端 AI 代理已成科研标配，但把整个仓库直接扔给 AI“帮我全改好”，很容易把评估口径悄悄改错、造成指标虚高。守住四条工程习惯：

1. **在仓库根目录维护 `AGENTS.md`（或 `CLAUDE.md`）**：用 20–30 行写明目录结构、运行命令与红线（如“`data/raw/` 只读”“评估脚本 `src/eval.py` 不可擅自改口径”）。
2. **先出方案，再小步修改**：复杂改动先让 AI 读懂相关文件并列出修改计划，不要一次同时改十几个文件。
3. **每次修改必核 `git diff` 并跑测试**：提交前逐行审阅改动，配合 `pytest` 与 1 分钟冒烟测试防止静默回归。
4. **绝不让 AI 编造实验数字与结论**：样板代码、数据清洗、绘图脚本和报错定位可以放心交给它，但实验设计与结果数字必须亲自核验。

## 7. 三个高频排错速查

| 现象 | 常见原因 | 解决方法 |
| --- | --- | --- |
| 终端能 `import torch`，编辑器里却标红波浪线 | 右下角选成了系统全局 Python，没选项目虚拟环境 | 按 `Ctrl+Shift+P` → `Python: Select Interpreter` 指向 `.venv` 或 Conda 环境 |
| Remote-SSH 卡在 `Downloading VS Code Server` | 服务器无法直连微软外网下载端程序 | 检查服务器代理/网络（[第 09 节](/guide/research-network)），或开启设置 `remote.SSH.localServerDownload: always` 由本地代下后上传 |
| 服务器连接后内存/CPU 飙升被管理员提醒 | 打开了整个主目录 `~` 导致文件监听器扫描几十万个数据集文件 | 只打开具体项目子目录，并在设置中把 `data/**`、`outputs/**` 加入 `files.watcherExclude` |

::: details 自查清单
- [ ] 我已熟练使用 `Ctrl+Shift+P`、`Ctrl+P`、`Ctrl+Shift+F` 与集成终端快捷键
- [ ] 我在项目中配置了 `.vscode/settings.json`（统一 LF 换行与保存自动格式化）并能正确切换 Python 解释器
- [ ] 我已成功用 `Remote - SSH` 或 `WSL` 插件打开并运行过至少一个项目
- [ ] 我学会用 `launch.json` 打断点调试带命令行参数的实验脚本
:::

## 延伸资源

- [VS Code 官方文档与快捷键速查卡](https://code.visualstudio.com/docs)：含全平台快捷键单页 PDF 与基础教程。
- [VS Code Remote Development](https://code.visualstudio.com/docs/remote/remote-overview)：Remote-SSH、WSL 与 Dev Containers 官方指南。
- [VS Code Python 教程](https://code.visualstudio.com/docs/python/python-tutorial)：解释器切换、断点调试与 Jupyter 协同说明。
- [Ruff VS Code 插件文档](https://docs.astral.sh/ruff/editors/setup/)：保存自动格式化与静态检查配置参考。
