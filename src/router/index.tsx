import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/Layout'
import Home from '../pages/Home'
import About from '../pages/About'
import WorkDetail from '../pages/WorkDetail'
import NotFound from '../pages/NotFound'

/** 路由配置：所有页面共享 Layout（导航 + 页脚 + 返回顶部） */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> }, // 首页 / 作品总索引
      { path: 'about', element: <About /> }, // 关于我
      { path: 'work/:slug', element: <WorkDetail /> }, // 作品详情（动态路由）
      { path: '*', element: <NotFound /> }, // 兜底 404
    ],
  },
])
