---
lesson: origin
---

# Origin 科研绘图与拟合

<div class="goal">

讲透理工科实验数据处理与出图主力 Origin（OriginPro）的核心操作：从工作簿列规范、常见二维科研图与误差棒、线性/非线性拟合，到保存样式模板批量套用与期刊级导出。

</div>

## 1. Origin 和 Python（Matplotlib）怎么分工

在材料、力学、土木、化学、物理与能源等实验学科里，**Origin** 几乎是实验室标配；而在机器学习与大规模批量实验分析里，[Python Matplotlib](/guide/visualization) 更占优势。两者不是谁替代谁，而是按场景配合：

| 场景 | 首选工具 | 原因 |
| --- | --- | --- |
| **力学/材料/电化学等仪器原始数据**（应力-应变、XRD、CV、EIS、热重分析） | **Origin** | 鼠标交互式选区间、基线扣背底、多峰拟合、寻峰与积分极快 |
| **几百组批量实验日志、多随机种子自动汇总** | **Python（Matplotlib / Seaborn）** | 脚本一键重跑 20 张图、与 Git 完美版本控制 |
| **单张高精度双 Y 轴、多面板堆叠、局部放大插图** | **Origin** | 图形化微调坐标轴断轴（Axis Break）、图例与标注直观省心 |

## 2. Origin 标准出图五步流水线

千万不要每次画一张新图都从零把字号、粗细、配色重调半小时。用好 Origin 的 **工作簿规范 + 主题/模板复用**，后面画图速度能快五倍：

```mermaid
flowchart TD
  subgraph PREP["一、规范数据与建图"]
    direction LR
    WK["1. 工作簿列规范<br/>Long Name · Units · YErr"] --> PL["2. 绘制基础图形<br/>折线 / 散点 / 误差棒 / 拟合"]
  end
  subgraph POLISH["二、模板统一与期刊导出"]
    direction LR
    TM["3. 调好首张图样式<br/>保存为 .otp 模板 / Theme"] --> EX["4. 设物理栏宽导出<br/>PDF/EPS 矢量 或 600 DPI TIFF"]
  end
  PREP --> POLISH
```

## 3. 工作簿（Workbook）与列属性规范

新建项目（`.opju`）导入 `.csv` / `.xlsx` / `.txt` 仪器数据后，先把表头三行填对——Origin 画图时会自动用它们生成带单位的坐标轴标题和图例，省去大量手工改字：

1. **Long Name（长名称）**：填物理量名称（如 `Strain`、`Stress`、`Temperature`）；
2. **Units（单位）**：填标准单位（如 `%`、`MPa`、`°C`），出图后自动格式化为 `Stress (MPa)`；
3. **Comments（注释）**：填样品分组名（如 `Control`、`Sample-A`），图例默认优先读取这里；
4. **正确设置列属性（右键列头 → Set As）**：
   - `X` / `Y`：横纵坐标；
   - `Y Error (yEr±)`：放在对应 `Y` 列紧右侧，全选后画图自动给该曲线挂上误差棒（Error Bar）；
   - 一张表里有多组不同横坐标的实验曲线时，把每组自己的横坐标列设为 `X`，它右侧直到下一个 `X` 之前的所有 `Y` 列都会自动关联到它。

## 4. 高频图表、曲线拟合与数据平滑

### 4.1 四类最常用实验图操作要点

- **折线 + 散点 + 误差棒**：选中 `X`、`Y`、`yEr±` 列 → 底部快捷栏选 `Line + Symbol`；双击曲线打开 **Plot Details**，可设置实心/空心标记、线宽（推荐 `1.5–2 pt`）与每隔 N 个点跳过显示符号（数据点上万时勾选 `Skip Points` 避免糊成黑条）。
- **双 Y 轴图（Double-Y）**：选中 `X` 与两列不同量纲的 `Y` → 菜单 `Plot → Multi-Panel/Axis → Double-Y`；分别把左右两侧坐标轴颜色设为与对应曲线同色，读者一眼不看串行。
- **坐标轴断轴（Axis Break）**：当某个区间完全没数据或存在极端数值差异时，双击坐标轴 → `Breaks` 选项卡 → 勾选 `Show Breaks`，设定起止范围即可优雅截断。
- **局部放大插图（Zoom / Inset）**：用右侧工具栏放大镜框选细节区，或在菜单 `Graph → Add Inset Graph` 叠加一个小图层，再把两处用虚线框连起来。

### 4.2 线性 / 非线性拟合与平滑

