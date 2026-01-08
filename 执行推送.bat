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

REM 步骤 5: 配置远程仓库并推送
echo ========================================
echo [步骤 5/7] 配置远程仓库
echo ========================================
set REPO_URL=https://github.com/xingyiaaaa/Spark.git

call git remote -v >nul 2>&1
if errorlevel 1 (
    echo 添加远程仓库: %REPO_URL%
    call git remote add origin %REPO_URL%
    if errorlevel 1 (
        echo [错误] 添加远程仓库失败
        pause
        exit /b 1
    )
    echo [成功] 远程仓库已添加
) else (
    echo 检查现有远程仓库...
    call git remote get-url origin >nul 2>&1
    if errorlevel 1 (
        echo 添加远程仓库: %REPO_URL%
        call git remote add origin %REPO_URL%
    ) else (
        echo 更新远程仓库地址: %REPO_URL%
        call git remote set-url origin %REPO_URL%
    )
    echo [成功] 远程仓库已配置
)
echo.

REM 步骤 6: 设置分支名称
echo ========================================
echo [步骤 6/7] 设置分支名称
echo ========================================
call git branch -M main
if errorlevel 1 (
    echo [警告] 分支设置可能失败，继续执行...
)
echo.

REM 步骤 7: 推送到 GitHub
echo ========================================
echo [步骤 7/7] 推送到 GitHub
echo ========================================
echo 正在推送到: %REPO_URL%
echo.
echo 提示：如果要求输入用户名和密码
echo      - 用户名：你的 GitHub 用户名
echo      - 密码：使用个人访问令牌（PAT），不是 GitHub 密码
echo      生成令牌：https://github.com/settings/tokens
echo.
call git push -u origin main
if errorlevel 1 (
    echo.
    echo [错误] 推送失败
    echo.
    echo 可能的原因：
    echo 1. 需要身份验证 - 请使用个人访问令牌（PAT）
    echo 2. 网络问题 - 请检查网络连接
    echo 3. 权限问题 - 请确认你有推送权限
    echo.
    echo 手动推送命令：
    echo   git push -u origin main
    echo.
    pause
    exit /b 1
) else (
    echo.
    echo ========================================
    echo [成功] 代码已成功推送到 GitHub！
    echo ========================================
    echo.
    echo 查看仓库：https://github.com/xingyiaaaa/Spark
    echo.
)
pause
