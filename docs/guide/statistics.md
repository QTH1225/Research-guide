---
lesson: statistics
---

# 实验数据处理与统计检验

<div class="goal">

厘清 Notebook 探索与脚本工程的分工，掌握多随机种子日志的批量聚合、假设检验方法的规范选型与效应量计算，避开审稿人最容易挑刺的统计误区。

</div>

## 1. Jupyter Notebook 与 `.py` 脚本的合理分工

做实验数据分析时，很多同学要么把几千行训练与画图代码全塞进一个乱七八糟的 `.ipynb` 文件里，要么每改一个统计口径都重新跑一遍漫长的 `.py` 脚本。把两者的定位划清，效率会高很多：

| 维度 | Jupyter Notebook (`.ipynb`) | Python 模块脚本 (`.py`) |
| --- | --- | --- |
| **最佳用途** | 探索性数据分析（EDA）、检查异常样本、原型验证、交互式调试图表 | 模型训练、批量清洗日志、可复现统计汇总与正式出图管线 |
| **版本控制体验** | JSON 结构含输出缓存，Git Diff 可读性差 | 纯文本行级 Diff，极易评审与回溯 |
| **常见隐患** | 反复乱序执行单元格，导致内存里留着“僵尸变量” | 每次从头运行耗时较长（可用中间 Parquet 缓存缓解） |
| **交付底线** | 提交或归档前务必执行 **Restart Kernel and Run All Cells** | 接受命令行参数与配置文件，零硬编码路径 |

::: tip 实用习惯
可以先在 Notebook 里探索数据。确定要报告哪些指标后，把清洗和汇总逻辑移到脚本里，从 `outputs/runs/` 读取实验日志，让论文里的数字可以重新计算。
:::

## 2. 统计检验方法选择决策树

做检验之前，先确定**一条独立观测是什么**，再考虑组数、是否配对和检验的分布假设。下面是常见起点，仍需核对各方法的适用条件。

```mermaid
flowchart LR
  Q["显著性检验选型"] --> A["两组配对样本<br/>同基准多种子"]
  Q --> B["两组独立样本<br/>不同实验分组"]
  Q --> C["三组及以上对比<br/>多模型消融"]
  A --> A1["差值近似正态：配对 t 检验<br/>差值对称：可考虑 Wilcoxon"]
  B --> B1["比较均值：可考虑 Welch's t<br/>基于秩比较分布：可考虑 Mann-Whitney U"]
  C --> C1["独立组：考虑 ANOVA 或 Welch ANOVA<br/>完整配对的秩比较：考虑 Friedman<br/>多项事后比较可用 Holm 校正"]
```

两个高频实操提醒：

