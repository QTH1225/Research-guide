---
lesson: operating-systems
---

# 操作系统与基础环境配置

<div class="goal">

理清 Windows、macOS 与 Linux 的科研适配方案，理解 WSL2 的文件系统边界，并完成一台干净、顺手的本地开发环境初始化。

</div>

## 1. 三大操作系统怎么选

| 系统 | 优势 | 科研场景注意事项 |
|---|---|---|
| **Windows 11 + WSL2** | 兼容性最广（Office、专业工科软件、微信等无痛），装上 [WSL](/glossary#wsl) 后又能无缝使用完整 Linux 工具链 | 务必开启文件扩展名显示；不要把代码放在含中文或空格的目录下 |
| **macOS（Apple Silicon）** | 类 Unix 原生终端体验极佳，续航与静音出色，Homebrew 生态成熟 | 无 NVIDIA CUDA 本地支持（重训练需连远程服务器）；部分老旧工科闭源软件仅限 Windows |
| **Linux 桌面（如 Ubuntu）** | 与实验室服务器环境高度一致，资源占用低，排错路径最短 | 微信、Office 与部分校园网客户端生态不如前两者省心，适合有折腾意愿或专用工位机 |

> [!TIP]
> 对大多数 Windows 用户来说，**Windows 11 + Windows Terminal + WSL2（Ubuntu）+ VS Code** 是兼顾日常办公与 Linux 科研开发的最稳组合，不需要一上来就折腾风险较高的物理双系统。

## 2. Windows + WSL2 协同架构与开荒命令

很多同学装完 WSL2 觉得“怎么 `git status` 和编译特别慢”，八成是因为把代码放到了 Windows 盘符（`/mnt/c/` 或 `/mnt/d/`）里再从 Linux 跨层读写。理解下面这张边界图，就能一次避坑：

```mermaid
flowchart TD
  subgraph WIN["Windows 宿主层（办公与界面）"]
    direction LR
    W1["VS Code / 浏览器 / Zotero"]
    W2["Windows 磁盘（C:\\ / D:\\）"]
  end
  subgraph WSL["WSL2 虚拟机层（开发与脚本）"]
    direction LR
    U1["Ubuntu 终端 / Python / Git"]
    U2["Linux 原生目录（~/projects）<br/>I/O 速度最快"]
  end
  W1 -- "WSL 插件无缝直连" --> U1
  U1 -- "推荐：原生高速读写" --> U2
  U1 -. "不推荐：跨层访问 /mnt/d/ 极慢" .-> W2
```

### Windows 一键开荒脚本（PowerShell）

1. 先在文件资源管理器 → 查看 → 显示 → 勾选「**文件扩展名**」与「**隐藏的项目**」；
2. 以管理员身份打开 PowerShell，用系统自带 `winget` 安装核心基础软件并启用 WSL2：

```powershell
# 安装基础开发与效率工具
winget install Microsoft.WindowsTerminal
winget install Git.Git
winget install Microsoft.VisualStudioCode
winget install voidtools.Everything

# 一键安装 WSL2（默认发行版为 Ubuntu），完成后按提示重启电脑
wsl --install
```

### WSL2 内存防爆与迁移 C 盘（非常实用）

WSL2 默认可能吃掉宿主机一半内存，且默认装在 C 盘。在 Windows 用户目录（`C:\Users\<你的用户名>\.wslconfig`）新建配置文件即可限制资源上限：

```ini
# C:\Users\<你的用户名>\.wslconfig
[wsl2]
memory=8GB          # 限制 WSL2 最大内存占用（32G 宿主机可设为 12GB-16GB）
processors=6        # 限制可用 CPU 核心数
swap=4GB
autoMemoryReclaim=gradual
```

常用 WSL2 管理命令（在 Windows PowerShell 中执行）：

```powershell
wsl -l -v                 # 查看已安装发行版、状态与版本号（确认为 VERSION 2）
wsl --shutdown            # 修改 .wslconfig 后重启 WSL2 使其生效
```

## 3. macOS 科研开荒命令

```bash
# 1. 安装基础命令行编译与 Git 工具链
xcode-select --install

# 2. 安装 Homebrew（官方脚本；国内可按清华 TUNA 镜像文档安装）
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 3. 安装常用科研命令行工具
brew install git tmux htop ripgrep fd fzf tree
```

## 4. 装软件前的三条克制原则与精选效率工具

新机到手或重装系统时，很容易一口气装满几十个“看起来很有用”的工具。实际科研中，软件只是“器”，建议先记住三条防折腾原则：

1. **奥卡姆剃刀（如无必要，勿增实体）**：只有遇到明确痛点时再装对应软件，不要因为“以后可能用到”就提前塞满后台常驻进程。
2. **克制美化，效率优先**：会分散注意力的花哨背景或动效及时舍弃；真正能提供信息增益的配置（例如在终端提示当前 Git 分支与虚拟环境名）才值得保留。
3. **慎重 All-in-One**：装复杂插件前先算一笔账——学习和维护这套插件花的时间，有没有超过原本朴素做法的成本？

在满足以上原则的前提下，Windows 科研日常最推荐的几款轻量效率工具（均无臃肿负担）：

- **秒搜本地文件**：`Everything`（远快于系统自带搜索，找论文 PDF 和脚本几乎瞬时命中）；
- **截图与贴图**：`PixPin`（支持长截图、OCR 文字识别和屏幕贴图，对照公式或数据表极顺手）；
- **快捷启动与小插件**：`uTools`（用快捷键唤出翻译、取色、快捷打开网页，减少来回切窗口）；
- **输入法状态提示**：`ImTip` / `InputTip`（盲打写代码或写英文论文时，在光标附近提示当前中英文与大小写状态，大幅减少误敲中文标点）；
- **软件卸载清理**：`Geek Uninstaller`（卸载时可顺带核查并清理残留注册表，使用时务必确认删除目录无误）。

> [!TIP]
> 如果你每天需要大量打字写中文笔记与论文，除练习盲打外，也可以了解**双拼输入法**（如小鹤双拼）：每个汉字固定两次击键（声母 + 韵母），熟悉两到四周后节奏感与输入效率都会明显提升。

## 5. 网络代理与国内镜像源配置

浏览器开了代理并不代表终端会自动走代理；下载软件和 Python 包时，优先切换国内高校镜像源，需要走本地代理时再临时导出环境变量：

::: code-group
```bash [Linux / macOS / WSL2]
# 永久设置 pip 清华源（绝大多数场景最快最稳）
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple

# 当前终端会话临时启用本地代理（端口号按你的代理客户端实际端口修改）
export HTTP_PROXY="http://127.0.0.1:7897"
export HTTPS_PROXY="http://127.0.0.1:7897"
# 取消代理：unset HTTP_PROXY HTTPS_PROXY
```

```powershell [Windows PowerShell]
# 永久设置 pip 清华源
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple

# 当前 PowerShell 会话临时启用本地代理
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
```
:::

## 6. 物理双系统避坑流程（进阶可选）

如果你确有直接调用本机硬件或使用原生 Linux 桌面的需求，安装 Windows + Ubuntu 物理双系统时务必按下面顺序操作，避免损坏原 Windows 引导或触发 BitLocker 锁盘：

```mermaid
flowchart TD
  subgraph PRE["一、Windows 侧准备"]
    direction LR
    P1["1. 查 UEFI + GPT"] --> P2["2. 关 BitLocker"] --> P3["3. 压缩空白卷"]
  end
  subgraph INS["二、引导与安装"]
    direction LR
    P4["4. Ventoy 启动盘"] --> P5["5. 关 Secure Boot"] --> P6["6. 安装并共享 EFI"]
  end
  PRE --> INS
```

::: details 物理双系统装完后的两个高频小问题
1. **Ubuntu 24.04 运行 `AppImage` 提示缺少 `libfuse.so.2`**：运行 `sudo add-apt-repository universe && sudo apt install libfuse2t64` 即可。
2. **Wayland 桌面下截图软件（如 Flameshot）报错 `Unable to capture screen`**：先用 `echo $XDG_SESSION_TYPE` 确认当前会话类型；在快捷键命令中显式指定 `sh -c "QT_QPA_PLATFORM=wayland flameshot gui"` 或按对应桌面适配方式启动。
:::

::: details 自查清单
- [ ] 已开启系统文件扩展名显示，并建好纯英文无空格的科研工作目录
- [ ] Windows 用户已完成 Windows Terminal 与 WSL2 安装，并了解把代码放进 WSL 原生目录的原因
- [ ] 已配置至少一个常用镜像源（如 `pip` 清华源），知道终端代理与浏览器代理相互独立
:::

## 延伸资源

- [微软官方 WSL2 安装文档](https://learn.microsoft.com/zh-cn/windows/wsl/install)：Windows 启用 Linux 子系统与 `.wslconfig` 配置指南。
- [清华大学开源软件镜像站（TUNA）使用帮助](https://mirrors.tuna.tsinghua.edu.cn/help/)：国内配置各类软件与编程语言镜像源的权威手册。
- [Windows Terminal 官方文档](https://learn.microsoft.com/zh-cn/windows/terminal/)：多标签集成 PowerShell、WSL2 与 SSH 的官方说明。
- [Homebrew](https://brew.sh/) / [winget](https://learn.microsoft.com/zh-cn/windows/package-manager/winget/)：macOS 与 Windows 命令行包管理器。
