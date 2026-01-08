## SparkFly 祥云圣火航空科技官网

一个基于 **Next.js + React + TypeScript + Tailwind CSS** 的单页企业官网，包含解决方案、行业应用、核心技术、媒体报道、关于我们和联系我们等模块。

### 功能概览

- **整页滚动首页**：英雄横幅（视频背景）、产品展示、市场数据、解决方案、行业应用、核心技术、媒体报道、关于我们、联系我们
- **响应式导航栏**：支持下拉菜单与移动端汉堡菜单
- **可复用组件**：导航、页脚、各业务板块拆分为独立 React 组件

### 目录结构（核心部分）

```text
项目根目录
├── src/
│   ├── app/
│   │   ├── layout.tsx         # 根布局（导航 + 页脚）
│   │   └── page.tsx           # 首页（整页内容）
│   ├── components/            # 页面组件
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Showcase.tsx
│   │   ├── Stats.tsx
│   │   ├── Solutions.tsx
│   │   ├── Industries.tsx
│   │   ├── Technology.tsx
│   │   ├── Media.tsx
│   │   ├── About.tsx
│   │   └── Contact.tsx
│   └── globals.css            # 全局样式 & 主题色
├── public/                    # 静态资源（图片、视频等）
├── index.html / styles.css    # 静态导出版本（可直接用作纯静态站点）
├── package.json               # 项目依赖与脚本
└── 网站架构说明.md              # 面向开发者的详细结构与修改指南
```

更详细的组件说明、路由规划和修改示例，请查看 `网站架构说明.md`。

### 快速开始

#### 安装依赖

```bash
npm install
```

#### 本地开发

```bash
npm run dev
```

浏览器访问：`http://localhost:3000`

#### 生产构建与启动

```bash
npm run build
npm start
```

### 常用修改入口

- **公司名称 / Logo / 导航文案**：`src/components/Navbar.tsx`
- **首页文案与区块内容**：`src/components/*.tsx`（Hero / Solutions / Industries 等）
- **页脚公司信息 & 版权**：`src/components/Footer.tsx`
- **主色调 / 主题风格**：`src/globals.css`

### 部署建议

- 推荐使用 **Vercel / Netlify / 其它支持 Next.js 的平台** 一键部署
- 如果只需要静态版本，可将 `index.html + styles.css + 相关静态资源` 直接部署到任意静态空间（如 OSS、静态托管服务等）

