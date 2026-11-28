<script setup lang="ts">
// 按存档一比一复刻游戏里的实际接线：元件位置、导线走向和游戏完全一致，
// 线画得更细，所以更松散好认。点一根线看整条线路连到哪些元件，点元件看它接出去的所有线。
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import shapes from '../../data/shapes.json'
import { kindInfo, KINDS, rotate } from '../boardKinds'

const props = defineProps<{ name: string; title?: string }>()

type Comp = [number, number, number, number, number, string]
interface Board { box: [number, number, number, number]; comps: Comp[]; wires: number[][] }

const loaders = import.meta.glob('../../data/boards/*.json', { import: 'default' }) as Record<string, () => Promise<Board>>
// 读写端口、内存一类的大元件，引脚在外框外侧
const PORT_KINDS = new Set([53, 54, 56, 118])
// 按字节（多位）工作的元件；其余元件的引脚默认是 1 位
const WORD_KINDS = new Set([18, 19, 20, 21, 22, 23, 24, 25, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 42, 46, 54, 55, 56, 61, 62, 69, 70, 79, 81, 83, 101, 104, 108, 114, 115, 116, 118])
const board = shallowRef<Board>()
const missing = ref(false)

// ---------- 解析：线路（net）、引脚、位宽 ----------
interface Wire { pts: number[]; net: number }
interface Part { i: number; kind: number; x: number; y: number; rot: number; w: number; label: string; body: [number, number, number, number]; pins: { x: number; y: number; net: number }[] }
const wires = shallowRef<Wire[]>([])
const parts = shallowRef<Part[]>([])
const netWidth = shallowRef<number[]>([])
const joints = shallowRef<[number, number][]>([])

function build(b: Board) {
  const key = (x: number, y: number) => x + ',' + y
  const parent = new Map<string, string>()
  const find = (k: string): string => { let p = parent.get(k) ?? k; if (p !== k) { p = find(p); parent.set(k, p) } return p }
  const union = (a: string, c: string) => { parent.set(find(a), find(c)) }
  const ends = new Map<string, number>()
  for (const w of b.wires) {
    const a = key(w[1], w[2]), z = key(w[w.length - 2], w[w.length - 1])
    union(a, z)
    ends.set(a, (ends.get(a) ?? 0) + 1); ends.set(z, (ends.get(z) ?? 0) + 1)
  }
  const ids = new Map<string, number>()
  const netOf = (k: string) => { const r = find(k); if (!ids.has(r)) ids.set(r, ids.size); return ids.get(r)! }
  wires.value = b.wires.map(w => ({ pts: w.slice(1), net: netOf(key(w[1], w[2])) }))
  joints.value = [...ends].filter(([, n]) => n >= 3).map(([k]) => k.split(',').map(Number) as [number, number])

  const widths: number[] = []
  const list: Part[] = b.comps.map(([kind, x, y, rot, w, label], i) => {
    const s = (shapes as Record<string, [string, number, number, number, number]>)[kind] ?? ['', -1, -1, 1, 1]
    const [ax, ay] = rotate(s[1], s[2], rot), [bx, by] = rotate(s[3], s[4], rot)
    const body: Part['body'] = [Math.min(ax, bx), Math.min(ay, by), Math.max(ax, bx), Math.max(ay, by)]
    const info = KINDS[kind]
    const pins: Part['pins'] = []
    // 落在元件外形附近的导线端点都算这个元件的引脚（端口类元件的引脚会伸出外框一格多）
    const margin = PORT_KINDS.has(kind) ? 1.6 : 0.75
    for (const [k] of ends) {
      const [px, py] = k.split(',').map(Number)
      const dx = px - x, dy = py - y
      if (dx < body[0] - margin || dx > body[2] + margin || dy < body[1] - margin || dy > body[3] + margin) continue
      const net = netOf(k)
      pins.push({ x: px, y: py, net })
      const [lx, ly] = rotate(dx, dy, (4 - (rot & 3)) & 3)
      const spec = info?.pins?.find(p => p[0] === lx && p[1] === ly)
      // 没有登记的引脚：字节类元件按元件位宽算，其余（逻辑门、1 位输入输出、拆分器的位线一侧）按 1 位算
      const bitsWide = spec ? (spec[2] === 'w' ? w : spec[2]) : (WORD_KINDS.has(kind) ? w : 1)
      widths[net] = Math.max(widths[net] ?? 1, bitsWide)
    }
    return { i, kind, x, y, rot, w, label, body, pins }
  })
  parts.value = list
  netWidth.value = Array.from({ length: ids.size }, (_, n) => widths[n] ?? 1)
}

