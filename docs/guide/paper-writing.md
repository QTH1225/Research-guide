---
lesson: paper-writing
---

# 学术论文结构与英文写作

<div class="goal">

摆脱“会做实验却写不出好论文”的困境，掌握经典 IMRAD 论文结构、高效的自底向上写作顺序、高频中式英语避坑以及合规的 AI 润色边界。

</div>

## 1. 一篇好论文的骨架：IMRAD 漏斗结构

审稿人每天要看大量稿件，他们并不按小说顺序慢慢欣赏，而是习惯在固定位置找固定信息。现代自然科学与工程论文普遍遵循 **IMRAD（Introduction · Methods · Results · And · Discussion）** 沙漏结构——**开头由宽收窄聚焦到你的具体问题，结尾再由具体结果向外延展回领域意义**：

```mermaid
flowchart TD
  subgraph TOP["一、提出问题与方案（由宽到窄）"]
    direction LR
    ABS["Title & Abstract<br/>四句话凝练全篇"] --> INT["Introduction<br/>背景 → 痛点 → 贡献"] --> MET["Method<br/>问题定义与核心机制"]
  end
  subgraph BOT["二、验证与升华（由窄到宽）"]
    direction LR
    EXP["Experiments<br/>主表 · 消融 · 案例"] --> DIS["Discussion / Limitations<br/>边界与失效分析"] --> CON["Conclusion<br/>结论与展望"]
  end
  TOP --> BOT
```

### 逐节核心写法速览

| 章节 | 审稿人最关心的问题 | 写作铁律 |
| --- | --- | --- |
| **Title（标题）** | 这篇论文到底做了一件什么具体的事？ | 精准克制，突出「核心问题 + 核心方法/对象」，避免空泛的 `A Novel Study on...` |
| **Abstract（摘要）** | 值得继续往下读吗？ | **四句黄金结构**：① 背景与痛点 → ② 现有方法的具体缺口 → ③ 本文提出什么方案 → ④ 量化实验结果与核心结论 |
| **Introduction（引言）** | 为什么重要？难在哪？你贡献了什么？ | 采用三段漏斗：先讲大背景，再精准点出前人方法的瓶颈（**不是贬低，而是摆事实**），最后用 3 条项目符号清晰列出 **Contributions**（切忌和结论重复抄一遍） |
| **Related Work（相关工作）** | 作者懂不懂本领域脉络？ | **按技术流派/视角归类综合对比**，并明确指出每一类与本文的差异；切忌写成“A 做了 X。B 做了 Y。C 做了 Z。”的流水账 |
| **Method（方法）** | 逻辑严密吗？别人能复现吗？ | 先放一张总览框架图（见[第 30 节 draw.io](/guide/drawio)）和统一符号表，再由总到分拆模块；每个设计都要解释“**为什么这么设计**”，而不只是堆砌公式 |
| **Experiments（实验）** | 提升真的有效、公平、来自你的模块吗？ | 必须包含：① 公平设置下的主对比表；② **消融实验（Ablation）**验证每个模块各自贡献；③ 参数敏感性或计算效率分析；④ 直观可视化与**失败案例（Failure Cases）** |

## 2. 别从第一句话开始干憋：推荐的写作顺序

新手写第一篇论文最大的卡点，就是对着空白文档的 `1. Introduction` 发呆一整天。更高效的做法是**自底向上（Bottom-Up）写作**：

1. **第一步 · 先落定所有核心图和表（Storyboarding）**：把主结果表、消融表、架构图和关键对比曲线全部画出来排好顺序——其实这时整篇论文的逻辑就已经定型了 70%；
2. **第二步 · 写 Method 与 Experiments**：这两个部分最客观、最靠近你刚做完的代码与实验，顺着图表把公式和数字讲清，最容易快速破冰；
3. **第三步 · 写 Related Work 与 Limitations / Conclusion**：对照实验结果把相关工作和局限性收口；
4. **第四步 · 回头精雕 Introduction、Abstract 和 Title**：等你把全文和实验结论彻底吃透后，再反过来写引言和摘要，前后呼应、严丝合缝，完全不会“开头吹太大、后面实验兜不住”。

## 3. 学术英语高频避坑与时态规范

