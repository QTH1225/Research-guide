import { computed } from 'vue'
import { useData } from 'vitepress'

// 组件界面文字的双语字典。新增语言时在这里补一列即可。
const messages = {
  'zh-CN': {
    circuitHint: '点击图中任意方块，看它从哪里来、送到哪里去。',
    stepPrev: '上一步',
    stepStart: '一步步看',
    stepNext: '下一步',
    showAll: '看全图',
    step: (i: number, n: number) => `第 ${i}/${n} 步：`,
    from: '来自',
    to: '送往',
    flipInputs: '拨动输入：',
    tableToggle: '用表格逐行对照',
    colFrom: '从哪里来',
    colVia: '经过什么',
    colTo: '到哪里去',
    canvasLabel: '接线图，可左右滑动',
    nodeLabel: (name: string) => `查看 ${name} 的连接`,
    missing: (id: string, i: number) => `找不到第 ${id} 关的第 ${i} 张图。`,
    sep: '、',
    level: (id: string) => `第 ${id} 关`,
    done: '✓ 已通关',
    wantAnswer: '想直接看答案？',
    importHint: ['导入', '攻略存档', '后，在本关的方案列表里打开', '即可。'],
    downloadOnly: '只下载本关文件',
    markDone: '我通关了，标记一下',
    markedDone: '✓ 已标记通关（点击取消）',
    progress: (d: number, n: number) => `已标记通关 ${d} / ${n}`,
    continue: '继续：',
    search: '搜索关卡：编号或名称',
    empty: '没有找到匹配的关卡，试试只输入编号。',
  },
  'en-US': {
    circuitHint: 'Click any box in the diagram to see where it comes from and where it goes.',
    stepPrev: 'Back',
    stepStart: 'Step through',
    stepNext: 'Next',
    showAll: 'Show all',
    step: (i: number, n: number) => `Step ${i}/${n}: `,
    from: 'from',
    to: 'to',
    flipInputs: 'Toggle inputs:',
    tableToggle: 'Show as a table',
    colFrom: 'From',
    colVia: 'Through',
    colTo: 'To',
    canvasLabel: 'Wiring diagram, scroll horizontally',
    nodeLabel: (name: string) => `Show connections of ${name}`,
    missing: (id: string, i: number) => `Diagram ${i} of level ${id} not found.`,
    sep: ', ',
    level: (id: string) => `Level ${id}`,
    done: '✓ Solved',
    wantAnswer: 'Just want the answer?',
    importHint: ['Import the ', 'guide saves', ', then open this level and pick', '.'],
    downloadOnly: 'Download this level only',
    markDone: 'I solved it — mark as done',
    markedDone: '✓ Marked as solved (click to undo)',
    progress: (d: number, n: number) => `Solved ${d} / ${n}`,
    continue: 'Continue: ',
    search: 'Search levels by number or name',
    empty: 'No matching level. Try just the number.',
  },
}

export type Messages = typeof messages['zh-CN']

export function useI18n() {
  const { lang } = useData()
  return computed<Messages>(() => (messages as Record<string, Messages>)[lang.value] ?? messages['zh-CN'])
}
