---
lesson: overleaf
---

# Overleaf 在线协同写作

<div class="goal">

讲透科研界最普及的在线 LaTeX 协作平台 Overleaf：从模板导入、中文编译设置、多人审阅批注，到免费版防编译超时优化与本地/Git 备份策略。

</div>

## 1. Overleaf 与本地 LaTeX 怎么分工

[第 24 节](/guide/latex) 介绍了本地 TeX Live + VS Code 的编译方式。但在真实科研里，一篇论文通常有 3–6 位共同作者（一作、合作者、导师），如果互相发 `.zip` 压缩包合并修改很快就会灾难失控。**Overleaf** 就是专为多人实时同步写 LaTeX 而生的云端编辑器：

| 对比维度 | **Overleaf（云端）** | **本地 VS Code + TeX Live** |
| --- | --- | --- |
| **上手门槛** | **零配置**，打开浏览器即编译 | 需本地安装数 GB 的 TeX Live 发行版 |
| **多人协作** | 实时同屏编辑、审阅修订（Track Changes）、行内批注 | 依赖 Git 分支与 PR，对不熟 Git 的导师不够友好 |
| **速度与限制** | 免费版有单次编译时长限制、高并发截稿期偶尔拥堵 | 本地算力无超时限制、离线可写、快捷键与 AI 补全更顺手 |
| **最佳实践** | **合作投稿、导师改稿、跨校合著首选** | **长篇学位论文、截稿前离线兜底、大图表本地精调** |

## 2. 新建项目与导入期刊 / 顶会模板

不要在 Overleaf 里从零手敲期刊格式，直接用官方模板开局：

1. **方式一：从 Overleaf Gallery 搜索**：点击 `New Project → View All Templates`，直接搜 `IEEE`、`ACM`、`Springer Nature`、`Elsevier` 或顶会名（如 `NeurIPS`、`CVPR`、`ICML`）一键 `Open as Template`。
2. **方式二：上传官网压缩包（最稳妥！）**：部分期刊在 Gallery 里的模板不是最新版。建议去期刊官网 `Author Guidelines` 下载官方 `.zip` 模板包，在 Overleaf 点 **`New Project → Upload Project`** 直接拖入 `.zip` 即可完整还原目录结构。

::: tip 写中文论文第一步：立刻切换编译器！
Overleaf 新建项目默认编译器是 `pdfLaTeX`，**无法直接编译中文**（会报字体或 UTF-8 错）。写中文毕业论文或中文期刊前，务必点左上角 **`Menu → Compiler → XeLaTeX`**，并在导言区引入 `\usepackage{ctex}`。
:::

## 3. 多人协同必备的三个核心功能

Overleaf 相比互相发文件最大的价值，在于界面顶部与右侧内置的三件协作利器：

```mermaid
flowchart LR
  ED["1. 协作编辑<br/>Share 链接分权限"] --> REV["2. 修订与批注<br/>Review 追踪改痕 + Comment"]
  REV --> HIS["3. 历史版本快照<br/>History 随时对比回滚"]
```

- **权限分享（Share）**：发给共同作者给 **Can Edit**（可编辑），发给只提意见或旁观的老师/同学给 **Can View**（只读），避免误删源码。
- **审阅修订（Review 面板）**：写完初稿请导师修改前，提醒对方打开顶部的 **Review → Track Changes**（类似 Word 修订模式），或者选中一段话点击 **Add Comment** 发起讨论；逐条修改完后点 `Accept` / `Resolve` 消项，绝不漏改任何一条意见。
- **善用文件拆分减少冲突**：把 `sections/01_intro.tex`、`02_method.tex`、`03_exp.tex` 拆成独立子文件，主文件只用 `\input{sections/02_method}` 引入，这样两位作者同时改“方法”和“实验”完全不会互相打架。

## 4. 免费版防编译超时与提速四板斧