好的科技英文不是堆砌生僻 GRE 大词，而是追求 **Clear（清晰）、Concise（简洁）、Precise（准确）**。

### 3.1 四条最常用的时态规则

| 写作场景 | 推荐时态 | 例句 |
| --- | --- | --- |
| 公认科学事实、数学定义、本文图表所展示的内容 | **一般现在时** | *Table 1 **shows** that our method reduces latency by 24%.* |
| 描述**本次研究**中具体执行的操作与观测到的单次实验结果 | **一般过去时** | *We **trained** all models for 100 epochs and **observed** faster convergence.* |
| 回顾某领域持续至今的研究趋势 | **现在完成时** | *Graph neural networks **have attracted** increasing attention in recent years.* |
| 客观陈述局限性与审慎推论（避免绝对化） | **情态动词 Hedging** | *This discrepancy **may** stem from...*（少用 `proves 100%`） |

### 3.2 中式英语与口语化表达替换表

| 常见中式 / 口语写法（避免） | 地道精炼的学术替代写法 |
| --- | --- |
| `more and more researchers...` | `an increasing number of studies...` / `recent studies increasingly...` |
| `As we all know, ...` / `Obviously, ...` | 直接删去，或改用文献支撑：`Prior studies establish that... [1]` |
| `get / achieve a very good result` | `achieve substantial gains (+2.8% F1 over the strongest baseline)` |
| `solve the problem completely` | `alleviate / mitigate / address the bottleneck under ... conditions` |
| `In this paper, we propose a novel...`（全文到处写 `novel`） | 少自夸 `novel`，把省下来的词用来直接说清机制的独特之处 |
| `can't / don't / it's`（缩写） | 正式论文一律写全拼：`cannot` / `do not` / `it is` |

## 4. 合规使用 AI 辅助英文润色的原则

非英语母语作者借助大语言模型或语法工具（如 Grammarly、Writefull）提升语言清晰度已被多数期刊允许（投稿前务必核查目标期刊关于 AI 工具披露的政策，见[第 34 节学术诚信规范](/guide/open-research)）。用 AI 润色务必遵循“**自己先写清逻辑骨架，只让 AI 改语言表达，逐句核对防篡改原意**”：

```text [推荐的学术润色提示词示例]
请作为目标领域（如计算机/工程科学）的资深期刊编辑，对下面这段英文草稿进行语言润色：
1. 仅修正语法错误、中式表达与句子冗长问题，提升学术表达的清晰度与连贯性；
2. 严禁更改任何数值、实验条件、因果强弱程度或擅自捏造原文没有的结论；
3. 保留所有 LaTeX 命令、公式与 \cite{} 标记原样不动；
4. 先给出润色后的完整段落，再用简洁列表说明 3–5 处最关键的修改原因，方便我学习。
```

::: warning 切忌整段中译英后不加检查直接粘贴
大模型经常在翻译或润色时把“在特定条件下改善了”悄悄改写成“彻底解决了”，或者顺手把专业术语翻错。凡是经由 AI 改写过的句子，作者本人必须逐字通读并对科学准确性负全责。
:::

::: details 自查清单
- [ ] 我的摘要包含了「背景痛点 → 现有缺口 → 本文方法 → 量化结论」四个完整要素
- [ ] 我采用了“先图表、再方法与实验、最后精修引言摘要”的自底向上写作顺序
- [ ] 全文检查过缩写（`don't` → `do not`）、口语化词（`more and more`）与一般现在/过去时态一致性
- [ ] 相关工作是按技术路线归类比较的，而不是逐篇罗列作者与摘要的流水账
:::

## 延伸资源

- [Manchester Academic Phrasebank](https://www.phrasebank.manchester.ac.uk/)：按论文各章节分类的地道学术英语高频句式库。
- [How to Write a Great Research Paper（Simon Peyton Jones）](https://www.microsoft.com/en-us/research/academic-program/write-great-research-paper/)：系统讲透论文叙事结构的经典讲座。
- [Nature: English Communication for Scientists](https://www.nature.com/scitable/ebooks/english-communication-for-scientists-14053993/)：Nature 出品的免费科技英语写作教材。
- [Ludwig.guru](https://ludwig.guru/)：基于权威期刊语料的英文地道表达例句检索。
