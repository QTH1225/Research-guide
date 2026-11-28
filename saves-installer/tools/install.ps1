# 《图灵完备》攻略存档导入工具（适用游戏版本 2.1.334）
# 由同目录上一级的"双击导入存档.bat"启动，也可以右键"使用 PowerShell 运行"。
# 兼容 Windows PowerShell 5.1。
$ErrorActionPreference = 'Stop'

$PackRoot = Split-Path -Parent $PSScriptRoot
$Source = Join-Path $PackRoot 'Turing Complete'
$Target = Join-Path $env:APPDATA 'Turing Complete'
$BackupRoot = if ($env:TC_BACKUP_DIR) { $env:TC_BACKUP_DIR } else { Join-Path ([Environment]::GetFolderPath('MyDocuments')) '图灵完备存档备份' }

function Say([string]$Text, [string]$Color = 'Gray') { Write-Host $Text -ForegroundColor $Color }
function Finish([int]$Code = 0) {
    Write-Host ''
    Read-Host '按回车键关闭窗口' | Out-Null
    exit $Code
}

function Wait-GameClosed {
    while ($true) {
        $running = Get-Process -ErrorAction SilentlyContinue | Where-Object { $_.ProcessName -like '*Turing*Complete*' }
        if (-not $running) { return }
        Say '检测到游戏正在运行。请先完全退出游戏（不只是回到主菜单）。' Yellow
        Read-Host '退出游戏后按回车继续' | Out-Null
    }
}

function New-Backup {
    $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
    $dest = Join-Path $BackupRoot $stamp
    New-Item -ItemType Directory -Path $dest -Force | Out-Null
    Copy-Item -Path (Join-Path $Target '*') -Destination $dest -Recurse -Force
    Say "已备份你原来的存档到：$dest" Green
    return $dest
}

