<h1 align="center">
  <img src="docs/public/favicon.svg" width="96" height="96" alt="Research Guide 图标"><br>
  科研入门手册 · Research Guide
</h1>

<p align="center">
  <a href="https://research-guide.cn/"><img src="https://img.shields.io/badge/Docs-GitHub%20Pages-0f766e?style=flat" alt="Docs"></a>
  <a href="https://github.com/QTH1225/Research-guide/actions/workflows/deploy.yml"><img src="https://github.com/QTH1225/Research-guide/actions/workflows/deploy.yml/badge.svg?branch=main" alt="Deploy"></a>
  <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans"><img src="https://img.shields.io/badge/license-CC%20BY--SA%204.0-blue?style=flat" alt="CC BY-SA 4.0"></a>
  <a href="https://vitepress.dev/"><img src="https://img.shields.io/badge/Built%20with-VitePress-0d9488?style=flat" alt="VitePress"></a>
  <a href="#内容目录"><img src="https://img.shields.io/badge/Guide-6%20Stages%2035%20Chapters-16a34a?style=flat" alt="6 Stages 35 Chapters"></a>
  <a href="https://github.com/QTH1225/Research-guide/stargazers"><img src="https://img.shields.io/github/stars/QTH1225/Research-guide?style=flat&amp;color=red" alt="GitHub Stars"></a>
  <a href="https://github.com/QTH1225/Research-guide/commits/main"><img src="https://img.shields.io/github/last-commit/QTH1225/Research-guide/main?style=flat&amp;color=blue" alt="Last Commit"></a>
  <a href="https://space.bilibili.com/164624905"><img src="https://img.shields.io/badge/Bilibili-164624905-fb7299?style=flat" alt="Bilibili"></a>
</p>

<p align="center">
  <a href="https://research-guide.cn/">在线阅读</a> ·
  <a href="https://research-guide.cn/start">使用指南</a> ·
  <a href="https://research-guide.cn/cheatsheet">高频命令速查</a> ·
  <a href="#内容目录">内容目录</a> ·
  <a href="#本地运行与部署">本地运行</a> ·
  <a href="#项目结构">项目结构</a> ·
  <a href="#star-history">Star History</a>
</p>

**Research Guide** 是一份面向本科生与研究生新生的分阶段科研入门手册，旨在填平“会上课做题”到“能独立推进科研工作”之间的工具链与方法论断层。

- **分阶段循序渐进**：按「启程心法 → 本地系统 → 工程与算力 → 文献调研 → 学术写作 → 底层常识与素养」六个阶段组织，共 35 节正文；涉及软件按“一节讲透一个工具”拆分，既可顺读入门，也能按缺口速查。
- **聚焦真实科研工作流**：覆盖 Windows + WSL2、Shell / PowerShell / CMD、Linux 与科研网络、VS Code、uv / Conda、Git / GitHub / Gitee、SSH 与 Docker / Apptainer、Zotero 7、Obsidian、Markdown、Typst、Word、LaTeX、Overleaf、论文写作、统计检验、Matplotlib / Origin / draw.io 绘图与学术主页搭建。
- **开箱即用的中文阅读体验**：深色模式采用纯黑 `#000000` 护眼底色，内置基于 `Intl.Segmenter('zh-CN')` 的本地中文分词搜索、MathJax 数学公式、自适应 Mermaid 流程图与浏览器本地进度打卡。

## 内容目录