// ---------- 视图：缩放和拖动 ----------
const svg = ref<SVGSVGElement>()
const view = ref({ x: 0, y: 0, w: 10, h: 10 })
const pad = 2
function fit() {
  const b = board.value!.box
  view.value = { x: b[0] - pad, y: b[1] - pad, w: b[2] - b[0] + pad * 2, h: b[3] - b[1] + pad * 2 }
}
const viewBox = computed(() => `${view.value.x} ${view.value.y} ${view.value.w} ${view.value.h}`)
function zoom(factor: number, cx?: number, cy?: number) {
  const v = view.value
  const ox = cx ?? v.x + v.w / 2, oy = cy ?? v.y + v.h / 2
  const w = Math.min(Math.max(v.w * factor, 6), 400), h = v.h * (w / v.w)
  view.value = { x: ox - (ox - v.x) * (w / v.w), y: oy - (oy - v.y) * (h / v.h), w, h }
}
function toBoard(e: { clientX: number; clientY: number }) {
  const r = svg.value!.getBoundingClientRect()
  const s = Math.max(view.value.w / r.width, view.value.h / r.height)
  const ox = (r.width * s - view.value.w) / 2, oy = (r.height * s - view.value.h) / 2
  return [view.value.x - ox + (e.clientX - r.left) * s, view.value.y - oy + (e.clientY - r.top) * s, s]
}
function onWheel(e: WheelEvent) {
  if (!e.ctrlKey && !active.value && !full.value) return   // 没点进图时滚轮照常滚动页面
  e.preventDefault()
  const [x, y] = toBoard(e)
  zoom(e.deltaY > 0 ? 1.15 : 1 / 1.15, x, y)
}
// 指针：单指拖动平移、双指捏合缩放、没移动就算点击
const pointers = new Map<number, { x: number; y: number }>()
let moved = false
let pinch = 0
function onDown(e: PointerEvent) {
  active.value = true
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  if (pointers.size === 1) moved = false
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); moved = true }
  try { (e.currentTarget as Element).setPointerCapture(e.pointerId) } catch { /* 合成事件没有活动指针 */ }
}
function onMove(e: PointerEvent) {
  const last = pointers.get(e.pointerId)
  if (!last) { hover(e); return }
  if (pointers.size === 2) {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const [a, b] = [...pointers.values()]
    const d = Math.hypot(a.x - b.x, a.y - b.y)
    if (pinch > 0 && d > 0) { const [x, y] = toBoard({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 }); zoom(pinch / d, x, y) }
    pinch = d
    return
  }
  const dx = e.clientX - last.x, dy = e.clientY - last.y
  if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return
  moved = true
  tip.value = null
  const s = toBoard(e)[2]
  view.value = { ...view.value, x: view.value.x - dx * s, y: view.value.y - dy * s }
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
}
function onUp(e: PointerEvent) {
  if (!pointers.delete(e.pointerId)) return
  if (pointers.size || moved) return
  // 没拖动就当作点击：找最近的导线或元件
  const [x, y, s] = toBoard(e)
  pick(x, y, Math.max(0.6, 8 * s))
}
const active = ref(false)

// 悬停提示元件名
const tip = ref<{ x: number; y: number; text: string } | null>(null)
function hover(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  const [x, y] = toBoard(e)
  const p = partAt(x, y)
  if (!p) { tip.value = null; return }
  const r = svg.value!.getBoundingClientRect()
  const info = kindInfo(p.kind)
  tip.value = { x: e.clientX - r.left + 14, y: e.clientY - r.top + 14, text: (p.label ? `「${p.label}」` : '') + info.full + (p.w > 1 ? `（${p.w} 位）` : '') }
}

// 全屏
const root = ref<HTMLElement>()
const full = ref(false)
function toggleFull() {
  full.value = !full.value
  document.documentElement.style.overflow = full.value ? 'hidden' : ''
  requestAnimationFrame(() => (focusSel.value ? focusOnSelection() : fit()))
}
function onKey(e: KeyboardEvent) { if (e.key === 'Escape' && full.value) toggleFull() }

// 缩放到选中的线路和元件
const focusSel = ref(false)
function focusOnSelection() {
  const xs: number[] = [], ys: number[] = []
  for (const w of wires.value) if (selNets.value.has(w.net)) for (let k = 0; k < w.pts.length; k += 2) { xs.push(w.pts[k]); ys.push(w.pts[k + 1]) }
  for (const p of parts.value) if (related.value.has(p.i)) { xs.push(p.x + p.body[0], p.x + p.body[2]); ys.push(p.y + p.body[1], p.y + p.body[3]) }
  if (!xs.length) return
  const l = Math.min(...xs) - 3, t = Math.min(...ys) - 3, w = Math.max(...xs) + 3 - l, h = Math.max(...ys) + 3 - t
  view.value = { x: l, y: t, w: Math.max(w, 8), h: Math.max(h, 8) }
  focusSel.value = true
}

