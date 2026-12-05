---
lesson: shell
---

# 命令行：Shell、PowerShell 与 CMD

<div class="goal">

理清 Bash/Zsh、Windows PowerShell 与传统 CMD 的定位差异，熟练跨平台操作文件系统、串联标准流管道，并能编写可复用的 `.sh` 与 `.bat` 科研批处理脚本。

</div>

## 1. 先分清终端、Shell、PowerShell 与 CMD

新手最常把几个黑框名字混为一谈，记住它们的真实分工即可：

| 名称 | 所在平台 | 特点与科研推荐度 |
| --- | --- | --- |
| **Bash / Zsh（Unix Shell）** | Linux、macOS、WSL2 | **科研主力必学**。绝大多数实验室服务器、集群脚本和开源 README 均基于 Bash |
| **PowerShell** | Windows 10/11 默认 | 微软现代命令行，面向对象且兼容常见 `ls`/`cd`/`mkdir` 别名，Windows 本地操作首选 |
| **CMD（命令提示符 `cmd.exe`）** | Windows 传统内置 | 历史最悠久、极轻快，很多老旧工科软件启动器、`.bat` 一键导入脚本和注册表工具仍依赖它 |
| **终端模拟器（Terminal）** | Windows Terminal / iTerm2 | 只是“外壳窗口”，可以在不同标签页里同时打开 Bash（WSL2）、PowerShell 和 CMD |

## 2. Bash / PowerShell / Windows CMD 高频等价命令对照

很多同学在 Windows 本机和 Linux 服务器间来回切换时总敲错命令，把下面这张对照表当桌边备忘即可：

| 操作意图 | Linux / macOS / WSL2 (Bash) | Windows PowerShell | Windows CMD (`cmd.exe`) |
| --- | --- | --- | --- |
| 查看当前路径 | `pwd` | `pwd`（`Get-Location`） | `cd` |
| 列出目录内容 | `ls -la` | `ls` / `Get-ChildItem -Force` | `dir /a` |
| 跨盘切换目录 | `cd /data/exp` | `cd D:\research` | **`cd /d D:\research`**（不加 `/d` 切不了盘！） |
| 递归新建目录 | `mkdir -p a/b/c` | `mkdir a\b\c` | `mkdir a\b\c` |
| 复制文件 / 目录 | `cp -r src/ dst/` | `cp -r src dst` | `xcopy /E /I src dst` 或 `robocopy` |
| 删除文件 / 目录 | `rm -rf dir/` | `rm -Recurse -Force dir` | `del file` / `rmdir /s /q dir` |
| 清屏 | `clear`（或 `Ctrl+L`） | `cls` / `clear` | `cls` |
| 查看文件文本 | `cat` / `less` | `Get-Content`（别名 `cat`） | `type file.txt` |
| 文件内搜关键词 | `grep -rn "lr" src/` | `Select-String "lr" src\*` | `findstr /s /n "lr" src\*` |
| 查命令真实路径 | `which python` | `Get-Command python` | `where python` |
| 查看环境变量 | `echo "$PATH"` | `$env:PATH` | `echo %PATH%` |
| 临时设环境变量 | `export MODE=eval` | `$env:MODE="eval"` | `set MODE=eval` |
| 查看 / 结束进程 | `ps aux` / `kill <PID>` | `Get-Process` / `Stop-Process` | `tasklist` / `taskkill /F /PID <PID>` |

## 3. Windows CMD 与 PowerShell 的四个经典坑

1. **CMD 跨盘切换必须加 `/d`**：在 C 盘下直接敲 `cd D:\research` 不会跳转，必须写 `cd /d D:\research`，或先单敲 `D:` 回车再 `cd research`。
2. **CMD 中文乱码（GBK vs UTF-8）**：老版 CMD 默认代码页是 936（GBK），运行输出 UTF-8 的 Python 程序或批处理常变乱码，在窗口开头或 `.bat` 第一行加 `chcp 65001` 即可切到 UTF-8。
3. **环境变量语法互不通用**：Bash 用 `$VAR`、PowerShell 用 `$env:VAR`、CMD 用 `%VAR%`——复制网上命令前先看清自己开的是哪一种壳。
4. **PowerShell 首次运行本地脚本被拦**：激活虚拟环境（`.venv\Scripts\Activate.ps1`）时若报“在此系统上禁止运行脚本”，以普通用户运行一次即可放行本地脚本：
   ```powershell
   Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
   ```

> [!WARNING]
> 无论是 Bash 的 `rm -rf`、PowerShell 的 `rm -Recurse -Force` 还是 CMD 的 `rmdir /s /q`，**命令行删除都不进回收站**。删目录前务必先用 `ls` 或 `dir` 核对路径。

