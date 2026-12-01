# 个人作品集网站

基于 React + TypeScript + Vite 的个人文字作品集，深色主题、文字优先。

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
├── assets/        # 项目内图片资源
├── components/    # Hero / Header / Footer / WorkCard / Projects / ProjectCard / BackToTop / Layout
├── data/          # works.ts（作品数据源）、skills.ts
├── pages/         # Home / About / WorkDetail / NotFound
├── router/        # 路由配置
├── types/         # WorkItem 等类型定义
├── App.tsx        # 根组件
├── index.tsx      # 入口文件
└── index.css      # Tailwind 引入与全局基础样式
```

## 维护作品

所有作品在 `src/data/works.ts` 中维护，按 `WorkItem` 结构追加即可：

```ts
{
  slug: 'first-story',          // 详情页地址 /work/first-story
  title: '第一篇小说',
  excerpt: '关于告别，也关于重新开始。',
  category: '小说',
  date: '2026-01',
  content: ['第一段……', '第二段……'],
  notes: '可选的创作手记',
}
```

## 维护项目

项目数据在 `src/data/projects.ts` 中维护：截图放进 `src/assets/projects/` 后 `import` 使用；填了 `link` 字段后整张卡片会变成可点击外链，未填写则只做展示。

## 待补充

- `src/components/Footer.tsx` 中的邮箱
- `src/pages/About.tsx` 中的个人简介与经历
- `src/data/works.ts` 中的真实作品
- `src/data/projects.ts` 中的真实项目与 `src/assets/projects/` 下的截图（当前为示例数据与占位图）