// ---------- 选择 ----------
const selNets = ref(new Set<number>())
const selPart = ref<number | null>(null)
const status = ref('')
function segDist(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy
  const t = l ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l)) : 0
  return Math.hypot(px - ax - t * dx, py - ay - t * dy)
}
const partAt = (x: number, y: number) =>
  parts.value.find(p => x >= p.x + p.body[0] && x <= p.x + p.body[2] && y >= p.y + p.body[1] && y <= p.y + p.body[3])
function pick(x: number, y: number, tol: number) {
  const part = partAt(x, y)
  if (part) return selectPart(part)
  let best: Wire | null = null, bestD = tol
  for (const w of wires.value) for (let k = 0; k + 3 < w.pts.length; k += 2) {
    const d = segDist(x, y, w.pts[k], w.pts[k + 1], w.pts[k + 2], w.pts[k + 3])
    if (d < bestD) { bestD = d; best = w }
  }
  if (best) return selectNet(best.net)
  clear()
}
const partsOnNet = (net: number) => parts.value.filter(p => p.pins.some(q => q.net === net))
function describe(list: Part[]) {
  const count = new Map<string, number>()
  for (const p of list) { const n = (p.label ? `「${p.label}」` : '') + kindInfo(p.kind).name; count.set(n, (count.get(n) ?? 0) + 1) }
  return [...count].map(([n, c]) => c > 1 ? `${n} ×${c}` : n).join('、')
}
function selectNet(net: number) {
  selPart.value = null
  selNets.value = new Set([net])
  const w = netWidth.value[net]
  status.value = `这条线路是 ${w === 1 ? '1 位' : w + ' 位'}，连接：${describe(partsOnNet(net)) || '（没有接到元件）'}`
}
function selectPart(p: Part) {
  selPart.value = p.i
  selNets.value = new Set(p.pins.map(q => q.net))
  const info = kindInfo(p.kind)
  const width = p.w > 1 ? `（${p.w} 位）` : ''
  status.value = `${p.label ? `「${p.label}」` : ''}${info.full}${width}。接了 ${selNets.value.size} 条线路。`
    + (p.kind === 118 ? '内存不直接接线，由读取端口和写入端口关联到它来读写。' : '')
}
function clear() { selNets.value = new Set(); selPart.value = null; status.value = '' }
const related = computed(() => {
  const set = new Set<number>()
  for (const n of selNets.value) for (const p of partsOnNet(n)) set.add(p.i)
  return set
})
const dim = computed(() => selNets.value.size > 0)

// ---------- 绘制辅助 ----------
const pathOf = (pts: number[]) => 'M' + pts.join(' ').replace(/(\S+ \S+) /g, '$1 L')
const textUnits = (text: string) => [...text].reduce((v, c) => v + (c.charCodeAt(0) > 255 ? 1 : 0.6), 0)
// 元件名的排法：又高又窄的元件（译码器、分线器）竖着写，其余横着写；字号按空间缩放
function nameLayout(p: Part) {
  const text = p.label || kindInfo(p.kind).name
  const w = p.body[2] - p.body[0], h = p.body[3] - p.body[1]
  const vertical = h > w * 1.6
  const along = vertical ? h : w, across = vertical ? w : h
  const size = Math.min(0.9, across * 0.62, (along * 0.9) / Math.max(textUnits(text), 1))
  return { text, vertical, size, x: p.x + (p.body[0] + p.body[2]) / 2, y: p.y + (p.body[1] + p.body[3]) / 2 }
}
// 引脚编号（译码器输出号、分线器/集线器位号），画在元件外侧、引脚旁边，不压元件名
function pinLabels(p: Part) {
  const labels = KINDS[p.kind]?.labels ?? []
  return labels.map(([lx, ly, t]) => {
    const out = lx > 0 ? 0.45 : lx < 0 ? -0.45 : 0
    const [dx, dy] = rotate(lx + out, ly - 0.34, p.rot)
    return { x: p.x + dx, y: p.y + dy, t }
  })
}

