---
lesson: ssh
---

# SSH 密钥与远程服务器

<div class="goal">

摆脱反复敲密码和断网丢训练进度的痛苦，建立“本地写代码 + 跳板机免密直连 + tmux 保活 + 端口转发可视化”的服务器工作流。

</div>

## 1. 远程连接、跳板机与端口转发拓扑

理解实验室常见的“本地电脑 → 登录/跳板节点 → 内网 GPU 节点”连接方式，配好一次 `~/.ssh/config` 后全程像操作本机一样顺手：

```mermaid
flowchart LR
  PC["本地电脑<br/>VS Code / 浏览器"] -- "SSH 密钥" --> J["跳板机<br/>bastion"]
  J -- "ProxyJump" --> GPU["GPU 计算节点<br/>tmux + :6006"]
  GPU -. "ssh -L 端口转发" .-> PC
```

## 2. SSH 密钥配置：告别每次输密码

在本地电脑终端生成一对现代安全的 `ed25519` [SSH](/glossary#ssh) 密钥（全程按回车即可，若需更高安全性可设私钥口令）：

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

接着把**公钥**（`~/.ssh/id_ed25519.pub`，切勿把私钥发给任何人！）部署到远程服务器：

::: code-group
```bash [Linux / macOS / WSL2]
ssh-copy-id -i ~/.ssh/id_ed25519.pub username@server_ip
```

```powershell [Windows PowerShell]
Get-Content "$HOME\.ssh\id_ed25519.pub" | ssh username@server_ip "mkdir -p ~/.ssh && chmod 700 ~/.ssh && cat >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys"
```
:::

然后在本地编辑 `~/.ssh/config`，把跳板机、端口转发和保活心跳一次写好：

```ssh-config
# 跳板机（若实验室节点直接可达，可省略此段）
Host lab-jump
  HostName jump.lab.edu.cn
  User alice
  Port 2222
  IdentityFile ~/.ssh/id_ed25519
  ServerAliveInterval 60

# 内网 GPU 服务器（直接敲 ssh lab-gpu 即可一步穿过跳板机）
Host lab-gpu
  HostName 10.0.0.25
  User alice
  ProxyJump lab-jump
  IdentityFile ~/.ssh/id_ed25519
  ServerAliveInterval 60
  # 可选：登录时自动把远程 TensorBoard 6006 端口映射到本地
  LocalForward 6006 127.0.0.1:6006
```

## 3. 增量文件同步与 `tmux` 断线保活

- **增量同步代码与结果（强烈推荐 `rsync`）**：只传改动文件、自动跳过 `.git` 和缓存目录，断网支持断点续传：
  ```bash
  rsync -avz --progress --exclude '.git' --exclude '__pycache__' --exclude 'outputs' \
    ./my-project/ lab-gpu:~/research/my-project/
  ```
- **用 `tmux` 保护长时训练任务**：切忌直接在裸 SSH 窗口里跑几小时的程序，一旦笔记本合盖或 Wi-Fi 抖动，进程会直接被挂断。

```bash
tmux new -s train        # 1. 新建名为 train 的持久化会话
python train.py          # 2. 在会话内启动实验
# 按 Ctrl+B，松开后再按 D 即可“分离”会话，安全关闭本地电脑

tmux ls                  # 3. 次日重新登录后查看活跃会话
tmux attach -t train     # 4. 接回昨天的终端画面
```

| `tmux` 常用快捷键（先按 `Ctrl+B`，松开再按） | 作用 |
| --- | --- |
| `d` | 分离当前会话（任务留在后台继续运行） |
| `c` / `n` / `p` | 新建窗口 / 切换下一个窗口 / 切换上一个窗口 |
| `%` / `"` | 左右分屏 / 上下分屏（一边看训练日志，一边跑 `watch -n 1 nvidia-smi`） |
| `[` | 进入滚屏复制模式（用方向键/PgUp 翻看历史日志，按 `q` 退出） |

## 4. 共享 GPU 服务器与 Slurm 集群作业模板

1. **跑单机多卡服务器前先看卡**：执行 `nvidia-smi` 确认空闲卡号，再用环境变量精准绑卡：
   ```bash
   CUDA_VISIBLE_DEVICES=2,3 python train.py
   ```
2. **使用 Slurm 调度集群时**：切勿在登录节点（Login Node）直接跑重计算，编写一份标准作业脚本 `submit.sbatch` 排队提交：

```bash
#!/usr/bin/env bash
#SBATCH --job-name=exp_base
#SBATCH --partition=gpu
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=8
#SBATCH --mem=32G
#SBATCH --time=24:00:00
#SBATCH --output=logs/%x_%j.out

set -euo pipefail
source ~/.bashrc
conda activate paper_a

python train.py --config configs/base.yaml --seed 42
```

```bash
sbatch submit.sbatch     # 提交作业
squeue -u "$USER"        # 查看自己作业的排队/运行状态
scancel <JOB_ID>         # 取消误提交的作业
```

::: details 自查清单
- [ ] 已生成 `ed25519` 密钥并写好 `~/.ssh/config`，支持别名免密登录
- [ ] 已在 VS Code 中通过 Remote-SSH 打开远程目录进行代码编辑与调试
- [ ] 实操过一次 `tmux new` → 分离 → 断开重连 → `tmux attach` 全流程
:::

## 延伸资源

- [VS Code Remote-SSH 官方指南](https://code.visualstudio.com/docs/remote/ssh)：跳板机、免密登录与连接排错说明。
- [tmux 官方快速入门](https://github.com/tmux/tmux/wiki/Getting-Started)：会话、分屏与滚屏查看日志常用操作。
- [Slurm 官方快速上手](https://slurm.schedmd.com/quickstart.html)：高校超算中心 `sbatch` / `squeue` 队列作业参考。
- [OpenSSH `ssh_config` 手册](https://man.openbsd.org/ssh_config)：连接复用与心跳保活完整参数文档。
