<script setup lang="ts">
// 一张可交互的接线图：点方块看来龙去脉；逐段看图；能直接算的小电路可以拨动输入
import { computed, nextTick, onMounted, ref } from 'vue'
import panels from '../../data/panels.json'
import { useI18n } from '../i18n'

const props = defineProps<{ level: string | number; index?: number }>()
const t = useI18n()

type Row = [string[], string, string[]]
interface Panel { title: string; rows: Row[]; file: string }

const loaders = import.meta.glob('../../figures/*.svg', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>

const id = String(props.level).padStart(2, '0')
const index = props.index ?? 1
const panel = (panels as Record<string, Panel[]>)[id]?.[index - 1]
const rows = panel?.rows ?? []
const svgHtml = ref('')
const canvas = ref<HTMLElement>()
const message = ref('')
const cursor = ref(-1)
const inputs = ref<string[]>([])
const values = ref<Record<string, number>>({})
const outputs = ref<string[]>([])
const tableOpen = ref(false)
const status = computed(() => message.value || t.value.circuitHint)

const OPS: Record<string, (...v: number[]) => number> = {
  NAND: (...v) => 1 - Number(v.every(Boolean)),
  AND: (...v) => Number(v.every(Boolean)), AND3: (...v) => Number(v.every(Boolean)),
  OR: (...v) => Number(v.some(Boolean)), OR3: (...v) => Number(v.some(Boolean)),
  NOR: (...v) => 1 - Number(v.some(Boolean)),
  XOR: (a, b) => a ^ b, XNOR: (a, b) => 1 - (a ^ b), NOT: a => 1 - a,
}

let groups: SVGGElement[] = []
let edges: { el: SVGGElement; ends: string[] }[] = []
const byId = new Map<string, SVGGElement>()
let chosen: SVGGElement | null = null
const nodeId = (el: Element) => el.querySelector('title')?.textContent ?? ''
const nodeLabel = (el?: Element) => el ? [...el.querySelectorAll('text')].map(x => x.textContent).join('') : ''

function focusNode(node: SVGGElement | null) {
  chosen = node
  const key = node ? nodeId(node) : ''
  cursor.value = /^g\d+$/.test(key) ? Number(key.slice(1)) : -1
  const neighbors = new Set(key ? [key] : [])
  for (const { el, ends } of edges) {
    const active = ends.includes(key)
    if (active) ends.forEach(x => neighbors.add(x))
    el.classList.toggle('hot', active)
    el.classList.toggle('fade', !!node && !active)
  }
  for (const el of groups) {
    el.classList.toggle('sel', el === node)
    el.classList.toggle('fade', !!node && !neighbors.has(nodeId(el)))
    el.setAttribute('aria-pressed', String(el === node))
  }
  if (!node) { message.value = ''; return }
  const sep = t.value.sep
  const adjacent = (dir: number) => [...new Set(edges.filter(e => e.ends[dir] === key).map(e => nodeLabel(byId.get(e.ends[1 - dir]))))].join(sep)
  const from = adjacent(1), to = adjacent(0)
  message.value = [from && `${t.value.from} ${from}`, `【${nodeLabel(node)}】`, to && `${t.value.to} ${to}`].filter(Boolean).join(' → ')
}

function showPart(i: number) {
  const node = byId.get('g' + i)
  if (!node) return
  focusNode(node)
  const [src, op, dst] = rows[i]
  const sep = t.value.sep
  message.value = `${t.value.step(i + 1, rows.length)}${src.join(sep)} → 【${op}】 → ${dst.join(sep)}`
  const box = canvas.value!, r = node.getBoundingClientRect(), b = box.getBoundingClientRect()
  if (r.left < b.left || r.right > b.right) box.scrollLeft += r.left - b.left - (b.width - r.width) / 2
}

function evaluate() {
  const v = { ...values.value }
  for (const [src, op, [dst]] of rows) v[dst] = OPS[op](...src.map(n => v[n] ?? 0))
  values.value = v
  for (const el of groups) {
    if (!nodeId(el).startsWith('g')) el.classList.toggle('live', v[nodeLabel(el)] === 1)
  }
}

function flip(name: string) {
  values.value[name] ^= 1
  evaluate()
}

onMounted(async () => {
  if (!panel) return
  svgHtml.value = await loaders[`../../figures/${panel.file}`]()
  await nextTick()
  const svg = canvas.value!.querySelector('svg')!
  const vb = svg.viewBox.baseVal
  svg.removeAttribute('width'); svg.removeAttribute('height')
  svg.style.width = Math.max(300, Math.ceil(vb.width * 1.15)) + 'px'
  svg.querySelector('title')!.textContent = panel.title
  groups = [...svg.querySelectorAll<SVGGElement>('g.node')]
  groups.forEach(el => byId.set(nodeId(el), el))
  edges = [...svg.querySelectorAll<SVGGElement>('g.edge')].map(el => ({ el, ends: nodeId(el).split('->') }))
  for (const node of groups) {
    node.setAttribute('role', 'button')
    node.setAttribute('tabindex', '0')
    node.setAttribute('aria-label', t.value.nodeLabel(nodeLabel(node)))
    const toggle = () => focusNode(node === chosen ? null : node)
    node.addEventListener('click', toggle)
    node.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle() } })
  }
  // 全部由已知逻辑门组成、输入不超过 4 个的小电路，可以直接拨动输入看结果
  const simulatable = rows.length > 0 && rows.every(([, op, dst]) => op in OPS && dst.length === 1)
  if (simulatable) {
    const produced = new Set(rows.flatMap(r => r[2]))
    const used = new Set(rows.flatMap(r => r[0]))
    const ins = [...new Set(rows.flatMap(r => r[0]).filter(n => !produced.has(n)))]
    if (ins.length > 0 && ins.length <= 4) {
      inputs.value = ins
      outputs.value = [...produced].filter(n => !used.has(n))
      values.value = Object.fromEntries(ins.map(n => [n, 0]))
      evaluate()
    }
  }
})

