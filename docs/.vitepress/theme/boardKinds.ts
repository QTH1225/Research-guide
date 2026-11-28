// 存档接线图的元件说明：显示名、分类、引脚位宽、引脚标注。
// 引脚坐标是元件未旋转时相对元件中心的格子偏移，来自存档导线端点统计和游戏判题逻辑。

export type Category = 'io' | 'memory' | 'switch' | 'wiring' | 'logic' | 'custom'

type Pin = [number, number, number | 'w']   // [x, y, 位宽]；'w' 表示跟元件设置的位宽一样
type PinLabel = [number, number, string]    // [x, y, 标注文字]

interface KindInfo {
  name: string        // 元件上显示的名字
  full: string        // 点选、悬停时显示的说明
  cat: Category
  pins?: Pin[]
  labels?: PinLabel[]
}

// 位号 0、1、2……，和游戏里引脚名"第 0 位""第 1 位"一致；位线从上到下是第 0 位到最高位
const weights = (n: number) => Array.from({ length: n }, (_, i) => String(i))
// 拆分器：左边 1 个输入，右边按位输出；合并器反过来。位线从上到下是 1、2、4……
const splitter = (n: number, top: number): KindInfo => ({
  name: '拆分器', full: `拆分器（1 个字节拆成 ${n} 根位线）`, cat: 'wiring',
  pins: [[-1, 0, n]], labels: weights(n).map((t, i) => [1, top + i, t]),
})
const maker = (n: number, top: number): KindInfo => ({
  name: '合并器', full: `合并器（${n} 根位线合成 1 个数）`, cat: 'wiring',
  pins: [[1, 0, n]], labels: weights(n).map((t, i) => [-1, top + i, t]),
})
const decoder = (bits: number, top: number, data: [number, number], extra: Pin[] = []): KindInfo => ({
  name: `${bits}-${2 ** bits} 译码器`, full: `${bits} 位译码器（${bits} 位输入，${2 ** bits} 根输出）`, cat: 'wiring',
  pins: [[data[0], data[1], bits], ...extra],
  labels: Array.from({ length: 2 ** bits }, (_, i) => [1, top + i, String(i)] as PinLabel),
})
const gate = (name: string, full: string, pins: Pin[] = []): KindInfo => ({ name, full, cat: 'logic', pins })
const word2 = (name: string, full: string): KindInfo => gate(name, full, [[-1, -1, 'w'], [-1, 1, 'w'], [2, 0, 'w']])
const compare = (name: string, full: string): KindInfo => gate(name, full, [[-1, -1, 'w'], [-1, 1, 'w'], [2, 0, 1]])

