import { reactive, watch } from 'vue'

// 学习进度保存在浏览器本地（localStorage），无需登录
const KEY = 'research-guide-done'
const state = reactive<{ done: string[] }>({ done: [] })
let loaded = false

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try { state.done = JSON.parse(localStorage.getItem(KEY) || '[]') } catch { state.done = [] }
  watch(() => state.done, v => localStorage.setItem(KEY, JSON.stringify(v)), { deep: true })
}

export function useProgress() {
  load()
  return {
    state,
    isDone: (id: string) => state.done.includes(id),
    toggle(id: string) {
      const i = state.done.indexOf(id)
      if (i >= 0) state.done.splice(i, 1)
      else state.done.push(id)
    },
  }
}
