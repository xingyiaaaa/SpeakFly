@echo off
chcp 65001 >nul
echo ========================================
echo GitHub 推送助手
echo ========================================
echo.

REM 检查是否已安装 Git
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 未检测到 Git，请先安装 Git
    echo 下载地址：https://git-scm.com/download/win
    pause
    exit /b 1
)

echo [1/5] 检查 Git 仓库状态...
if not exist .git (
    echo 初始化 Git 仓库...
    git init
    if %errorlevel% neq 0 (
        echo [错误] Git 初始化失败
        pause
        exit /b 1
    )
    echo [成功] Git 仓库已初始化
) else (
    echo [信息] Git 仓库已存在
)

echo.
echo [2/5] 检查当前状态...
git status --short

echo.
echo [3/5] 添加所有文件到暂存区...
git add .
if %errorlevel% neq 0 (
    echo [错误] 添加文件失败
    pause
    exit /b 1
)
echo [成功] 文件已添加到暂存区

echo.
echo [4/5] 提交更改...
git commit -m "优化文档结构，精简 README 和网站架构说明"
if %errorlevel% neq 0 (
    echo [警告] 提交失败，可能没有更改需要提交
)

echo.
echo [5/5] 检查远程仓库配置...
git remote -v
if %errorlevel% neq 0 (
    echo [信息] 未配置远程仓库
)

echo.
echo ========================================
echo 下一步操作：
echo ========================================
echo.
echo 如果还没有 GitHub 仓库：
echo   1. 访问 https://github.com/new 创建新仓库
echo   2. 复制仓库 URL
echo   3. 运行：git remote add origin [你的仓库URL]
echo   4. 运行：git branch -M main
echo   5. 运行：git push -u origin main
echo.
echo 如果已有远程仓库：
echo   运行：git push -u origin main
echo.
echo 详细说明请查看：GitHub推送指南.md
echo.
pause
