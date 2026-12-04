---
lesson: markdown-typst
---

# Markdown 与 Typst

<div class="goal">

掌握纯文本标记语言在科研笔记、周报、技术文档中的规范用法，并学会用现代排版引擎 Typst 和 Pandoc 实现多格式高效复用。

</div>

## 1. 纯文本单一数据源与多格式分发

相比 Word 这种二进制文档，纯文本标记语言（Markdown、Typst、LaTeX）天然适配 Git 对比与自动化转换，一份源稿即可衍生多种交付物：

```mermaid
flowchart TD
  MD["Markdown (.md) · 笔记 / 周报 / README"] --> P["Pandoc / 静态站点引擎"]
  P --> DOCX["Word (.docx) · 交付修订"]
  P --> HTML["VitePress / Quartz · 在线手册"]
  TYP["Typst (.typ) · 报告 / 简历 / 讲义"] -- "毫秒级编译" --> PDF["印刷级 PDF"]
```

## 2. Markdown 科研写作实用规范

日常实验记录、周报、开源项目 `README.md` 和知识库笔记首选 Markdown，写规范只需注意几个高频细节：

- **善用数学公式与代码块**：行内公式用 `$...$`（如 $\mathcal{L} = \mathcal{L}_{\text{ce}} + \lambda \|\theta\|_2^2$），独立块公式用 `$$...$$`；代码块务必标明语言（`bash`、`python`、`yaml`）以获得语法高亮。
- **图片使用相对路径管理**：把图片统一放在文档同级的 `assets/` 子目录下，写相对路径 `./assets/curve.png`，避免粘贴本地绝对路径导致别人打开全是裂图。
- **保持中英文排版清爽**：中文与英文、数字之间留一个半角空格；避免过度堆砌加粗和 Emoji。

## 3. Typst：值得尽早认识的现代排版利器

如果说 LaTeX 是学术投稿不可替代的行业老标准，那么 **Typst** 就是为日常技术报告、课程大作业、实验总结和组会讲义而生的现代替代品（编译速度毫秒级、语法直觉清爽、零宏包地狱）。

下面是一份可直接复制到 [typst.app](https://typst.app/) 或本地 VS Code（配合 `Tinymist Typst` 插件）编译的中文科研周报极简模板：

```typst
#set page(paper: "a4", margin: (x: 2.2cm, y: 2.2cm))
#set text(font: ("Times New Roman", "Noto Serif CJK SC"), size: 10.5pt)
#set par(leading: 0.8em, justify: true)

= 科研周报（2026 年第 48 周）

== 1. 本周实验目标
对比正则系数 $lambda in {0.01, 0.1}$ 对模型收敛速度的影响，目标函数定义如下：

$ cal(L)(theta) = 1/N sum_(i=1)^N ell(f_theta(x_i), y_i) + lambda ||theta||_2^2 $

== 2. 实验结果汇总
#figure(
  table(
    columns: (auto, 1fr, 1fr),
    stroke: (x: none, y: 0.5pt),
    [*配置*], [*验证集精度 (%)*], [*训练耗时 (min)*],
    [Baseline ($lambda = 0$)], [78.4], [42],
    [Ours ($lambda = 0.01$)], [*80.1*], [43],
  ),
  caption: [不同正则权重下的基线对比结果],
)
```

本地命令行编译与实时监听：

```bash
typst compile report.typ             # 单次编译为 report.pdf
typst watch report.typ               # 保存文件后自动增量重编译
```

### Typst 交叉引用与参考文献（同样原生支持 `.bib`）

Typst 可以直接复用 Zotero 导出的 `references.bib`，语法比 LaTeX 简洁得多，且不需要像 `latexmk` 那样多次手动跑编译：

```typst
// 给图表或公式打标签 <fig-loss>，正文中直接用 @fig-loss 自动引用编号
#figure(image("figures/loss.svg", width: 80%), caption: [收敛曲线]) <fig-loss>

如 @fig-loss 所示，对比 @vaswani2017attention 提出的结构，本方案显存占用显著降低。

#bibliography("references.bib", style: "ieee")
```

## 4. Pandoc 快速格式转换

当你需要把写好的 Markdown 草稿交给习惯用 Word 批注的导师或合作者时，用 `pandoc` 一条命令即可完成转换（还能顺带把 BibTeX 引用渲染出来）：

```bash
# 将 Markdown 转为 Word，并按指定 CSL 样式渲染参考文献
pandoc draft.md -o draft.docx --citeproc --bibliography=references.bib

# 若有单位要求的排版格式，可指定一份样式参考 Word 模板
pandoc draft.md -o draft.docx --reference-doc=template.docx
```

## 5. Markdown / Typst / Word / LaTeX 怎么分工

| 场景 | 首选工具 | 原因 |
|---|---|---|
| 笔记、实验日志、项目文档、个人博客 | **Markdown** | 生态最广、轻量、Git 与 AI 协作最友好 |
| 课程报告、组会文档、简历、非指定模板技术报告 | **Typst** | 排版精致、实时预览、学习曲线远低于 LaTeX |
| 毕业论文（学校给 Word 模板）、基金申报书、中文合作稿 | **Word**（[第 19 节](/guide/word)） | 尊重既有审批与修订工作流，配齐样式与 WordGit 同样高效 |
| 国际会议/期刊论文投稿、学位论文（学校给 TeX 模板） | **LaTeX**（[第 20 节](/guide/latex)） | 出版机构官方模板标准，公式与交叉引用最稳固 |

::: details 自查清单
- [ ] 能规范写出包含表格、带语言标识代码块、相对路径图片与数学公式的 Markdown 文档
- [ ] 尝试编译过一份极简 Typst 文档，了解 `#bibliography` 与 `@label` 交叉引用写法
- [ ] 用 `pandoc` 测试过至少一次 Markdown 转 `.docx` 文档转换
:::

## 延伸资源

- [Typst 官方教程](https://typst.app/docs/tutorial/)
- [Pandoc（通用文档格式转换工具）](https://pandoc.org/)
