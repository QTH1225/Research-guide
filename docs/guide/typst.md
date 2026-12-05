---
lesson: typst
---

# Typst 现代排版上手

<div class="goal">

把新一代排版引擎 Typst 的安装预览、三大语法模式、中文排版规则、图表公式交叉引用、参考文献与社区模板一次讲透，用十分之一的精力排出媲美 LaTeX 的精致 PDF。

</div>

## 1. 为什么科研新人值得尽早认识 Typst

[LaTeX](/guide/latex) 是学术界不可撼动的投稿标准，但它的安装体积动辄数 GB、编译一次要等十几秒、报错信息晦涩难懂。**Typst** 是基于 Rust 开发的现代排版语言，专门解决传统排版的痛点：

- **毫秒级实时预览**：每敲一个字母，右侧 PDF 几乎无延迟同步刷新，所见即所得；
- **语法直觉像 Markdown**：没有满屏反斜杠和 `\begin{...}\end{...}` 嵌套地狱，半小时就能写出规范的课程报告、组会讲义、开题汇报与学术简历；
- **零宏包冲突**：自带清晰的排版脚本语言与官方包生态 `@preview/...`，单文件二进制仅几十 MB，跨平台开箱即用。

## 2. 安装与最佳编辑环境（VS Code + Tinymist）

有两种零门槛上手方式，推荐本地配好 **VS Code + Tinymist Typst**：

