---
lesson: git
---

# Git、GitHub 与 Gitee

<div class="goal">

掌握 Git 四区模型与分支协作，理清 GitHub 与 Gitee（码云）的分工及双远程同步，并玩转 Fork/PR、Release、Pages 与 GitHub 学生包等高校科研必备进阶功能。

</div>

## 1. 先建立心智模型：四个区域的流转

理解 [Git](/glossary#git) 只需要看懂下面四个区域之间的流转关系：

```mermaid
flowchart TD
  subgraph LOCAL["本地编辑与暂存"]
    direction LR
    WD["1. 工作区<br/>Working Directory"] -- "git add" --> ST["2. 暂存区<br/>Staging Area"]
  end
  subgraph REPO["本地与远程版本库"]
    direction LR
    LR["3. 本地仓库<br/>Local Repo (.git)"] -- "git push" --> RR["4. 远程仓库<br/>GitHub / Gitee"]
  end
  LOCAL -- "git commit" --> REPO
  REPO -. "git pull / restore" .-> LOCAL
```

## 2. 首次配置与科研通用 `.gitignore`

```bash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
git config --global init.defaultBranch main
```

在第一次 `git add` 之前，**务必先在项目根目录放好 `.gitignore`**，把数据集、权重、缓存和密钥拦在仓库外：

```text [.gitignore]
# Python 与虚拟环境
__pycache__/
*.py[cod]
.venv/
.pytest_cache/
.ruff_cache/

# 科研大文件与实验产物（绝不上传仓库）
data/
datasets/
outputs/
checkpoints/
*.pt
*.pth
*.ckpt
*.onnx
*.h5
*.parquet
wandb/

# 敏感信息与密钥（严禁泄露）
.env
*.pem
*secret*

# LaTeX 编译临时文件 & 系统垃圾
*.aux
*.bbl
*.blg
*.log
*.out
*.synctex.gz
.DS_Store
Thumbs.db
```

## 3. 单人科研高频四步循环与分支隔离

```bash
git status -s                               # 1. 看改了哪些文件
git diff                                    # 2. 核对具体改动行
git add src/model.py configs/base.yaml      # 3. 精准暂存（少用盲目 git add .）
git commit -m "exp: switch loss to focal"   # 4. 写清改动意图并提交
git push                                    # 5. 推送到远程仓库备份
```

想尝试大改模型结构或做消融实验时，开独立分支隔离风险，验证有效后再合并回 `main`：

```mermaid
gitGraph
  commit id: "init baseline"
  commit id: "fix dataloader"
  branch exp/new-loss
  checkout exp/new-loss
  commit id: "try focal loss"
  commit id: "tune focal gamma"
  checkout main
  merge exp/new-loss id: "merge +1.4% gain"
```

```bash
git switch -c exp/new-loss     # 新建并切换实验分支
# ... 改代码、跑实验、提交 ...
git switch main                # 切回稳定主分支
git merge exp/new-loss         # 验证有效后再合并
git branch -d exp/new-loss     # 清理已合并分支
```

## 4. GitHub vs Gitee（码云）分工与双远程备份

国内高校做科研和课程项目时，常同时遇到 **GitHub** 和 **Gitee** 两个托管平台：

| 对比维度 | GitHub | Gitee（码云） |
| --- | --- | --- |
| **定位优势** | 全球开源社区与论文代码默认托管地，学术简历与国际协作首选 | 国内服务器直连秒开，无网络障碍，对国内高校课程和组内同步友好 |
| **生态能力** | GitHub Actions、Pages、Issues、教育学生包极为强大 | 支持一键从 GitHub 导入镜像仓库、私有协作上手快 |
| **科研选型建议** | 开源论文代码、个人主页、技术履历一律放 GitHub | 校内服务器无代理拉代码、国内课程小组协作或作双地备份首选 Gitee |

如果服务器在国内直连 GitHub 慢，可以给同一个本地仓库同时绑定两个远程地址，平时一份代码双边同步：

```bash
# 查看已有远程地址
git remote -v

# 在保留 GitHub (origin) 的同时，追加 Gitee 作为第二个远程地址
git remote add gitee https://gitee.com/你的用户名/仓库名.git

# 分别推送或拉取
git push origin main
git push gitee main
```

## 5. 开源协作流：Fork → Branch → Pull Request

给别人的开源项目修 Bug，或在课题组受保护仓库里提交代码时，标准协作流程是 **Fork + Pull Request（PR）**（在 Gitee / GitLab 中也称 MR）：

```mermaid
flowchart TD
  subgraph START["一、复刻与本地开发"]
    direction LR
    UP["1. 上游原仓库<br/>upstream"] -- "Fork" --> FK["2. 个人副本<br/>origin"] -- "clone + 新分支" --> LC["3. 本地开发<br/>fix/typo"]
  end
  subgraph MERGE["二、提交审查与合入"]
    direction LR
    PR["4. 发起 Pull Request<br/>说明改动与验证"] -- "Review" --> OK["5. 维护者审核<br/>合入上游 main"]
  end
  START -- "git push origin" --> MERGE
```

## 6. 大学生与科研新人必会的四个 GitHub 进阶功能

1. **Tag 与 Release（里程碑封存）**：论文投稿版、返修版、毕业定稿版都可以打一个不可变标签并打包 Release，方便随时追溯或附上传送门：
   ```bash
   git tag -a v1.0-submitted -m "Initial submission version"
   git push origin v1.0-submitted
   ```
2. **GitHub Pages（免费静态托管）**：配合 VitePress、Quartz、Hugo 或纯 HTML，直接免费部署你的[个人学术主页](/guide/academic-homepage)、论文 Project Page 或课题组手册。
3. **GitHub Actions（自动化流水线）**：在 `.github/workflows/` 放一份 YAML 配置，每次 `git push` 自动运行 `pytest` 单元测试或自动构建部署文档网站。
4. **GitHub Education 学生包（强烈建议申请！）**：用高校 `.edu.cn` 邮箱或学生证在 [education.github.com](https://education.github.com/pack) 认证，在校期间可免费使用 GitHub Pro、Copilot、多款开发者工具与域名/云服务额度。

## 7. Word / WPS 论文稿件也能用 Git 吗？

原生 Git 面对 `.docx` 二进制文档时无法直接看段落差异。若毕业论文或申报书必须用 Word / WPS 协作，可配合开源插件 [WordGit](https://github.com/QTH1225/WordGit)，在编辑器侧栏完成版本提交、分支对比、返稿修订合并及 GitHub / Gitee 同步（关键节点仍建议额外手动备份）。

## 8. 常见坑与安全急救

```bash
# 场景 1：还没 push，但不小心把大文件提交进了最近一次 commit
git reset --soft HEAD~1            # 撤回提交，保留你的代码改动
git rm --cached path/to/big.pt     # 仅从 Git 跟踪移除，不删本地文件
echo "big.pt" >> .gitignore
git add .gitignore && git commit -m "chore: ignore checkpoint weights"

# 场景 2：HTTPS 推送老是卡住或要输密码 → 改用 SSH 协议（见第 13 节）
git remote set-url origin git@github.com:用户名/仓库名.git
```

::: details 自查清单
- [ ] 已配置全局 `user.name`、`user.email` 并在项目根目录编写了 `.gitignore`
- [ ] 能不查资料完成“新建分支 → 修改提交 → 合并回主分支 → 推送远程”的完整流程
- [ ] 理解 GitHub 与 Gitee 的适用分工，了解 Fork → Branch → PR 协作闭环与 Tag/Release 的用途
- [ ] 知道可以用高校邮箱申请 GitHub Education 学生包，并绝不上传数据集和密钥
:::

## 延伸资源

- [Learn Git Branching](https://learngitbranching.js.org/?locale=zh_CN)：可视化交互式练习 Git 分支、合并与变基。
- [Pro Git（中文版）](https://git-scm.com/book/zh/v2)：最权威的 Git 系统学习免费电子书。
- [GitHub Education 学生包](https://education.github.com/pack)：高校邮箱免费领取 GitHub Pro 与开发者工具。
- [Oh Shit, Git!?!（中文版）](https://ohshitgit.com/zh)：常见误提交与分支事故急救速查。
