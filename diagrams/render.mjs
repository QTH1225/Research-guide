// 由 diagrams.txt 生成每关的接线图 SVG 和交互数据。
// 用法：npm run diagrams
//
// diagrams.txt 格式：
//   "22 图标题"      开始第 22 关的第一张图
//   "@ 图标题"       同一关的下一张图
//   "A,B | XOR | P"  一行连接：输入（逗号分隔） | 元件或操作 | 输出（逗号分隔）
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { instance } from '@viz-js/viz'

const here = path.dirname(fileURLToPath(import.meta.url))
const figures = path.resolve(here, '../docs/.vitepress/figures')
const dataFile = path.resolve(here, '../docs/.vitepress/data/panels.json')

// 节点文字按显示宽度折行（中文算 2 个单位）
function wrap(text) {
  const lines = ['']
  let units = 0
  for (const char of text) {
    const w = char.charCodeAt(0) > 255 ? 2 : 1
    if (units + w > 24) { lines.push(''); units = 0 }
    lines[lines.length - 1] += char
    units += w
  }
  return lines
}

function parse(source) {
  const levels = {}
  let level, section
  for (const line of source.trim().split(/\r?\n/)) {
    if (!line.includes(' | ') && /^(\d\d |@ )/.test(line)) {
      if (/^\d\d /.test(line)) level = levels[line.slice(0, 2)] = []
      section = { title: line.replace(/^(\d\d |@ )/, ''), rows: [] }
      level.push(section)
      continue
    }
    const [inputs, gate, outputs] = line.split(' | ')
    section.rows.push([inputs.split(','), gate, outputs.split(',')])
  }
  return levels
}

function toDot(prefix, rows) {
  const dot = [
    'digraph G {',
    'graph [rankdir=LR, bgcolor="transparent", pad=0.2, nodesep=0.24, ranksep=0.42, splines=polyline, outputorder=edgesfirst];',
    'node [shape=box, style="rounded,filled", fontname="Microsoft YaHei", fontsize=14, margin="0.13,0.09", penwidth=1.2];',
    'edge [arrowsize=0.62, penwidth=1.45];',
  ]
  const ids = new Map()
  const node = (id, text, gate) => {
    const lines = wrap(text)
    const width = (Math.max(...lines.map(l => [...l].reduce((v, c) => v + (c.charCodeAt(0) > 255 ? 14 : 8), 0))) + 26) / 72
    // 颜色交给站点 CSS 控制，这里只用 class 区分元件和信号
    dot.push(`${id} [id="${prefix}${id}", class="${gate ? 'gate' : 'signal'}", width=${width.toFixed(2)}, label=${JSON.stringify(lines.join('\n'))}];`)
  }
  const signal = text => {
    if (!ids.has(text)) { const id = 's' + ids.size; ids.set(text, id); node(id, text, false) }
    return ids.get(text)
  }
  let edgeIndex = 0
  const edge = (a, b) => dot.push(`${a} -> ${b} [id="${prefix}e${edgeIndex++}"];`)
  rows.forEach(([src, op, dst], i) => {
    const g = 'g' + i
    node(g, op, true)
    src.forEach(name => edge(signal(name), g))
    dst.forEach(name => edge(g, signal(name)))
  })
  dot.push('}')
  return dot.join('\n')
}

const viz = await instance()
const levels = parse(fs.readFileSync(path.join(here, 'diagrams.txt'), 'utf8'))
fs.rmSync(figures, { recursive: true, force: true })
fs.mkdirSync(figures, { recursive: true })
for (const [num, sections] of Object.entries(levels)) {
  sections.forEach((part, index) => {
    if (!part.rows.length) throw new Error(`${num} 图中缺少连接`)
    const svg = viz.renderString(toDot(`p${num}s${index}`, part.rows), { format: 'svg', engine: 'dot' })
    part.file = `${num}-${index + 1}.svg`
    fs.writeFileSync(path.join(figures, part.file), svg.slice(svg.indexOf('<svg')))
  })
}
fs.mkdirSync(path.dirname(dataFile), { recursive: true })
fs.writeFileSync(dataFile, JSON.stringify(levels))
console.log(`已生成 ${Object.values(levels).flat().length} 张图，覆盖 ${Object.keys(levels).length} 关`)
