---
layout: home

hero:
  name: 图灵完备
  text: 91 关图解攻略
  tagline: 每关有思路、分级提示、方案讲解，以及按通关存档原样画出的游戏接线图。适用游戏版本 2.1.334。
  image:
    src: /favicon.svg
    alt: 与非门图标
  actions:
    - theme: brand
      text: 从第 1 关开始
      link: /levels/01
    - theme: alt
      text: 下载通关存档
      link: '#saves'
    - theme: alt
      text: 新手入门
      link: /start

features:
  - title: 提示默认折叠
    details: 每关先写思路，再给 1～3 条提示，最后才是答案。想自己做的话，看到哪一步就可以停。
  - title: 游戏接线原样复刻
    details: 每关附一张按存档画出的实际接线图。元件和走线位置与游戏一致，可以缩放、全屏，点一根线能看到它连到哪些元件。
  - title: 存档一键导入
    details: 存档包里有全部方案。双击导入后，在游戏里打开名字以 OJ- 开头的方案就能看到。
---

## 通关存档 {#saves}

存档包里是作者在 2.1.334 版本通关时的全部方案，导入后可以在游戏里直接打开。<span class="version-tag">适用游戏版本 2.1.334</span>

<div class="home-steps">
  <div>
    <strong>下载并解压</strong>
    <p>下载 zip 后，右键选择"全部解压"。不要在压缩软件窗口里直接运行。</p>
  </div>
  <div>
    <strong>退出游戏，双击导入</strong>
    <p>完全退出游戏，双击解压出来的 <code>双击导入存档.bat</code>，输入 <code>1</code> 回车。导入前会自动备份原来的存档。</p>
  </div>
  <div>
    <strong>在游戏里打开</strong>
    <p>进入关卡，在方案列表里选名字以 <code>OJ-</code> 开头的方案。</p>
  </div>
</div>

<DownloadSaves />

导入工具有两种模式。合并导入（推荐）只添加攻略方案，不动你自己的方案和进度，没解锁的关卡仍要按顺序通关。完整替换会换成作者的通关存档，所有关卡直接解锁，你原来的进度会先备份，可以还原。

手动导入、Mac/Linux、Steam 云存档冲突等问题见[存档下载与导入](/saves)。

## 关卡目录

在关卡页底部点"标记为已通关"，这里会显示进度。进度只存在你自己的浏览器里。

<LevelGrid />