const atStart = computed(() => cursor.value <= 0)
const atEnd = computed(() => cursor.value === rows.length - 1)
</script>

<template>
  <figure v-if="panel" class="circuit">
    <figcaption class="circuit-head">
      <span class="circuit-title">{{ panel.title }}</span>
      <div class="circuit-buttons">
        <button type="button" :disabled="atStart" @click="showPart(cursor - 1)">{{ t.stepPrev }}</button>
        <button type="button" :disabled="atEnd" @click="showPart(cursor + 1)">{{ cursor < 0 ? t.stepStart : t.stepNext }}</button>
        <button type="button" @click="focusNode(null)">{{ t.showAll }}</button>
      </div>
    </figcaption>
    <div ref="canvas" class="circuit-canvas" tabindex="0" :aria-label="t.canvasLabel" v-html="svgHtml" />
    <div v-if="inputs.length" class="circuit-sim">
      <span class="sim-label">{{ t.flipInputs }}</span>
      <button
        v-for="name in inputs" :key="name" type="button" class="bit"
        :aria-pressed="values[name] === 1" @click="flip(name)"
      >{{ name }} = {{ values[name] }}</button>
      <span class="sim-out">
        <span v-for="name in outputs" :key="name" class="bit-out" :class="{ on: values[name] === 1 }">{{ name }} = {{ values[name] }}</span>
      </span>
    </div>
    <p class="circuit-status" aria-live="polite">{{ status }}</p>
    <details class="circuit-table" @toggle="tableOpen = ($event.target as HTMLDetailsElement).open">
      <summary>{{ t.tableToggle }}</summary>
      <table v-if="tableOpen">
        <thead><tr><th>#</th><th>{{ t.colFrom }}</th><th>{{ t.colVia }}</th><th>{{ t.colTo }}</th></tr></thead>
        <tbody>
          <tr v-for="([src, op, dst], i) in rows" :key="i">
            <td>{{ i + 1 }}</td><td>{{ src.join(t.sep) }}</td><td>{{ op }}</td><td>{{ dst.join(t.sep) }}</td>
          </tr>
        </tbody>
      </table>
    </details>
  </figure>
  <p v-else class="warning">{{ t.missing(id, index) }}</p>
</template>
