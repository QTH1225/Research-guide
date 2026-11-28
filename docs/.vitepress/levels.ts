// 关卡目录：编号、标题与章节。侧边栏、首页目录和上一关/下一关都从这里生成。
export interface Chapter {
  start: number
  title: string
  /** 一句话说明这一章学什么，显示在首页 */
  intro: string
}

export const chapters: Chapter[] = [
  { start: 1, title: '基础逻辑门', intro: '只用一种 NAND 门，拼出所有常见逻辑门。' },
  { start: 13, title: '真值表与计数', intro: '读懂真值表，学会用门电路数数。' },
  { start: 19, title: '加法与时序', intro: '让电路做加法，并开始理解"时间"。' },
  { start: 24, title: '字节运算', intro: '从 1 位扩展到 8 位，认识负数和选择器。' },
  { start: 32, title: '总线与存储', intro: '让电路记住数据，并在多个部件之间传递。' },
  { start: 39, title: 'Overture 电路', intro: '亲手组装第一台能跑程序的计算机。' },
  { start: 49, title: 'Overture 编程', intro: '在自己造的计算机上写机器码和汇编。' },
  { start: 56, title: '整数运算', intro: '比较、移位、乘除，补齐常用的整数部件。' },
  { start: 65, title: 'Symphony 电路', intro: '升级到更强的 Symphony 架构。' },
  { start: 81, title: '指令、栈与性能', intro: '函数调用、栈，以及让 CPU 跑得更快。' },
  { start: 87, title: '架构编程题', intro: '用自己的 CPU 解决几道经典编程题。' },
]

export const titles = [
  '从零开始', '与非门（NAND）', '非门（NOT）', '与门（AND）', '或非门（NOR）', '或门（OR）',
  '长明灯', '第二周期', '异或门（XOR）', '三路或门', '三路与门', '同或门（XNOR）',
  '逻辑试炼', '二进制速算', '成双成对', '奇数计数技术', '循环依赖', '信号计数',
  '半加器', '晚点到站', '超级加倍', '全加器', '奇变偶不变',
  '单字节与非', '单字节非门', '二进制开关', '可控反相器', '单字节加法', '负数', '数据选择器', '数值反转',
  '总线', '优雅存储', '整存整取', '二进制译码', '计数器', '2-4译码器', '3-8译码器',
  '逻辑整合', '川流不息', '方寸之间', '算术逻辑单元', '指令译码器', '条件判断', '计算核心', '立即数', '程序', '图灵完备',
  '打孔编程', '汇编程序', '三番两次', '条件跳转', '道破心机', '高速掩码', '路在脚下',
  '整型常量', '整型异或', '整数判等', '无符号小于', '有符号小于', '前导零计数', '逻辑右移', '算术右移', '独热编码',
  '大步流星', '条分缕析', '举一反三', '更新换代', '千头万绪', '读写交互', '引擎发动', '归并判定',
  '乘法器', '原装直达', '除法器', '指令折跃', '模余器', '内存', '记忆永存', '输入输出',
  '如此包装', '后来居上', '函数调用', '绝对美感', '快速乐章', '轻快序曲',
  '尼姆博弈', '千变万化', '首字大写', '美味排行', '汉诺塔',
]

export interface Level {
  num: number
  /** 两位编号，如 "07" */
  id: string
  title: string
  link: string
  chapter: Chapter
}

export const levels: Level[] = titles.map((title, i) => {
  const num = i + 1
  const id = String(num).padStart(2, '0')
  const chapter = [...chapters].reverse().find(c => num >= c.start)!
  return { num, id, title, link: `/levels/${id}`, chapter }
})

export function chapterLevels(chapter: Chapter) {
  return levels.filter(l => l.chapter === chapter)
}
