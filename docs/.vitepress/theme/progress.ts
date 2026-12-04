import { reactive } from 'vue'
import { lessons } from '../guide'
import { legacyLessons } from '../legacy-lessons'

// 学习进度保存在浏览器本地（localStorage），无需登录
const KEY = 'research-guide-progress-v2'
const LEGACY_KEY = 'research-guide-done'
const validKeys = new Set(lessons.map(lesson => lesson.key))
const state = reactive<{ done: string[]; pending: string[] }>({ done: [], pending: [] })
let loaded = false

function read(key: string): unknown {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') } catch { return null }
}

function strings(value: unknown): string[] {
  return Array.isArray(value) ? [...new Set(value.filter(item => typeof item === 'string'))] : []
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch {}
}

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  const saved = read(KEY)
  if (saved && typeof saved === 'object' && 'done' in saved && 'pending' in saved) {
    state.done = strings(saved.done).filter(key => validKeys.has(key))
    state.pending = strings(saved.pending).filter(number => legacyLessons(number).length > 1)
    return
  }

  for (const number of strings(read(LEGACY_KEY))) {
    const candidates = legacyLessons(number)
    if (candidates.length === 1 && !state.done.includes(candidates[0].key)) {
      state.done.push(candidates[0].key)
    } else if (candidates.length > 1) {
      state.pending.push(number)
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
    resolve(number: string, key: string) {
      const index = state.pending.indexOf(number)
      if (index < 0 || !legacyLessons(number).some(lesson => lesson.key === key)) return
      if (!state.done.includes(key)) state.done.push(key)
      state.pending.splice(index, 1)
      save()
    },
  }
}
