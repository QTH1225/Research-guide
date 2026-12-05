---
outline: [2, 3]
---

# 常用术语表

正文中首次出现高频工程或学术名词时，会链接到本页对应条目，方便随时速查。

## 系统、编码与终端

### Shell {#shell}

命令行解释器，负责读取你输入的文本命令、调用对应程序并把结果打印到终端。Linux 与 macOS 常见为 `Bash` 或 `Zsh`，Windows 常见为 `PowerShell` 与传统的 `CMD`。见[命令行：Shell、PS 与 CMD](/guide/shell)。

### WSL {#wsl}

Windows Subsystem for Linux 的简称，是微软官方在 Windows 中运行完整 Linux 环境的子系统（推荐使用 WSL2）。它可以让你在不装双系统的情况下，顺畅使用 Linux 命令行、包管理器与科研工具链。见[操作系统与基础环境配置](/guide/operating-systems)。

### 环境变量与 PATH {#path}

环境变量是操作系统传递给程序的全局键值对配置。其中 `PATH` 记录了一组目录列表：当你在终端输入 `python` 或 `git` 时，Shell 会按 `PATH` 中的顺序去这些目录里寻找可执行程序。遇到 `command not found` 时，最常见的原因就是程序所在目录没有加入 `PATH`。

### CARSI {#carsi}

中国教育和科研计算机网联邦认证与资源共享基础设施。在校外无需开启校园 VPN 客户端，只需在 CNKI、IEEE Xplore、Web of Science、ScienceDirect 等数据库登录页选择机构认证（CARSI）并用所在学校统一身份账号登录，即可合法下载校内订购的学术全文。见[科研网络与校内外访问](/guide/research-network)。

### 字符编码与 UTF-8 {#encoding}

计算机内部只存二进制字节，字符编码规定了“字符”和“字节序列”之间的映射规则。现代跨平台开发与科研数据应统一使用 **UTF-8**（无 BOM），否则在 Windows（旧默认 GBK）与 Linux 之间传输 CSV 或源码时极易出现中文乱码。见[编码、内存与计算效率](/guide/computing-basics)。

## 开发协作与计算环境

### Git 与仓库（Repository） {#git}

Git 是分布式版本控制系统，用来记录项目代码和文稿的每一次历史快照，支持多人并行开发与随时回退。包含 `.git` 历史目录的项目文件夹称为“仓库（Repo）”。见[Git、GitHub 与 Gitee](/guide/git)。

### SSH 与公钥认证 {#ssh}

Secure Shell，用于加密连接远程服务器的网络协议。公钥认证基于非对称加密：你自己妥善保管私钥（`id_ed25519`），把公钥（`id_ed25519.pub`）放到服务器的 `~/.ssh/authorized_keys` 中，即可实现安全免密登录。见[SSH 密钥与远程服务器](/guide/ssh)。

### 虚拟环境（Conda / venv / uv） {#venv}

在同一台机器上为不同科研项目隔离出独立的 Python 解释器和第三方依赖库目录。这样项目 A 升级某个库时，不会把项目 B 原本能跑的旧代码弄崩。见[Python：uv 与 Conda](/guide/python-env)。

### 容器与 Docker / Apptainer {#docker}

比虚拟环境更彻底的隔离方案：把操作系统基础库、CUDA 运行时、Python 依赖和代码打包成标准化镜像（Image），保证“在服务器 A 能跑，换到集群 B 也能按同样环境复现”。无 root 权限的超算集群常用兼容 Docker 镜像的 **Apptainer**（原 Singularity）。见[Docker 与容器化科研](/guide/containers)。

### 基线（Baseline） {#baseline}

科研实验中用于参照对比的基准方法（通常是经典模型或当前领域的代表性公开方案）。开展改进工作前，先完整复现一个可靠基线，才能证明新方法的提升真实有效。见[论文精读与基线复现](/guide/paper-reading)。

### 可复现性（Reproducibility） {#reproducibility}

他人（或三个月后的你自己）依据公开的代码、数据、环境配置和固定随机种子，能够独立重新跑出与论文一致的实验结论。见[数据存储与实验可复现性](/guide/reproducibility)。

## 文献、排版与学术投稿

### BibTeX {#bibtex}

与 LaTeX 配套使用的纯文本参考文献格式（`.bib` 文件）。每条文献拥有唯一的引用键（Citekey），正文只需写 `\cite{key}`，排版引擎会自动按目标期刊的格式要求生成参考文献列表。见[Zotero 7 文献管理实战](/guide/zotero)。

### DOI {#doi}

Digital Object Identifier（数字对象唯一标识符），相当于学术论文的永久身份证号（例如 `10.1038/s41586-021-03819-2`）。在 Zotero 中粘贴 DOI 可一键拉取完整准确的文献元数据。

### ORCID {#orcid}

Open Researcher and Contributor ID，面向全球科研人员的 16 位永久唯一身份编号。它可以彻底解决中文姓名转英文拼音后的重名问题，将你不同单位和时期发表的论文长期准确关联到个人名下。见[个人学术主页与科研名片](/guide/academic-homepage)。

### 预印本（Preprint / arXiv） {#preprint}

尚未经过期刊或会议正式同行评审、由作者先行公开在预印本平台（如 arXiv、bioRxiv、ChemRxiv）上的论文版本。预印本能帮你第一时间追踪前沿，但引用和采信时需注意核查其是否已有正式发表版本以及实验是否可靠。

### 矢量图与位图 {#vector-graphics}

位图（PNG、JPEG、TIFF）由像素点阵组成，放大后会模糊锯齿；矢量图（PDF、SVG、EPS）用数学路径描述图形，无限放大依然锐利清晰。科研折线图、框架图应优先导出为矢量图，实验显微照片等真实影像则使用高 DPI（通常 300+）位图。见[Python 科研绘图实战](/guide/visualization)与[draw.io 科研架构图绘制](/guide/drawio)。

### 同行评审与 Rebuttal {#rebuttal}

论文投稿后由同领域匿名专家（审稿人）评估质量与创新性的过程称为同行评审。Rebuttal（审稿意见回复信）是作者针对审稿人提出的质疑逐条做出有理有据解释、补充实验说明并列出论文修改位置的正式书面回复。见[论文投稿、审稿与展示](/guide/submission)。
