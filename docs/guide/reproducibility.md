---
lesson: reproducibility
---

# 数据存储与实验可复现性

<div class="goal">

选对科研数据的存储交换格式，并建立“任意一次实验结果都能 100% 追溯到当时代码、环境与超参数”的可复现规范。

</div>

## 1. 可复现实验的全链路数据流

为了彻底告别“三个月后论文返修，找不到那张最好的图是用哪组参数跑出来的”，每次正式实验应遵循下面这条单向、可追溯的数据管道（见[可复现性](/glossary#reproducibility)）：

```mermaid
flowchart TD
  subgraph DATA["一、只读数据与配置输入"]
    direction LR
    RAW["data/raw/<br/>原始只读数据"] --> PREP["prepare.py<br/>确定性预处理"] --> PROC["data/processed/<br/>Parquet / HDF5"]
  end
  subgraph EXP["二、可追溯训练与出图"]
    direction LR
    RUN["train.py<br/>Config + Commit + Seed"] --> OUT["outputs/时间戳/<br/>配置 + 日志 + 指标"] --> PLOT["plot.py<br/>一键重绘矢量图"]
  end
  DATA --> EXP
```

## 2. 常见数据存储与交换格式怎么选

不同体量和结构的数据选错格式，轻则读写慢十倍，重则丢精度或跨平台乱码：

| 格式 | 特点 | 适用科研场景 |
|---|---|---|
| **YAML / TOML** | 人类易读、支持注释与层级结构 | 实验超参数配置文件（推荐首选） |
| **JSON / JSONL** | 通用文本交换；JSONL 按行流式读写不怕大文件爆内存 | 文本语料、评估明细日志、结构化元数据 |
| **CSV / TSV** | 表格最通用，但无类型约束且易受编码（UTF-8 vs GBK）影响 | 小体量统计汇总表（务必显式声明 `encoding="utf-8"`） |
| **Parquet** | 列式二进制存储、高压缩比、读特定列极快 | 中大规模结构化表格数据（百万行以上强烈替代 CSV） |
| **HDF5 / NPZ / Arrow** | 面向多维数值数组的高效二进制存储 | 科学仿真场数据、多维张量与大规模特征缓存 |
| **SQLite** | 单文件关系型数据库，支持复杂查询与并发安全读写 | 多轮实验元数据归档、带索引样本库 |

> [!WARNING]
> **切勿用 `pickle` 长期归档重要数据**：它强绑定 Python 与库版本（换个版本可能直接反序列化失败），且加载来源不明的 `.pkl` 文件存在任意代码执行安全风险。

## 3. 推荐的科研项目目录骨架

```text
my-research-project/
├─ configs/          # 实验配置（YAML），纳入 Git
├─ src/              # 核心源码与模块，纳入 Git
├─ scripts/          # 启动训练、评估与出图的脚本，纳入 Git
├─ tests/            # 核心逻辑单元测试，纳入 Git
├─ data/             # 数据目录（通常放软链接，加入 .gitignore）
│  ├─ raw/           # 原始数据只读不修改
│  └─ processed/     # 预处理产物（由脚本生成）
├─ outputs/          # 实验日志、权重与图表（加入 .gitignore）
│  └─ runs/          # <model>/seed_<k>/metrics.csv，每次运行的逐轮指标
│  └─ 2026-12-04_baseline_seed42/
├─ pyproject.toml    # 或 environment.yml / requirements.txt
└─ README.md         # 环境安装与一键复现命令
```

如果需要比较多个模型和随机种子，可按上面的 `outputs/runs/` 结构落盘，再用[第 27 节的汇总脚本](/guide/statistics)生成 `results/main_table.csv`。

## 4. 可复现性落地代码片段

### 统一固定随机种子与保存运行快照

在训练入口开头封装两个极简工具函数，每次跑实验自动锁定随机源并留存 Git 状态与最终生效配置：

```python
import os
import random
import subprocess
from pathlib import Path
import numpy as np
import yaml

def seed_everything(seed: int = 42) -> None:
    random.seed(seed)
    os.environ["PYTHONHASHSEED"] = str(seed)
    np.random.seed(seed)
    try:
        import torch
        torch.manual_seed(seed)
        torch.cuda.manual_seed_all(seed)
        torch.backends.cudnn.deterministic = True
        torch.backends.cudnn.benchmark = False
    except ImportError:
        pass

def save_run_snapshot(out_dir: Path, config: dict) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "config_resolved.yaml").write_text(
        yaml.safe_dump(config, allow_unicode=True, sort_keys=False),
        encoding="utf-8",
    )
    commit = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
    diff = subprocess.check_output(["git", "diff"], text=True)
    (out_dir / "git_commit.txt").write_text(commit + "\n", encoding="utf-8")
    if diff:
        (out_dir / "git_diff.patch").write_text(diff, encoding="utf-8")
```

### 中大规模表格优先用 Parquet 替代 CSV

```python
import pandas as pd

# 写入高压缩 Parquet（保留精确数据类型，读取速度常比 CSV 快 5-10 倍）
df.to_parquet("data/processed/samples.parquet", index=False)

# 仅读取分析需要的两列，大幅省内存
subset = pd.read_parquet("data/processed/samples.parquet", columns=["sample_id", "target"])
```

## 5. 用实验追踪面板告别肉眼翻日志

同时对比十几组超参数和多个随机种子时，靠肉眼翻 `train.log` 很容易漏看趋势。只需 5 行代码接入实验可视化面板，就能实时对比损失曲线、学习率、显存占用和超参数表格：

| 工具 | 特点 | 科研选型建议 |
| --- | --- | --- |
| **TensorBoard** | 完全离线、免费、轻量、PyTorch 原生内置 | 内网无外网集群、涉密数据、只想本地看曲线时首选 |
| **Weights & Biases (W&B)** | 云端多实验筛选对比、超参数扫描与报告极强 | 个人/学术免费额度充足，对外网通畅的深度学习课题最省心 |
| **SwanLab** | 国产开源、国内直连飞快、支持离线与私有化部署 | 国内高校直连替代 W&B 的顺手选择 |

以最轻量的 **TensorBoard** 为例，接入训练循环只需几行代码：

```python
from torch.utils.tensorboard import SummaryWriter

writer = SummaryWriter(log_dir="outputs/2026-12-04_exp01/tb")
for epoch in range(1, 51):
    writer.add_scalar("loss/train", train_loss, epoch)
    writer.add_scalar("acc/val", val_acc, epoch)
writer.close()
```

随后在服务器运行 `tensorboard --logdir outputs/ --port 6006 --bind_all`（或默认绑定 `127.0.0.1` 再配合[第 13 节](/guide/ssh)的 `ssh -L 6006:127.0.0.1:6006` 端口转发），在本地浏览器打开即可实时看全部对比曲线。

::: details 自查清单
- [ ] 项目目录中 `data/raw` 保持只读，所有清洗步骤由可重跑脚本生成到 `data/processed`
- [ ] 每次正式实验的输出目录自带时间戳或实验名，不会静默覆盖上一次结果
- [ ] 实验输出目录中自动保存了完整超参数配置和对应的 Git Commit 哈希
- [ ] 报告关键对比结论时，能跑 3–5 个随机种子给出均值 ± 标准差
:::

## 延伸资源

- [PyTorch Reproducibility 官方说明](https://pytorch.org/docs/stable/notes/randomness.html)：随机种子与确定性算子的边界说明。
- [Cookiecutter Data Science](https://cookiecutter-data-science.drivendata.org/)：经典的可复现科研工程目录规范。
- [TensorBoard 指南](https://www.tensorflow.org/tensorboard/get_started) / [SwanLab 文档](https://docs.swanlab.cn/)：训练曲线与超参数实验追踪面板。
- [Hydra](https://hydra.cc/docs/intro/)：多组消融实验 YAML 配置管理框架。
