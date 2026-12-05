---
lesson: visualization
---

# Python 科研绘图实战

<div class="goal">

按数据关系选对图型，把 Python（Matplotlib / Seaborn）的“脚本化出图 + 数据与样式解耦”讲透，让实验图一眼可读、达到期刊会议发表级规范。

</div>

## 1. 先选对图型：科研图表选择决策树

```mermaid
flowchart LR
  Q["展示哪类<br/>数据关系？"]
  Q --> A["趋势变化"] --> A1["折线图 + 误差带 (mean ± std)"]
  Q --> B["离散对比"] --> B1["分组柱状图 / 点误差棒图"]
  Q --> C["样本分布"] --> C1["箱线图 / 小提琴图 + 散点"]
  Q --> D["双变量相关"] --> D1["散点拟合 / 帕累托前沿"]
  Q --> E["二维网格"] --> E1["热力图 (Viridis / Cividis)"]
```

## 2. 好图与差图的分水岭：五条基本准则

1. **格式选对**：折线图、柱状图、散点图和架构示意图一律导出**矢量图（PDF / SVG）**；显微照片、自然图像与极高密度热力图使用 **300 DPI 以上 PNG/TIFF**（见[矢量图与位图](/glossary#vector-graphics)）。
2. **按真实栏宽设画布**：IEEE / ACM 双栏单栏宽约 **3.3–3.5 英寸**，通栏宽约 **6.8–7.1 英寸**。按目标物理宽度直接设 `figsize`，让图中文字字号（8–9 pt）与论文正文协调，无需放大 400% 才能看清。
3. **信息自明**：每个坐标轴标清物理量名称与单位；多组实验结果尽量给出误差棒或阴影误差带（标准差 / 95% 置信区间）；图注写清趋势结论而不只是重复图例。
4. **配色克制且对色盲友好**：摒弃高饱和“纯红配纯绿”，优先使用 **Okabe-Ito** 等色盲友好色板，同时配合不同线型（实线/虚线）和标记形状（圆/方/三角），保证黑白打印依然可辨。
5. **绝不误导视觉**：柱状图纵轴一般从 0 起步；若截断纵轴放大差异，必须在坐标轴和图注中明确标注。

## 3. 发表级 Matplotlib 双栏脚本模板（可直接运行）

不要在 GUI 里手动拖图、截屏粘进论文——把原始实验汇总指标存成 CSV，由独立绘图脚本读取并一键导出 PDF，返修换字号或配色只需改一行代码：

```python
import matplotlib.pyplot as plt
import numpy as np

# 1. 全局发表级样式配置（贴合双栏 3.4 英寸宽度）
plt.rcParams.update({
    "font.family": "sans-serif",
    "font.sans-serif": ["Arial", "DejaVu Sans"],
    "font.size": 8.5,
    "axes.labelsize": 9,
    "axes.titlesize": 9.5,
    "legend.fontsize": 8,
    "xtick.labelsize": 8,
    "ytick.labelsize": 8,
    "axes.spines.top": False,
    "axes.spines.right": False,
    "axes.grid": True,
    "grid.alpha": 0.25,
    "grid.linestyle": "--",
    "pdf.fonttype": 42,   # 嵌入 TrueType 字体，方便 Illustrator / Inkscape 二次微调
    "ps.fonttype": 42,
})

# Okabe-Ito 色盲友好配色
COLORS = {"baseline": "#0072B2", "ours": "#D55E00"}

# 2. 示例数据（实际项目中改为 pd.read_csv("outputs/summary.csv")）
epochs = np.arange(1, 11)
base_mean = np.array([62.1, 68.0, 71.5, 74.2, 75.8, 76.9, 77.5, 78.0, 78.3, 78.4])
base_std  = np.array([1.2,  1.0,  0.9,  0.8,  0.7,  0.6,  0.6,  0.5,  0.5,  0.4])
ours_mean = np.array([64.5, 71.2, 75.1, 77.6, 79.0, 79.9, 80.5, 80.9, 81.1, 81.2])
ours_std  = np.array([1.1,  0.9,  0.8,  0.7,  0.6,  0.5,  0.5,  0.4,  0.4,  0.3])

# 3. 绘图与矢量导出
fig, ax = plt.subplots(figsize=(3.4, 2.35))

ax.plot(epochs, base_mean, color=COLORS["baseline"], ls="--", marker="o", ms=4, lw=1.6, label="Baseline")
ax.fill_between(epochs, base_mean - base_std, base_mean + base_std, color=COLORS["baseline"], alpha=0.14)

ax.plot(epochs, ours_mean, color=COLORS["ours"], ls="-", marker="s", ms=4, lw=1.8, label="Ours")
ax.fill_between(epochs, ours_mean - ours_std, ours_mean + ours_std, color=COLORS["ours"], alpha=0.16)

ax.set_xlabel("Training Epoch")
ax.set_ylabel("Validation Accuracy (%)")
ax.set_xticks(epochs)
ax.legend(frameon=False, loc="lower right")

fig.tight_layout()
fig.savefig("figures/convergence.pdf", bbox_inches="tight")
fig.savefig("figures/convergence.png", dpi=300, bbox_inches="tight")
```

## 4. 和其他科研绘图工具如何配合

- **仪器数据交互绘图、多峰/非线性拟合**：见下一节 [Origin 科研绘图与拟合](/guide/origin)；
- **方法架构图、系统流程图与矢量多子图拼装**：见 [第 30 节 draw.io 科研架构图绘制](/guide/drawio)（复杂拼版可配合免费开源的 Inkscape）；
- **与正文公式字体 100% 统一的几何/代数示意图**：可使用 LaTeX 原生 `TikZ` 或 Typst 的 `cetz`。

::: details 自查清单
- [ ] 实验数据图全部由独立脚本读取汇总数据生成，导出为矢量 PDF 并保留了绘图源码
- [ ] 将插图放进双栏/单栏论文 PDF 后，在 100% 视图下检查过所有坐标轴文字和图例是否清晰可读
- [ ] 核对过图中不同曲线即使在灰度打印下也能通过线型或标记形状区分
:::

## 延伸资源

- [Fundamentals of Data Visualization](https://clauswilke.com/dataviz/)：免费开源的学术数据可视化原则经典教材。
- [SciencePlots](https://github.com/garrettj403/SciencePlots)：IEEE / Nature 期刊风格的 Matplotlib 预设主题库。
- [Matplotlib Gallery](https://matplotlib.org/stable/gallery/index.html) / [Seaborn Examples](https://seaborn.pydata.org/examples/index.html)：按图型查找官方可运行绘图源码。
- [ColorBrewer 2.0](https://colorbrewer2.org/)：面向科研与色盲友好性的经典配色工具。
