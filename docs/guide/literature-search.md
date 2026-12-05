---
lesson: literature-search
---

# 学术检索与文献追踪

<div class="goal">

面对一个全新研究方向，能在短时间内用“滚雪球法”摸清主线脉络、核心顶会顶刊与代表课题组，并建立低负担的日常前沿追踪机制。

</div>

## 1. 常用学术检索平台分工

| 平台 | 强项 | 典型用法 |
|---|---|---|
| **Google Scholar** | 覆盖学科最全，施引文献（Cited by）统计最直观 | 找高引奠基作、追踪大牛作者主页、一键导出 BibTeX |
| **Semantic Scholar** | 语义检索与引用上下文高亮（看别人究竟怎么评价这篇论文） | 快速判断某篇论文是被肯定还是被挑刺 |
| **arXiv** | 计算机、数学、物理与 AI 领域最新[预印本](/glossary#preprint)集散地 | 按分类（如 `cs.CV`、`cs.LG`）追踪最近一周新论文 |
| **Web of Science / IEEE Xplore / PubMed** | 严格期刊检索与影响因子/分区核验 | 偏传统理工、生医方向系统性文献综述检索 |
| **Connected Papers / Litmaps** | 引文关系可视化图谱 | 输入一篇种子论文，一眼看清同脉络的上下游工作 |

## 2. 快速摸清陌生领域的“滚雪球”四步法

```mermaid
flowchart TD
  S1["1. 找近 2-3 年高质量综述（Survey / Review）<br/>快速建立领域分类地图"] --> S2["2. 锁定 3-5 篇高引奠基经典作<br/>明确问题定义与基准数据集"]
  S2 --> S3A["3a. 向后查 References<br/>理清方法源头"]
  S2 --> S3B["3b. 向前查 Cited by<br/>追踪近两年最新改进"]
  S3A --> S4["4. 圈定代表课题组 + 核心顶会顶刊 + 开源基线"]
  S3B --> S4
```

拿到一个陌生方向关键词时，不要在搜索结果第一页盲目连下 50 篇 PDF，按上面闭环高效检索。下面给出几组可直接改词套用的精准学术检索式：

```text
# 1. Google Scholar：快速锁定高质量综述
allintitle: ("concrete" OR "cementitious") ("energy storage" OR "supercapacitor") (survey OR review)

# 2. Google Scholar：限定特定期刊/会议与作者，剔除无关领域
"physics-informed neural network" source:"Journal of Computational Physics" -medical

# 3. arXiv 高级检索：限定分类 + 标题关键词
cat:cs.LG AND ti:"sparse autoencoder" AND abs:interpretability
```

## 3. 持续追踪前沿而不陷入“收藏焦虑”

- **把浏览和精读彻底分开**：每周固定花 30 分钟刷一次 arXiv RSS、Google Scholar 关键词提醒或领域周报，80% 的论文只看标题和摘要决定跳过，15% 记一句核心思路，只有真正与你课题直接相关的 5% 才放进精读队列。
- **辨别预印本质量**：arXiv 论文未经正式同行评审，优先核查其是否公开源码、是否给出完整消融与多组对照实验，引用前先查是否已有正式会议或期刊录用版本（可用 DBLP 或 [DOI](/glossary#doi) 核对）。
- **用 RSS 自动订阅 arXiv 分类**：在 RSS 阅读器（如 Follow / Inoreader / NetNewsWire）中直接订阅对应分类源即可自动聚合每日更新：

```text
https://rss.arxiv.org/rss/cs.LG          # 机器学习
https://rss.arxiv.org/rss/cs.CV          # 计算机视觉
https://rss.arxiv.org/rss/cond-mat.mtrl-sci  # 材料科学
```

::: details 自查清单
- [ ] 针对自己当前方向，整理出了至少 1 篇近期综述、3 篇经典论文与 3 个代表性期刊/会议名单
- [ ] 会组合 `allintitle:`、`OR`、`-排除词` 与时间区间精准缩小检索范围
- [ ] 在 Google Scholar 或 RSS 阅读器中订阅了核心关键词或目标作者的新论文提醒
:::

## 延伸资源

- [Google Scholar](https://scholar.google.com/) / [Semantic Scholar](https://www.semanticscholar.org/)：综合查引用链、综述与学者主页的首选入口。
- [Connected Papers](https://www.connectedpapers.com/)：可视化查看相关论文脉络与奠基文献。
- [DBLP](https://dblp.org/)：计算机领域最规范的正式会议期刊 BibTeX 来源。
- [arXiv](https://arxiv.org/) / [Hugging Face Papers](https://huggingface.co/papers)：每日前沿预印本追踪入口。
