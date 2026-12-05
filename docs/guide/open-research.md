---
lesson: open-research
---

# 开源发布与学术诚信规范

<div class="goal">

学会规范发布清晰、可复现的论文配套开源代码与许可证选择，并牢记科研工作绝对不可触碰的学术诚信与数据合规底线。

</div>

## 1. 论文开源许可证快速选择树

没有 `LICENSE` 文件的公开仓库在法律上默认“保留所有权利”，他人无法合规复用。科研代码与文档按下面决策树选即可：

```mermaid
flowchart LR
  START["公开什么？"]
  START --> DOC["文档 / 手册"] --> CC["CC BY-SA 4.0"]
  START --> CODE["科研源码"] --> Q1{"修改后必须开源？"}
  Q1 -- "是" --> GPL["GPL-3.0"]
  Q1 -- "否" --> Q2{"需要专利条款？"}
  Q2 -- "需要" --> APACHE["Apache-2.0"]
  Q2 -- "极简宽松" --> MIT["MIT License"]
```

## 2. 论文配套开源仓库的体面标准与 README 模板

好的开源工作不仅能大幅提升论文影响力和引用量，也是你个人履历上最硬核的名片。对外公开前，对照下面五项整理干净：

1. **移除绝对路径与私有残留**：全文搜索删掉本机盘符用户名、临时调试代码、废弃测试文件以及任何 API Key / 服务器内网 IP；
2. **复用他人代码必须保留声明**：基于开源框架或前人仓库二次开发时，在 README 和源码头部规范致谢并保留原许可证；
3. **用全新虚拟环境从零验证一遍**：按自己写的 README 步骤跑通最小样例，确保陌生读者不会第一步就报错。

一份清晰、受审稿人与同行欢迎的论文仓库 `README.md` 最小骨架：

````markdown
# Paper Title (Conference / Journal 2026)

Official PyTorch implementation of **"Paper Title"**.
[Paper (PDF)](https://arxiv.org/abs/xxxx.xxxxx) · [Project Page](...) · [Checkpoints](...)

## 1. Environment Setup
```bash
conda create -n mypaper python=3.11 -y
conda activate mypaper
pip install -r requirements.txt
```

## 2. Dataset Preparation
Download Dataset-X from [official link] and organize it as:
```text
data/dataset_x/
├─ train/
└─ val/
```

## 3. Quick Reproduction (Main Table)
```bash
# Reproduce Table 1 (single GPU, ~2h)
bash scripts/train_main.sh --seed 42
bash scripts/eval_main.sh --ckpt checkpoints/best.pt
```

## 4. Citation
```bibtex
@inproceedings{yourname2026title,
  title     = {Paper Title},
  author    = {Your Name and Coauthors},
  booktitle = {Conference Name},
  year      = {2026}
}
```
````

## 3. 学术诚信的绝对红线

科研的基石是可信度，声誉一旦受损几乎无法挽回。以下底线在任何截止日期压力下都绝不可碰：

- **绝不伪造、篡改或选择性隐瞒数据**：不得编造实验数值、手动 PS 篡改实验图像、或者隐瞒破坏结论的对照结果；发现已发表或提交内容有误时应坦诚勘误。
- **绝不抄袭与洗稿**：直接照搬他人论文段落、图表示意或未注明来源的代码都属于学术不端；参考观点、公式与图表必须规范引用并取得必要授权。
- **绝不一稿多投或不当署名**：同一成果不得同时投递多个期刊/会议；署名顺序应真实反映实质性学术贡献。
- **遵守生成式 AI 使用披露政策**：主流出版机构（IEEE、ACM、Nature、ICML/NeurIPS 等）普遍允许用 AI 辅助语言润色，但**不允许将 AI 列为作者**，且要求作者对全文事实、公式和引用负完全责任；投稿前务必查阅目标会议/期刊的官方 AI 政策并按要求披露。

## 4. 数据安全与保密边界

- 涉及人体受试者、医疗影像、个人轨迹或企业合作脱敏数据时，严格遵循伦理审查（IRB）与数据保密协议，**禁止私自上传至公共网盘、公开 GitHub 仓库或第三方云端 AI 服务**。
- 课题组尚未公开的实验结果、审稿人受邀评审的他人未发表稿件，均须严守保密义务。

::: details 自查清单
- [ ] 对外公开代码仓库前，确认已补齐 `LICENSE`、`README.md` 复现步骤，并清理了密钥与本地硬编码路径
- [ ] 清楚学术引用规范，并养成投稿前查阅目标期刊/会议官方伦理与 AI 披露政策的习惯
:::

## 延伸资源

- [Choose a License](https://choosealicense.com/)：GitHub 官方开源代码协议快速选择器。
- [COPE 国际出版伦理指南](https://publicationethics.org/)：学术署名、数据规范与出版伦理权威标准。
- [Creative Commons 协议选型器](https://creativecommons.org/chooser/)：文档、数据集与插图许可协议参考。
- [Zenodo](https://zenodo.org/)：免费为开源代码与数据集颁发永久学术 DOI。
