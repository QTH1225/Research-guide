// 读取存档里的关卡进度 levels.txt，得到每一关实际用哪个方案通关、成绩是多少。
// 行格式： "关卡目录",已通过,"方案名",成绩|   例如 "byte_adder",true,"OJ-Adder-13",84&13&1|
// 成绩两个数字的含义随关卡不同（多数是门数和延迟）。
export function parseLevels(text) {
  const result = {}
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^"([^"]+)",(true|false),"([^"]*)",([^|]*)\|?$/)
    if (!m) continue
    const [, dir, passed, scheme, score] = m
    result[dir] = {
      dir,
      passed: passed === 'true',
      scheme,
      score: score ? score.split('&').filter(Boolean).map(Number) : [],
    }
  }
  return result
}
