import { reactive } from 'vue'
import { legacyTaskKeys } from '../legacy-task-keys'

const LEGACY_KEY = 'research-guide-checks'
const checks = reactive<Record<string, boolean>>({})
let loaded = false

function read(key: string): Record<string, unknown> | undefined {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (value && typeof value === 'object' && !Array.isArray(value)) return value
  } catch {}
}

function storageKey(base: string) {
  return `research-guide-checks-v2:${base}`
}

function save(base: string) {
  try { localStorage.setItem(storageKey(base), JSON.stringify(checks)) } catch {}
}

function migrate(base: string) {
  const migrated = new Map<string, boolean | null>()
  for (const [path, value] of Object.entries(read(LEGACY_KEY) ?? {})) {
    if (!path.startsWith(base) || typeof value !== 'boolean') continue
    const match = /^guide\/(\d{2})(?:\.html|\/)?#(\d+)$/.exec(path.slice(base.length))
    if (!match) continue
    const key = legacyTaskKeys[`${match[1]}#${match[2]}`]
    if (!key) continue
    migrated.set(key, !migrated.has(key) || migrated.get(key) === value ? value : null)
  }
  return Object.fromEntries(migrated)
}

export function loadChecks(base: string) {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  const saved = read(storageKey(base))
  for (const [key, value] of Object.entries(saved ?? migrate(base))) {
    if (typeof value === 'boolean') checks[key] = value
  }
  if (!saved) save(base)
}

export function isChecked(key: string, fallback: boolean) {
  return checks[key] ?? fallback
}

export function setChecked(base: string, key: string, value: boolean) {
  checks[key] = value
  save(base)
}
