---
lesson: zotero
---

# Zotero 7 文献管理实战

<div class="goal">

把 Zotero 7 的抓取归档、目录标签、PDF 精读四色批注、Word/LaTeX 自动引用、多端同步与精选插件一次讲透，彻底告别桌面堆满 `1-s2.0-S0927...pdf`。

</div>

## 1. Zotero 7 科研文献管理全链路

Zotero 是目前学术界最主流的免费开源文献管理工具。相比直接用文件夹堆 PDF，它能把**抓取 → 命名归档 → 精读高亮 → 写作自动引用**连成一条自动化流水线：

```mermaid
flowchart TD
  subgraph IN["一、采集与归档"]
    direction LR
    WEB["浏览器 Connector<br/>/ DOI 魔棒建档"] --> LIB["Zotero 7 主库<br/>自动重命名 PDF + 标签"]
  end
  subgraph OUT["二、阅读与引用输出"]
    direction LR
    PDF["内置 PDF 阅读器<br/>四色高亮与批注"] --> CITE["Word / WPS 插入引用<br/>Better BibTeX → .bib"]
  end
  IN --> OUT
```

## 2. 安装与首次必做的 4 项基础配置

1. **客户端 + 浏览器插件同步安装**：前往 [zotero.org](https://www.zotero.org/) 下载 **Zotero 7** 客户端，并顺手为 Chrome / Edge / Firefox 安装 **Zotero Connector** 浏览器扩展。
2. **习惯两种最快录入方式**：
   - **网页一键抓**：打开知网、Google Scholar、arXiv、IEEE Xplore、ScienceDirect 等论文页面，点浏览器右上角 Zotero 图标，自动保存完整题录并下载开放/校园网权限内的 PDF；
   - **DOI 魔棒建档**：手头已有 PDF 或文献编号时，点工具栏里的「魔棒」图标，直接粘贴 [DOI](/glossary#doi)（如 `10.1038/...`）或 arXiv ID 即可自动补全全部元数据。
3. **打开自动重命名 PDF 附件**：在 `设置 → 常规 → 自定义文件名格式` 中保持标准格式（如 <code v-pre>{{ firstCreator suffix=" - " }}{{ year suffix=" - " }}{{ title truncate="80" }}</code>），告别乱码文件名。
4. **注册免费账号开启元数据同步**：在 `设置 → 同步` 登录 Zotero 账号（数据同步永久免费不限条目数；附件 PDF 同步见下文第 6 节 WebDAV 方案）。

## 3. 分类与检索：收藏夹 + 标签 + 筛选

上千篇论文管不乱的核心在于“**少建深层文件夹，善用多重归属与标签**”：

- **分类（Collection）像歌单，不是硬盘文件夹**：Zotero 里同一篇论文可以同时拖进「开题综述」和「对比基线」两个分类里，不会复制占双份空间；建议最多建两级目录（按课题/论文章节分）。
- **标签（Tag）标状态与属性**：给高频状态设彩色标签（右键标签 → 分配颜色，按数字键 `1`–`9` 秒打标签），例如：`1-精读`、`2-待复现`、`3-综述`、`4-已引用`。
- **内置 PDF 阅读器四色高亮规范**（颜色固定，半年后一眼扫出重点）：
  - 黄色：研究动机、问题定义与核心结论；
  - 蓝色：方法核心机制、公式推导与架构细节；
  - 绿色：实验数据集、指标对比与可复用技巧；
  - 红色：作者隐藏假设、局限性与可改进缺口（你的创新点常在这里）。

## 4. Word / WPS 与 LaTeX / Typst 写作引用

### 4.1 在 Word / WPS 中一键插引用

安装 Zotero 后会自动向 Word 安装加载项（若未出现，在 Zotero `设置 → 引用 → 文字处理软件` 中点击重新安装）。写论文时：

1. 在 Word 顶部 `Zotero` 选项卡点 **Add/Edit Citation**，搜索作者或标题即可插入动态引用；
2. 在文末点 **Add/Edit Bibliography**，自动按所选期刊格式（如国标 `GB/T 7714-2015`、`IEEE`、`APA`）生成全部参考文献列表；
3. 改投其他期刊时，只需点 **Document Preferences** 换一个 CSL 样式，全篇上百条引文格式一秒全部重排！

### 4.2 用 Better BibTeX 对接 LaTeX / Typst

写 [LaTeX](/guide/latex) 或 [Typst](/guide/typst) 论文时，必装 `Better BibTeX for Zotero` 插件：

1. 在 Better BibTeX 设置里固定引用键（Citekey）公式：`[auth:lower][year][shorttitle1_0]`（生成易记的 `vaswani2017attention`）；
2. 右键你的论文文献分类 → **导出分类** → 格式选 `Better BibTeX` → **务必勾选 `Keep updated`** → 保存为论文目录里的 `references.bib`。此后只要在 Zotero 增删文献，`references.bib` 自动静默刷新。

自动抓取的 [BibTeX](/glossary#bibtex) 常见“引用旧预印本”和“大写字母被引擎自动变小写”两大坑，投稿前务必核查清洗：

::: code-group
```bibtex [❌ 自动抓取原稿（常见问题）]
@misc{vaswani2017,
  title = {Attention is all you need for 3D BERT},
  author = {Ashish Vaswani and Noam Shazeer},
  year = {2017},
  eprint = {1706.03762},
  archivePrefix = {arXiv}
}
```

```bibtex [✅ 规范清洗后（正式会议 + 花括号保护大写）]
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

## 5. Zotero 7 精选实用插件（克制安装）

Zotero 7 采用现代扩展架构，插件非常丰富，但遵循“遇到真实痛点再装”原则，下面 7 类已覆盖绝大多数科研需求：

| 场景 | 推荐插件 | 核心作用 |
| --- | --- | --- |
| **插件市场** | `Add-on Market` | 在 Zotero 内部浏览、一键安装与升级其他插件，免去四处找 `.xpi` |
| **LaTeX / Typst 引用** | `Better BibTeX` | 稳定生成 Citekey、自动同步更新 `.bib` 文件 |
| **中文文献与知网** | `Jasminum（茉莉花）` | 优化知网（CNKI）题录抓取、中文 PDF 书签大纲与本地匹配 |
| **快速辅助翻译** | `Translate for Zotero` | 划词翻译 PDF 段落，或在条目栏一键翻译英文标题和摘要 |
| **去重与体检** | `Zoplicate` / `Linter` | 自动检测合并重复条目、修复残缺或不规范的文献元数据 |
| **附件路径整理** | `Zotero Attanger` | 统一把 PDF 移动/链接到指定本地同步盘文件夹 |
| **阅读队列与笔记** | `Zotero Reading List` / `Better Notes` | 标记未读/在读/已读进度；用模板编写结构化文献笔记 |

## 6. 免费多端同步 PDF（突破 300MB 限制）

Zotero 官方账号免费提供**不限量的文献元数据与笔记同步**，但 PDF 附件云空间免费只有 `300MB`，读几十篇论文就会满。科研界最稳妥的免费多端同步方案是 **Zotero 官方同步元数据 + 第三方 WebDAV 同步 PDF 附件**：

1. 注册支持 WebDAV 的网盘（如国内常用的坚果云免费版，在「安全选项 → 第三方应用管理」新建一个专用应用密码）；
2. 打开 Zotero `设置 → 同步 → 文件同步`，取消勾选默认的 Zotero 服务器，改为 **WebDAV**；
3. 填入服务器地址（如 `dav.jianguoyun.com/dav/`）、网盘账号与刚生成的应用密码，点击 **验证服务器** 提示成功即可。

这样电脑、笔记本甚至 iPad 上装好 Zotero 登录后，PDF 附件和你的彩色高亮批注就会自动双向同步。需要长期串联知识网络时，可以在下一节 [Obsidian 科研知识库](/guide/obsidian) 里与 Zotero 联动沉淀笔记。

::: details 自查清单
- [ ] 已安装 Zotero 7 与浏览器 Connector，能一键抓取中英文论文并用 DOI 魔棒补全元数据
- [ ] 已在 Word/WPS 或 LaTeX（Better BibTeX + `Keep updated`）中跑通一次自动插引用流程
- [ ] 知道用 `{...}` 保护 BibTeX 标题中的专有名词大写，并把预印本替换为正式发表版本
- [ ] 已建立固定的 4 色 PDF 高亮语义，并配好 WebDAV 或本地云盘备份防止换机丢失文献库
:::

## 延伸资源

- [Zotero 官方使用文档](https://www.zotero.org/support/)：安装、WebDAV 同步与插件排错的一手帮助。
- [Zotero 中文社区插件商店](https://zotero-chinese.com/)：Zotero 7 常用中文插件下载与百科。
- [Better BibTeX 文档](https://retorque.re/zotero-better-bibtex/)：Citekey 命名公式与 `.bib` 自动同步指南。
- [Zotero Style Repository](https://www.zotero.org/styles)：检索全球期刊与国标 `GB/T 7714` 引用样式。