onMounted(async () => {
  window.addEventListener('keydown', onKey)
  const load = loaders[`../../data/boards/${props.name}.json`]
  if (!load) { missing.value = true; return }
  board.value = await load()
  build(board.value)
  fit()
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  if (full.value) document.documentElement.style.overflow = ''
})
const legend = computed(() => {
  const cats = new Set(parts.value.map(p => kindInfo(p.kind).cat))
  return ([['io', '关卡输入输出'], ['memory', '存储'], ['switch', '开关/选择器'], ['wiring', '拆分/合并/译码'], ['logic', '逻辑与运算'], ['custom', '自定义元件']] as const).filter(([c]) => cats.has(c))
})
</script>

<template>
  <figure v-if="!missing" ref="root" class="board" :class="{ active, full }">
    <figcaption class="board-head">
      <span class="board-title">{{ title ?? `存档 ${name} 的实际接线` }}</span>
      <div class="board-buttons">
        <button v-if="selNets.size" type="button" @click="focusOnSelection">定位选中</button>
        <button type="button" aria-label="放大" @click="zoom(1 / 1.3)">＋</button>
        <button type="button" aria-label="缩小" @click="zoom(1.3)">－</button>
        <button type="button" @click="fit(); clear(); focusSel = false">复位</button>
        <button type="button" @click="toggleFull">{{ full ? '退出全屏' : '全屏' }}</button>
      </div>
    </figcaption>
    <div class="board-stage">
    <svg
      ref="svg" class="board-canvas" :viewBox="viewBox" preserveAspectRatio="xMidYMid meet"
      :style="board ? { aspectRatio: `${board.box[2] - board.box[0] + pad * 2} / ${board.box[3] - board.box[1] + pad * 2}` } : undefined"
      role="img" :aria-label="`${name} 的接线图`"
      @wheel="onWheel" @pointerdown="onDown" @pointermove="onMove" @pointerup="onUp" @pointercancel="onUp" @pointerleave="tip = null"
    >
      <defs>
        <pattern :id="`grid-${name}`" width="1" height="1" patternUnits="userSpaceOnUse" x="-0.5" y="-0.5">
          <circle cx="0.5" cy="0.5" r="0.045" class="board-dot" />
        </pattern>
      </defs>
      <rect v-if="board" :x="view.x - 50" :y="view.y - 50" :width="view.w + 100" :height="view.h + 100" :fill="`url(#grid-${name})`" />
      <g class="board-wires">
        <path
          v-for="(w, i) in wires" :key="i" :d="pathOf(w.pts)"
          :class="[netWidth[w.net] > 1 ? 'bus' : 'bit', { hot: selNets.has(w.net), fade: dim && !selNets.has(w.net) }]"
        />
      </g>
      <g class="board-joints">
        <circle v-for="([x, y], i) in joints" :key="i" :cx="x" :cy="y" r="0.22" />
      </g>
      <g
        v-for="p in parts" :key="p.i" class="board-part" :class="['cat-' + kindInfo(p.kind).cat, { sel: selPart === p.i, rel: related.has(p.i) && selPart !== p.i, fade: dim && !related.has(p.i) }]"
      >
        <rect :x="p.x + p.body[0]" :y="p.y + p.body[1]" :width="p.body[2] - p.body[0]" :height="p.body[3] - p.body[1]" rx="0.25" />
        <text
          v-for="n in [nameLayout(p)]" :key="'n'" class="part-name" :x="n.x" :y="n.y" :font-size="n.size"
          :transform="n.vertical ? `rotate(90 ${n.x} ${n.y})` : undefined"
        >{{ n.text }}</text>
        <text v-for="(l, k) in pinLabels(p)" :key="'l' + k" class="pin-label" :x="l.x" :y="l.y">{{ l.t }}</text>
        <circle v-for="(q, k) in p.pins" :key="k" :cx="q.x" :cy="q.y" r="0.2" :class="netWidth[q.net] > 1 ? 'bus' : 'bit'" class="pin" />
      </g>
    </svg>
    <div v-if="tip" class="board-tip" :style="{ left: tip.x + 'px', top: tip.y + 'px' }">{{ tip.text }}</div>
    </div>
    <div class="board-foot">
      <p class="board-status" aria-live="polite">{{ status || '点一根线，看整条线路连到哪些元件；点元件，看它接出去的线。拖动平移，点进图后滚轮缩放，手机上双指缩放。' }}</p>
      <div class="board-legend">
        <span><i class="bit" />1 位线</span><span><i class="bus" />多位线（字节等）</span>
        <span v-for="[c, t] in legend" :key="c"><b :class="'cat-' + c" />{{ t }}</span>
      </div>
    </div>
  </figure>
  <p v-else class="warning">找不到存档 {{ name }} 的接线数据，请运行 npm run boards。</p>
</template>
