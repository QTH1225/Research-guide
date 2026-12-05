---
lesson: markdown
---

# Markdown 写作完全指南

<div class="goal">

把科研日常最高频的纯文本语言 Markdown 一次讲透：从核心语法、数学公式、表格与流程图，到图片相对路径管理、顺手编辑器选择及用 Pandoc 一键转 Word / PDF。

</div>

## 1. 为什么科研人员每天都在写 Markdown

科研里的实验记录、组会周报、GitHub `README.md`、Obsidian 论文笔记、技术博客甚至 AI 提示词，底层几乎全是 **Markdown（`.md`）**。它的核心价值在于“**内容与样式分离 + 单一纯文本数据源**”——天然支持 Git 逐行对比，并且能通过转换工具分发成任意交付格式：

```mermaid
flowchart LR
  MD["单一源稿<br/>draft.md（纯文本）"] --> P["Pandoc / 静态站点<br/>一键渲染转换"]
  P --> W["Word (.docx)<br/>发导师批注修订"]
  P --> H["Web 文档 / 博客<br/>VitePress · Quartz"]
  P --> S["幻灯片 / PDF<br/>Marp · Slidev"]
```

## 2. 十分钟吃透科研高频核心语法

Markdown 常用语法其实不超过十种，重点掌握下面这份可直接套用的科研片段：

````markdown [research_note.md]
# 一级标题（整篇文档通常只放一个）

## 二级标题 · 实验背景

正文里直接写 **加粗强调**、*斜体*、~~删除线~~ 以及行内代码 `batch_size=32`。
需要引用外部资料时，用 [链接文字](https://arxiv.org/) 或脚注[^1]。

- 无序列表项 A
- 无序列表项 B
  - 缩进两个空格变子列表

1. 有序步骤一
2. 有序步骤二

- [x] 已完成的数据预处理
- [ ] 待跑的消融实验

> 引用区块：适合放论文核心结论、导师评语或关键假设。

```python
# 代码块务必在三个反引号后标明语言，获得语法高亮
def metric(y_true, y_pred):
    return (y_true == y_pred).mean()
```

[^1]: 这是脚注具体说明，会自动汇总到文档底部。
````

### 2.1 科研表格与对齐方式

用短横线和冒号控制左对齐（`:---`）、居中（`:---:`）与右对齐（`---:`，数字列推荐右对齐方便比较位数）：

```markdown
| 模型名称 | 参数量 (M) | 验证集精度 (%) | 推理耗时 (ms) |
| :--- | ---: | ---: | ---: |
| Baseline | 25.6 | 78.4 | 14.2 |
| **Ours** | **21.8** | **81.2** | **11.5** |
```

### 2.2 数学公式与纯文本流程图（Mermaid）

现代科研编辑器（VS Code、Obsidian、Typora、GitHub、VitePress）均原生支持 **LaTeX 数学公式**和 **Mermaid 流程图**：

- **行内公式**：用单美元符 `$...$` 包裹，例如 `$\mathcal{L} = \mathcal{L}_{\text{ce}} + \lambda \|\theta\|_2^2$` 渲染为 $\mathcal{L} = \mathcal{L}_{\text{ce}} + \lambda \|\theta\|_2^2$；
- **独立居中公式**：用双美元符 `$$` 独占首尾两行：
  ```markdown
  $$
  \mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
  $$
  ```
- **Mermaid 流程图**：在代码围栏后写 `mermaid`，直接用文本描述架构和流程，改节点文字只需改一行字、无需重新拖框对齐。

## 3. 科研 Markdown 避坑三条铁律

1. **图片一律用同级相对路径，绝不写绝对路径**：把配图放进文档旁的 `assets/` 目录，写 `![收敛曲线](./assets/loss_curve.png)`。千万不要粘 `C:\Users\xxx\Desktop\图1.png`，否则发给合作者或推上 GitHub 全是裂图。
2. **中英文与标点留出呼吸感**：中文与英文单词、数字之间留一个半角空格（如 `使用 Python 3.11 训练 50 轮`），在 CommonMark 中尽量不要把中文标点紧贴 `**` 内外边缘（例如写 `打开「**文件**」` 而不是 `打开**「文件」**`，避免某些解析器渲染出原始星号）。
3. **标题严格按层级递增**：`#` → `##` → `###` 逐级向下，不要为了字号好看跳过 `##` 直接写 `####`，否则自动生成的大纲目录会错乱。

## 4. 主力 Markdown 编辑器怎么选

| 工具 | 特点 | 推荐人群 |
| --- | --- | --- |
| **VS Code** + `Markdown All in One` | 免费开源，边写边用 `Ctrl+K V` 分屏预览，天然配合 Git 与代码仓库 | 每天在 VS Code 里写代码与 `README.md` 的理工科同学 |
| **Obsidian** | 免费本地双链知识库，支持所见即所得实时预览、属性与白板（见[第 20 节](/guide/obsidian)） | 长期沉淀论文精读笔记、概念卡片与课题日记 |
| **Typora** | 极简纯所见即所得体验、导出 PDF/Word 顺滑（买断制收费软件） | 喜欢沉浸式单文件文档写作、不折腾配置的同学 |

## 5. 搭配 Pandoc：一键转 Word 与参考文献渲染

导师或学院常常要求提交 `.docx` 格式的周报、初稿或技术文档。不必手动把 Markdown 一段段复制进 Word 调格式——安装免费开源的 **Pandoc**，一条命令即可精准转换，甚至还能自动解析 Zotero 导出的 `.bib` 参考文献：

```bash
# 1. 基础转换：Markdown → Word (.docx)
pandoc weekly_report.md -o weekly_report.docx

# 2. 带自动参考文献渲染（正文里写 [@vaswani2017attention] 即可！）
pandoc draft.md -o draft.docx \
  --citeproc \
  --bibliography=references.bib \
  --csl=ieee.csl

# 3. 套用学校/课题组的 Word 样式模板（标题字号、正文字体、页边距自动对齐）
pandoc draft.md -o draft.docx --reference-doc=lab_template.docx
```

::: tip 什么时候该从 Markdown 切换到 Typst / Word / LaTeX？
- **日常笔记、周报、开源 README、个人网站**：首选 **Markdown**；
- **需要精致版面、页眉页脚、图表自动编号的报告与简历**：看下一节 [Typst 现代排版上手](/guide/typst)；
- **学校指定 Word 模板或中文审阅返稿**：看 [第 23 节 Word 科研长文档排版](/guide/word)；
- **学术期刊/会议正式投稿**：看 [第 24 节 LaTeX](/guide/latex) 与 [第 25 节 Overleaf](/guide/overleaf)。
:::

::: details 自查清单
- [ ] 我能不查手册写出标题、任务列表、对齐表格、带语言标注代码块与 LaTeX 数学公式
- [ ] 我的 Markdown 文档配图统一存放在相对路径 `assets/` 下，换一台电脑或上传 Git 不会裂图
- [ ] 我已实际跑通至少一次 `pandoc` 将 `.md` 转换为 `.docx`（或套用 `--reference-doc`）
:::

## 延伸资源

- [CommonMark 交互式教程](https://commonmark.org/help/tutorial/)：10 分钟边练边掌握全部标准语法。
- [Pandoc 官方手册](https://pandoc.org/MANUAL.html)：Markdown 转 Word/PDF 与 `--citeproc` 参考文献转换权威文档。
- [GitHub Flavored Markdown 规范](https://docs.github.com/zh/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)：表格、任务列表与开源文档常用扩展写法。
- [Mermaid Live Editor](https://mermaid.live/)：在线实时编辑并导出矢量流程图。