function Get-RelativeFiles([string]$Root) {
    $prefix = (Resolve-Path -LiteralPath $Root).Path.TrimEnd('\') + '\'
    Get-ChildItem -LiteralPath $Root -Recurse -File | ForEach-Object { $_.FullName.Substring($prefix.Length) }
}

function Test-SameFile([string]$A, [string]$B) {
    # 只用 .NET 比较内容，不依赖任何 PowerShell 模块
    $x = [IO.File]::ReadAllBytes($A); $y = [IO.File]::ReadAllBytes($B)
    if ($x.Length -ne $y.Length) { return $false }
    for ($i = 0; $i -lt $x.Length; $i++) { if ($x[$i] -ne $y[$i]) { return $false } }
    return $true
}

function Import-Merge {
    $added = 0; $same = 0; $conflicts = @()
    foreach ($rel in Get-RelativeFiles (Join-Path $Source 'schematics')) {
        $from = Join-Path (Join-Path $Source 'schematics') $rel
        $to = Join-Path (Join-Path $Target 'schematics') $rel
        if (-not (Test-Path -LiteralPath $to)) {
            New-Item -ItemType Directory -Path (Split-Path -Parent $to) -Force | Out-Null
            Copy-Item -LiteralPath $from -Destination $to
            $added++
        } elseif (Test-SameFile $from $to) {
            $same++
        } else {
            $conflicts += $rel
        }
    }
    Say ''
    Say "合并完成：新增 $added 个文件，$same 个文件本来就一样。" Green
    if ($conflicts.Count) {
        Say "有 $($conflicts.Count) 个文件和你自己的同名但内容不同，已保留你的版本，没有覆盖：" Yellow
        $conflicts | Select-Object -First 15 | ForEach-Object { Say "  schematics\$_" DarkYellow }
        if ($conflicts.Count -gt 15) { Say "  ……共 $($conflicts.Count) 个" DarkYellow }
        Say '如果后面关卡的攻略方案打不开（常见于自建元件同名），可以重新运行并选择"完整替换"。' Yellow
    }
    Say ''
    Say '进入游戏后，打开任意已解锁的关卡，在方案列表里选择名字以 OJ- 开头的方案即可查看攻略答案。'
    Say '还没解锁的关卡需要先通关前面的关卡才能打开，攻略方案会一直在那里等你。'
}

function Import-Replace {
    $schematics = Join-Path $Target 'schematics'
    if (Test-Path -LiteralPath $schematics) { Remove-Item -LiteralPath $schematics -Recurse -Force }
    Copy-Item -LiteralPath (Join-Path $Source 'schematics') -Destination $schematics -Recurse
    Copy-Item -LiteralPath (Join-Path $Source 'levels.txt') -Destination (Join-Path $Target 'levels.txt') -Force
    Say ''
    Say '完整替换完成：所有关卡进度和方案都换成了攻略作者的通关存档。' Green
    Say '你的游戏设置（settings.txt）没有改动。'
}

function Restore-Backup {
    if (-not (Test-Path -LiteralPath $BackupRoot)) { Say '还没有任何备份。' Yellow; return }
    $all = @(Get-ChildItem -LiteralPath $BackupRoot -Directory | Sort-Object Name -Descending)
    if (-not $all.Count) { Say '还没有任何备份。' Yellow; return }
    Say '找到以下备份（最新的在最上面）：'
    for ($i = 0; $i -lt [Math]::Min($all.Count, 9); $i++) { Say "  [$($i + 1)] $($all[$i].Name)" }
    $pick = Read-Host '输入编号还原（直接回车取消）'
    if (-not $pick) { return }
    $index = 0
    if (-not [int]::TryParse($pick, [ref]$index) -or $index -lt 1 -or $index -gt [Math]::Min($all.Count, 9)) { Say '编号无效，已取消。' Yellow; return }
    $chosen = $all[$index - 1].FullName
    New-Backup | Out-Null
    $schematics = Join-Path $Target 'schematics'
    if (Test-Path -LiteralPath $schematics) { Remove-Item -LiteralPath $schematics -Recurse -Force }
    Copy-Item -Path (Join-Path $chosen '*') -Destination $Target -Recurse -Force
    Say "已还原到备份 $($all[$index - 1].Name)。" Green
}

# ---------------- 主流程 ----------------
Clear-Host
Say '==============================================' Cyan
Say '   《图灵完备》攻略存档导入工具' Cyan
Say '   适用游戏版本：2.1.334' Cyan
Say '==============================================' Cyan
Say ''

if (-not (Test-Path -LiteralPath (Join-Path $Source 'schematics'))) {
    Say '找不到存档数据。请先把压缩包"全部解压"到一个文件夹，再运行"双击导入存档.bat"。' Red
    Finish 1
}
if (-not (Test-Path -LiteralPath $Target)) {
    Say "没有找到游戏存档目录：$Target" Red
    Say '请先在 Steam 里启动一次《图灵完备》，进入游戏后再退出，然后重新运行本工具。' Yellow
    Finish 1
}

Say "游戏存档位置：$Target"
Say ''
Say '请选择导入方式：'
Say '  [1] 合并导入（推荐）' Green
Say '      把攻略方案加到你的存档里。你自己的方案、关卡进度都保留。'
Say '  [2] 完整替换' Yellow
Say '      用攻略作者的通关存档替换你的全部方案和进度，会解锁所有关卡。'
Say '  [3] 还原备份'
Say '      撤销之前的导入，回到某次备份时的状态。'
Say '  [Q] 退出'
Say ''
$choice = (Read-Host '输入 1、2、3 或 Q 后按回车').Trim().ToUpper()

switch ($choice) {
    '1' { Wait-GameClosed; New-Backup | Out-Null; Import-Merge }
    '2' {
        $confirm = Read-Host '完整替换会覆盖你现在的全部进度（会先自动备份）。确认请输入 Y'
        if ($confirm.Trim().ToUpper() -ne 'Y') { Say '已取消，什么都没有改动。'; Finish }
        Wait-GameClosed; New-Backup | Out-Null; Import-Replace
    }
    '3' { Wait-GameClosed; Restore-Backup }
    default { Say '已退出，什么都没有改动。'; Finish }
}

Say ''
Say '提示：如果启动游戏时 Steam 提示"云存档冲突"，请选择保留"本地"文件，否则导入的内容会被云端旧存档覆盖。' Cyan
Say "备份都放在：$BackupRoot"
Say ''
Say '卡关或导入遇到问题，欢迎加交流群（QQ）：1019721429' Cyan
Finish
