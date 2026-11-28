@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist "tools\install.ps1" (
  echo.
  echo  [错误] 找不到 tools\install.ps1
  echo  请先把整个压缩包"全部解压"到一个文件夹，再双击运行本文件。
  echo  不要在压缩软件的窗口里直接双击运行。
  echo.
  pause
  exit /b 1
)
powershell -NoProfile -ExecutionPolicy Bypass -File "tools\install.ps1"
