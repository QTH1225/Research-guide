---
outline: [2, 3]
---

# 高频命令速查

忘掉某个命令参数时不用从头翻教材，直接按场景查这一页即可。详细原理与踩坑说明见对应章节。

## 1. Shell、PowerShell 与 CMD 对照（[第 07 节](/guide/shell)）

| 操作 | Bash / Zsh (Linux/macOS/WSL2) | PowerShell (Windows) | CMD (Windows 批处理) |
| --- | --- | --- | --- |
| 当前路径 | `pwd` | `Get-Location` (`pwd`) | `cd` |
| 列出目录详情 | `ls -lah` | `Get-ChildItem -Force` (`ls`) | `dir /a` |
| 切换目录 / 跨盘 | `cd ~/proj` / `cd -` | `cd D:\proj` | `cd /d D:\proj` |
| 递归新建目录 | `mkdir -p a/b/c` | `mkdir a\b\c` | `mkdir a\b\c` |
| 复制 / 移动 | `cp -r src dst` / `mv a b` | `cp -r src dst` / `mv a b` | `xcopy /e /i src dst` / `move a b` |
| 删除文件或目录 | `rm -i f` / `rm -rf dir` | `rm f` / `rm -r -fo dir` | `del f` / `rmdir /s /q dir` |
| 文本内容搜索 | `grep -rn "lr" src/` | `Select-String -Path src\* "lr"` | `findstr /s /n "lr" src\*` |
| 查找可执行程序 | `which python` | `Get-Command python` | `where python` |
| 实时追踪日志 | `tail -f train.log` | `Get-Content train.log -Wait` | —（改用 PowerShell / WSL） |
| 终端切 UTF-8 | 默认 UTF-8 | `[Console]::OutputEncoding = [Text.Encoding]::UTF8` | `chcp 65001` |

## 2. Linux 系统与资源排查（[第 08 节](/guide/linux)） {#linux-resources}

```bash
# 查看磁盘整体余量 & 统计当前目录下各子目录大小
df -h
du -sh * | sort -hr | head -n 10

# 查看内存、CPU 与 NVIDIA GPU 实时状态
free -h
htop
watch -n 1 nvidia-smi

# 查找并终止进程（优先发 SIGTERM，卡死再用 -9）
ps aux | grep python
kill <PID>
kill -9 <PID>

# 打包与解压 .tar.gz
tar -czvf archive.tar.gz folder/
tar -xzvf archive.tar.gz -C target_dir/
```

## 3. Python 虚拟环境（[第 11 节](/guide/python-env)）

```bash
# 使用 Conda / Miniforge
conda create -n exp python=3.11 -y
conda activate exp
conda env export --from-history > environment.yml

# 使用 uv（更快的现代 Python 环境管理工具）
uv venv .venv --python 3.11
source .venv/bin/activate        # Linux / macOS
# .venv\Scripts\Activate.ps1     # Windows PowerShell
uv pip install -r requirements.txt
```

## 4. Git、GitHub 与 Gitee 工作流（[第 12 节](/guide/git)）

```bash
# 查看状态、改动与简洁提交历史
git status -s
git diff
git log --oneline --graph -n 15

# 暂存、提交与同步远程
git add <file>
git commit -m "feat: add baseline training script"
git pull --rebase
git push

# 创建并切换新分支做实验 / 打版本标签
git switch -c exp/ablation-loss
git tag -a v1.0 -m "camera-ready release" && git push origin v1.0

# 同时绑定 GitHub 与 Gitee 双远程备份
git remote add gitee git@gitee.com:user/repo.git
git push origin main && git push gitee main

# 安全撤销工作区改动（不可恢复，先确认 git diff）
git restore <file>
```

## 5. SSH、文件同步与 tmux（[第 13 节](/guide/ssh)） {#ssh-tmux}

```bash
# 生成 ed25519 密钥对并上传公钥到服务器
ssh-keygen -t ed25519 -C "your_email@example.com"
ssh-copy-id user@server_ip

# 本地端口转发（例如在本地浏览器访问远程 TensorBoard / Jupyter）
ssh -L 8888:127.0.0.1:8888 lab-gpu

# 使用 rsync 增量同步代码（排除缓存与大目录）
rsync -avz --progress --exclude '.git' --exclude '__pycache__' ./project/ lab-gpu:~/project/

# tmux 后台保活常用四连
tmux new -s train          # 新建命名会话
# 会话内按 Ctrl+B 再按 D    # 分离会话（任务继续在后台跑）
tmux ls                    # 查看所有会话
tmux attach -t train       # 重新连回会话

# 指定单卡或多卡运行任务
CUDA_VISIBLE_DEVICES=0,1 python train.py
```

## 6. Docker 与 Apptainer 容器（[第 14 节](/guide/containers)）

```bash
# 启动带 GPU、大共享内存与非 root 权限映射的科研容器
docker run -it --rm \
  --gpus '"device=0"' --shm-size=16g -u "$(id -u):$(id -g)" \
  -v "$PWD":/workspace -v /data:/data:ro -w /workspace \
  pytorch/pytorch:2.4.0-cuda12.1-cudnn9-runtime bash

# Compose 一键构建并运行 / 清理无用镜像缓存
docker compose build && docker compose run --rm lab
docker system df && docker image prune

# 无 root 超算集群：用 Apptainer 直接拉取并运行 Docker 镜像
apptainer pull env.sif docker://pytorch/pytorch:2.4.0-cuda12.1-cudnn9-runtime
apptainer exec --nv --bind "$PWD":/workspace env.sif python train.py
```

## 7. Typst 与 Pandoc 常用命令（[第 21 节](/guide/markdown) · [第 22 节](/guide/typst)）

```bash
# Typst 单次编译与实时增量监听
typst compile report.typ
typst watch report.typ

# Pandoc 将 Markdown 转为 Word（自动渲染 BibTeX 参考文献）
pandoc draft.md -o draft.docx --citeproc --bibliography=references.bib
pandoc draft.md -o draft.docx --reference-doc=template.docx
```

## 8. Word 科研排版高频快捷键（[第 23 节](/guide/word)）

| 快捷键 | 作用 |
| --- | --- |
| `Ctrl + Shift + 8` | 显示 / 隐藏空格、换行、分页符与分节符 |
| `Alt + =` | 插入原生数学公式（配 Latin Modern Math + Unicode） |
| `Ctrl + Enter` | 插入分页符（代替连续回车换页） |
| `Ctrl + Shift + V` | 无格式粘贴纯文本 |
| `Ctrl + A` → `F9` | 全选并刷新所有题注、交叉引用与目录页码 |
| `Ctrl + Space` | 清除选中文字的手动局部格式，还原样式默认值 |

## 9. LaTeX 常用编译命令（[第 24 节](/guide/latex)）

```bash
# 自动处理参考文献与交叉引用的多次编译
latexmk -pdf main.tex       # 英文论文常用（pdfLaTeX）
latexmk -xelatex main.tex   # 中文论文推荐（XeLaTeX）
latexmk -c                  # 清理辅助中间文件（保留 PDF）
```
