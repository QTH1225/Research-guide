import { reactive } from 'vue'

const API_URL = 'https://events.vercount.one/api/v2/log'
const CACHE_KEY = 'research-guide-vercount-cache'
const TIMEOUT_MS = 5000

export interface SiteStatsState {
  status: 'idle' | 'ready' | 'local' | 'error'
  sitePv: number | null
  siteUv: number | null
}

const state = reactive<SiteStatsState>({
  status: 'idle',
  sitePv: null,
  siteUv: null,
})

let lastTrackedUrl = ''
let activeController: AbortController | null = null
let requestSeq = 0

function isLocalHost(hostname: string): boolean {
  return (
    !hostname ||
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '0.0.0.0' ||
    hostname === '[::1]' ||
    hostname.endsWith('.local')
  )
}

function uvCookieName(): string {
  const host = (window.location.host || 'unknown-host').replace(/[^a-zA-Z0-9_-]/g, '_')
  return `vercount_uv_${host}`
}

function consumeIsNewUv(): boolean {
  const name = uvCookieName()
  const existing = document.cookie.split('; ').find(row => row.startsWith(`${name}=`))
  if (existing?.slice(name.length + 1) === '1') return false
  document.cookie = `${name}=1; path=/; max-age=31536000; samesite=lax`
  return true
}

function readCache(): { sitePv: number; siteUv: number } | null {
  try {
    const raw = JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null')
    if (raw && typeof raw.sitePv === 'number' && typeof raw.siteUv === 'number') {
      return raw
    }
  } catch {}
  return null
}

function writeCache(sitePv: number, siteUv: number) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ sitePv, siteUv }))
  } catch {}
}

function parseNumber(value: unknown): number | null {
  const n = Number(value)
  return Number.isFinite(n) && n >= 0 ? n : null
}

export async function trackPageView(routePath: string, skip = false): Promise<void> {
  if (typeof window === 'undefined' || skip) return

  if (isLocalHost(window.location.hostname) || !window.location.protocol.startsWith('http')) {
    state.status = 'local'
    return
  }

  // 去掉 query 与 hash，保证同一章节不同锚点不重复计数
  const resolved = new URL(routePath || window.location.pathname, window.location.origin)
  const url = `${resolved.origin}${resolved.pathname}`
  if (url === lastTrackedUrl) return
  lastTrackedUrl = url

  const seq = ++requestSeq
  activeController?.abort()
  const controller = new AbortController()
  activeController = controller
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const isNewUv = consumeIsNewUv()
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, isNewUv }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const json = await res.json()
    const payload = json?.data ?? json ?? {}
    const sitePv = parseNumber(payload.site_pv)
    const siteUv = parseNumber(payload.site_uv)
    if (sitePv === null || siteUv === null) throw new Error('Invalid stats payload')

    if (seq !== requestSeq) return
    state.sitePv = sitePv
    state.siteUv = siteUv
    state.status = 'ready'
    writeCache(sitePv, siteUv)
  } catch {
    if (seq !== requestSeq) return
    const cached = readCache()
    if (cached) {
      state.sitePv = cached.sitePv
      state.siteUv = cached.siteUv
      state.status = 'ready'
    } else {
      state.status = 'error'
    }
  } finally {
    window.clearTimeout(timer)
  }
}

export function useSiteStats(): SiteStatsState {
  return state
}
