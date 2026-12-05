---
lesson: linux
---

# Linux 日常使用与运维

<div class="goal">

看懂 Linux 权限体系与资源监控指标，学会在没有 `sudo` 权限的共享服务器上自立更生，快速排查磁盘、内存和进程问题。

</div>

## 1. 看懂文件权限，别动不动 `chmod 777`

运行 `ls -l` 时，每行最左侧的 10 个字符决定了谁能读、写、执行该文件：

```mermaid
flowchart LR
  RAW["- rwx r-x r--"] --> T["第 1 位 -：文件类型（文件 / d 目录 / l 软链）"]
  RAW --> U["2-4 位 rwx = 7：所有者 (User)"]
  RAW --> G["5-7 位 r-x = 5：所属组 (Group)"]
  RAW --> O["8-10 位 r-- = 4：其他人 (Others)"]
```

记住科研中最常用的三个权限数字即可：

- `755`（`rwxr-xr-x`）：脚本和可执行程序的标准权限；
- `644`（`rw-r--r--`）：普通源码、配置与文档文件的标准权限；
- `600`（`rw-------`）：**SSH 私钥必须设置的权限**，只有本人可读写，否则 SSH 会直接拒绝登录。

```bash
chmod +x scripts/run_seeds.sh   # 给脚本加上执行权限
chmod 600 ~/.ssh/id_ed25519     # 保护私钥文件权限
chmod 700 ~/.ssh                # 保护 .ssh 目录权限
```

## 2. 软件包安装与无 `sudo` 权限时的应对

在个人 WSL 或拥有管理员权限的 Ubuntu 上，使用 `apt` 安装系统工具：

```bash
sudo apt update && sudo apt install -y git tmux htop tree curl ripgrep
```

在实验室共享服务器上，普通成员通常**没有 `sudo` 权限**。此时千万不要卡死，可以按下面流程把常用命令行工具直接装到自己的 `~/.local/bin` 目录里：

```bash
# 示例：无 sudo 权限安装用户态工具并加入 PATH
mkdir -p "$HOME/.local/bin"

# 把解压出的可执行二进制文件放进 ~/.local/bin 并加执行权限
# cp /path/to/rg "$HOME/.local/bin/" && chmod +x "$HOME/.local/bin/rg"

# 追加到 ~/.bashrc，确保每次登录自动生效
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
```

确需系统级驱动或内核模块（如升级 NVIDIA 驱动、配置 Docker 用户组）时，再按[第 03 节](/guide/academic-communication)规范联系服务器管理员。

## 3. 磁盘、内存与进程排查

跑实验时遇到 `No space left on device`、`Killed`（通常是内存溢出被内核 OOM 杀手强制终止）或程序假死，用下面四连快速定位：

```bash
# 1. 看各个挂载盘剩余空间（重点关注 /、/home 和数据盘使用率）
df -h

# 2. 找出当前目录下最占空间的 10 个文件夹/文件（含隐藏缓存目录如 .cache）
du -sh .[!.]* * 2>/dev/null | sort -hr | head -n 10

# 3. 看内存占用与最近是否发生内核 OOM Killed
free -h
dmesg -T 2>/dev/null | grep -i "killed process" | tail -n 5

# 4. 查找自己跑飞的 Python 进程并终止（优先温和 kill，卡死再 -9）
ps -ef | grep "$USER" | grep python
kill <PID>
# kill -9 <PID>
```

> [!TIP]
> 很多时候 `/home` 爆满不是因为你的代码大，而是 `~/.cache/pip`、`~/.cache/huggingface` 或 Conda 缓存悄悄堆了几十 GB。定期用 `du -sh ~/.cache/*` 排查，把大缓存通过环境变量（如 `HF_HOME`）改指到大容量数据盘。

## 4. 归档压缩与软链接（Symlink）

- **打包与解压**：Linux 下最通用的是 `.tar.gz`，见[高频命令速查](/cheatsheet#linux-resources)。
- **用软链接省磁盘空间**：不要把几百 GB 的公共数据集复制一份到自己项目目录，直接建一条软链接即可：

```bash
ln -s /data/shared/imagenet ./data/imagenet
ls -la ./data/imagenet    # 验证链接指向是否正确（删除软链接用 rm ./data/imagenet，切勿加末尾斜杠）
```

::: details 自查清单
- [ ] 能准确读懂 `ls -l` 的权限位，理解为什么私钥要设为 `600`
- [ ] 遇到磁盘满时，能用 `df -h` 与 `du -sh` 在一分钟内定位“大文件元凶”（含 `~/.cache`）
- [ ] 知道没有 `sudo` 权限时如何在 `~/.local/bin` 或虚拟环境中自行安装工具
:::

## 延伸资源

- [The Linux Command Line（TLCL）](https://linuxcommand.org/tlcl.php)：免费经典的 Linux 命令行与系统运维教材。
- [Ubuntu 官方命令行教程](https://ubuntu.com/tutorials/command-line-for-beginners)：零基础建立 Linux 文件与权限直觉。
- [tldr pages](https://tldr.sh/)：比 `man` 更简洁的常用命令高频示例速查。
- [Linux Journey](https://linuxjourney.com/)：交互式补齐权限、进程与磁盘挂载常识。
