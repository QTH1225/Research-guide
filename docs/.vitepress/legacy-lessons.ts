import { lessons } from './guide'

// 发布过的编号顺序。新增或移动正式章节时，保留这些历史顺序。
const chapters23 = [
  'getting-started', 'search-and-tools', 'academic-communication', 'hardware',
  'operating-systems', 'shell', 'linux', 'editors', 'git', 'ssh', 'debugging',
  'reproducibility', 'literature-search', 'paper-reading', 'reference-management',
  'markdown-typst', 'word', 'latex', 'visualization', 'submission',
  'computing-basics', 'research-notebook', 'open-research',
]
const chapters22 = chapters23.filter(key => key !== 'word')
const chapters27 = [
  'getting-started', 'search-and-tools', 'academic-communication', 'hardware',
  'operating-systems', 'shell', 'linux', 'research-network', 'editors', 'git',
  'ssh', 'containers', 'debugging', 'reproducibility', 'literature-search',
  'paper-reading', 'reference-management', 'markdown-typst', 'word', 'latex',
  'statistics', 'visualization', 'submission', 'computing-basics',
  'research-notebook', 'open-research', 'academic-homepage',
]

export const legacyNumbers = chapters27.map((_, index) => String(index + 1).padStart(2, '0'))

export function legacyLessons(number: string) {
  const index = legacyNumbers.indexOf(number)
  const keys = [chapters22[index], chapters23[index], chapters27[index]]
  return lessons.filter(lesson => keys.includes(lesson.key))
}
