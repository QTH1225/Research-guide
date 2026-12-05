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
    intro: '建立科研全局认知，掌握信息检索、学术沟通与选题心态。',
    start: 1,
  },
  {
    index: 1,
    badge: '阶段 1',
    title: '本地环境与系统基础',
    intro: '理清硬件、系统、Shell/CMD、Linux 运维与科研网络基础。',
    start: 5,
  },
  {
    index: 2,
    badge: '阶段 2',
    title: '工程协作与远程算力',
    intro: '讲透 VS Code、虚拟环境、Git/Gitee、SSH、Docker 与可复现工程。',
    start: 10,
  },
  {
    index: 3,
    badge: '阶段 3',
    title: '文献调研与知识管理',
    intro: '打通学术检索、论文精读、Zotero 7 管理与 Obsidian 知识库闭环。',
    start: 17,
  },
  {
    index: 4,
    badge: '阶段 4',
    title: '学术写作与成果呈现',
    intro: '分软件掌握主流排版、论文写作、统计检验、科研绘图与投稿展示。',
    start: 21,
  },
  {
    index: 5,
    badge: '阶段 5',
    title: '底层常识与科研素养',
    intro: '补齐计算效率常识，学会推进课题、规范开源与经营学术名片。',
    start: 32,
  },
]

interface LessonMeta {
  key: string
  title: string
  /** 一句话精炼副标题，用于悬停提示与关键词检索 */
  summary: string
}

const lessonDefs: LessonMeta[] = [
  // 阶段 0：启程与心法 (01-04)
  { key: 'getting-started', title: '导论与学习路线', summary: '能力地图、五个核心习惯与目录初始化' },
  { key: 'search-and-tools', title: '信息检索与工具善用', summary: '报错拆解、搜索语法与 AI 辅助红线' },
  { key: 'academic-communication', title: '高效提问与学术沟通', summary: '提问模板、邮件规范、组会与答疑礼仪' },
  { key: 'idea-and-mindset', title: '科研选题与心态调节', summary: '找 Idea 视角、1 周 MVP、向上沟通与抗压' },
  // 阶段 1：本地环境与系统基础 (05-09)
  { key: 'hardware', title: '硬件认知与主机选配', summary: '本地与远程算力分工、验机与备份意识' },
  { key: 'operating-systems', title: '操作系统与基础环境配置', summary: 'WSL2 架构、效率工具、镜像源与双系统' },
  { key: 'shell', title: 'Shell、PS 与 CMD', summary: 'Bash、PowerShell 与 CMD 对照及脚本' },
  { key: 'linux', title: 'Linux 日常使用与运维', summary: '权限体系、无 sudo 安装与磁盘进程排查' },
  { key: 'research-network', title: '科研网络与校内外访问', summary: '校园 VPN、CARSI、端口安全与多工具代理' },
  // 阶段 2：工程协作与远程算力 (10-16)
  { key: 'vscode', title: 'VS Code 科研配置指南', summary: '必装插件、快捷键、Remote-SSH 与 AI 协作' },
  { key: 'python-env', title: 'Python：uv 与 Conda', summary: '项目依赖隔离、锁文件复现、镜像与排错' },
  { key: 'git', title: 'Git、GitHub 与 Gitee', summary: '分支协作、PR 流程、双远程与学生包' },
  { key: 'ssh', title: 'SSH 密钥与远程服务器', summary: '跳板机免密、rsync、tmux 保活与 Slurm' },
  { key: 'containers', title: 'Docker 与容器化科研', summary: '镜像挂载、GPU 透传与 Apptainer' },
  { key: 'debugging', title: '实用编程：调试与测试', summary: '冒烟测试、断点调试、pytest 与 Ruff' },
  { key: 'reproducibility', title: '数据存储与实验可复现性', summary: 'Parquet 选型、随机种子与实验监控面板' },
  // 阶段 3：文献调研与知识管理 (17-20)
  { key: 'literature-search', title: '学术检索与文献追踪', summary: '滚雪球调研法、检索式与 arXiv RSS' },
  { key: 'paper-reading', title: '论文精读与基线复现', summary: '三遍阅读漏斗、横向对比与单 Batch 诊断' },
  { key: 'zotero', title: 'Zotero 7 文献管理实战', summary: '一键抓取、四色批注、Better BibTeX 与同步' },
  { key: 'obsidian', title: 'Obsidian 科研知识库', summary: 'Vault 目录、双链笔记、模板、Canvas 与备份' },
  // 阶段 4：学术写作与成果呈现 (21-31)
  { key: 'markdown', title: 'Markdown 写作完全指南', summary: '核心语法、公式表格、Mermaid 与 Pandoc 转换' },
  { key: 'typst', title: 'Typst 现代排版上手', summary: 'Tinymist 预览、三大模式、中文模板与文献引用' },
  { key: 'word', title: 'Word 科研长文档排版', summary: '样式多级编号、题注分节、公式与返稿协作' },
  { key: 'latex', title: 'LaTeX 学术论文写作', summary: '多遍编译、模块化结构、三线表与 Snippets' },
  { key: 'overleaf', title: 'Overleaf 在线协同写作', summary: '模板导入、中文编译、修订批注与 Git/Zotero 同步' },
  { key: 'paper-writing', title: '学术论文结构与英文写作', summary: 'IMRAD 拆解、写作顺序、中式英语避坑与润色' },
  { key: 'statistics', title: '实验数据处理与统计检验', summary: 'Notebook 边界、Pandas 聚合与显著性检验' },
  { key: 'visualization', title: 'Python 科研绘图实战', summary: '图型决策树、双栏 Matplotlib 与矢量导出' },
  { key: 'origin', title: 'Origin 科研绘图与拟合', summary: '工作簿规范、误差棒、非线性拟合、模板与导出' },
  { key: 'drawio', title: 'draw.io 科研架构图绘制', summary: '网格对齐、LaTeX 公式、学术配色与矢量导出' },
  { key: 'submission', title: '论文投稿、审稿与展示', summary: '双盲自查、Rebuttal、latexdiff 与海报' },
  // 阶段 5：底层常识与科研素养 (32-35)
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
