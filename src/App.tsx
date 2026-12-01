import { RouterProvider } from 'react-router-dom'
import { router } from './router'

/** 根组件：只负责挂载路由 */
export default function App() {
  return <RouterProvider router={router} />
}
