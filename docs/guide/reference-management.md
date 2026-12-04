---
lesson: reference-management
---

# 文献管理与笔记工作流

<div class="goal">

用 Zotero + Better BibTeX + Markdown/Obsidian 搭一套长期不乱、写作时能一键自动同步引用的文献与知识管理系统。

</div>

## 1. 文献管理到论文写作的自动化闭环

```mermaid
flowchart TD
  WEB["浏览器 / arXiv / 期刊页（Zotero Connector 一键抓取）"] --> ZOT["Zotero 7 主库（自动命名 PDF + 彩色批注）"]
  ZOT -- "Better BibTeX 自动同步" --> BIB["references.bib → LaTeX / Typst 引用"]
  ZOT -- "精读提炼" --> OB["Obsidian / Markdown 笔记（双链 + 对比表）"]
```

核心配置只需三步：

1. **安装 Zotero 7 客户端 + 浏览器插件（Zotero Connector）**：在 arXiv、IEEE、ACM 或期刊网页点一下插件按钮，自动抓取元数据并下载 PDF；手头已有 PDF 时也可直接点工具栏魔棒按钮粘贴 [DOI](/glossary#doi) 一键建档。
2. **安装 `Better BibTeX for Zotero`**：
   - 在插件设置中统一引用键（Citekey）公式：`[auth:lower][year][shorttitle1_0]`（自动生成如 `vaswani2017attention`）；
   - 右键文献集合 → 导出集合 → 格式选 `Better BibTeX` → 勾选 **Keep updated**，以后文献库有增删，论文目录里的 `references.bib` 会自动同步更新。
3. **建立统一的高亮颜色语义**（推荐 4 色即可，不要太多）：
   - 黄色：研究问题与核心结论；
   - 蓝色：关键方法、公式与架构设计；
   - 绿色：实验数据集、指标对比与值得复用的技巧；
   - 红色：存疑假设、局限性与可改进缺口。

## 2. Zotero 7 精选实用插件（按需安装，切忌贪多）

Zotero 7 已转向现代 WebExtension 架构，插件生态非常丰富。遵循[第 05 节](/guide/operating-systems)提到的“如无必要，勿增实体”原则，下面只列出科研中最常真正用得上的几类精选插件（可先装一个插件市场，其余遇到真实痛点再逐个补充）：

| 需求场景 | 推荐插件 | 核心作用 |
|---|---|---|
| **插件发现与更新** | `Add-on Market` | 直接在 Zotero 内浏览、一键安装和更新插件，省去四处找 `.xpi` 文件 |
| **LaTeX 引用导出** | `Better BibTeX` | 稳定生成 Citekey 并实时同步更新 `.bib` 文件 |
| **中文文献与知网** | `Jasminum（茉莉花）` | 抓取优化知网等中文文献元数据、处理中文 PDF 目录与重命名 |
| **外文速览翻译** | `Translate for Zotero` | 划词或在条目列表一键翻译英文标题与摘要，辅助快速初筛 |
| **元数据去重与体检** | `Zoplicate` / `Linter` | 自动检测合并重复文献、定期修复残缺或不规范的元数据 |
| **附件与笔记增强** | `Zotero Attanger` / `Better Notes` | 规范化管理本地附件路径；在 Zotero 内用 Markdown 模板写关联笔记 |
| **阅读队列管理** | `Zotero Reading List` | 给待读文献打上“未读/在读/已读”状态与优先级，减少积灰 |

## 3. 清洗 BibTeX 元数据的典型前后对比

自动抓取的 [BibTeX](/glossary#bibtex) 条目经常存在“继续引用旧预印本”“专有名词大小写未保护”或“缺少页码”问题，对比下面清洗前后的差异：

::: code-group
```bibtex [❌ 抓取原稿（常见问题）]
@misc{vaswani2017,
  title = {Attention is all you need for 3D BERT},
  author = {Ashish Vaswani and Noam Shazeer},
  year = {2017},
  eprint = {1706.03762},
  archivePrefix = {arXiv}
}
```

```bibtex [✅ 规范清洗后（正式会议 + 大小写保护）]
@inproceedings{vaswani2017attention,
  title     = {Attention Is All You Need for {3D} {BERT}},
  author    = {Vaswani, Ashish and Shazeer, Noam and Parmar, Niki},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  volume    = {30},
  pages     = {5998--6008},
  year      = {2017}
}
```
:::

- **花括号保护大写**：BibTeX 默认把标题非首词转为小写，像 `{3D}`、`{BERT}`、`{Gaussian}`、`{LiCl}` 这类缩写、人名或化学式必须用 `{...}` 保护；
- **替换预印本为正式出版版**：投稿前去 DBLP 或官网检查论文是否已被顶会/顶刊正式录用。

## 4. 文献库与个人笔记联动思路

- **轻量方案**：直接在 Zotero 对应条目下建子笔记（Note），写完精读摘要即可，零维护成本。
- **长期知识库方案（Zotero + Obsidian）**：每精读一篇重要论文，在本地 Markdown 仓库新建一篇以 Citekey 命名的笔记，用 `[[双链]]` 把相关论文、数学概念和实验想法串联起来。

> [!TIP]
> **克制折腾工具的冲动**：笔记和文献系统的价值在于“你真的写了多少原创思考”，而不是装了 30 个炫酷插件却一篇论文都没精读完。先用最简配置跑通两周，遇到真实痛点再按需加插件。

::: details 自查清单
- [ ] 已安装 Zotero 与 Better BibTeX，并开启了 `.bib` 文件自动同步导出
- [ ] 知道在 BibTeX 标题中用 `{...}` 保护专有名词、缩写与化学式大小写
- [ ] 建立了固定一套论文高亮配色与笔记模板，不再把 PDF 散落在桌面和下载文件夹
:::

## 延伸资源

- [Zotero 官方使用文档](https://www.zotero.org/support/)
- [Better BibTeX 插件文档](https://retorque.re/zotero-better-bibtex/)
