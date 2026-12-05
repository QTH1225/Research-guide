---
lesson: academic-homepage
---

# 个人学术主页与科研名片

<div class="goal">

把 ORCID、Google Scholar、GitHub Profile 与个人学术主页串联成一张长期有效的线上科研名片，用零成本的静态网站与规范 CV 呈现你的研究积累。

</div>

## 1. 线上科研名片的四块拼图

发完第一篇论文、开源第一个工具仓库，或者准备申请研究生、博士、访学与科研实习时，导师和审稿人往往会第一时间在搜索引擎里查你的名字。提前搭好下面四块互相链接的基础设施，能让你每一份产出都持续复利：

```mermaid
flowchart TD
  subgraph A["学术身份与成果索引"]
    direction LR
    ORCID["ORCID 唯一编号<br/>解决中文拼音重名"] --> GS["Google Scholar<br/>论文引用与更新提醒"]
  end
  subgraph B["工程展示与个人门户"]
    direction LR
    GHP["GitHub Profile<br/>置顶项目与技术栈"] --> WEB["个人学术主页 / CV<br/>GitHub Pages 托管"]
  end
  A --> B
```

## 2. ORCID 与 Google Scholar：先统一学术身份

### 2.1 ORCID：一辈子不变的学者身份证

中文姓名转成英文拼音后极易大面积重名（例如 `Wei Zhang`、`Hao Li` 在数据库里可能有数千位同名作者）。在投出第一篇论文之前，就应该去 [orcid.org](https://orcid.org/) 免费注册一个 16 位数字组成的 [ORCID](/glossary#orcid) 编号：

- 无论以后换学校、换课题组还是换单位邮箱，ORCID 始终绑定在你个人名下；
- 投稿系统（Editorial Manager、ScholarOne、OpenReview、arXiv）都支持直接关联 ORCID；
- 论文被 DOI 索引机构（Crossref / DataCite）收录后，可以自动同步进你的 ORCID 列表。

### 2.2 Google Scholar 学者主页

有第一篇公开论文或预印本后，即可用**学校教育邮箱**（`.edu` / `.edu.cn`）验证并公开 Google Scholar 主页：

- 个人简介简洁写明“当前身份 / 研究关键词”，填上你的个人学术主页链接；
- 在设置里把文章更新改为“**向我发送邮件审核后再添加**”（不要选全自动添加），防止同名陌生人的论文被错归到你的主页下。

## 3. 打造干净专业的 GitHub Profile

GitHub 有一个非常好用的隐藏机制：创建一个与你用户名**完全同名**的公开仓库（例如 `yourname/yourname`），里面的 `README.md` 就会直接展示在你的 GitHub 个人主页最上方。

科研方向的 GitHub Profile 贵在**清晰、克制、可验证**，不要堆砌满屏闪烁动图和无意义的统计挂件：

```markdown [yourname/yourname/README.md]
### Hi, I'm <Your Name / Handle> 👋

- 🔬 Research Interests: Topic A, Topic B, and Scientific Computing
- 💻 Tooling: Python, PyTorch, LaTeX, Typst, Linux
- 🌐 Homepage: https://yourname.github.io
- 🆔 ORCID: https://orcid.org/0000-0000-0000-0000

#### Selected Projects
- **[Project-A](https://github.com/yourname/project-a)** — 一句话说明项目解决什么问题与核心指标
- **[Project-B](https://github.com/yourname/project-b)** — 配套论文代码 / 开源工具与在线文档
```

几个立竿见影的加分细节：

- **精选 4–6 个置顶仓库（Pinned Repositories）**：只放有完整 README、清晰配图或可运行代码的原创项目，不要把一排空仓库或随手 Fork 的项目顶在首页。
- **统一头像与简介（Bio）**：在 GitHub、ORCID、Google Scholar 与个人主页之间互相放上跳转链接，方便别人顺藤摸瓜看到你的全貌。
- **适度保护隐私**：公开主页不要直接暴露手机号、身份证号或个人家庭住址；邮箱可写学校/专用学术邮箱，或采用 `name [at] domain.edu` 形式减少垃圾邮件爬虫抓取。

## 4. 零成本搭建个人学术主页与论文项目页

个人学术主页完全不需要自己买云服务器维护，依托[第 12 节](/guide/git)的 **GitHub Pages + GitHub Actions** 即可免费托管且支持自动部署：

| 形态 | 推荐开源方案 | 适用场景 | 维护成本 |
| --- | --- | --- | --- |
| **Markdown 简历 + 博客** | [CVBlog](https://github.com/QTH1225/CVBlog)、[al-folio](https://github.com/alshedivat/al-folio)、[AcademicPages](https://github.com/academicpages/academicpages.github.io) | 集个人简介、论文列表、简历与技术笔记于一体 | 低（改 Markdown / YAML 推送即上线） |
| **知识库 / 文档手册** | [VitePress](https://vitepress.dev/)、[Quartz](https://quartz.jzhao.xyz/) | 长期沉淀科研笔记、双链知识库或开源教程 | 低 |
| **单篇论文 Project Page** | [Nerfies 模板](https://github.com/nerfies/nerfies.github.io) | 展示论文摘要、方法图、交互结果对比、视频 Demo 与一键复制 BibTeX | 极低（单页静态 HTML） |

一份信息密度高、浏览体验好的个人学术主页，首页通常只保留最核心的五个区块：

```yaml [主页内容结构清单示例]
profile:
  name: "你的姓名 / 学术署名"
  tagline: "研究方向关键词（1–2 句）"
  links: [Email, Google Scholar, ORCID, GitHub, CV (PDF)]

news:
  - "2026-05: 论文 X 被某期刊/会议接收，代码与模型已开源"
  - "2026-02: 开源某工具库 v1.0，提供文档与复现脚本"

publications:
  - title: "论文完整标题"
    authors: "First Author*, Second Author, Corresponding Author"
    venue: "Journal / Conference 2026"
    links: { pdf: "...", code: "...", project: "...", bibtex: "..." }

projects:
  - "代表性开源工具、数据集或课程大作业（附 1 张直观效果图）"
```

::: tip 什么时候值得为单篇论文做 Project Page？
如果你的研究包含可视化对比、三维模型、视频演示、交互式图表或开源数据集，在论文首页放上一个简洁的 Project Page 链接（匿名投稿阶段注意遵守[第 31 节](/guide/submission)双盲规范，中稿后再公开实名链接），能显著提升论文阅读量、代码 Star 数与后续引用。
:::

## 5. 中英文学术简历（Academic CV）避坑要点

申请保研、直博、海外 PhD 或科研实习时，经常需要随套磁邮件附上一份 PDF 版本的学术简历（Curriculum Vitae，简称 **CV**）。它和企业求职的 1 页 Resume 侧重点不同，但在本科与研究生早期同样讲究**克制、真实、好扫描**：

1. **模块顺序突出科研**：个人信息（含主页、GitHub、ORCID 可点击超链接）→ 教育背景（GPA/排名仅在有优势时写）→ 论文与预印本（标注一作/共一、准确区分 Published / Accepted / Under Review / Preprint）→ 科研与工程经历（用“问题 + 你的具体动作 + 量化结果”三段式写）→ 获奖荣誉 → 技能清单。
2. **排版工具选对一步到位**：用 [Typst](/guide/typst) 或 [LaTeX](/guide/latex) 简历模板（如 `Awesome-CV`、`ModernCV` 或 Typst 官方社区 CV 模板）编译出纯矢量 PDF，字体锐利、超链接可点、页边距对齐。
3. **文件命名与版本管理**：文件名规范为 `CV_YourName_202605.pdf`，把源码放进私有 Git 仓库维护，切忌发给导师名为 `简历_最终修改版2.docx` 的文件。
4. **宁缺毋滥**：不要往技能栏堆一排“精通 C++/CUDA/Rust/全栈”，任何写进 CV 的论文细节和工具都要做好在面试里被追问到底的准备。

::: details 自查清单
- [ ] 我已经注册了个人 ORCID 编号，并在主要代码托管/学术平台上保持署名一致
- [ ] 我的 GitHub Profile 置顶了 4–6 个有清晰 README 的代表性仓库，而非满屏无说明的 Fork
- [ ] 我搭建了托管在 GitHub Pages 的个人学术主页或在线简历，所有外链均已点开验证有效
- [ ] 我的 PDF 学术简历采用矢量排版导出、文件命名规范，且每一条论文/项目状态都真实准确
:::

## 延伸资源

- [ORCID](https://orcid.org/) / [Google Scholar 主页帮助](https://scholar.google.com/intl/zh-CN/scholar/citations.html)：统一全球学术身份与论文引用索引。
- [GitHub Pages 快速入门](https://docs.github.com/zh/pages/quickstart)：免费托管个人学术主页与简历站点。
- [CVBlog](https://github.com/QTH1225/CVBlog) / [al-folio](https://github.com/alshedivat/al-folio)：零后端维护的开源个人学术主页模板。
- [Nerfies 项目页模板](https://github.com/nerfies/nerfies.github.io)：单篇论文交互展示页经典模板。
