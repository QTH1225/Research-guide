---
lesson: getting-started
---

# 导论与学习路线

<div class="goal">

认清“课程学习”与“独立科研”的思维切换点，建立全局能力地图，并把个人科研工作目录初始化好。

</div>

## 1. 为什么会写这本手册

本科课程通常把所有边界都替你画好了：题目有标准答案，环境提前配好，教材按章节排好。进入科研场景后，这些脚手架会同时消失：

- 论文给的代码依赖三年前的库版本，直接运行会报一连串错；
- 算力在远程 Linux 集群上，没有图形桌面，全靠终端交互；
- 几十篇参考文献和十几组实验参数同时推进，靠文件名加“最终版”很快就会失控；
- 导师只给一个模糊方向，具体怎么拆解问题、设计对照实验、用规范格式写成论文，都要自己摸索。

这本手册不替代你的专业课教材，而是专门用来补齐 **“能上手干活”所需的底层通用技能**：系统环境、命令行、版本控制、远程算力、文献工作流、学术排版与科研规范。

## 2. 六阶段科研能力成长路线

```mermaid
flowchart TD
  subgraph G1["基础搭建（阶段 0 – 2）"]
    direction LR
    S0["阶段 0 · 启程心法<br/>检索·提问·沟通"] --> S1["阶段 1 · 本地系统<br/>Shell·Linux·网络"] --> S2["阶段 2 · 工程算力<br/>Git·SSH·Docker"]
  end
  subgraph G2["研究产出（阶段 3 – 5）"]
    direction LR
    S3["阶段 3 · 文献闭环<br/>追踪·精读·Zotero"] --> S4["阶段 4 · 学术表达<br/>排版·统计·绘图"] --> S5["阶段 5 · 底层素养<br/>效率·规范·主页"]
  end
  G1 --> G2
```

不同年级和背景不需要从头到尾硬啃，请直接参考[手册使用指南](/start)里的分人群路线表：

- **刚接触计算机与科研的本科生**：按阶段 0 → 阶段 1 → 阶段 2 的顺序边读边敲命令，大约 1–2 周就能配出顺手的开发环境。
- **即将进组的准研究生**：优先过一遍 [信息检索](/guide/search-and-tools)、[高效提问](/guide/academic-communication) 和阶段 2 的 [Git](/guide/git)、[SSH 服务器](/guide/ssh) 与 [Docker 容器](/guide/containers)，进组第一周就能顺利接手组内服务器和代码库。
- **已经会写代码、刚开始做调研**：直接从阶段 3（[学术检索](/guide/literature-search)、[论文精读](/guide/paper-reading)、[Zotero 7](/guide/zotero)、[Obsidian](/guide/obsidian)）切入，再按需补齐阶段 4 的 [Word](/guide/word)、[LaTeX](/guide/latex)、[统计检验](/guide/statistics) 与[科研绘图](/guide/visualization)。

## 3. 科研入门的五个核心习惯

在开始折腾任何具体工具前，先建立五条能让你少走弯路的默认习惯：

1. **所有路径坚持纯英文、无空格**：从今天起，代码目录、数据目录和用户名尽量避免中文与空格，能直接避开一大半玄学编译和脚本报错。
2. **用工具管版本，不靠复制文件夹**：无论是代码还是论文手稿，统一纳入 [Git](/glossary#git) 或受控备份，随时能回到昨天能跑的状态。
3. **先做最小闭环，再追求完美**：复现论文先用极小样本跑通全流程；搭笔记系统先用最简模板记十篇，别把一周时间全花在美化插件上。
4. **随时留下可追溯记录**：一次实验改动了什么参数、对应哪个代码提交、得到了什么指标，当天记下来，两周后的你一定会感谢自己。
5. **先查一手文档，再带着上下文求助**：养成看报错原文、查官方文档和构造最小复现样例的习惯，这会让你成长速度比别人快一个数量级。

## 4. 动手第一步：初始化你的科研根目录

先在电脑里建一套固定、纯英文、职责分明的顶层工作目录，避免桌面和下载文件夹失控：

::: code-group
```powershell [Windows PowerShell]
$root = "D:\research"
New-Item -ItemType Directory -Force -Path `
  "$root\code", "$root\datasets", "$root\papers", "$root\writing", "$root\notes", "$root\archive"
```

```bash [Linux / macOS / WSL2]
mkdir -p ~/research/{code,datasets,papers,writing,notes,archive}
tree -L 2 ~/research
```
:::

| 目录 | 存放内容 | 是否纳入 Git |
| --- | --- | --- |
| `code/` | 自己的课题仓库与复现的开源基线 | 是（每个项目独立仓库） |
| `datasets/` | 公共数据集与原始实验数据（只读） | 否（体积过大） |
| `papers/` | Zotero 附件库或按专题归档的 PDF | 否（建议云盘同步） |
| `writing/` | 论文手稿、组会 PPT、科研日记模板 | 是（LaTeX / Markdown 强烈建议用 Git） |
| `notes/` | Obsidian 知识库与论文精读笔记 | 是（纯文本极轻量） |
| `archive/` | 已结题项目与旧资料冷备份 | 按需压缩归档 |

::: details 自查清单
- [ ] 已对照[手册使用指南](/start)确定自己的优先阅读路线
- [ ] 在电脑里建好纯英文、无空格的专用科研根目录（如 `D:\research\` 或 `~/research/`）
- [ ] 收藏了[高频命令速查](/cheatsheet)与[常用术语表](/glossary)方便随时翻阅
:::

## 延伸资源

- [Missing Semester of Your CS Education（MIT 计算机教育中缺失的一课）](https://missing.csail.mit.edu/)：经典的命令行、Git、调试与工程工具公开课。
- [LAMDA Research-Starter-Kit](https://github.com/LAMDA-NeSy/Research-Starter-Kit)：面向研究生的科研入门与论文流程开源指南。
- [手册使用指南](/start)：按自身背景选择优先阅读路线。
