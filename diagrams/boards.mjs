// 读取游戏存档 circuit.data（v16），导出网页复刻接线图要用的数据。
// 用法：npm run boards
//
// 读取 docs/public/files/*/circuit.data，每个存档生成 docs/.vitepress/data/boards/<方案名>.json：
//   { box: [左, 上, 右, 下], comps: [[类型, x, y, 旋转, 位宽, 标签]], wires: [[颜色, x0, y0, x1, y1, ...]] }
// 格式参照游戏开发者公开的 save_monger（versions/v16.nim）。
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const files = path.resolve(process.argv[2] ?? path.join(here, '../docs/public/files'))
const out = path.resolve(process.argv[3] ?? path.join(here, '../docs/.vitepress/data/boards'))
const shapes = JSON.parse(fs.readFileSync(path.resolve(here, '../docs/.vitepress/data/shapes.json'), 'utf8'))

// Snappy 原始块解压（存档第 1 字节是版本号，其后是 snappy 数据）
function unsnappy(buf) {
  let i = 0, length = 0, shift = 0
  for (;;) { const b = buf[i++]; length |= (b & 127) << shift; shift += 7; if (b < 128) break }
  const outBuf = new Uint8Array(length)
  let o = 0
  while (o < length) {
    const tag = buf[i++], kind = tag & 3
    if (kind === 0) {
      let size = tag >> 2
      if (size >= 60) { const n = size - 59; size = 0; for (let k = 0; k < n; k++) size |= buf[i++] << (8 * k) }
      size += 1
      outBuf.set(buf.subarray(i, i + size), o); i += size; o += size
      continue
    }
    let size, offset
    if (kind === 1) { size = 4 + ((tag >> 2) & 7); offset = ((tag & 224) << 3) | buf[i++] }
    else if (kind === 2) { size = (tag >> 2) + 1; offset = buf[i] | (buf[i + 1] << 8); i += 2 }
    else { size = (tag >> 2) + 1; offset = buf[i] | (buf[i + 1] << 8) | (buf[i + 2] << 16) | (buf[i + 3] << 24); i += 4 }
    for (let k = 0; k < size; k++, o++) outBuf[o] = outBuf[o - offset]
  }
  return outBuf
}

class Reader {
  constructor(bytes) { this.b = Buffer.from(bytes); this.i = 0 }
  u8() { return this.b.readUInt8(this.i++) }
  u16() { const v = this.b.readUInt16LE(this.i); this.i += 2; return v }
  i16() { const v = this.b.readInt16LE(this.i); this.i += 2; return v }
  u32() { const v = this.b.readUInt32LE(this.i); this.i += 4; return v }
  i64() { const v = this.b.readBigInt64LE(this.i); this.i += 8; return v }
  str() { const n = this.u16(); const s = this.b.toString('utf8', this.i, this.i + n); this.i += n; return s }
  skip(n) { this.i += n }
}

