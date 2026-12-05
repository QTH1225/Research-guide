---
lesson: submission
---

# 论文投稿、审稿与展示

<div class="goal">

走通从定稿自查、匿名投稿、撰写审稿回复信（Rebuttal）到生成高亮修订稿、制作学术海报与口头报告的全流程关键节点。

</div>

## 1. 同行评审与返修全流程

```mermaid
flowchart TD
  SUB["1. 投稿自查与提交（核对双盲匿名）"] --> DESK{"2. 编辑初审 (Desk Check)"}
  DESK -- "不符范围/格式问题" --> REJ1["Desk Reject → 修改转投"]
  DESK -- "送外审" --> REV["3. 同行评审（2-4 位匿名审稿人）"]
  REV --> DEC{"4. 审稿决定"}
  DEC -- "大修 / 小修" --> REB["5. 补实验 + Rebuttal + latexdiff 修订稿"]
  REB --> REV
  DEC -- "拒稿" --> TURN["吸收意见改进后转投"]
  DEC -- "录用 Accept" --> PUB["6. 终稿校样 → 开源代码 + Poster / Oral"]
```

## 2. 投稿前 24 小时自查清单

不要拖到截稿前 10 分钟才第一次生成提交版 PDF，提前一天按下面六项逐条过检：

1. **格式合规**：页数是否超限（区分正文页数与参考文献/附录页数规则）、边距和字体有没有不小心改动官方模板。
2. **双盲匿名化彻底检查**（适用双盲评审会议/期刊）：
   - 删掉作者姓名、单位、邮箱与基金致谢；
   - 把“我们此前的工作 [1]”改为客观第三人称表述；
   - 代码链接换成匿名托管链接，用 `pdfinfo paper.pdf` 检查 PDF 元数据 `Author` 字段是否泄露身份。
3. **图表与引用零失误**：全文搜索 `??`、`[?]`、`TODO`、`FIXME`，核对每张图和每张表在正文中都被至少引用过一次。
4. **数字前后一致**：摘要、引言、实验表格与结论中提到的百分比提升数字完全吻合。
5. **作者顺序与知情确认**：所有共同作者已审阅终稿并确认署名、单位及贡献分工无异议。
6. **跨设备通读 PDF**：在另一台电脑或平板打开最终 PDF，检查字体嵌入与复杂矢量图渲染。

## 3. 冷静撰写 Rebuttal 与自动生成修订对比稿

收到审稿意见后，先放半天平复情绪，把所有意见拆成编号清单，态度专业克制、**结论先行、数据说话、标明修改页码/行号**（见[Rebuttal](/glossary#rebuttal)）：

```markdown
### Response to Reviewer #1

We thank Reviewer #1 for the constructive comments and insightful suggestions.
We have carefully addressed each point below, and all revisions are highlighted
in blue in the revised manuscript.

**Comment 1.1:** *The paper lacks an ablation study on the sensitivity of hyperparameter $\tau$.*

**Response:** Thank you for pointing this out. We conducted a new sensitivity analysis
across $\tau \in \{0.03, 0.05, 0.07, 0.10, 0.20\}$ on Dataset-X (3 random seeds each).
Performance peaks at $\tau = 0.07$ ($81.2 \pm 0.3\%$) and remains stable within
$[0.05, 0.10]$ (variation $< 0.4\%$).

**Revision:** Added Table 4 and Section 4.3 (Page 7, Lines 312–328) in the revised manuscript.
```

返修期刊通常要求同时提交一份**带删除线与新增高亮的对比版 PDF**。如果用 Git 管理 LaTeX 源码，一行 `latexdiff` 命令即可自动生成，完全不用手工逐句标红：

```bash
# 对比旧提交（送审版）与当前修订版，生成 diff.tex 并编译为高亮 PDF
latexdiff-vc --git -r v1_submitted main.tex
latexmk -pdf main-diffv1_submitted.tex

# 或者直接对比本地两个目录的 .tex 文件
latexdiff old_version/main.tex revised_version/main.tex > diff.tex
latexmk -pdf diff.tex
```

## 4. 学术海报（Poster）与口头报告（Oral）

- **Poster 不是把论文缩小贴在 A0 纸上**：观众在海报前平均只停留 1–2 分钟。用清晰的大字号（正文尽量 ≥ 24–28 pt）、充足留白和视觉编号动线，优先放大核心问题图、方法框图与最关键结果对比图，把大段文字精简为短要点。
- **口头报告讲究“讲清动机，留足演练”**：
  - 每页幻灯片只传达一个核心信息，约一分钟一页，留出 10% 缓冲时间避免超时被主持人打断；
  - 提前准备 3–5 个最可能被问到的尖锐问题（如计算开销、极端失败样例、与某竞品方法的本质差异），把支撑图表放在 Backup Slides 里随时调出。

::: details 自查清单
- [ ] 熟悉双盲评审匿名化检查项（正文、引文、代码链接与 PDF 元数据）
- [ ] 知道如何用 `latexdiff` 自动生成带修改高亮的返修对比稿
- [ ] 做汇报前至少完整计时彩排过一遍，并准备了备用问答页
:::

## 延伸资源

- [latexdiff 官方文档](https://ctan.org/pkg/latexdiff)：自动对比两个 `.tex` 版本并生成高亮修订稿。
- [Ten Simple Rules for Writing a Response to Reviewers](https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1005730)：撰写专业克制 Rebuttal 的经典十条法则。
- [How to Give a Great Research Talk](https://www.microsoft.com/en-us/research/academic-program/give-great-research-talk/)：学术会议口头报告与演讲准备指南。
- [Better Scientific Poster](https://osf.io/ef53g/)：现代高可读性学术海报排版思路参考。
