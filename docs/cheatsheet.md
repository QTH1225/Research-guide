---
outline: [2, 3]
---

# 高频命令速查

忘掉某个命令参数时不用从头翻教材，直接按场景查这一页即可。详细原理与踩坑说明见对应章节。

## 1. Shell 与文件操作（[第 06 节](/guide/06)）

| 命令 | 作用 | 常用示例 |
|---|---|---|
| `pwd` / `ls -lah` | 查看当前目录 / 列出含隐藏文件的详情 | `ls -lah ./data` |
| `cd` | 切换目录（`-` 返回上一次目录，`~` 回主目录） | `cd ~/projects && cd -` |
| `mkdir -p` | 递归创建多级目录 | `mkdir -p exp/logs/run01` |
| `cp -r` / `mv` | 复制目录 / 移动或重命名 | `cp -r src/ src_bak/` |
| `rm -i` / `rm -rf` | 交互删除 / 强制递归删除（慎用！） | `rm -i old.log` |
| `grep -rn` | 递归搜索文件内容并显示行号 | `grep -rn "learning_rate" src/` |
| `find` | 按文件名或时间查找文件 | `find . -name "*.pt" -size +100M` |
| `head` / `tail -f` | 查看文件头 / 实时追踪日志尾部 | `tail -f train.log` |
| `wc -l` | 统计行数（常用于数样本量） | `wc -l dataset.jsonl` |

## 2. Linux 系统与资源排查（[第 07 节](/guide/07)）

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

## 3. Python 虚拟环境（[第 08 节](/guide/08)）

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

## 4. Git 日常工作流（[第 09 节](/guide/09)）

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

# 创建并切换新分支做实验
git switch -c exp/ablation-loss

# 安全撤销工作区改动（不可恢复，先确认 git diff）
git restore <file>
```

## 5. SSH、文件同步与 tmux（[第 10 节](/guide/10)）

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

## 6. Word 科研排版高频快捷键（[第 17 节](/guide/17)）

| 快捷键 | 作用 |
|---|---|
| `Ctrl + Shift + 8` | 显示 / 隐藏空格、换行、分页符与分节符 |
| `Alt + =` | 插入原生数学公式（配 Latin Modern Math + Unicode） |
| `Ctrl + Enter` | 插入分页符（代替连续回车换页） |
| `Ctrl + Shift + V` | 无格式粘贴纯文本 |
| `Ctrl + A` → `F9` | 全选并刷新所有题注、交叉引用与目录页码 |
| `Ctrl + Space` | 清除选中文字的手动局部格式，还原样式默认值 |

## 7. LaTeX 常用编译命令（[第 18 节](/guide/18)）

```bash
# 自动处理参考文献与交叉引用的多次编译
latexmk -pdf main.tex       # 英文论文常用（pdfLaTeX）
latexmk -xelatex main.tex   # 中文论文推荐（XeLaTeX）
latexmk -c                  # 清理辅助中间文件（保留 PDF）
```
