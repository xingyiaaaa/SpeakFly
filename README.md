# SparkFly - 祥云圣火航空科技有限公司官网

这是一个基于 Next.js 构建的现代化企业官网，采用 React + TypeScript + Tailwind CSS 技术栈。

## 技术栈

- **框架**: Next.js 16.1.1
- **语言**: TypeScript
- **样式**: Tailwind CSS 4
- **图标**: Lucide React
- **React**: 19.2.3

## 项目结构

```
sparkfly-aerospace/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # 根布局文件（包含导航栏和页脚）
│   │   └── page.tsx            # 首页主文件
│   ├── components/
│   │   ├── Navbar.tsx          # 导航栏组件
│   │   ├── Hero.tsx            # 首页Hero区域（视频背景）
│   │   ├── Showcase.tsx        # 产品展示区域
│   │   ├── Stats.tsx           # 市场数据统计区域
│   │   ├── Solutions.tsx       # 解决方案部分
│   │   ├── Industries.tsx      # 行业应用部分
│   │   ├── Technology.tsx      # 核心技术部分
│   │   ├── Media.tsx           # 媒体报道部分
│   │   ├── About.tsx           # 关于我们部分
│   │   ├── Contact.tsx         # 联系我们部分
│   │   └── Footer.tsx          # 页脚组件
│   └── globals.css             # 全局样式文件
├── public/
│   └── images/                 # 静态图片资源
│       ├── 1.png               # 主产品图片
│       ├── 2.png               # 产品图片2
│       ├── 3.png               # 产品图片3
│       └── video.mp4           # Hero背景视频
├── package.json                # 项目依赖配置
├── tsconfig.json               # TypeScript配置
├── next.config.ts              # Next.js配置
├── postcss.config.mjs          # PostCSS配置
├── README.md                   # 项目说明文档
└── 网站架构说明.md              # 详细架构说明
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 运行开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本

```bash
npm run build
npm start
```

## 网站架构说明

### 页面结构

网站采用单页应用（SPA）设计，所有内容都在首页展示，通过锚点链接进行导航：

1. **Hero区域** (`Hero.tsx`) - 视频背景首屏展示
2. **产品展示** (`Showcase.tsx`) - 产品图片网格展示
3. **市场数据** (`Stats.tsx`) - 低空经济市场数据
4. **解决方案** (`Solutions.tsx`) - 三大核心解决方案
5. **行业应用** (`Industries.tsx`) - 四个主要应用领域
6. **核心技术** (`Technology.tsx`) - 祥云Arc云端管控平台
7. **媒体报道** (`Media.tsx`) - 主流媒体报道
8. **关于我们** (`About.tsx`) - 公司介绍和数据
9. **联系我们** (`Contact.tsx`) - 联系信息

### 组件说明

每个组件都是独立的React函数组件，采用Tailwind CSS进行样式设计：

- **Navbar**: 响应式导航栏，支持下拉菜单和移动端汉堡菜单
- **Hero**: 全屏视频背景，带有渐变遮罩和CTA按钮
- **Showcase**: 图片网格布局，带有悬浮动画效果
- **Stats**: 三列统计数据展示，带有发光悬浮效果
- **Solutions**: 解决方案卡片，带有顶部渐变条动画
- **Industries**: 行业应用双列卡片，图标+文字布局
- **Technology**: 左右分栏布局，含模拟平台界面
- **Footer**: 多列页脚链接布局

## 自定义修改指南

### 修改公司名称和Logo

1. **导航栏Logo**: 编辑 `src/components/Navbar.tsx`
2. **页脚公司名**: 编辑 `src/components/Footer.tsx`
3. **页面标题**: 编辑 `src/app/layout.tsx` 中的 metadata

### 修改颜色主题

编辑 `src/globals.css` 文件中的CSS变量：

```css
:root {
  --primary: #0a2540;        /* 主色调：深蓝黑 */
  --primary-dark: #061829;   /* 深色主色调 */
  --secondary: #00d4ff;      /* 次要色：科技蓝 */
  --accent: #00b4d8;         /* 强调色：青蓝 */
}
```

### 添加/修改图片

1. 将图片放入 `public/images/` 目录
2. 在组件中使用 Next.js Image 组件引用：

```tsx
import Image from 'next/image';

<Image
  src="/images/your-image.jpg"
  alt="描述"
  fill
  className="object-cover"
/>
```

## 部署

### Vercel部署（推荐）

1. 将代码推送到GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 自动部署完成

### 其他部署方式

参考 Next.js 官方文档的部署章节。

## 许可证

本项目为内部使用项目。

## 联系方式

如有问题，请联系开发团队。
