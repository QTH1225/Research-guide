// 科研入门手册的阶段与章节目录（唯一数据源）。
// 侧边栏、首页路线图、页面头尾导航与本地进度条均由这里统一生成。

export interface Stage {
  /** 阶段序号（从 0 开始） */
  index: number
  /** 阶段标签，如 "阶段 0" */
  badge: string
  /** 阶段标题 */
  title: string
  /** 一句话说明本阶段的核心目标 */
  intro: string
  /** 本阶段起始章节编号（从 1 开始） */
  start: number
}

export const stages: Stage[] = [
  {
    index: 0,
    badge: '阶段 0',
    title: '启程与心法',
    intro: '建立科研全局认知，掌握信息检索、工具善用与高质量沟通。',
    start: 1,
  },
  {
    index: 1,
    badge: '阶段 1',
    title: '本地环境与系统基础',
    intro: '理清硬件、系统、Shell/CMD、Linux 运维与科研网络基础。',
    start: 4,
  },
  {
    index: 2,
    badge: '阶段 2',
    title: '工程协作与远程算力',
    intro: '掌握编辑器、Git/Gitee、SSH、Docker 容器、调试与实验复现。',
    start: 9,
  },
  {
    index: 3,
    badge: '阶段 3',
    title: '文献调研与知识管理',
    intro: '搭建从学术检索、论文精读到 Zotero / 笔记沉淀的完整闭环。',
    start: 15,
  },
  {
    index: 4,
    badge: '阶段 4',
    title: '学术写作与成果呈现',
    intro: '掌握排版工具、统计检验、科研绘图与学术投稿汇报全流程。',
    start: 18,
  },
  {
    index: 5,
    badge: '阶段 5',
    title: '底层常识与科研素养',
    intro: '补齐计算效率常识，学会推进课题、规范开源与经营学术名片。',
    start: 24,
  },
]

interface LessonMeta {
  key: string
  title: string
  /** 一句话精炼副标题，用于目录卡片展示 */
  summary: string
}

const lessonDefs: LessonMeta[] = [
  // 阶段 0：启程与心法 (01-03)
  { key: 'getting-started', title: '导论与学习路线', summary: '能力地图、五个核心习惯与目录初始化' },
  { key: 'search-and-tools', title: '信息检索与工具善用', summary: '报错拆解、搜索语法与 AI 辅助红线' },
  { key: 'academic-communication', title: '高效提问与学术沟通', summary: '提问模板、邮件规范、组会与答疑礼仪' },
  // 阶段 1：本地环境与系统基础 (04-08)
  { key: 'hardware', title: '硬件认知与主机选配', summary: '本地与远程算力分工、验机与备份意识' },
  { key: 'operating-systems', title: '操作系统与基础环境配置', summary: 'WSL2 架构、效率工具、镜像源与双系统' },
  { key: 'shell', title: '命令行：Shell、PS 与 CMD', summary: 'Bash、PowerShell 与 CMD 对照及脚本' },
  { key: 'linux', title: 'Linux 日常使用与运维', summary: '权限体系、无 sudo 安装与磁盘进程排查' },
  { key: 'research-network', title: '科研网络与校内外访问', summary: '校园 VPN、CARSI、端口安全与多工具代理' },
  // 阶段 2：工程协作与远程算力 (09-14)
  { key: 'editors', title: '编辑器与编程环境管理', summary: 'VS Code、uv/Conda、MATLAB 与 AI 协作' },
  { key: 'git', title: 'Git、GitHub 与 Gitee', summary: '分支协作、PR 流程、双远程与学生包' },
  { key: 'ssh', title: 'SSH 密钥与远程服务器', summary: '跳板机免密、rsync、tmux 保活与 Slurm' },
  { key: 'containers', title: 'Docker 与容器化科研', summary: '镜像挂载、GPU 透传与 Apptainer' },
  { key: 'debugging', title: '实用编程：调试与测试', summary: '冒烟测试、断点调试、pytest 与 Ruff' },
  { key: 'reproducibility', title: '数据存储与实验可复现性', summary: 'Parquet 选型、随机种子与实验监控面板' },
  // 阶段 3：文献调研与知识管理 (15-17)
  { key: 'literature-search', title: '学术检索与文献追踪', summary: '滚雪球调研法、检索式与 arXiv RSS' },
  { key: 'paper-reading', title: '论文精读与基线复现', summary: '三遍阅读漏斗、横向对比与单 Batch 诊断' },
  { key: 'reference-management', title: '文献管理与笔记工作流', summary: 'Zotero 7 插件、BibTeX 清洗与双链笔记' },
  // 阶段 4：学术写作与成果呈现 (18-23)
  { key: 'markdown-typst', title: 'Markdown 与 Typst', summary: '纯文本写作、Typst 现代排版与 Pandoc' },
  { key: 'word', title: 'Word 科研长文档排版', summary: '样式多级编号、题注分节、公式与返稿协作' },
  { key: 'latex', title: 'LaTeX 学术论文写作', summary: '多遍编译、模块化结构、三线表与 Snippets' },
  { key: 'statistics', title: '实验数据处理与统计检验', summary: 'Notebook 边界、Pandas 聚合与显著性检验' },
  { key: 'visualization', title: '科研绘图与数据可视化', summary: '图型决策树、双栏 Matplotlib 与矢量导出' },
  { key: 'submission', title: '论文投稿、审稿与展示', summary: '双盲自查、Rebuttal、latexdiff 与海报' },
  // 阶段 5：底层常识与科研素养 (24-27)
  { key: 'computing-basics', title: '编码、内存与计算效率', summary: '编码换行、混合精度、I/O 与向量化' },
  { key: 'research-notebook', title: '课题拆解与长期实验记录', summary: '假设验证闭环、文档三层模型与科研日记' },
  { key: 'open-research', title: '开源发布与学术诚信规范', summary: '协议选择树、仓库标准与学术伦理底线' },
  { key: 'academic-homepage', title: '个人学术主页与科研名片', summary: 'ORCID、GitHub Profile、主页与学术 CV' },
]

export interface Lesson {
  num: number
  /** 稳定标识，用于地址与进度存储 */
  key: string
  /** 两位显示编号，如 "01" */
  id: string
  title: string
  summary: string
  link: string
  stage: Stage
}

export const lessons: Lesson[] = lessonDefs.map(({ key, title, summary }, i) => {
  const num = i + 1
  const id = String(num).padStart(2, '0')
  const stage = [...stages].reverse().find(s => num >= s.start)!
  return { num, id, key, title, summary, link: `/guide/${key}`, stage }
})

export function stageLessons(stage: Stage): Lesson[] {
  return lessons.filter(l => l.stage === stage)
}