export const KINDS: Record<number, KindInfo> = {
  1: { name: '常量 0', full: '常量 0', cat: 'wiring' },
  2: { name: '常量 1', full: '常量 1', cat: 'wiring' },
  3: gate('NOT', '非门'), 4: gate('AND', '与门'), 5: gate('AND', '三输入与门'), 6: gate('NAND', '与非门'),
  7: gate('OR', '或门'), 8: gate('OR', '三输入或门'), 9: gate('NOR', '或非门'), 10: gate('XOR', '异或门'), 11: gate('XNOR', '同或门'),
  12: { name: '开关', full: '开关（1 位）', cat: 'switch' },
  13: { name: '延迟线', full: '延迟线（1 位）', cat: 'memory' },
  14: { name: '寄存器', full: '寄存器（1 位）', cat: 'memory' },
  15: gate('全加器', '全加器'),
  16: maker(8, -3),
  17: splitter(8, -3),
  18: gate('NOT', '字节非门', [[-1, 0, 'w'], [2, 0, 'w']]),
  19: word2('OR', '字节或门'), 20: word2('AND', '字节与门'), 21: word2('NAND', '字节与非门'),
  22: word2('NOR', '字节或非门'), 23: word2('XOR', '字节异或门'), 24: word2('XNOR', '字节同或门'),
  25: { name: '开关', full: '开关（字节）', cat: 'switch', pins: [[-1, 0, 'w'], [0, 1, 1], [2, 0, 'w']] },
  26: compare('等于', '判等'), 27: compare('小于', '无符号小于'), 28: compare('有符号小于', '有符号小于'),
  29: gate('取负', '取负', [[-1, 0, 'w'], [2, 0, 'w']]),
  30: gate('加法器', '加法器', [[-1, -1, 'w'], [-1, 1, 'w'], [0, -2, 1], [2, 0, 'w'], [1, 2, 1]]),
  31: word2('乘法器', '乘法器'), 32: word2('除法器', '除法器'),
  33: word2('左移', '逻辑左移'), 34: word2('右移', '逻辑右移'), 35: word2('循环左移', '循环左移'), 36: word2('循环右移', '循环右移'),
  37: word2('算术右移', '算术右移'),
  38: { name: '计数器', full: '计数器', cat: 'memory' },
  39: { name: '寄存器', full: '寄存器', cat: 'memory', pins: [[-3, -1, 1], [-3, 0, 'w'], [-3, 1, 1], [3, 0, 'w']] },
  40: { name: '输出', full: '关卡输出（8 根位线）', cat: 'io' },
  42: { name: '选择器', full: '选择器', cat: 'switch', pins: [[-1, -1, 1], [-1, 0, 'w'], [-1, 1, 'w'], [2, 0, 'w']] },
  43: { name: '1-2 译码器', full: '1 位译码器', cat: 'wiring', pins: [[-1, 0, 1]], labels: [[1, 0, '0'], [1, 1, '1']] },
  44: decoder(2, -1, [-1, -1]),
  45: decoder(3, -3, [-1, -2], [[0, -4, 1]]),
  46: { name: '常量', full: '常量', cat: 'wiring', pins: [[3, 0, 'w']] },
  49: gate('前导零', '前导零计数'),
  54: { name: '程序', full: '程序存储', cat: 'memory' },
  55: { name: '延迟线', full: '延迟线（字节）', cat: 'memory', pins: [[-3, 0, 'w'], [3, 0, 'w']] },
  56: { name: '写端口', full: '存储写端口', cat: 'memory' },
  58: { name: '输出', full: '关卡输出', cat: 'io' },
  60: { name: '输入', full: '关卡输入（1 位）', cat: 'io' },
  61: { name: '输入', full: '关卡输入', cat: 'io', pins: [[3, 0, 'w']] },
  62: { name: '输入', full: '关卡输入（带使能）', cat: 'io', pins: [[3, 0, 'w'], [1, -2, 1]] },
  63: { name: '输入', full: '关卡输入（2 位）', cat: 'io' },
  64: { name: '输入', full: '关卡输入（3 位）', cat: 'io' },
  65: { name: '输入', full: '关卡输入（4 位）', cat: 'io' },
  68: { name: '输出', full: '关卡输出（1 位）', cat: 'io' },
  69: { name: '输出', full: '关卡输出', cat: 'io', pins: [[-3, 0, 'w']] },
  70: { name: '输出', full: '关卡输出（带使能）', cat: 'io', pins: [[-3, 0, 'w'], [-1, -2, 1]] },
  73: { name: '输出', full: '关卡输出（2 位）', cat: 'io' },
  75: { name: '输出', full: '关卡输出（4 位）', cat: 'io' },
  77: { name: '计数输出', full: '关卡计数输出', cat: 'io' },
  78: { name: '自定义元件', full: '自定义元件', cat: 'custom' },
  79: { name: '输入', full: '关卡输入', cat: 'io' },
  81: { name: '输出', full: '关卡输出', cat: 'io' },
  83: { name: '内存探针', full: '内存探针', cat: 'memory' },
  91: { name: '屏幕', full: '屏幕', cat: 'io' },
  92: { name: '时间', full: '时间', cat: 'io' },
  93: { name: '键盘', full: '键盘', cat: 'io' },
  101: { name: '位移', full: '固定位移', cat: 'wiring' },
  104: gate('加一', '加一'),
  106: { name: '输入', full: '关卡输入', cat: 'io' },
  108: word2('取模', '取模'),
  109: splitter(2, -1),
  110: splitter(4, -1),
  111: maker(2, -1),
  112: maker(4, -1),
  114: { name: '拼接器', full: '拼接器', cat: 'wiring' },
  118: { name: 'RAM', full: '内存（RAM）', cat: 'memory' },
}

import officialNames from '../data/component-names.json'

export function kindInfo(kind: number): KindInfo {
  const base = KINDS[kind] ?? { name: `元件 #${kind}`, full: `元件 #${kind}`, cat: 'custom' as Category }
  // 名称和说明优先用游戏简体中文版的官方译名（取自游戏 translations 文件）
  const official = (officialNames as Record<string, { name: string; desc: string }>)[kind]
  if (!official) return base
  return { ...base, name: official.name, full: official.desc ? `${official.name}：${official.desc}` : official.name }
}

// 未旋转的偏移 → 旋转后的偏移（游戏里每次旋转 90°，顺时针）
export function rotate(dx: number, dy: number, turns: number): [number, number] {
  for (let i = 0; i < (turns & 3); i++) [dx, dy] = [-dy, dx]
  return [dx, dy]
}