| 阶段 | 章节 | 涵盖主题 | 核心目标 |
| --- | --- | --- | --- |
| **阶段 0 · 启程与心法** | `01–04` | 导论与学习路线、信息检索与工具善用、高效提问与沟通、选题与心态调节 | 建立科研全局认知，养成独立检索、靠谱沟通与抗压习惯 |
| **阶段 1 · 本地环境与系统基础** | `05–09` | 硬件选配、系统与效率工具、Shell / PS / CMD、Linux 运维、科研网络 | 配顺主力机、终端命令行、WSL2 / Linux 与校内外科研网络 |
| **阶段 2 · 工程协作与远程算力** | `10–16` | VS Code、Python (uv/Conda)、Git / Gitee、SSH、Docker、调试、实验复现 | 讲透核心开发工具、容器算力与可复现实验闭环 |
| **阶段 3 · 文献调研与知识管理** | `17–20` | 学术检索与追踪、论文精读与基线复现、Zotero 7 实战、Obsidian 知识库 | 打通前沿追踪、三遍精读到个人双链知识库闭环 |
| **阶段 4 · 学术写作与成果呈现** | `21–31` | Markdown、Typst、Word、LaTeX、Overleaf、论文写作、统计、Python/Origin/draw.io 绘图、投稿 | 分软件吃透学术写作、统计分析、图表绘制与投稿返修 |
| **阶段 5 · 底层常识与科研素养** | `32–35` | 编码/内存与计算效率、课题拆解与科研日记、开源诚信、个人学术主页 | 补齐计算效率常识，规范推进课题并打造长期学术名片 |

### 配套页面

| 页面 | 路径 | 说明 |
| --- | --- | --- |
| 手册使用指南 | [docs/start.md](docs/start.md) | 按纯萌新、准研究生、转科研开发者、投稿冲刺给出推荐阅读路线 |
| 高频命令速查 | [docs/cheatsheet.md](docs/cheatsheet.md) | Shell/PS/CMD、Linux、Python 环境、Git/Gitee、SSH、Docker/Apptainer、Word 与 LaTeX 速查 |
| 常用术语表 | [docs/glossary.md](docs/glossary.md) | 科研与工程高频术语解释及正文锚点索引 |
| 工具与资源导航 | [docs/resources.md](docs/resources.md) | 精选效率软件、科研工具链与配套开源项目汇总 |
| 关于作者 | [docs/about.md](docs/about.md) | 维护者介绍、交流方式与内容许可说明 |

## 本地运行与部署

需要 Node.js 18 及以上版本（推荐 Node 22）。

```bash
# 安装依赖（国内可加 --registry=https://registry.npmmirror.com）
npm install

# 本地热更新预览，默认 http://localhost:5173
npm run dev

# 构建静态站点到 docs/.vitepress/dist
npm run build

# 预览生产构建结果
npm run preview
```

- **GitHub Pages（默认）**：仓库已配置 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)。在 GitHub 仓库 `Settings → Pages → Source` 选择 `GitHub Actions`，推送到 `main` 分支即自动构建发布。
- **Netlify（可选）**：保留了 [netlify.toml](netlify.toml) 与 [netlify/functions/bilibili.mjs](netlify/functions/bilibili.mjs)，可直接关联仓库部署。

## 项目结构

```text
Research-guide/
├─ docs/
│  ├─ index.md                  首页（Hero、维护者卡片与阶段路线图）
│  ├─ start.md                  使用指南与分人群阅读路线
│  ├─ cheatsheet.md             高频科研命令速查
│  ├─ glossary.md               常用术语表
│  ├─ resources.md              工具与资源导航
│  ├─ about.md                  关于作者
│  ├─ guide/
│  │  ├─ index.md               完整阶段目录与进度统计页
│  │  ├─ <key>.md               6 个阶段共 35 节正文，文件名使用稳定主题标识
│  │  └─ [number].md            数字编号到对应章节地址的自动跳转
│  ├─ public/
│  │  ├─ favicon.svg            站点图标与导航栏 Logo
│  │  ├─ avatar-github.jpg      GitHub 本地内置头像
│  │  └─ avatar-bili.jpg        哔哩哔哩本地内置头像
│  └─ .vitepress/
│     ├─ config.mts             VitePress 站点配置（搜索、导航、MathJax）
│     ├─ guide.ts               阶段与章节目录唯一数据源
│     └─ theme/                 自定义主题样式与 Vue 组件
├─ netlify/                     可选：Netlify B 站信息代理函数
├─ .github/                     Pages 部署、CodeQL 与 Issue / PR 模板
├─ WRITING.md                   写作规范与新增章节模板
├─ package.json
└─ README.md
```

