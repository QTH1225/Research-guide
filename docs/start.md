---
aside: false
---

# 手册使用指南

刚进课题组或开始做毕业设计时，很多人卡住的地方往往不是专业课知识本身，而是更底层的“干活工具”：不知道怎么把开源代码在 Linux 服务器上跑起来，改乱代码找不回旧版本，几十篇论文堆在桌面找不到引用，或者写完实验数据却做不出规范的统计检验、图表与论文排版。

本手册把这些分散在各个角落的科研基础能力按 **6 个阶段、35 节** 串成一条清晰路线；涉及具体科研软件时坚持“**一节讲透一个软件的基本操作**”，方便你按缺口随取随用。

## 按自身背景选阅读路线

不必每节都从头逐字啃完，建议根据自己当前的阶段按需切入：

| 你目前的状态 | 从这里开始 | 读完先做一件事 |
|---|---|---|
| **刚接触计算机与科研** | [导论](/guide/getting-started) → [命令行](/guide/shell) → [VS Code](/guide/vscode) → [Python 环境](/guide/python-env) → [Git](/guide/git) | 建好科研目录，为一个小项目配好独立环境并提交首个 Git 版本。 |
| **准备进组或刚读研** | [高效提问](/guide/academic-communication) → [选题心态](/guide/idea-and-mindset) → [SSH](/guide/ssh) → [容器](/guide/containers) → [实验复现](/guide/reproducibility) | 在课题组允许的环境里跑一次最小实验，留下配置、日志和结果。 |
| **已有开发基础，刚转向学术研究** | [学术检索](/guide/literature-search) → [论文精读](/guide/paper-reading) → [Zotero 7](/guide/zotero) → [Obsidian](/guide/obsidian) → [科研记录](/guide/research-notebook) | 围绕一个研究问题整理一张文献对比表，记录一项可验证的差异。 |
| **正在写论文或准备投稿** | [论文写作](/guide/paper-writing) → [Word](/guide/word) / [LaTeX](/guide/latex) / [Overleaf](/guide/overleaf) → [统计](/guide/statistics) → [Python 绘图](/guide/visualization) / [Origin](/guide/origin) / [draw.io](/guide/drawio) → [投稿](/guide/submission) | 从原始日志重算一张论文表，再对照投稿清单检查稿件。 |

## 六个阶段总览

| 阶段 | 章节范围 | 核心产出 |
|---|---|---|
| **阶段 0 · 启程与心法** | `01–04` | 理解科研特点，掌握独立检索、学术沟通、找 Idea 与心态调节 |
| **阶段 1 · 本地环境与系统基础** | `05–09` | 配顺主力机、Shell/PS/CMD、WSL/Linux 运维与校内外科研网络 |
| **阶段 2 · 工程协作与远程算力** | `10–16` | 讲透 VS Code、uv/Conda、Git/Gitee、SSH/Docker、调试测试与实验复现 |
| **阶段 3 · 文献调研与知识管理** | `17–20` | 打通前沿追踪、三遍精读、Zotero 7 管理与 Obsidian 双链知识库 |
| **阶段 4 · 学术写作与成果呈现** | `21–31` | 分软件掌握 Markdown、Typst、Word、LaTeX、Overleaf、论文写作、统计、Python/Origin/draw.io 绘图与投稿 |
| **阶段 5 · 底层常识与科研素养** | `32–35` | 理解计算效率瓶颈，规范记录与开源，搭建个人学术主页与科研名片 |

## 配套速查入口

- [完整阶段目录](/guide/)：按阶段查看全部 35 节，支持关键词筛选与本地进度打卡。
- [高频命令速查](/cheatsheet)：Shell/PS/CMD、Linux、Python 环境、Git/Gitee、SSH/tmux、Docker/Apptainer、Typst/Pandoc、Word 与 LaTeX 一页速查。
- [常用术语表](/glossary)：查阅科研与工程中的高频缩写与核心概念。
- [工具与资源导航](/resources)：按工作流整理的推荐软件与官方文档入口。
