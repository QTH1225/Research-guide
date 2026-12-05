---
lesson: containers
---

# Docker 与容器化科研

<div class="goal">

搞清什么时候虚拟环境不够用、需要引入容器，掌握 Docker 镜像构建、GPU 透传与数据卷权限控制，以及在无 root 权限的超算集群上用 Apptainer 运行容器镜像。

</div>

## 1. 为什么虚拟环境有时还不够？

[第 11 节](/guide/python-env)介绍的 `uv` 与 `Conda` 已经能解决大多数纯 Python 依赖隔离问题。但科研代码一旦涉及底层 C/C++ 编译链、特定版本的 CUDA / cuDNN、ROS、OpenFOAM 或年代较久的论文开源仓库，只靠 Python 虚拟环境就会频频撞上宿主机 `glibc`、GCC 版本或系统动态库冲突。

四种常见环境隔离方案的定位对比：

| 方案 | 隔离范围 | 性能损耗 | 典型适用场景 | 是否需要 root |
| --- | --- | --- | --- | --- |
| **`venv` / `uv`** | Python 解释器与第三方包 | 几乎为零 | 日常纯 Python 项目、脚本与轻量训练 | 否 |
| **`Conda` / `Mamba`** | Python + 部分预编译 C/CUDA 库 | 几乎为零 | 常规深度学习、科学计算与多语言包 | 否 |
| **`Docker` / `Apptainer`** | 整个操作系统用户态（glibc、GCC、CUDA 运行时、全部依赖） | 极低（共享内核） | 跨机器严格复现、复杂 C++ 算子、老论文环境打包 | Docker 是 / **Apptainer 否** |
| **虚拟机 (VM)** | 完整硬件虚拟化 + 独立内核 | 较高 | 必须跨操作系统内核运行（如 Linux 下跑完整 Windows） | 是 |

