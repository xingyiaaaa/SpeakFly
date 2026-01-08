# GitHub 推送指南

## 快速开始

### 方法一：使用批处理脚本（推荐）

1. 双击运行 `push-to-github.bat` 文件
2. 按照脚本提示完成后续步骤

### 方法二：手动执行命令

#### 步骤 1：初始化 Git 仓库（如果还没有）

```bash
git init
```

#### 步骤 2：检查 Git 状态

```bash
git status
```

#### 步骤 3：添加所有文件到暂存区

```bash
git add .
```

#### 步骤 4：提交更改

```bash
git commit -m "优化文档结构，精简 README 和网站架构说明"
```

#### 步骤 5：在 GitHub 上创建仓库

1. 登录 GitHub
2. 点击右上角的 "+" 号，选择 "New repository"
3. 输入仓库名称（例如：`sparkfly-aerospace`）
4. 选择公开或私有
5. **不要**勾选 "Initialize this repository with a README"（因为我们已经有了）
6. 点击 "Create repository"

#### 步骤 6：添加远程仓库并推送

```bash
# 添加远程仓库（将 YOUR_USERNAME 和 REPO_NAME 替换为你的实际信息）
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# 将分支重命名为 main（如果需要）
git branch -M main

# 推送到 GitHub
git push -u origin main
```

## 如果遇到问题

### 问题 1：远程仓库已存在

如果之前已经添加过远程仓库，先查看：

```bash
git remote -v
```

如果需要更新远程仓库地址：

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

### 问题 2：需要身份验证

GitHub 现在要求使用个人访问令牌（Personal Access Token）而不是密码：

1. 访问：https://github.com/settings/tokens
2. 点击 "Generate new token" → "Generate new token (classic)"
3. 选择权限：至少勾选 `repo`
4. 生成后复制令牌
5. 推送时使用令牌作为密码

### 问题 3：大文件警告

如果项目中有大文件（如视频），GitHub 有 100MB 的文件大小限制。可以考虑：

- 使用 Git LFS（Large File Storage）
- 将大文件移到外部存储（如 CDN）
- 添加到 `.gitignore` 中忽略

## 后续更新

以后每次修改代码后，使用以下命令推送：

```bash
git add .
git commit -m "描述你的更改"
git push
```

## 常用 Git 命令

```bash
# 查看状态
git status

# 查看提交历史
git log

# 查看远程仓库
git remote -v

# 拉取最新更改
git pull

# 查看分支
git branch
```
