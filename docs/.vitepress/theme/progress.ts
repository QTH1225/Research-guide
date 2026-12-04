import { reactive } from 'vue'
import { lessons } from '../guide'

// 学习进度保存在浏览器本地（localStorage），无需登录
const KEY = 'research-guide-progress-v2'
const LEGACY_KEY = 'research-guide-done'
const validKeys = new Set(lessons.map(lesson => lesson.key))
const state = reactive<{ done: string[] }>({ done: [] })
let loaded = false

function read(key: string): unknown {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') } catch { return null }
}

function strings(value: unknown): string[] {
  return Array.isArray(value) ? [...new Set(value.filter(item => typeof item === 'string'))] : []
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify({ done: state.done })) } catch {}
}

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  const saved = read(KEY)
  if (saved && typeof saved === 'object' && 'done' in saved) {
    state.done = strings(saved.done).filter(key => validKeys.has(key))
    return
  }

  for (const number of strings(read(LEGACY_KEY))) {
    const lesson = lessons.find(item => item.id === number)
    if (lesson && !state.done.includes(lesson.key)) {
      state.done.push(lesson.key)
    }
  }
  save()
}

export function useProgress() {
  load()
  return {
    state,
    isDone: (key: string) => state.done.includes(key),
    toggle(key: string) {
      const i = state.done.indexOf(key)
      if (i >= 0) state.done.splice(i, 1)
      else state.done.push(key)
      save()
    },
  }
}