写到四五十页、插入十几张高精度科研图后，Overleaf 免费账号经常弹出红色 **`Compile timeout`**。按下面四招瘦身，编译速度常能提升 3–5 倍：

1. **草稿写作期开启 Fast [draft] 模式**：点编译按钮旁的小下拉箭头 → 把编译模式从 `Normal` 切到 **`Fast [draft]`**（会跳过渲染高分辨率大图，秒出文字排版），定稿导出 PDF 前再切回 `Normal`。
2. **严禁上传几十 MB 的原始位图**：把单张超过 `2–3 MB` 的 PNG / TIFF 显微图先按目标尺寸压到 300 DPI；曲线图和框图一律优先用轻量的矢量 PDF（通常只有几十 KB，清晰度还高得多）。
3. **复杂 TikZ / pgfplots 图先本地预编译成单独 PDF**：不要让 Overleaf 每次改一个错别字都重新算一遍上万个数据点的 `pgfplots` 曲线，直接 `\includegraphics{figures/plot.pdf}` 秒级完成。
4. **随时清掉冗余警告与报错**：Overleaf 在遇到未闭合 `$` 或错误宏包时会尝试强行纠错拖慢编译，看到红色报错先立刻修掉，不要攒几十个红叉继续写。

## 5. 与 Zotero、GitHub 联动及本地防丢备份

永远不要把毕业论文或即将截稿的稿件**只放在云端网页里**——顶会截稿前 2 小时 Overleaf 偶尔会出现排队甚至短暂拥堵，务必建立本地兜底习惯：

- **Zotero 文献同步**：
  - 免费通用做法：在本地用 [Zotero + Better BibTeX](/guide/zotero) 导出清洗后的 `references.bib`，拖进 Overleaf 覆盖更新即可（简单稳定、不挑账号版本）；
  - 付费/高校机构版 Overleaf：可在 `Account Settings` 直接绑定 Zotero 账号，在项目文件栏点 `New File → From Zotero` 一键拉取并点击 `Refresh` 同步。
- **本地与 Git 定期快照备份**：
  - 免费账号：每周或每次大改定稿前，点左上角 **`Menu → Download → Source`** 下载完整 `.zip` 归档，或解压进本地 Git 仓库提交一个带日期/里程碑的 commit（例如 `v1.0-submitted`）；
  - 高校机构订阅 / 付费版：直接在 `Menu → Sync → GitHub`（或 Git URL）绑定私有仓库，实现 Overleaf 与 GitHub 双向 Push/Pull，还能随时在本地用 `latexdiff`（见[第 31 节](/guide/submission)）自动生成返修高亮对比稿。

::: details 自查清单
- [ ] 我知道如何从官方 `.zip` 导入期刊/顶会模板，并在写中文文档时把编译器切到 `XeLaTeX`
- [ ] 我会使用 Overleaf 的 `Review` 批注/修订功能，并通过拆分 `sections/*.tex` 减少多人编辑冲突
- [ ] 我知道遇到免费版编译超时时，如何通过 `Fast [draft]` 模式和压缩大位图来提速
- [ ] 我养成了定期 `Menu → Download → Source` 或同步 Git 的本地备份习惯，绝不把定稿孤注一掷留在网页端
:::

## 延伸资源

- [Overleaf 30 分钟 LaTeX 入门](https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes)：官方图文入门，快速走通写作与编译全流程。
- [Overleaf 中文配置指南（XeLaTeX）](https://www.overleaf.com/learn/latex/Chinese)：中文文档编译器切换与字体设置官方说明。
- [Overleaf 编译超时排查指南](https://www.overleaf.com/learn/how-to/Why_do_I_keep_getting_the_compile_timeout_error_message%3F)：大论文与多插图提速瘦身清单。
- [Overleaf 学术期刊模板库](https://www.overleaf.com/latex/templates/tagged/academic-journal)：检索国际期刊与顶会现成模板。
