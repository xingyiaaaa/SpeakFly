@echo off
chcp 65001 >nul
title 快速推送到 GitHub

echo 正在推送到 GitHub: https://github.com/xingyiaaaa/Spark
echo.

REM 初始化（如果需要）
if not exist .git git init

REM 添加所有文件
git add .

REM 提交
git commit -m "优化文档结构，精简 README 和网站架构说明" 2>nul

REM 配置远程仓库
git remote remove origin 2>nul
git remote add origin https://github.com/xingyiaaaa/Spark.git

REM 设置分支并推送
git branch -M main
git push -u origin main

echo.
echo 完成！如果推送失败，请检查：
echo 1. 是否已安装 Git
echo 2. 是否配置了个人访问令牌（PAT）
echo 3. 网络连接是否正常
echo.
pause
