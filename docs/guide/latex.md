---
lesson: latex
---

# LaTeX 学术论文写作

<div class="goal">

配好顺手的 LaTeX 编译环境，看懂多遍编译机制，掌握模块化目录、三线表、多子图排版与 Snippets 速记技巧，做到拿到任意官方模板都能从容开工。

</div>

## 1. 为什么编译一次经常出现 `[?]`：看懂多遍编译流程

LaTeX 的交叉引用（`\ref`）和参考文献（`\cite`）需要借助中间文件多次扫描才能稳定页码与编号。日常不要手敲四遍命令，直接交给 `latexmk` 自动编排即可：

```mermaid
flowchart TD
  subgraph SRC["一、输入源文件与首遍扫描"]
    direction LR
    TEX["main.tex + sections"] --> P1["1. 首遍编译<br/>生成 .aux 索引"]
    BIB["references.bib"] --> P2["2. BibTeX / Biber<br/>解析生成 .bbl"]
    P1 --> P2
  end
  subgraph OUT["二、稳定编号与输出"]
    direction LR
    P3["3. 二遍/三遍重编译<br/>回填引用与页码"] --> PDF["最终成品<br/>main.pdf"]
  end
  SRC --> OUT
```

- **在线 vs 本地**：新手起步或跨校合写用 **Overleaf** 零配置；写长篇学位论文或大项目推荐本地 **TeX Live + VS Code `LaTeX Workshop`**（离线秒编、天然适配 Git）。
- **引擎选型**：纯英文会议/期刊投稿默认 **`pdfLaTeX`**（`latexmk -pdf main.tex`）；含中文论文首选 **`XeLaTeX`**（`latexmk -xelatex main.tex` 搭配 `ctex`）。

## 2. 论文结构的模块化拆分

不要把整篇 15 页论文全堆进一个 `main.tex` 里。利用 `\input{}` 按章节拆文件，多人协作写不同章节时几乎零冲突：

```text
paper/
├─ main.tex              # 导言区、标题作者与章节总控
├─ macros.tex            # 统一维护常用数学符号宏（改一个符号全局生效）
├─ references.bib        # 由 Zotero 自动维护的参考文献库
├─ figures/              # 所有矢量图（PDF）与 300+ DPI 位图
└─ sections/
   ├─ 01_intro.tex
   ├─ 02_related.tex
   ├─ 03_method.tex
   └─ 04_experiments.tex
```

```latex
% main.tex 核心结构示例
\documentclass[10pt,twocolumn]{article}
\usepackage{amsmath,amssymb,graphicx,booktabs,subcaption,hyperref}
\input{macros}

\begin{document}
\input{sections/01_intro}
\input{sections/02_related}
\input{sections/03_method}
\input{sections/04_experiments}

\bibliographystyle{IEEEtran}
\bibliography{references}
\end{document}
```

## 3. 论文高频排版模板：三线表与并排子图

1. **学术三线表（`booktabs`）**：去掉竖线，用 `\toprule`、`\midrule`、`\bottomrule` 保持清爽，所有编号用 `\label` + `\ref` 自动引用：

```latex
\begin{table}[t]
  \centering
  \caption{不同基线方法在测试集上的对比结果（加粗为最优，下划线为次优）。}
  \label{tab:main_results}
  \begin{tabular}{lcc}
    \toprule
    Method & Top-1 Acc (\%) $\uparrow$ & Params (M) $\downarrow$ \\
    \midrule
    Baseline & 78.4 & 25.6 \\
    Method B & \underline{80.1} & 24.0 \\
    Ours     & \textbf{81.2} & \textbf{21.3} \\
    \bottomrule
  \end{tabular}
\end{table}
```

2. **双栏跨栏并排子图（`figure*` + `subcaption`）**：

```latex
\begin{figure*}[t]
  \centering
  \begin{subfigure}[b]{0.48\textwidth}
    \centering
    \includegraphics[width=\linewidth]{figures/loss_curve.pdf}
    \caption{不同学习率下的收敛曲线}
    \label{fig:ablation_loss}
  \end{subfigure}
  \hfill
  \begin{subfigure}[b]{0.48\textwidth}
    \centering
    \includegraphics[width=\linewidth]{figures/efficiency.pdf}
    \caption{精度与推理耗时帕累托前沿}
    \label{fig:ablation_pareto}
  \end{subfigure}
  \caption{模型消融与效率对比（详细分析见第~\ref{sec:exp} 节）。}
  \label{fig:ablation_all}
\end{figure*}
```