1. **浏览器免安装尝鲜**：打开官方云端编辑器 [typst.app](https://typst.app/)，类似 Overleaf，支持实时协作和内置中文/英文字体。
2. **本地极速工作流（强烈推荐）**：
   - 在 VS Code 扩展商店搜索安装 **`Tinymist Typst`**（内置 Typst 编译器、代码补全、语法检查与实时侧栏预览，连单独装 CLI 都省了）；
   - 打开任意 `.typ` 文件后，按 `Ctrl + K V`（或点右上角预览图标）即可分屏实时看渲染效果，点击预览中的任意文字还能双向跳回源码对应行；
   - 若需在终端脚本里批量编译 PDF，也可顺手安装命令行版 `typst`（macOS 用 `brew install typst`，Windows 用 `winget install Typst.Typst`）：
     ```bash
     typst compile report.typ        # 单次导出 report.pdf
     typst watch report.typ          # 监听保存并自动毫秒级增量编译
     ```

## 3. 吃透 Typst 的三大语法模式

理解 Typst 只需要分清三种模式之间的切换——一切语法立刻豁然开朗：

```mermaid
flowchart LR
  M["标记模式 (默认)<br/>= 标题 · *加粗* · 列表"] --> MATH["数学模式 ($...$)<br/>1/N sum_(i=1)^N x_i"]
  M --> CODE["脚本模式 (# 前缀)<br/>#set · #show · #figure"]
```

| 模式 | 进入方式 | 典型写法与说明 |
| --- | --- | --- |
| **标记模式（Markup）** | 默认正文区，或函数内的 `[...]` 内容块 | `= 一级标题`、`== 二级标题`、`*加粗*`、`_斜体_`、`- 无序列表`、`+ 有序列表` |
| **数学模式（Math）** | 行内 `$a + b$`；独立居中公式在 `$` 内侧加空格 `$ a + b $` | 无需反斜杠写希腊字母与算子：`alpha`、`sum_(i=1)^n`、`1/2` 自动变分式、`cal(L)` 表花体 |
| **脚本模式（Code）** | 在正文前加 `#` 号 | `#set` 改全局样式、`#show` 自定义替换规则、`#let` 定义变量/复用函数、`#figure(...)` 插图表 |

::: warning 新手最容易踩的 2 个 Typst 语法小坑
1. **加粗与斜体符号和 Markdown 相反**：Typst 里 `*单星号*` 是加粗、`_下划线_` 是斜体（不要像 Markdown 那样敲两个星号）。
2. **行内公式 vs 块级公式靠空格区分**：`$x^2 + y^2 = r^2$` 是行内公式；`$ x^2 + y^2 = r^2 $`（美元符内侧至少各留一个空格或换行）才是居中独立公式！
:::

## 4. 一份可直接编译的中文科研周报 / 报告模板

把下面这段完整代码存为 `report.typ`，在 VS Code（Tinymist）或 `typst.app` 里即可直接编译出带页码、中文宋体/Times 混排、公式和学术三线表的规范 PDF：

```typst [report.typ]
// 1. 全局页面、字体、段落与标题编号设置
#set page(paper: "a4", margin: (x: 2.2cm, y: 2.2cm), numbering: "1 / 1")
#set text(font: ("Times New Roman", "Noto Serif CJK SC", "SimSun"), size: 10.5pt, lang: "zh")
#set par(leading: 0.85em, first-line-indent: 2em, justify: true)
#set heading(numbering: "1.1 ")
#set math.equation(numbering: "(1)")

// 标题居中展示
#align(center)[
  #text(size: 16pt, weight: "bold")[科研实验阶段总结报告] \
  #v(4pt)
  #text(size: 10pt, fill: luma(90))[作者：Yana · 2026 年 12 月]
]
#v(10pt)

= 实验目标与损失函数

本阶段评估正则化权重 $lambda in {0.01, 0.1}$ 对模型泛化性能的影响。优化目标定义见 @eq-loss：

$ cal(L)(theta) = 1/N sum_(i=1)^N ell(f_theta(x_i), y_i) + lambda ||theta||_2^2 $ <eq-loss>

= 对比实验结果

不同配置下的验证集指标汇总如 @tab-res 所示（三线表风格，禁用竖线）：

#figure(
  table(
    columns: (auto, 1fr, 1fr, 1fr),
    align: (left, right, right, right),
    stroke: none,
    table.hline(stroke: 1.2pt),
    table.header([*方法*], [*正则权重*], [*验证集精度 (%)*], [*训练耗时 (min)*]),
    table.hline(stroke: 0.6pt),
    [Baseline], [$0$], [78.4 ± 0.4], [42],
    [*Ours*], [*$0.01$*], [*81.2 ± 0.3*], [*43*],
    table.hline(stroke: 1.2pt),
  ),
  caption: [不同正则权重在验证集上的 5 种子均值与标准差],
) <tab-res>
```

## 5. 插图、交叉引用与原生 BibTeX 文献

Typst 原生支持 Zotero 导出的 `references.bib`（见[第 19 节 Zotero](/guide/zotero)），**无需像 LaTeX 那样运行多遍 `bibtex` / `latexmk`**，一步到位自动完成编号与引用排序：

```typst
// 1. 插入矢量图并贴上标签 <fig-curve>
#figure(
  image("figures/convergence.svg", width: 82%),
  caption: [训练集与验证集收敛曲线对比],
) <fig-curve>

// 2. 正文统一用 @标签名 交叉引用图、表、公式或 BibTeX 文献
从 @fig-curve 可以看出，结合 @vaswani2017attention 的注意力机制后，
在 @eq-loss 约束下收敛步数缩短了约 30%。

// 3. 文末一键生成参考文献（内置 ieee / apa / gb-7714-2015-numeric 等国标样式！）
#bibliography("references.bib", title: "参考文献", style: "gb-7714-2015-numeric")
```

::: tip 中文科研人的大福利：原生支持 GB/T 7714 国标
只需要在 `#bibliography(..., style: "gb-7714-2015-numeric")` 写上这一行，无需折腾任何第三方宏包，直接输出符合中国国家标准的顺序编码制参考文献列表！
:::

## 6. 善用官方生态包 `@preview/...`

Typst 官方包市场 [Typst Universe](https://typst.app/universe/) 提供了丰富的现成模板与扩展，在文档顶部写一行 `#import` 即可自动下载生效，无需手动配置环境：

- **学术幻灯片**：`touying`（类似 LaTeX Beamer，但写起来快得多，适合组会与答辩 PPT）；
- **中文学位论文 / 通用中文模板**：`modern-nju-thesis`、`cuti`（中文伪粗体辅助，解决部分宋体无粗体字重问题）；
- **学术简历 CV**：`modern-cv`、`brilliant-cv`（配合[第 35 节学术名片](/guide/academic-homepage)快速排出锐利矢量英文/中文 CV）；
- **三线表与算法伪代码**：`lovelace`（算法框）、`cetz`（类似 TikZ 的矢量绘图库）。

::: details 自查清单
- [ ] 已在 VS Code 中安装 `Tinymist Typst`（或在 `typst.app` 中）成功实时预览过一份 `.typ` 文档
- [ ] 清楚 Typst 标记模式、数学模式（行内 vs 加空格居中）与 `#` 脚本模式的区别
- [ ] 会用 `#set` 配置中英文字体、页边距，用 `<label>` + `@label` 引用图表与公式
- [ ] 测试过 `#bibliography("references.bib", style: "gb-7714-2015-numeric")` 一键生成参考文献
:::

## 延伸资源

- [Typst 官方互动教程](https://typst.app/docs/tutorial/)：从基础语法到自定义模板的官方入门指南。
- [Typst 中文社区教程（小蓝书）](https://typst-doc-cn.github.io/tutorial/)：中文排版、字体设置与学位论文实战百科。
- [Typst Universe](https://typst.app/universe/)：官方包与模板市场（简历、幻灯片、高校模板）。
- [Typst LaTeX 迁移对照表](https://typst.app/docs/guides/guide-for-latex-users/)：LaTeX 用户快速上手的语法速查。
