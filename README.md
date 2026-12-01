# 个人作品集网站

基于 React + TypeScript + Vite 的个人作品集，深色主题、极简文字优先。

## 技术栈

- React 19 + TypeScript + Vite
- Tailwind CSS 3
- React Router 7
- Framer Motion

## 本地开发

```bash
npm install     # 安装依赖
npm run dev     # 启动开发服务器 http://localhost:5173
npm run build   # 类型检查 + 生产构建
npm run preview # 预览构建产物
```

## 目录结构

```
src/
├── assets/        # 头像、项目截图等编译资源
├── components/    # Header / Hero / Projects / Contact / Footer
├── data/          # projects.ts（项目数据）、skills.ts
├── pages/         # Home / About
├── App.tsx        # 路由 + 全局布局
├── main.tsx       # 入口文件
└── index.css      # Tailwind 引入与全局基础样式
```

## 路由

| 路径 | 页面 |
| --- | --- |
| `/` | 首页：Hero + 项目 + 联系 |
| `/about` | 关于我（独立页面） |
| `*` | 重定向到首页 |

导航中的 `/#projects`、`/#contact` 由 `App.tsx` 里的 `ScrollManager` 负责滚动定位。

## 维护项目

项目数据在 `src/data/projects.ts` 中维护，`ProjectItem` 类型也定义在该文件：

```ts
{
  id: 'portfolio-website',
  title: '个人作品集网站',
  description: '一句话描述项目',
  image: portfolioShot,   // 从 src/assets/projects/ import
  tags: ['React', 'TypeScript'],
  year: '2026',
  link: 'https://example.com', // 可选，填了整张卡片可点击
}
```

截图放进 `src/assets/projects/` 后 `import` 使用即可。

## 待补充

- `src/pages/About.tsx` 与 `src/components/Contact.tsx` 中的真实邮箱
- `src/data/projects.ts` 中的真实项目与 `src/assets/projects/` 下的截图（当前为示例数据与占位图）
- `src/assets/avatar.svg` 占位头像
