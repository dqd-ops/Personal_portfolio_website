# 技术设计

## 技术栈

- React  + TypeScript + vite
- Tailwind CSS
- React Router
- Framer Motion

## 项目结构

```java
portfolio/
├── public/                # 静态资源（图片、 favicon，不参与编译）
│   └── favicon.ico
├── src/
│   ├── assets/            # 项目内资源：配图、背景图
│   ├── components/        # 通用可复用组件
│   │   ├── Header.tsx     # 导航栏
│   │   ├── Footer.tsx     # 页脚（邮箱、社交）
│   │   ├── WorkCard.tsx   # 作品卡片（索引页核心）
│   │   └── BackToTop.tsx  # 返回顶部按钮
│   ├── pages/             # 页面组件（路由对应页面）
│   │   ├── Home.tsx       # 首页 / 作品索引页
│   │   ├── About.tsx      # 关于我页面
│   │   └── WorkDetail.tsx # 作品详情页（动态路由）
│   ├── data/              # 作品数据源（重点！）
│   │   └── works.ts       # 所有作品JSON结构，在这里维护小说列表
│   │   └── skills.ts
│   ├── types/             # TS类型定义
│   │   └── work.ts        # WorkItem 接口定义
│   ├── router/
│   │   └── index.tsx      # React Router 路由配置
│   ├── App.tsx            # 根组件
│   ├── index.tsx          # 入口文件
│   └── index.css          # tailwind 引入、全局基础样式
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js     # tailwind 配置（颜色、字体）
```

## 数据管理

- 项目数据和技能数据存储在TypeScript文件中
- 使用数组存储,方便后续添加和修改



​		