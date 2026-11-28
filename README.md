<div align="center">

# 图灵完备 · 图解攻略

**《图灵完备》（Turing Complete）全 91 关图解攻略与通关存档**

从与非门到能跑程序的计算机，每关都有思路、分级提示、方案讲解，<br>
以及按通关存档一比一画出的游戏实际接线图。

[![游戏版本](https://img.shields.io/badge/游戏版本-2.1.334-0f766e)](#通关存档)
[![关卡](https://img.shields.io/badge/关卡-91%20关-16a34a)](#内容)
[![部署](https://github.com/zuoliangyu/turing-complete-guide/actions/workflows/deploy.yml/badge.svg)](https://github.com/zuoliangyu/turing-complete-guide/actions/workflows/deploy.yml)
[![哔哩哔哩](https://img.shields.io/badge/哔哩哔哩-作者主页-fb7299)](https://space.bilibili.com/27619688)

**[在线阅读](https://turing-complete-guide.netlify.app/)** ·
**[下载通关存档](https://turing-complete-guide.netlify.app/saves)** ·
**[新手入门](https://turing-complete-guide.netlify.app/start)**<br>
<sub>备用地址：[GitHub Pages](https://zuoliangyu.github.io/turing-complete-guide/)</sub>

</div>

---

## 内容

| 章节 | 关卡 | 讲什么 |
|---|---|---|
| 基础逻辑门 | 01–12 | 只用与非门拼出所有常见逻辑门 |
| 真值表与计数 | 13–18 | 读真值表，用门电路数数 |
| 加法与时序 | 19–23 | 半加器、全加器，延迟线和"拍" |
| 字节运算 | 24–31 | 8 位运算、补码、数据选择器 |
| 总线与存储 | 32–38 | 总线、寄存器、计数器、译码器 |
| Overture 电路 | 39–48 | 组装第一台计算机 |
| Overture 编程 | 49–55 | 机器码与汇编 |
| 整数运算 | 56–64 | 比较、移位、前导零 |
| Symphony 电路 | 65–80 | 第二台计算机、乘除法、内存与外设 |
| 指令、栈与性能 | 81–86 | 别名、栈、函数调用、性能优化 |
| 架构编程题 | 87–91 | 尼姆博弈、随机数、排序、汉诺塔 |

另有 [Steam 成就攻略](https://turing-complete-guide.netlify.app/achievements)、[术语表](https://turing-complete-guide.netlify.app/glossary) 和 [解题思路索引](https://turing-complete-guide.netlify.app/ideas)。

## 每关的页面

1. **目标**：用直白的话重述关卡要求。
2. **概念**：本关第一次用到的知识，比如"本拍和下一拍""补码"。
3. **思路与提示**：讲做法是怎么推出来的，提示默认折叠，越往后越接近答案。想自己做的话，看到哪一步都可以停。
4. **答案**：可交互的方案示意图和搭建步骤。简单电路可以直接拨动输入看输出。
5. **游戏里的实际接线**：按通关存档原样画出的接线图，见下文。
6. **例子**和**常见错误**：用具体输入走一遍；过不了关时按现象查原因。

## 游戏实际接线复刻

游戏里的大电路线多、缩放不便，很难看清哪根线接到哪里。攻略直接读取存档文件 `circuit.data`，把元件位置和走线原样画出来：

- 元件名称与游戏简体中文版一致，如"3-8 译码器""8 位分线器""数据选择器"；译码器和分线器标出引脚编号。
- 点一根线，整条线路高亮，并列出它是几位、连到哪些元件；点一个元件，它接出的所有线一起高亮。
- 选中后可一键缩放到相关部分；支持全屏、滚轮和双指缩放。
- 橙线是 1 位线，蓝线是字节等多位线，元件按类别着色。

<table>
<tr>
<td width="50%"><img src=".github/assets/board-40.png" alt="第 40 关寄存器搬运电路的实际接线"></td>
<td width="50%"><img src=".github/assets/board-large.png" alt="Symphony 计算机全屏查看，选中写入端口后定位到相关线路"></td>
</tr>
<tr>
<td align="center">第 40 关「川流不息」</td>
<td align="center">第 85 关 Symphony 计算机：选中写入端口后定位</td>
</tr>
</table>

## 通关存档

存档包是作者在游戏 **2.1.334** 版本实际通关时的全部方案。

1. 在网站首页或[存档下载页](https://turing-complete-guide.netlify.app/saves)下载 zip，**全部解压**。
2. 完全退出游戏，双击 `双击导入存档.bat`。
3. 输入 `1` 合并导入。

导入后进入关卡，在方案列表里打开名字以 `OJ-` 开头的方案即可。

| 模式 | 说明 |
|---|---|
| 1 合并导入（推荐） | 只添加攻略方案，不动你自己的方案和进度 |
| 2 完整替换 | 换成作者的通关存档，所有关卡解锁 |
| 3 还原备份 | 撤销之前的导入 |

导入前会自动备份到"文档\图灵完备存档备份"。手动导入和常见问题见[存档下载页](https://turing-complete-guide.netlify.app/saves)。

## 本地运行

需要 Node.js 18 以上。

```bash
npm install          # 国内可加 --registry=https://registry.npmmirror.com
npm run dev          # 本地预览，默认 http://localhost:5173
npm run build        # 构建到 docs/.vitepress/dist
```

| 命令 | 作用 |
|---|---|
| `npm run diagrams` | 修改 `diagrams/diagrams.txt` 后，重新生成方案示意图 |
| `npm run boards` | 新增或修改 `docs/public/files/*/circuit.data` 后，重新导出实际接线数据 |
| `npm run pack:saves` | 从本地 `saves/`（游戏存档副本，不在仓库中）重新打包存档 zip |

## 目录结构

```text
docs/
├─ index.md, start.md, saves.md, glossary.md, ...   公共页面
├─ levels/01.md … 91.md                              每关攻略
├─ public/files/<方案名>/                             各方案的 circuit.data 和程序
├─ public/downloads/                                  存档包 zip
└─ .vitepress/
   ├─ config.mts                                      站点配置
   ├─ data/                                           示意图、接线图、元件名称数据
   └─ theme/components/                               Circuit、SaveBoard 等交互组件
diagrams/            示意图源数据和渲染脚本、存档解析脚本
saves-installer/     存档一键导入工具和打包脚本
WRITING.md           写作规范
```

在 Markdown 里引用组件：

```md
<Circuit level="22" />                                 方案示意图
<SaveBoard name="OJ-Full-Adder" />                     游戏实际接线
<SaveBoard name="OJ-Fast-Full-Adder" title="延迟优化方案" />
```

## 参与改进

发现讲错的地方、有更好的解法，欢迎提 [Issue](https://github.com/zuoliangyu/turing-complete-guide/issues) 或 PR。改攻略内容前请先读[写作规范](WRITING.md)。

卡关讨论可以加交流群（QQ）**1019721429**，或到作者的[哔哩哔哩主页](https://space.bilibili.com/27619688)留言。

## 部署

推送到 `main` 分支后会同时发布到两处：

- **Netlify（主站）**：按 `netlify.toml` 构建，同时部署 `netlify/functions/bilibili.mjs`。首页作者卡片里的哔哩哔哩头像和昵称经这个函数实时获取（B 站接口不允许浏览器跨域调用）。
- **GitHub Pages（备用）**：由 `.github/workflows/deploy.yml` 构建发布。

## 说明

本项目是玩家自制的非官方攻略，与游戏开发者无关。存档格式的解析参考了游戏开发者公开的 [save_monger](https://github.com/Stuffe/save_monger)；元件中文名称取自游戏的简体中文翻译。《图灵完备》（Turing Complete）的名称与相关内容归其开发者所有。
