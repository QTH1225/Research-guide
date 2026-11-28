# 《图灵完备》新手图解攻略

面向零基础玩家的《图灵完备》（Turing Complete）91 关攻略。每关都有：大白话的题目说明、逐级递进的提示、可交互的接线图、一步步的答案和常见错误排查。另附可一键导入游戏的通关存档。

- **适用游戏版本**：2.1.334（Steam）
- **在线阅读**：发布后见本仓库 About 栏的网站链接
- **作者**：[哔哩哔哩主页](https://space.bilibili.com/27619688) · 交流群（QQ）：**1019721429**

## 通关存档

网站首页和「存档下载」页提供存档包 `turing-complete-saves-2.1.334.zip`。

1. 下载后**全部解压**。
2. 完全退出游戏，双击 `双击导入存档.bat`。
3. 输入 `1`（合并导入，推荐），只添加攻略方案，不动你自己的方案和进度；输入 `2` 会换成作者的通关存档并解锁所有关卡。

导入前会自动备份到「文档\图灵完备存档备份」，可以用 `3` 还原。在游戏里打开名字以 `OJ-` 开头的方案，就是攻略里的答案。

## 本地开发

需要 Node.js 18 以上。

```bash
npm install          # 国内可加 --registry=https://registry.npmmirror.com
npm run dev          # 本地预览，默认 http://localhost:5173
npm run build        # 构建到 docs/.vitepress/dist
```

| 命令 | 作用 |
|---|---|
| `npm run diagrams` | 修改 `diagrams/diagrams.txt` 后，重新生成交互接线图 |
| `npm run pack:saves` | 从本地 `saves/`（游戏存档副本，不上传）重新打包存档 zip |

## 目录结构

```text
docs/                    网站源文件（VitePress）
  index.md               首页
  start.md               新手入门
  saves.md               存档下载与导入
  glossary.md            术语表
  levels/01.md … 91.md   每关攻略
  achievements.md        Steam 成就攻略
  ideas.md               解题思路索引
  public/files/          每关可单独下载的电路和程序文件
  public/downloads/      存档包 zip
  .vitepress/            站点配置、主题、交互组件
diagrams/                接线图源数据和渲染脚本
saves-installer/         存档导入工具（打包进 zip）和打包脚本
WRITING.md               写作规范：改攻略前请先读
```

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages。首次使用需要在仓库 **Settings → Pages → Build and deployment** 里把 Source 设为 **GitHub Actions**。

## 参与改进

发现讲错的地方，欢迎提 Issue 或 PR。修改攻略内容前请先读 [写作规范](WRITING.md)。

本攻略为玩家自制的非官方内容，与游戏开发者无关。