<details>
<summary>查看自定义主题与组件模块</summary>

| 文件 | 职责 |
| --- | --- |
| `docs/.vitepress/guide.ts` | 集中维护 6 个阶段与 35 节目录；侧边栏、首页路线图与上下节导航由此生成 |
| `docs/.vitepress/contributors.ts` | 手册贡献者名单唯一数据源（维护者卡片头像叠放、首页底部与关于页贡献者墙共用） |
| `docs/.vitepress/theme/index.ts` | 主题入口，挂载首页作者卡片、首屏引导、阅读进度条、章节头尾进度与页底许可声明 |
| `docs/.vitepress/theme/style.css` | 暖白浅色模式、纯黑 `#000000` 深色模式及中文长文排版样式 |
| `docs/.vitepress/theme/progress.ts` | 基于浏览器 `localStorage` 的本地打卡状态管理 |
| `docs/.vitepress/theme/components/AuthorCard.vue` | 首页维护者信息卡片（内置本地头像 + 紧凑贡献者头像叠放行） |
| `docs/.vitepress/theme/components/ContributorsWall.vue` | 首页底部与关于页共用的完整贡献者墙（含 PR 共建邀请卡片） |
| `docs/.vitepress/theme/components/HomeScrollCue.vue` | 首页首屏底部的轻量锚点引导，避免路线图被视口底边拦腰截断 |
| `docs/.vitepress/theme/components/GuideGrid.vue` | 分阶段目录卡片、实时关键词筛选与本地完成进度条 |
| `docs/.vitepress/theme/components/GuideMeta.vue` | 章节页顶部阶段面包屑与底部「标记为已完成」按钮 |
| `docs/.vitepress/theme/components/DocLicense.vue` | 所有文档页底部的 CC BY-SA 4.0 许可协议声明栏 |
| `docs/.vitepress/theme/components/ReadingProgress.vue` | 非首页文档顶部的 2px 实时阅读进度条 |
| `docs/.vitepress/theme/components/SiteStats.vue` | 基于 Vercount 的全站访问统计组件（仅在首页页脚展示总访问量与总访客数） |

</details>

## 贡献与反馈

- **内容纠错或主题建议**：欢迎直接提交 [Issue](https://github.com/QTH1225/Research-guide/issues/new/choose)，注明对应章节与具体现象。
- **参与编写或修订**：欢迎 Fork 仓库并提交 Pull Request，写作风格与新增章节方式请先阅读 [WRITING.md](WRITING.md)，提交前确保本地 `npm run build` 无报错。
- **联系作者**：Yana · [GitHub (@QTH1225)](https://github.com/QTH1225) · [哔哩哔哩（铜专浩浩）](https://space.bilibili.com/164624905)

## 许可证

Copyright (C) 2026 QTH1225。

除另有说明外，本站原创文章与文档内容采用 **Creative Commons Attribution-ShareAlike 4.0 International（[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans)）** 许可协议。你可以自由分享、转载或演绎改编，只需满足：

- **署名（BY）**：注明原作者（QTH1225）及本仓库出处，并标明是否做过修改；
- **相同方式共享（SA）**：基于本手册修改或创作的衍生作品须以相同协议分发。

## Star History

如果这份科研入门手册对你有帮助，欢迎点个 Star 支持。

<a href="https://www.star-history.com/?repos=QTH1225%2FResearch-guide&amp;type=date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=QTH1225%2FResearch-guide&amp;type=date&amp;theme=dark">
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=QTH1225%2FResearch-guide&amp;type=date">
    <img src="https://api.star-history.com/chart?repos=QTH1225%2FResearch-guide&amp;type=date" alt="Research-guide 在 GitHub 上的 Star 增长曲线">
  </picture>
</a>