- **独立样本默认用 Welch's $t$ 检验**：传统 Student's $t$ 检验额外要求两组方差齐性（Homoscedasticity），而 Welch's $t$ 检验（SciPy 中 `equal_var=False`）不依赖这一脆弱假设，即使两组方差恰好相等也几乎没有检验力损失。
- **小样本先看逐对结果**。只有 3–5 个独立配对时，正态性检验识别偏离的能力有限。可以先列出每对差值、报告变异情况，再按研究设计增加独立重复。
- **区分多随机种子和 K 折交叉验证**。固定训练集和测试集、仅改变训练随机种子时，结果反映的是该数据划分下的训练波动。K 折的训练集有重叠，各折得分可能相关，直接把各折当作独立配对观测会低估不确定性。 [Bengio 与 Grandvalet，JMLR 2004](https://www.jmlr.org/papers/v5/grandvalet04a.html)

## 3. Pandas 批量汇总多随机种子实验日志

把每次运行的日志保存到 `outputs/runs/<model>/seed_<k>/metrics.csv`，与[第 16 节的项目目录](/guide/reproducibility)配套。每行对应一个训练轮次，示例按验证集得分 `val_score` 选择轮次，再读取该轮次记录的测试集 F1。

初次试跑时，在一个空目录里将下列代码保存为 `make_demo_data.py`，运行 `python make_demo_data.py` 生成两份模拟日志。

```python [make_demo_data.py]
import csv
from pathlib import Path

for seed, test_f1 in [(1, 0.80), (2, 0.82)]:
    path = Path(f"outputs/runs/baseline/seed_{seed}/metrics.csv")
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("x", encoding="utf-8", newline="") as file:
        writer = csv.writer(file)
        writer.writerow(["val_score", "test_f1"])
        writer.writerows([(0.72, 0.75), (0.81, test_f1), (0.78, 0.79)])
```

安装依赖（`python -m pip install pandas`），把汇总代码保存为 `summarize_runs.py`，在同一目录运行 `python summarize_runs.py`。输出文件会自动写入 `results/main_table.csv`，样例中 `baseline` 的 `n` 为 2，F1 为 `0.810 ± 0.014`。

```python [summarize_runs.py]
from pathlib import Path
import pandas as pd

runs_dir = Path("outputs/runs")
paths = sorted(runs_dir.glob("*/seed_*/metrics.csv"))
if not paths:
    raise SystemExit(f"没有找到 {runs_dir}/<model>/seed_<k>/metrics.csv")

rows = []
for csv_path in paths:
    try:
        df = pd.read_csv(csv_path, usecols=["val_score", "test_f1"])
        val_scores = pd.to_numeric(df["val_score"], errors="raise")
        val_scores = val_scores[val_scores.between(-float("inf"), float("inf"), inclusive="neither")]
        if val_scores.empty:
            raise ValueError("没有有效的验证集得分")
        test_f1 = float(df.at[val_scores.idxmax(), "test_f1"])
        if not 0 <= test_f1 <= 1:
            raise ValueError("最佳验证轮次的 test_f1 必须在 [0, 1] 内")
    except ValueError as error:
        raise SystemExit(f"{csv_path}: {error}") from error

    rows.append({
        "model": csv_path.parents[1].name,
        "test_f1": test_f1,
    })

raw = pd.DataFrame(rows)

summary = (
    raw.groupby("model", sort=False)["test_f1"]
    .agg(
        n="count",
        mean="mean",
        std="std",
        median="median",
        iqr=lambda s: s.quantile(0.75) - s.quantile(0.25),
    )
    .reset_index()
)
summary["paper_cell"] = summary.apply(
    lambda row: f"{row['mean']:.3f} ± {row['std']:.3f}"
    if row["n"] > 1 else f"{row['mean']:.3f}",
    axis=1,
)

print(summary[["model", "n", "paper_cell", "median", "iqr"]].to_string(index=False))
output_path = Path("results/main_table.csv")
output_path.parent.mkdir(parents=True, exist_ok=True)
summary.to_csv(output_path, index=False)
```

## 4. 用 SciPy 做显著性检验与效应量计算

除了 $p$ 值，还可以报告差值、**效应量**和**置信区间**，让读者判断变化有多大、估计有多精确。下面用同一数据划分下的 10 对模拟训练结果演示。实际分析应按研究设计预先选定主检验。

```python [scripts/stat_tests.py]
import numpy as np
from scipy import stats

# 同一数据划分下，两种方法使用相同的 10 个训练种子
baseline = np.array([0.812, 0.805, 0.819, 0.808, 0.815, 0.810, 0.804, 0.817, 0.811, 0.809])
proposed = np.array([0.834, 0.828, 0.841, 0.826, 0.839, 0.831, 0.825, 0.838, 0.833, 0.830])
diff = proposed - baseline

# 1. 配对差值正态性初检（仅作辅助参考）
_, p_norm = stats.shapiro(diff)

# 2. 配对参数检验 & 非参数检验
t_stat, p_ttest = stats.ttest_rel(proposed, baseline)
w_stat, p_wilcoxon = stats.wilcoxon(proposed, baseline)

# 3. 效应量（配对 Cohen's dz）与均值差 95% t 置信区间
mean_diff = float(np.mean(diff))
sd_diff = float(np.std(diff, ddof=1))
cohen_dz = mean_diff / sd_diff
ci_low, ci_high = stats.t.interval(
    confidence=0.95, df=len(diff) - 1, loc=mean_diff, scale=sd_diff / np.sqrt(len(diff))
)

print(f"均值提升: {mean_diff:+.4f} (95% CI: [{ci_low:+.4f}, {ci_high:+.4f}])")
print(f"Shapiro p={p_norm:.4f} | 配对 t 检验 p={p_ttest:.4e} | Wilcoxon p={p_wilcoxon:.4e}")
print(f"效应量 Cohen's dz = {cohen_dz:.2f}")
```

当多项检验共同支撑同一项研究结论时，应预先定义这组检验，并按需要做**多重比较校正**。下面演示 Holm-Bonferroni 校正。

```python
import numpy as np

def holm_bonferroni(p_values: list[float]) -> list[float]:
    """返回 Holm-Bonferroni 校正后的 p 值（保持原始顺序）。"""
    m = len(p_values)
    order = np.argsort(p_values)
    adjusted = np.empty(m, dtype=float)
    running_max = 0.0
    for rank, idx in enumerate(order):
        val = (m - rank) * p_values[idx]
        running_max = max(running_max, val)
        adjusted[idx] = min(running_max, 1.0)
    return adjusted.tolist()

raw_p = [0.008, 0.031, 0.047, 0.210]
print("校正后 p 值:", [round(p, 4) for p in holm_bonferroni(raw_p)])
```

## 5. 审稿人最容易挑刺的 4 个统计误区

写结果分析章节前，逐条对照自查这四个高频“拒稿雷区”：

| 常见误区 | 为什么会被审稿人质疑 | 规范做法 |
| --- | --- | --- |
| **单一种子 / 挑最好种子报分** | 深度学习或随机采样实验波动常在 0.5%–2% 之间，单次高分大概率是运气 | 固定同一组 3–5 个（或更多）随机种子，统一汇报 `mean ± std` 或中位数与 IQR |
| **忽视多重比较校正** | 只要一口气检验 20 组指标，即便完全没有真实差异，也平均会有 1 组碰巧 $p < 0.05$ | 多模型/多指标同时检验时使用 Holm-Bonferroni 或 Benjamini-Hochberg (FDR) 校正 |
| **混淆“统计显著”与“实际有效”** | 样本量极大时，0.01% 的微弱变化也能算出 $p < 0.001$，但毫无工程价值 | 同时汇报 $p$ 值、绝对/相对提升幅度、95% 置信区间或效应量（Cohen's $d$） |
| **事后悄悄剔除“不好看”的离群点** | 选择性删数据属于严重的学术不端倾向（p-hacking / cherry-picking） | 离群值判定标准必须事先确定（如传感器故障记录或 IQR 规则），并在正文/附录透明说明 |

汇总好经得起推敲的统计指标后，下一节我们就可以在[第 28 节 Python 科研绘图实战](/guide/visualization)里把分布特征、误差棒和显著性标注清晰地画出来。

::: details 自查清单
- [ ] 我的正式论文表格数字由脚本一键从原始实验日志汇总生成，不靠手工抄写
- [ ] 我会根据“组数、是否配对、分布形态”选择检验方法，独立样本默认使用 Welch's $t$ 检验
- [ ] 我在报告显著性时不仅写 $p$ 值，还会附带标准差/置信区间或效应量
- [ ] 当一次对比超过两组结果时，我会做多重比较校正（如 Holm-Bonferroni 或 FDR）
:::

## 延伸资源

- [SciPy `scipy.stats` 官方文档](https://docs.scipy.org/doc/scipy/reference/stats.html)：各类参数/非参数假设检验与置信区间参考手册。
- [Pandas 用户指南](https://pandas.pydata.org/docs/user_guide/index.html)：实验日志分组聚合与表格导出官方教程。
- [ASA Statement on P-Values](https://www.tandfonline.com/doi/full/10.1080/00031305.2016.1154108)：美国统计学会关于 $p$ 值与统计显著性的权威声明。
- [Nature: Points of Significance](https://www.nature.com/collections/qghhqm)：短小精悍的科研统计概念与避坑专栏合集。
