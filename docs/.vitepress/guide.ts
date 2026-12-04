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
    intro: '理清硬件与系统配置，把终端、Shell 与 Linux 基础打牢。',
    start: 4,
  },
  {
    index: 2,
    badge: '阶段 2',
    title: '工程协作与远程算力',
    intro: '掌握编辑器、Git、SSH 服务器、调试测试与可复现实验工程。',
    start: 8,
  },
  {
    index: 3,
    badge: '阶段 3',
    title: '文献调研与知识管理',
    intro: '搭建从学术检索、论文精读到 Zotero / 笔记沉淀的完整闭环。',
    start: 13,
  },
  {
    index: 4,
    badge: '阶段 4',
    title: '学术写作与成果呈现',
    intro: '掌握 Markdown / Typst、LaTeX 排版、科研绘图与学术汇报。',
    start: 16,
  },
  {
    index: 5,
    badge: '阶段 5',
    title: '底层常识与科研素养',
    intro: '补齐计算效率常识，学会独立拆解课题与严守开源学术规范。',
    start: 20,
  },
]

export const lessonTitles: string[] = [
  // 阶段 0：启程与心法 (01-03)
  '导论与学习路线',
  '信息检索与工具善用',
  '高效提问与学术沟通',
  // 阶段 1：本地环境与系统基础 (04-07)
  '硬件认知与主机选配',
  '操作系统与基础环境配置',
  '命令行与 Shell 入门',
  'Linux 日常使用与运维',
  // 阶段 2：工程协作与远程算力 (08-12)
  '编辑器与编程环境管理',
  'Git 与 GitHub 版本协作',
  'SSH 密钥与远程服务器',
  '实用主义编程：调试与测试',
  '数据存储与实验可复现性',
  // 阶段 3：文献调研与知识管理 (13-15)
  '学术检索与文献追踪',
  '论文精读与基线复现',
  '文献管理与笔记工作流',
  // 阶段 4：学术写作与成果呈现 (16-19)
  'Markdown 与 Typst 排版',
  'LaTeX 学术论文写作',
  '科研绘图与数据可视化',
  '论文投稿、审稿与展示',
  // 阶段 5：底层常识与科研素养 (20-22)
  '编码、内存与计算效率速览',
  '课题拆解与长期实验记录',
  '开源发布与学术诚信规范',
]

export interface Lesson {
  num: number
  /** 两位编号，如 "01" */
  id: string
  title: string
  link: string
  stage: Stage
}

export const lessons: Lesson[] = lessonTitles.map((title, i) => {
  const num = i + 1
  const id = String(num).padStart(2, '0')
  const stage = [...stages].reverse().find(s => num >= s.start)!
  return { num, id, title, link: `/guide/${id}`, stage }
})

export function stageLessons(stage: Stage): Lesson[] {
  return lessons.filter(l => l.stage === stage)
}