## 4. 重定向、管道与实验日志分析

Shell 最强大的地方在于把多个小工具通过管道 `|` 拼起来。理解标准输入（`0`）、标准输出（`1`）和标准错误（`2`）的流向，写日志命令就再也不会晕：

```mermaid
flowchart LR
  IN["stdin (0)<br/>键盘 / 输入文件"] --> CMD["python train.py<br/>2>&1 合并标准输出与报错"]
  CMD -- "| tee train.log" --> SCREEN["stdout (1) + stderr (2)<br/>终端实时显示"]
  CMD -- "| tee train.log" --> FILE["同步落盘保存<br/>train.log 日志"]
```

日常分析训练日志与数据集的实用组合（Bash / WSL2）：

```bash
# 1. 同时在屏幕看日志并落盘保存（不丢报错信息）
python train.py 2>&1 | tee train.log

# 2. 实时滚动追踪正在写入的日志
tail -f train.log

# 3. 筛选包含 "val_acc" 的行，只看最后 10 条结果
grep "val_acc" train.log | tail -n 10

# 4. 统计一个 JSONL 数据集共有多少条样本
wc -l data/train.jsonl

# 5. 从多个实验目录的日志里一次性抽出最佳验证集精度
grep -rn "best_val_acc" outputs/*/train.log | sort -t= -k2 -nr
```

## 5. 跨平台科研批处理脚本（Bash / PowerShell / CMD）

跑多种子对比或重复预处理时，把命令写进脚本比手动在终端一条条敲更安全、可追溯：

::: code-group
```bash [Linux / macOS / WSL2 (run_seeds.sh)]
#!/usr/bin/env bash
set -euo pipefail       # 遇错即停、禁止未定义变量、管道任一环节失败即中止

EXP_NAME="baseline_lr1e-3"
mkdir -p "logs/${EXP_NAME}"

for SEED in 42 43 44; do
  echo "=== [$(date '+%F %T')] Running ${EXP_NAME} seed=${SEED} ==="
  python train.py --config configs/base.yaml --seed "${SEED}" \
    2>&1 | tee "logs/${EXP_NAME}/seed_${SEED}.log"
done
```

```powershell [Windows PowerShell (run_seeds.ps1)]
$ErrorActionPreference = "Stop"
$expName = "baseline_lr1e-3"
New-Item -ItemType Directory -Force -Path "logs\$expName" | Out-Null

foreach ($seed in 42, 43, 44) {
  Write-Host "=== Running $expName seed=$seed ==="
  python train.py --config configs/base.yaml --seed $seed 2>&1 | Tee-Object "logs\$expName\seed_$seed.log"
}
```

```bat [Windows CMD (run_seeds.bat)]
@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

set EXP_NAME=baseline_lr1e-3
if not exist "logs\%EXP_NAME%" mkdir "logs\%EXP_NAME%"

for %%S in (42 43 44) do (
  echo === Running %EXP_NAME% seed=%%S ===
  python train.py --config configs/base.yaml --seed %%S > "logs\%EXP_NAME%\seed_%%S.log" 2>&1
  if errorlevel 1 (
    echo [ERROR] seed=%%S failed!
    exit /b 1
  )
)
echo All runs finished.
pause
```
:::

::: details 自查清单
- [ ] 能分清终端窗口、Bash/Zsh、PowerShell 和 CMD 的区别，不再把三套环境变量写法混用
- [ ] 在 CMD 中遇到跨盘跳转知道加 `cd /d`，遇到中文输出乱码知道先执行 `chcp 65001`
- [ ] 理解 `>`、`>>`、`2>&1` 与 `| tee` 的数据流向区别，能独立用 `grep` + `tail` 分析训练日志
- [ ] 会用 `which`（Bash）或 `where`（CMD）排查当前调用的程序路径
:::

## 延伸资源

- [MIT Missing Semester: The Shell & Scripting](https://missing.csail.mit.edu/2020/course-shell/)：命令行思维与 Shell 脚本最佳入门课程。
- [ShellCheck](https://www.shellcheck.net/)：Bash 脚本语法与潜在坑在线检测工具。
- [ExplainShell](https://explainshell.com/)：逐段解析陌生 Linux 命令与参数含义。
- [PowerShell 官方文档](https://learn.microsoft.com/zh-cn/powershell/scripting/overview) / [CMD 命令参考](https://learn.microsoft.com/zh-cn/windows-server/administration/windows-commands/windows-commands)：Windows 命令行一手手册。