function parse(file) {
  const raw = fs.readFileSync(file)
  if (raw[0] !== 16) throw new Error(`只支持 v16 存档，${file} 是 v${raw[0]}`)
  const r = new Reader(unsnappy(raw.subarray(1)))
  const customId = r.i64(); r.u32(); r.i64(); r.i64(); r.u8(); r.i64()
  r.skip(r.u16() * 8)               // dependencies
  r.str(); r.u8(); r.u16(); r.str(); r.str()  // description, 架构分数, player_data, 保留字符串
  if (customId !== 0n) r.skip(512)  // 自定义元件外观
  const comps = []
  for (let n = Number(r.i64()); n > 0; n--) {
    const kind = r.u16(), x = r.i16(), y = r.i16(), rot = r.u8()
    r.i64()
    const label = r.str(); r.str()
    r.skip(r.u16() * 8)             // settings
    r.i64(); r.i16()
    const width = Number(r.i64())
    r.u8(); r.i64(); r.i64(); r.u8(); r.u8()
    for (let k = r.u16(); k > 0; k--) { r.i64(); r.i64(); r.str(); r.i64(); r.i64() }
    for (let k = r.u16(); k > 0; k--) { r.str(); r.str() }
    if (kind === 78) { r.i64(); for (let k = r.u16(); k > 0; k--) { r.i64(); r.i64() } }
    comps.push([kind, x, y, rot, width, label])
  }
  const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]
  const wires = []
  for (let n = Number(r.i64()); n > 0; n--) {
    const color = r.u8(); r.str()
    let x = r.i16(), y = r.i16()
    const pts = [color, x, y]
    for (;;) {
      const seg = r.u16(), len = seg & 8191
      if (!len) break
      const [dx, dy] = DIRS[seg >> 13]
      x += dx * len; y += dy * len
      pts.push(x, y)
    }
    wires.push(pts)
  }
  if (r.i !== r.b.length) throw new Error(`${file} 解析后还剩 ${r.b.length - r.i} 字节`)
  // 整张图的范围（元件外形 + 导线）
  let box = [Infinity, Infinity, -Infinity, -Infinity]
  const grow = (x, y) => { box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)] }
  for (const [kind, x, y] of comps) {
    const s = shapes[kind] ?? [null, -1, -1, 1, 1]
    const ext = Math.max(...s.slice(1).map(Math.abs))
    grow(x - ext, y - ext); grow(x + ext, y + ext)
  }
  for (const w of wires) for (let k = 1; k < w.length; k += 2) grow(w[k], w[k + 1])
  return { box: box.map(v => Math.round(v * 2) / 2), comps, wires }
}

fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
let count = 0
for (const dir of fs.readdirSync(files)) {
  const file = path.join(files, dir, 'circuit.data')
  if (!fs.existsSync(file)) continue
  const board = parse(file)
  fs.writeFileSync(path.join(out, dir + '.json'), JSON.stringify(board))
  count++
}
console.log(`已导出 ${count} 张存档接线图`)

// 顺带生成"导入存档后每关会出现哪些方案"：方案名 → 关卡目录，按页面用到的方案归组
// 并读取 levels.txt，标出实际通关用的方案
const levelDir = path.resolve(here, '../saves/schematics')
if (fs.existsSync(levelDir)) {
  const { parseLevels } = await import('./levels.mjs')
  const progressFile = path.resolve(here, '../saves/levels.txt')
  const progress = fs.existsSync(progressFile) ? parseLevels(fs.readFileSync(progressFile, 'utf8')) : {}
  const owner = new Map()
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    const f = path.join(d, e.name)
    if (!e.isDirectory()) return
    if (e.name.startsWith('OJ-') && fs.existsSync(path.join(f, 'circuit.data')))
      owner.set(e.name, path.relative(levelDir, path.dirname(f)).split(path.sep).join('/'))
    else walk(f)
  })
  walk(levelDir)
  const solutions = {}
  for (const num of fs.readdirSync(path.resolve(here, '../docs/levels')).filter(f => /^\d\d\.md$/.test(f))) {
    const md = fs.readFileSync(path.resolve(here, '../docs/levels', num), 'utf8')
    const saves = (md.match(/^saves: \[(.*)\]$/m)?.[1] ?? '').split(',').map(s => s.trim()).filter(Boolean)
    const dir = saves.map(s => owner.get(s)).find(Boolean)
    if (!dir) continue
    const present = fs.readdirSync(path.join(levelDir, dir))
      .filter(x => x !== 'Default' && fs.statSync(path.join(levelDir, dir, x)).isDirectory())
    solutions[num.slice(0, 2)] = {
      dir,
      saves,
      others: present.filter(s => !saves.includes(s)),
      used: progress[dir]?.scheme ?? '',
      score: progress[dir]?.score ?? [],
    }
  }
  fs.writeFileSync(path.resolve(here, '../docs/.vitepress/data/solutions.json'), JSON.stringify(solutions, null, 1))
  const extra = Object.entries(solutions).filter(([, v]) => v.others.length)
  console.log(`方案表：${Object.keys(solutions).length} 关，其中 ${extra.length} 关存档里有页面没讲的其他版本`)
}
