@echo off
chcp 65001 >nul
title GitHub 推送助手

echo ========================================
echo GitHub 推送助手
echo ========================================
echo.

REM 检查 Git 是否安装
git --version >nul 2>&1
if errorlevel 1 (
    echo [错误] 未检测到 Git，请先安装 Git
    echo 下载地址：https://git-scm.com/download/win
    echo.
    pause
    exit /b 1
)

echo [信息] Git 已安装
git --version
echo.

REM 步骤 1: 初始化仓库
echo ========================================
echo [步骤 1/5] 初始化 Git 仓库
echo ========================================
if not exist .git (
    echo 正在初始化 Git 仓库...
    call git init
    if errorlevel 1 (
        echo [错误] Git 初始化失败
        pause
        exit /b 1
    )
    echo [成功] Git 仓库已初始化
) else (
    echo [信息] Git 仓库已存在
)
echo.

REM 步骤 2: 检查状态
echo ========================================
echo [步骤 2/5] 检查文件状态
echo ========================================
call git status --short
echo.

REM 步骤 3: 添加文件
echo ========================================
echo [步骤 3/5] 添加所有文件到暂存区
echo ========================================
call git add .
if errorlevel 1 (
    echo [错误] 添加文件失败
    pause
    exit /b 1
)
echo [成功] 文件已添加到暂存区
echo.

REM 步骤 4: 提交
echo ========================================
echo [步骤 4/5] 提交更改
echo ========================================
call git commit -m "优化文档结构，精简 README 和网站架构说明"
if errorlevel 1 (
    echo [警告] 提交可能失败，可能没有更改需要提交
    echo 继续执行...
)
echo.

REM 步骤 5: 检查远程仓库
echo ========================================
echo [步骤 5/5] 检查远程仓库配置
echo ========================================
call git remote -v
if errorlevel 1 (
    echo [信息] 未配置远程仓库
) else (
    echo [信息] 已配置远程仓库
)
echo.

REM 显示下一步操作
echo ========================================
echo 本地提交完成！
echo ========================================
echo.
echo 下一步：推送到 GitHub
echo.
echo 如果还没有 GitHub 仓库：
echo   1. 访问 https://github.com/new 创建新仓库
echo   2. 复制仓库的 HTTPS URL（例如：https://github.com/username/repo.git）
echo   3. 运行以下命令：
echo      git remote add origin [你的仓库URL]
echo      git branch -M main
echo      git push -u origin main
echo.
echo 如果已有远程仓库，直接运行：
echo   git push -u origin main
echo.
echo 提示：GitHub 现在需要使用个人访问令牌（PAT）而不是密码
echo 生成令牌：https://github.com/settings/tokens
echo.
echo ========================================
pause
