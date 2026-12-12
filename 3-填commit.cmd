@echo off
chcp 65001 >nul
setlocal

REM ============================================================
REM  把当前 commit 写进 docs/index.json（GitHub 直发必需）
REM
REM  什么时候用：
REM    - 你改了插件代码、重新提交并推送之后；
REM    - 第一次上传完仓库之后（需要把 index.json 里的
REM      40 个 0 换成真实的 commit，否则 DSH 装不上）。
REM
REM  用法：
REM    A) 有 git 命令：双击本文件，自动读取当前提交。
REM    B) 没有 git：从 GitHub 仓库的 Commits 页面复制 40 位
REM       commit（点某次提交后的短 SHA 即可看到完整值），
REM       然后把 SHA 拖到本文件图标上，或执行：
REM         3-填commit.cmd <粘贴SHA>
REM ============================================================

set "DSH_EXE=D:\Program Files (x86)\DSH\DeepSeek Harness.exe"
cd /d "%~dp0"

if not exist "%DSH_EXE%" (
  echo [错误] 找不到 DSH：%DSH_EXE%
  echo        如果你的 DSH 装在别处，请改本文件里的 DSH_EXE 一行。
  pause
  exit /b 1
)

set "ELECTRON_RUN_AS_NODE=1"
"%DSH_EXE%" update-commit.mjs %*

if errorlevel 1 (
  echo.
  pause
  exit /b 1
)

echo.
echo ============================================================
echo  完成。请把这个改动一起提交/上传到 GitHub：
echo    docs/index.json
echo  然后等 1-2 分钟，让 GitHub Pages 更新。
echo ============================================================
pause
exit /b 0
