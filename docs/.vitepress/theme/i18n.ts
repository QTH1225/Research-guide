import { computed } from 'vue'
import { useData } from 'vitepress'

const messages = {
  'zh-CN': {
    lesson: (id: string) => `第 ${id} 节`,
    done: '✓ 已完成',
    draft: '框架待完善',
    markDone: '标记为已完成',
    markedDone: '已完成（点击取消）',
    progress: (d: number, n: number) => `已打卡 ${d} / ${n} 节`,
    continue: '继续阅读：',
    search: '筛选章节：输入编号、标题或阶段',
    empty: '没有匹配的章节。',
  },
  'en-US': {
    lesson: (id: string) => `Section ${id}`,
    done: '✓ Completed',
    draft: 'Outline',
    markDone: 'Mark as completed',
    markedDone: 'Completed (click to undo)',
    progress: (d: number, n: number) => `Completed ${d} / ${n}`,
    continue: 'Continue: ',
    search: 'Filter sections by number, title, or stage',
    empty: 'No matching sections.',
  },
}

export type Messages = typeof messages['zh-CN']

export function useI18n() {
  const { lang } = useData()
  return computed<Messages>(() => (messages as Record<string, Messages>)[lang.value] ?? messages['zh-CN'])
}
