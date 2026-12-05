---
lesson: drawio
---

# draw.io 科研架构图绘制

<div class="goal">

讲透免费开源的矢量框图神器 draw.io（diagrams.net），从网格对齐、原生 LaTeX 公式、学术高级配色到导出可二次编辑的矢量 PDF/SVG，彻底告别“土味架构图”。

</div>

## 1. 为什么论文架构图首选 draw.io

论文里的**方法总览图（Framework / Overview）、系统架构图、实验技术路线图与机制示意图**，往往是审稿人翻开论文第一眼看的东西。很多同学用 Word 形状或粗糙截屏糊弄，线条歪斜、放大发虚。**draw.io（diagrams.net）** 免费、开源、跨平台，且完美契合科研需求：

- **纯矢量无损清晰**：放大 800% 依然锐利，原生导出 PDF / SVG；
- **原生支持 LaTeX 数学公式**：框图里直接写矩阵、求和与希腊字母，和正文公式浑然一体；
- **源码可逆、支持 Git 管理**：导出为 `.drawio.svg` 或 `.drawio.pdf` 时，可以把可编辑源文件直接嵌入图片里——半年后返修，把这张图重新拖回 draw.io 就能继续改字！

## 2. 安装与两种最顺手的使用方式

1. **桌面离线版（推荐首选）**：在 [github.com/jgraph/drawio-desktop](https://github.com/jgraph/drawio-desktop/releases) 下载对应系统的安装包，完全离线运行、不卡顿、文件直接保存在论文仓库的 `figures/` 目录里。
2. **VS Code 集成插件版**：在 [VS Code](/guide/vscode) 扩展商店安装 **`Draw.io Integration`**，直接新建 `framework.drawio.svg` 就能在编辑器里边画边自动保存为矢量 SVG，完全无缝接入 LaTeX / Typst / Git 工作流！

## 3. 新手必改的 4 项初始画布设置

新建画布后，先花 30 秒把右侧和顶部菜单的这四项打开，图的精致度立刻上升两个档次：

1. **开启数学公式排版**：顶部菜单 `Extras（其他） → Mathematical Typesetting（数学排版）` 打勾！之后在任意文本框里写 `$$\mathbf{h}_t = \mathrm{MLP}(\mathbf{x}_t)$$` 就会实时渲染成标准 LaTeX 公式。
2. **关闭多余分页阴影，开启网格与参考线**：右侧 `Diagram` 面板中取消勾选 `Page View`（画布无限延展，导出时自动按元素紧贴裁边），确保勾选 **`Grid`（网格，建议 10 pt）** 和 **`Guides`（对齐参考线）**。
3. **统一全局字体**：全选图形（`Ctrl + A`）统一设为 `Arial` / `Helvetica`（英文论文）或 `Microsoft YaHei` / `SimSun`（中文论文），正文文字 `11–13 pt`，模块大标题 `13–14 pt 加粗`。
4. **善用图层（Layers，快捷键 `Ctrl + Shift + L`）**：把「背景分组虚线框」「核心模块」「连线箭头」「文字公式标注」分成不同图层，勾选锁定背景层，拖动前景箭头时绝不会误拖整个底框！

## 4. 告别“土味框图”的 5 条学术审美与操作技巧

画得像顶会论文插图，靠的不是美术天赋，而是严格遵守下面五条可复制的工程规则：

| 审美维度 | 常见“土味”反例 | 顶会级规范做法 |
| --- | --- | --- |
| **配色克制** | 满屏高饱和纯红、纯蓝、纯绿、纯黄撞色 | 整张图主色不超过 **3 种低饱和学术浅底 + 深色细边框**（见下方参考色值表），其余留白和浅灰 |
| **对齐与等距** | 靠肉眼手拖，相邻方框高低差 2 像素 | 选中多个框 → 右侧 `Arrange（排列）` 点 **Align（居中/顶对齐）** 与 **Distribute（水平/垂直等距分布）** |
| **线型与圆角** | 尖角硬框 + 粗黑阴影 + 乱绕折线 | 统一轻微圆角（`Rounded`，弧度 `6–8`）、**关闭阴影（Shadow）**、边框细线 `1–1.5 pt`、箭头一律用正交直角线（`Orthogonal`） |
| **模块层次** | 所有模块平铺在一张纸上分不清阶段 | 用浅灰虚线大圆角框（`Dashed`）把同一阶段的模块包起来，左上角写清 `Stage 1: Encoder` |
| **视觉动线** | 箭头满画布交叉打结 | 严格保持单一阅读方向（**从左到右**或**从上到下**），尽量避免连线交叉 |

### 一组直接可用的学术低饱和配色表（复制十六进制码填入右侧 Fill / Stroke）

| 语义模块 | 柔和填充色（Fill） | 配套边框色（Stroke） | 适用角色 |
| --- | --- | --- | --- |
| **学术蓝** | `#DAE8FC` | `#6C8EBF` | 输入编码器、主干网络、核心数据流 |
| **青绿 / 薄荷** | `#D5E8D4` | `#82B366` | 本文提出的新模块（视觉高亮主角） |
| **暖琥珀** | `#FFF2CC` | `#D6B656` | 损失函数、注意力权重、关键决策点 |
| **淡珊瑚红** | `#F8CECC` | `#B85450` | 约束条件、异常检测、负样本或对比痛点 |
| **中性灰底** | `#F5F5F5` | `#999999` | 大阶段分组容器底框（配虚线边框） |

### 4 个提速高频快捷键

- `Ctrl + 拖动图形`：快速原地复制一个尺寸样式完全一致的同款模块；
- `Shift + 拖动`：严格锁定水平或垂直方向平移，绝不偏斜；
- `Ctrl + G` / `Ctrl + Shift + U`：将一组小元件打组（Group）或拆组，整体对齐缩放不散架；
- 左侧底部 **Scratchpad（草稿本）**：把自己常用的小图标（神经网络层、数据库圆柱、公式小标签）拖进去保存，以后画每篇论文直接拖出来复用。

## 5. 导出矢量图与零白边秘籍（最关键一步！）

画完图千万不要截屏！按下面两种标准方式导出，既清晰又永远保留可修改源文件：

```mermaid
flowchart LR
  SRC["draw.io 画布<br/>开启数学排版 + 对齐"] --> EXP["File → Export as → PDF / SVG<br/>勾选 Crop 裁边 + 嵌入源码"]
  EXP --> TEX["直接插入 LaTeX / Typst / Word<br/>返修拖回 draw.io 继续改"]
```

1. **导出给 LaTeX / Typst（首选 PDF）**：
   - 点击 `File → Export as → PDF...`；
   - 勾选 **`Crop`（自动紧贴内容裁白边）** 和 **`Include a copy of my diagram`（把源文件嵌入 PDF）**；
   - 如果包含 LaTeX 公式导出 PDF 时偶发字体偏移，可先导出 `SVG` 再用免费开源的 **Inkscape** 命令行一键转 PDF（或打印为 PDF 后用 `pdfcrop` 精准裁白边）：
     ```bash
     # 用 Inkscape 将 SVG 无损转为矢量 PDF（并把字体转为路径防跨机缺字）
     inkscape framework.svg --export-type=pdf --export-text-to-path --export-filename=framework.pdf

     # 去除任意 PDF 图四周多余白边（TeX Live 自带命令）
     pdfcrop framework.pdf framework_cropped.pdf
     ```
2. **导出给 Word / PPT**：
   - 新版 Word / Office 365 与 WPS 均已支持直接插入 **SVG 矢量图**；若需兼容老版本 Word，则导出 **PNG（Zoom 设为 `300%` 或 `400%`，勾选 `Transparent Background` 透明背景与 `Include a copy of my diagram`）**。

::: details 自查清单
- [ ] 已安装 draw.io 桌面版或 VS Code 插件版，并开启了 `Mathematical Typesetting` 数学公式渲染
- [ ] 画图时使用网格对齐、等距分布工具和低饱和学术配色，关闭多余阴影与乱交叉连线
- [ ] 导出 PDF / SVG 时勾选了自动裁边（Crop）与“嵌入图表副本（Include a copy of my diagram）”
- [ ] 知道如何用 `pdfcrop` 或 Inkscape 处理矢量图白边与多子图拼装
:::

## 延伸资源

- [draw.io（diagrams.net）](https://www.drawio.com/)：免费开源的在线版与桌面版矢量架构图工具。
- [Inkscape](https://inkscape.org/)：免费开源矢量图形精修与论文多子图拼版软件。
- [VS Code Draw.io Integration](https://marketplace.visualstudio.com/items?itemName=hediet.vscode-drawio)：在编辑器内直接绘制 `.drawio.svg` 并纳入 Git。
- [Excalidraw](https://excalidraw.com/)：轻量手绘风概念草图白板工具。
