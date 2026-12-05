---
lesson: hardware
---

# 硬件认知与主机选配

<div class="goal">

理解 CPU、内存、硬盘与显卡在科研工作中的真实分工，避免花冤枉钱买错电脑，也能合理区分本地与远程算力。

</div>

## 1. 先破除一个常见误区：科研不一定靠笔记本跑重实验

很多新生刚进组就想背一台 5 斤重的顶级游戏本来“炼丹”，实际上大部分重计算任务（深度学习训练、大规模数值仿真、有限元计算、生信比对）最终都在**实验室服务器、校级超算或云端 GPU 节点**上完成。

```mermaid
flowchart TD
  subgraph LOCAL["本地轻薄主力机（写 / 读 / 调）"]
    direction LR
    L1["VS Code<br/>Remote-SSH"]
    L2["Zotero / Obsidian<br/>LaTeX 写作"]
    L3["小样本冒烟测试<br/>脚本绘图"]
  end
  subgraph REMOTE["远程服务器 / 算力集群（算 / 存）"]
    direction LR
    R1["多卡 GPU<br/>大内存计算"]
    R2["TB 级共享<br/>公共数据集"]
    R3["tmux 后台<br/>长时训练仿真"]
  end
  LOCAL -- "SSH 隧道 / rsync 同步代码" --> REMOTE
  REMOTE -- "日志曲线 / 指标 CSV / 图表" --> LOCAL
```

本地主力机最核心的任务其实是：流畅同时打开几十个论文标签页、Zotero、VS Code、远程 SSH 与 LaTeX 预览；并且便携、安静、续航足够撑过组会与图书馆自习。

## 2. 四大核心硬件怎么看

| 部件 | 科研场景真实体感 | 选购与配置底线建议 |
|---|---|---|
| **内存（RAM）** | **最容易成为瓶颈的部件**。浏览器 + IDE + 本地 WSL2 虚拟机极吃内存 | 强烈建议 **32 GB 起步**；预算紧张至少 16 GB 且优先选可扩展内存插槽 |
| **固态硬盘（SSD）** | 决定系统响应、代码检索、虚拟环境读写与本地缓存数据集的流畅度 | 建议 **1 TB NVMe SSD 起步**；Docker 镜像、TeX Live 和 Conda 环境动辄占用几十 GB |
| **处理器（CPU）** | 影响编译代码、单机脚本处理、LaTeX/Typst 编译与多任务切换速度 | 主流近代中高端低功耗/标压处理器即可，不必盲目追极限功耗 |
| **显卡（GPU）** | 本地调试小模型、CUDA 算子验证、3D 渲染或 CAD 建模时才刚需 | 若课题组有充足 GPU 服务器，轻薄核显本体验往往更好；若需本地跑 CUDA，优先选显存更大（≥ 8–12 GB）的 NVIDIA 独显 |

## 3. 一键核对本机硬件与新机验机

拿到新电脑或接手实验室工位机时，不用下载各种捆绑流氓软件的“跑分大师”，直接用系统自带命令即可查看完整硬件规格与电池健康：

::: code-group
```powershell [Windows PowerShell]
# 查看 CPU、内存、显卡与磁盘概况
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors
Get-CimInstance Win32_PhysicalMemory | Select-Object Capacity, Speed, Manufacturer
Get-CimInstance Win32_VideoController | Select-Object Name, AdapterRAM

# 生成官方电池健康报告（查看设计容量与循环次数）
powercfg /batteryreport /output "$HOME\Desktop\battery-report.html"
```

```bash [Linux / Ubuntu]
lscpu | grep -E "Model name|CPU\(s\):"
free -h
lsblk -d -o NAME,MODEL,SIZE,ROTA
lspci | grep -iE "vga|3d|nvidia"
```

```bash [macOS]
system_profiler SPHardwareDataType SPDisplaysDataType SPPowerDataType | head -n 45
```
:::

## 4. 个人工位与备份小建议

- **外接大屏的 ROI 极高**：如果长期在工位写代码、对照英文 PDF 和 LaTeX 双栏排版，一台 27 寸 2K/4K 显示器带来的效率提升，往往远大于多花两千元升级 CPU。
- **做好异地备份意识**：硬盘随时可能坏，别把唯一一份毕业论文和实验数据只存在本地 C 盘（代码放 GitHub/GitLab，文稿和文献库同步云盘或定时增量备份）。

::: details 自查清单
- [ ] 已明确自己方向对本地独显（CUDA）的依赖程度，以及课题组是否提供远程算力
- [ ] 已用系统自带命令核对过自己电脑的 CPU、内存、剩余磁盘空间与显卡型号
:::

## 延伸资源

- [Which GPU(s) to Get for Deep Learning](https://timdettmers.com/2023/01/30/which-gpu-for-deep-learning/)：深度学习显卡显存与性价比权威选型参考。
- [CrystalDiskInfo](https://crystalmark.info/en/software/crystaldiskinfo/)：免费的硬盘健康度与通电时间检测工具。
- [HWiNFO](https://www.hwinfo.com/)：硬件型号、双通道内存与满载温度监测工具。
- [The 3-2-1 Backup Strategy](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/)：科研数据防丢失的经典备份策略说明。
