// 把本地 saves/（游戏存档副本）和导入工具打包成网站可下载的 zip。
// 用法：npm run pack:saves
// saves/ 目录不上传仓库，只在本机存在；生成的 zip 放在 docs/public/downloads/ 并随网站发布。
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { zipSync } from 'fflate'

const GAME_VERSION = '2.1.334'
const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..')
const saves = path.join(root, 'saves')
const out = path.join(root, 'docs/public/downloads', `turing-complete-saves-${GAME_VERSION}.zip`)
const top = `图灵完备攻略存档-${GAME_VERSION}`

if (!fs.existsSync(path.join(saves, 'schematics'))) {
  console.error('找不到 saves/schematics，请先把游戏存档（%APPDATA%/Turing Complete）复制到仓库的 saves/ 目录。')
  process.exit(1)
}

const files = {}
const mtime = new Date()
// Windows 记事本和 cmd 需要 CRLF 换行
const crlf = buf => Buffer.from(buf.toString('utf8').replace(/\r?\n/g, '\r\n'), 'utf8')

function add(dir, prefix, { filter = () => true, text = false } = {}) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    const name = `${prefix}/${entry.name}`
    if (entry.isDirectory()) add(full, name, { filter, text })
    else if (filter(entry.name)) {
      const data = fs.readFileSync(full)
      files[name] = [new Uint8Array(text ? crlf(data) : data), { mtime }]
    }
  }
}

// 导入工具（排除本打包脚本自身），转成 CRLF
add(here, top, { filter: name => name !== 'pack.mjs', text: true })
// 存档：只要方案和关卡进度，不带个人设置和 Steam 云同步标记
files[`${top}/Turing Complete/levels.txt`] = [new Uint8Array(fs.readFileSync(path.join(saves, 'levels.txt'))), { mtime }]
add(path.join(saves, 'schematics'), `${top}/Turing Complete/schematics`)

const zip = zipSync(files, { level: 9 })
fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, zip)
const count = Object.keys(files).length
console.log(`已生成 ${path.relative(root, out)}：${count} 个文件，${(zip.length / 1024).toFixed(0)} KB`)
