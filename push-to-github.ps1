# GitHub 推送脚本
# 使用方法：在 PowerShell 中运行 .\push-to-github.ps1

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "GitHub 推送助手" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查 Git 是否安装
try {
    $gitVersion = git --version
    Write-Host "[成功] $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "[错误] 未检测到 Git，请先安装 Git" -ForegroundColor Red
    Write-Host "下载地址：https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

# 步骤 1: 初始化仓库
Write-Host ""
Write-Host "[1/5] 检查 Git 仓库状态..." -ForegroundColor Yellow
if (-not (Test-Path .git)) {
    Write-Host "初始化 Git 仓库..." -ForegroundColor Yellow
    git init
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[错误] Git 初始化失败" -ForegroundColor Red
        exit 1
    }
    Write-Host "[成功] Git 仓库已初始化" -ForegroundColor Green
} else {
    Write-Host "[信息] Git 仓库已存在" -ForegroundColor Cyan
}

# 步骤 2: 检查状态
Write-Host ""
Write-Host "[2/5] 检查当前状态..." -ForegroundColor Yellow
git status --short

# 步骤 3: 添加文件
Write-Host ""
Write-Host "[3/5] 添加所有文件到暂存区..." -ForegroundColor Yellow
git add .
if ($LASTEXITCODE -ne 0) {
    Write-Host "[错误] 添加文件失败" -ForegroundColor Red
    exit 1
}
Write-Host "[成功] 文件已添加到暂存区" -ForegroundColor Green

# 步骤 4: 提交
Write-Host ""
Write-Host "[4/5] 提交更改..." -ForegroundColor Yellow
git commit -m "优化文档结构，精简 README 和网站架构说明"
if ($LASTEXITCODE -ne 0) {
    Write-Host "[警告] 提交失败，可能没有更改需要提交" -ForegroundColor Yellow
}

# 步骤 5: 检查远程仓库
Write-Host ""
Write-Host "[5/5] 检查远程仓库配置..." -ForegroundColor Yellow
$remote = git remote -v
if ($remote) {
    Write-Host $remote -ForegroundColor Cyan
} else {
    Write-Host "[信息] 未配置远程仓库" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "下一步操作：" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "如果还没有 GitHub 仓库：" -ForegroundColor Yellow
Write-Host "  1. 访问 https://github.com/new 创建新仓库"
Write-Host "  2. 复制仓库 URL"
Write-Host "  3. 运行：git remote add origin [你的仓库URL]"
Write-Host "  4. 运行：git branch -M main"
Write-Host "  5. 运行：git push -u origin main"
Write-Host ""
Write-Host "如果已有远程仓库：" -ForegroundColor Yellow
Write-Host "  运行：git push -u origin main"
Write-Host ""
Write-Host "详细说明请查看：GitHub推送指南.md" -ForegroundColor Cyan
Write-Host ""