## 4. 用 Snippets 让 LaTeX 公式输入提速数倍

很多新人被 LaTeX 劝退，是因为手敲 `\frac{\partial \sigma}{\partial x}` 这类冗长反斜杠命令实在太慢。借助代码片段（Snippets）——无论是 VS Code 内置 Snippets，还是 Obsidian 的 `obsidian-latex-suite` 插件（受 Gilles Castel 速记方案启发）——都可以把高频公式压缩成 2–3 个键位自动展开：

| 输入触发词 | 自动展开结果 | 使用场景 |
|---|---|---|
| `mk` / `dm` | `$...$` / `$$...$$` | 快速开关行内与独立公式环境 |
| `beg` | `\begin{$0}...\end{$0}` | 同步补全并编辑环境首尾名称 |
| `//` | `\frac{$0}{$1}` | 秒打分式，按 `Tab` 在分子分母间跳转 |
| `sr` / `cb` / `rd` | `^{2}` / `^{3}` / `^{$0}` | 高频上标与任意次幂 |
| `aa`、`bb`、`@s`、`@l` | `\alpha`、`\beta`、`\sigma`、`\lambda` | 希腊字母速打，减少反斜杠输入 |
| `!=`、`>=`、`<=`、`->`、`ooo` | `\neq`、`\geq`、`\leq`、`\to`、`\infty` | 运算符与箭头自动替换 |

在 Obsidian `obsidian-latex-suite` 中，最小可用起步配置长这样：

```js
[
  { trigger: "mk", replacement: "$$0$", options: "tA" },
  { trigger: "dm", replacement: "$$\n$0\n$$", options: "tAw" },
  { trigger: "beg", replacement: "\\begin{$0}\n$1\n\\end{$0}", options: "mA" },
  { trigger: "//", replacement: "\\frac{$0}{$1}$2", options: "mA" },
  { trigger: "sr", replacement: "^{2}", options: "mA" },
  { trigger: "aa", replacement: "\\alpha", options: "mA" },
  { trigger: "@s", replacement: "\\sigma", options: "mA" },
]
```

> [!TIP]
> 初期不必一次性背完几百条规则，先只启用 `mk`、`dm`、`//`、`sr`、`beg` 和最常用的 5 个希腊字母，用顺手后再按自己学科常用符号慢慢追加。

## 5. 高频报错速排

| 报错现象 | 常见原因 | 处理方式 |
|---|---|---|
| `Undefined control sequence` | 命令拼错，或忘了 `\usepackage{...}` 引入宏包 | 检查拼写与导言区宏包 |
| `Missing $ inserted` | 在普通文本里写了未转义的 `_`、`^` 或数学符号 | 下划线写 `\_`，或放进 `$...$` 数学模式 |
| 引用显示为 `[?]` | 还没运行 BibTeX，或 `.bib` 中 Citekey 拼错 | 改用 `latexmk` 编译并核对 `\cite{}` 键名 |
| 删掉某包后仍报旧错 | 残留的 `.aux` / `.bbl` 辅助文件干扰 | 运行 `latexmk -C` 清理缓存后重新编译 |

::: details 自查清单
- [ ] 已能独立跑通一份完整官方会议/期刊模板，并把正文拆分成 `sections/` 多文件结构
- [ ] 论文中的公式、图表、章节全部使用 `\label` 与 `\ref` / `\eqref` 自动引用
- [ ] 学会用 `booktabs` 宏包绘制规范的三线表，并会用 `subcaption` 排并排子图
:::

## 延伸资源

- [一份（不太）简短的 LaTeX2e 介绍（lshort-zh-cn）](https://github.com/CTeX-org/lshort-zh-cn)：最权威扎实的中文 LaTeX 系统教材。
- [Detexify](https://detexify.kirelabs.org/classify.html)：手绘数学符号反查 LaTeX 命令与宏包。
- [Tables Generator](https://www.tablesgenerator.com/)：可视化生成规范的 LaTeX 三线表代码。
- [LaTeX-in-ICM-MCM](https://github.com/QTH1225/LaTeX-in-ICM-MCM)：多文件拆分与自定义宏的论文模板工程示例。