1. **线性拟合**：激活图形窗口 → 菜单 `Analysis → Fitting → Linear Fit → Open Dialog`，勾选报告中的 `Adj. R-Square` 与拟合方程，**务必同时查看残差图**（Residual Plot），确认数据无明显系统性弯曲。
2. **非线性曲线拟合（NLFit）**：按快捷键 `Ctrl + Y` 打开 `Nonlinear Curve Fit`，在 `Function Selection` 选择对应物理模型（如指数衰减、高斯/洛伦兹多峰、幂律）或自定义函数；点击 `Fit until converged` 完成迭代。
3. **数据平滑与去噪**：对毛刺较多的仪器信号，用 `Analysis → Signal Processing → Smooth` 选择 **Savitzky-Golay** 滤波（相比简单移动平均，更能保住峰值高度和峰位不偏移）；同时在正文或图注里如实注明平滑窗口参数。

## 5. 告别重复劳动：保存模板（`.otp`）与格式刷

论文里往往有七八张同类实验图，字体、字号、边框、刻度朝向必须 100% 统一：

1. **先把第一张图精修到发表标准**：
   - **关闭默认多余样式**：把四边框闭合（开启 Top 和 Right 轴且刻度朝内 `In`，或按期刊要求保持 L 型开放坐标轴），删掉图例自带黑边框（`Border: None`）；
   - **统一物理画布与字号**：双击空白处进入 `Plot Details → Page → Print/Dimensions`，把页面宽度直接设为期刊实际物理宽度（例如单栏 `8.5 cm`、通栏 `17 cm`），字号设为 Arial / Times New Roman `8–10 pt`（坐标轴数字比轴标题略小 `1 pt`）；
2. **一键复用给后面所有图**：
   - **单次格式刷**：右键已调好的图 → `Copy Format → All Style Formats`，切到新图右键 `Paste Format`；
   - **长期模板**：菜单 `File → Save Template As...` 存为 `paper_single_col.otp`，以后选中数据直接从 `My Templates` 一键生成同款风格的新图！

## 6. 期刊级高精度导出设置（避开模糊与乱码）

千万不要直接截图粘贴进 Word 或 LaTeX！按 **`Ctrl + G`** 打开 **`Export Graphs`** 对话框：

| 目标场景 | 推荐格式 | 关键设置 |
| --- | --- | --- |
| **LaTeX / Typst / 后期进 Inkscape 微调** | **PDF** 或 **EPS**（纯矢量） | 勾选 `Auto Preview`，`Margin Control` 选 **`Tight`**（自动裁掉多余白边） |
| **Word 长文档 / 期刊明确要求位图** | **TIFF** 或 **PNG** | `Resolution (DPI)` 设为 **`300` 或 `600`**，色彩空间按期刊要求选 RGB（线上）或 CMYK（印刷），TIFF 开启 `LZW` 无损压缩大幅减体积 |

::: warning 导出前必查两件事
1. 如果你打算把 Origin 曲线放进论文做多子图排版（如 `(a)(b)(c)(d)` 四联图），推荐在 Origin 里分别按相同物理宽高导出矢量 `PDF/SVG`，最后统一在 [draw.io / Inkscape](/guide/drawio) 里精准对齐拼装，比在 Origin 里手拖多图层轻松得多。
2. 每次改图都把原始 `.opju` 工程文件随论文归档保存——半年后审稿人让你把曲线颜色或刻度改大一号，双击 `.opju` 一分钟就能改完重导。
:::

::: details 自查清单
- [ ] 我在 Origin 工作簿中规范填写了 `Long Name`、`Units`、`Comments` 并正确设置了 `X / Y / yEr±` 列属性
- [ ] 我会使用 `Ctrl + Y` 做曲线拟合，并检查决定系数与残差是否合理
- [ ] 我已把一套符合目标期刊栏宽与字号的图形样式存为 `.otp` 模板或主题，不再每张图重复手工调格式
- [ ] 我使用 `Ctrl + G`（Margin 选 Tight）导出矢量 PDF 或 300–600 DPI 无损位图，绝不截屏插图
:::

## 延伸资源

- [OriginLab 官方教学视频库](https://www.originlab.com/index.aspx?go=Support/VideoTutorials)：绘图、拟合与批量导出的官方精简教程。
- [Origin Learning Center](https://www.originlab.com/doc/Origin-Help/Learning-Center)：内置期刊图表示例库，可直接改数据套用。
- [Origin 图表导出文档](https://www.originlab.com/doc/Origin-Help/Export-Graph)：PDF / EPS / TIFF 尺寸与 DPI 导出参考。
- [Origin 非线性拟合文档（NLFit）](https://www.originlab.com/doc/Origin-Help/NLFit-Dialog)：自定义拟合函数与全局拟合说明。
