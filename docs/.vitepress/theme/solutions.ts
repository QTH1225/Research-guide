// 导入存档后，每一关在游戏里会出现哪些方案、各自是干什么用的。
// 由 diagrams/boards.mjs 扫描本地存档目录生成 docs/.vitepress/data/solutions.json：
//   { "22": { "dir": "full_adder", "saves": ["OJ-Full-Adder", "OJ-Fast-Full-Adder"], "others": [] } }
//   - saves：页面正文讲到的方案（frontmatter 的 saves）
//   - others：同一关卡目录里同时存在、但页面没讲的其他版本（旧版、刷分版等）
import solutions from '../data/solutions.json'

export interface LevelSolutions {
  dir: string
  saves: string[]
  others: string[]
  used: string   // levels.txt 里记录的通关方案（只保存最近一次通过）
  score: number[]
}

export function levelSolutions(level: number): LevelSolutions | undefined {
  return (solutions as Record<string, LevelSolutions>)[String(level).padStart(2, '0')]
}