::: tip 务实选型原则
能用 `uv` / `Conda` 一分钟配好的纯 Python 项目，没必要强行套 Docker；一旦你在复现论文或跨机迁移时被系统库、CUDA 算子编译折腾超过半天，立刻切换 [Docker](/glossary#docker) 容器往往能一劳永逸。
:::

## 2. 容器核心概念与生命周期

初学容器最容易把 **Dockerfile、镜像（Image）、容器（Container）和数据卷（Volume）** 混为一谈。把它们类比为“菜谱 → 只读半成品 → 正在运行的进程 → 独立外挂硬盘”就瞬间清楚了：

```mermaid
flowchart TD
  subgraph A["构建与分发（只读模板）"]
    direction LR
    DF["Dockerfile<br/>环境配方文本"] -- "docker build" --> IMG["Image 镜像<br/>只读分层快照"]
    IMG -- "push / pull" --> REG["Registry 仓库<br/>Docker Hub / GHCR"]
  end
  subgraph B["隔离运行（读写实例）"]
    direction LR
    RUN["docker run<br/>--gpus all -v -u"] --> CTN["Container 容器<br/>独立进程与环境"]
    VOL["宿主机目录挂载<br/>代码与数据持久化"] <--> CTN
  end
  A --> B
```

记住一条铁律：**容器本身是随时可删、可重建的临时运行态**。代码、几十 GB 的数据集和训练产出的模型权重，永远放在宿主机目录并通过 `-v` 挂载进去，绝不要把它们打进镜像里。

## 3. 科研高频 Docker 命令与三大防坑参数

下面是一套科研场景下真正天天在敲的命令，重点留意注释里的**三个防坑参数**：

```bash
# 1. 拉取官方预配好的 PyTorch + CUDA 基础镜像
docker pull pytorch/pytorch:2.4.0-cuda12.1-cudnn9-runtime

# 2. 启动交互式 GPU 容器（记住三大科研必带参数！）
docker run -it --rm \
  --gpus '"device=0,1"' \
  --shm-size=16g \
  -u "$(id -u):$(id -g)" \
  -v "$PWD":/workspace \
  -v /data/datasets:/datasets:ro \
  -w /workspace \
  pytorch/pytorch:2.4.0-cuda12.1-cudnn9-runtime \
  bash

# 3. 查看运行中的容器 / 全部历史容器
docker ps
docker ps -a

# 4. 进入一个正在后台运行的容器排查日志
docker exec -it <container_name> bash

# 5. 查看镜像与构建缓存占用了多少磁盘，及时清理无用缓存
docker system df
docker image prune
```

为什么上面那条 `docker run` 必须带上这几个参数？

1. **`--gpus all` 或 `--gpus '"device=0,1"'`**：把宿主机 NVIDIA 显卡透传进容器（需宿主机预装 NVIDIA Container Toolkit）。多卡公共服务器上请显式指定卡号，别抢占队友正在训练的显卡。
2. **`--shm-size=16g`**：Docker 默认只给容器分配 `64MB` 共享内存（`/dev/shm`）。PyTorch 一旦开启 `DataLoader(num_workers=4)`，很快就会报 `ERROR: Unexpected bus error encountered in worker` 崩溃；调大 `--shm-size` 即可根治。
3. **`-u "$(id -u):$(id -g)"`**：默认情况下容器内进程以 `root` 身份运行，在挂载目录下生成的模型权重和日志归属 `root:root`，退出容器后你在宿主机上连删都删不掉！映射当前用户 UID/GID 就能彻底避免权限错乱。
4. **`:ro` 只读挂载数据集**：像 `/data/datasets:/datasets:ro` 这样加 `:ro`，能从系统层面防止实验脚本写错路径把原始数据集误删或覆写。

## 4. 极简科研 Dockerfile 与 Compose 模板

当你不仅想自己跑，还想让合作者或审稿人用一条命令复现完全一致的环境时，在项目根目录放一份 `Dockerfile`、`.dockerignore` 和 `docker-compose.yml`：

::: code-group
```dockerfile [Dockerfile]
FROM pytorch/pytorch:2.4.0-cuda12.1-cudnn9-runtime

# 避免 apt 安装交互卡住，同时清理缓存减小镜像体积
ENV DEBIAN_FRONTEND=noninteractive \
    PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

RUN apt-get update && apt-get install -y --no-install-recommends \
      git curl build-essential \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace

# 关键优化：先单独拷贝依赖清单并安装，充分利用 Docker 分层缓存
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 代码放到最后拷贝，或运行时直接用 -v 挂载
COPY . .
```

```yaml [docker-compose.yml]
services:
  lab:
    build: .
    image: my-project:cu121
    shm_size: "16gb"
    user: "${UID:-1000}:${GID:-1000}"
    volumes:
      - .:/workspace
      - /data/datasets:/datasets:ro
    ports:
      # 严格只绑定宿主机 127.0.0.1，防止服务裸奔（见第 09 节）
      - "127.0.0.1:6006:6006"
    deploy:
      resources:
        reservations:
          devices:
            - driver: nvidia
              device_ids: ["0"]
              capabilities: [gpu]
    command: ["python", "train.py", "--config", "configs/baseline.yaml"]
```

```text [.dockerignore]
.git
.venv
__pycache__
*.pyc
data/
outputs/
checkpoints/
logs/
```
:::

写好后，以后每次复现只需两行命令，再也不用去翻半年前那条超长 `docker run` 历史记录：

```bash
docker compose build
docker compose run --rm lab
```

::: warning 为什么 `COPY requirements.txt` 要写在 `COPY . .` 前面？
Docker 按行构建并缓存每一层。如果把 `COPY . .` 写在前面，你每改一行 Python 代码都会导致后面的 `pip install` 缓存失效、全部重装；把依赖清单拆到前面，日常改代码重构建几乎是秒级完成。
:::

## 5. 超算 / 实验室没有 root 权限？用 Apptainer

学校超算中心（HPC）和多人共享计算集群几乎都**禁用 Docker**——因为 Docker 守护进程默认具备宿主机 `root` 权限，只要允许普通用户直接运行 `docker run`，用户就能挂载宿主机 `/etc` 轻松提权。

学术界超算的标准解法是 **Apptainer**（原名 **Singularity**）：无需 root 权限、天然兼容 Docker 镜像，并且把整个容器封装成一个**单个 `.sif` 文件**，可以直接丢进 [第 13 节](/guide/ssh) 的 Slurm 队列里跑：

```bash
# 1. 直接把 Docker Hub / GHCR 上的镜像拉取并转换为单文件 .sif
apptainer pull pytorch_cu121.sif docker://pytorch/pytorch:2.4.0-cuda12.1-cudnn9-runtime

# 2. 单机交互测试（--nv 自动透传宿主机 NVIDIA GPU，默认继承当前用户权限！）
apptainer exec --nv --bind /scratch/$USER/data:/data:ro pytorch_cu121.sif \
  python -c "import torch; print(torch.cuda.is_available())"
```

提交到超算 Slurm 队列时，把上述命令写进 `submit.sh` 即可：

```bash [submit_apptainer.sh]
#!/bin/bash
#SBATCH --job-name=train_container
#SBATCH --partition=gpu
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=8
#SBATCH --mem=32G
#SBATCH --time=12:00:00
#SBATCH --output=logs/%x_%j.out

apptainer exec --nv \
  --bind "$PWD":/workspace,/scratch/$USER/data:/data:ro \
  --pwd /workspace \
  pytorch_cu121.sif \
  python train.py --seed 42
```

你在自己电脑或带 Docker 的工作站上把镜像构建并推送到免费镜像仓库（如 GitHub Container Registry `ghcr.io`），到了无 root 的学校超算上直接一条 `apptainer pull` 就能原封不动跑起来——这就是目前科研界最稳妥的跨平台环境交付链路。

::: details 自查清单
- [ ] 我清楚 `uv` / `Conda`、Docker 与 Apptainer 各自的适用边界，不盲目过度封装
- [ ] 我运行 PyTorch 等训练容器时记得加 `--gpus`、`--shm-size` 与 `-u $(id -u):$(id -g)`
- [ ] 我的 `Dockerfile` 把依赖清单安装放在拷贝项目源码之前，并配置了 `.dockerignore`
- [ ] 我知道在没有 root 权限的超算集群上可以用 `apptainer pull docker://...` 直接复用 Docker 镜像
:::

## 延伸资源

- [Docker 官方入门文档](https://docs.docker.com/get-started/)：镜像分层缓存、数据卷与 Compose 编排教程。
- [Apptainer 官方文档](https://apptainer.org/docs/user/latest/)：无 root 权限超算集群运行 Docker 镜像的权威手册。
- [NVIDIA Container Toolkit 安装指南](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)：Linux 工作站配置 `--gpus all` 显卡透传步骤。
- [PyTorch 官方 Docker 镜像库](https://hub.docker.com/r/pytorch/pytorch/tags)：按 CUDA 版本挑选现成基础镜像。
