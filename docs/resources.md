---
aside: false
---

# 工具与资源导航

按科研工作流整理的常用工具与官方入口。工具无需贪多，**每个环节先选定一个顺手的主力工具跑通闭环**，比反复折腾配置更重要。

## 系统与终端基础

| 类别 | 推荐工具 | 定位与建议 |
|---|---|---|
| Windows 终端 | [Windows Terminal](https://learn.microsoft.com/windows/terminal/) | Windows 默认必装，支持多标签页、WSL 与 SSH 配置文件 |
| Linux 子系统 | [WSL2](https://learn.microsoft.com/windows/wsl/) | Windows 下最省心的 Linux 科研开发环境 |
| macOS 包管理 | [Homebrew](https://brew.sh/) | 一行命令安装命令行工具与常用软件 |
| 现代终端工具 | `ripgrep` (`rg`) / `fd` / `bat` / `fzf` | 分别替代 `grep`、`find`、`cat` 并提供模糊搜索 |
| Windows 效率工具 | [Everything](https://www.voidtools.com/zh-cn/) / [PixPin](https://pixpin.cn/) / [uTools](https://www.u-tools.cn/) / [ImTip](https://github.com/aardio/ImTip) | 瞬时搜文件、长截图贴图与 OCR、快捷启动与输入法状态提示 |

## 编程、协作与远程计算

| 类别 | 推荐工具 | 定位与建议 |
|---|---|---|
| 代码编辑器 | [VS Code](https://code.visualstudio.com/) | 生态完善，搭配 Remote-SSH 即可本地化编辑服务器代码 |
| Python 环境 | [uv](https://docs.astral.sh/uv/) / [Miniforge](https://github.com/conda-forge/miniforge) | 轻量项目优先 `uv`；涉及复杂非 Python 系统库时用 `Miniforge` |
| 容器化环境 | [Docker](https://www.docker.com/) / [Apptainer](https://apptainer.org/) | 个人工作站用 Docker 打包环境；无 root 超算集群用 Apptainer 直接运行镜像 |
| 版本托管 | [Git](https://git-scm.com/) + [GitHub](https://github.com/) / [Gitee](https://gitee.com/) | 国际学术开源优先 GitHub；国内拉取备份与团队协作可搭配 Gitee 双远程 |
| 后台会话 | `tmux` | 远程服务器断线保活与多窗格监控标配 |
| 实验追踪 | TensorBoard / Weights & Biases / SwanLab | 记录训练曲线、超参数与指标对比 |

## 文献检索与知识沉淀

| 类别 | 推荐工具 | 定位与建议 |
|---|---|---|
| 综合检索 | [Google Scholar](https://scholar.google.com/) / [Semantic Scholar](https://www.semanticscholar.org/) | 查引用关系、找综述与追踪作者主页 |
| 预印本追踪 | [arXiv](https://arxiv.org/) / [Hugging Face Papers](https://huggingface.co/papers) | 紧跟计算机、物理、数学与 AI 领域最新进展 |
| 文献管理 | [Zotero](https://www.zotero.org/) + Better BibTeX | 开源免费，PDF 归档、标注与自动导出 `.bib` 一站式解决 |
| 双链笔记 | [Obsidian](https://obsidian.md/) | 本地纯 Markdown 知识库，长期沉淀论文精读与科研想法 |

## 排版与科研绘图

| 类别 | 推荐工具 | 定位与建议 |
|---|---|---|
| 现代轻量排版 | [Typst](https://typst.app/) | 编译毫秒级、语法清爽，适合课程报告、组会文档与技术白皮书 |
| 学术论文排版 | [TeX Live](https://tug.org/texlive/) / [Overleaf](https://www.overleaf.com/) | 期刊与会议投稿通用标准，支持多人实时协作 |
| 数据图表 | Matplotlib / Seaborn / Plotly / Origin | 优先用 Python/R 脚本化出图，返修改样式一键重跑 |
| 架构示意图 | [draw.io](https://www.drawio.com/) / [Inkscape](https://inkscape.org/) / TikZ | 绘制方法流程图、矢量结构图与后期排版精修 |

## 作者维护的配套科研开源项目

以下开源项目与本手册的工作流直接配套，可按需自取：

| 项目 | 定位与适用场景 |
|---|---|
| [WordGit](https://github.com/QTH1225/WordGit) | 为 Word / WPS 的 `.docx` 稿件提供 Git 版本历史、分支对比、返稿审阅合并与远程仓库同步 |
| [CVBlog](https://github.com/QTH1225/CVBlog) | 纯 Markdown 驱动的个人学术简历与技术博客模板，适合零成本部署在 GitHub Pages |
| [Research-Diary-Template](https://github.com/QTH1225/Research-Diary-Template) | 按「年 / 月 / 周」分级整理的中文科研日记 LaTeX 模板，支持自动目录、时间戳与 BibTeX 引用 |
| [LaTeX-in-ICM-MCM](https://github.com/QTH1225/LaTeX-in-ICM-MCM) | 多文件拆分的美赛 LaTeX 论文模板库，适合学习规范的论文目录组织与自定义宏写法 |

## 经典延伸学习入口

- [Missing Semester of Your CS Education（MIT 计算机教育中缺失的一课）](https://missing.csail.mit.edu/)：命令行、Vim、Git、调试与元编程经典公开课。
- [Pro Git（中文版）](https://git-scm.com/book/zh/v2)：最权威的 Git 系统学习手册。
- [Learn Git Branching](https://learngitbranching.js.org/?locale=zh_CN)：可视化交互式练习 Git 分支与变基。
- [Learn X in Y Minutes](https://learnxinyminutes.com/)：快速上手新编程语言和配置格式的速览网站。
