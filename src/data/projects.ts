import dashboardShot from '../assets/projects/project-dashboard.svg'
import portfolioShot from '../assets/projects/project-portfolio.svg'
import uiKitShot from '../assets/projects/project-ui-kit.svg'
import type { ProjectItem } from '../types/project'

/**
 * 项目数据源：在这里维护项目列表。
 * 当前为示例数据，替换 title / description / tags / image 即可。
 * 补充 link 后整张卡片会变为可点击的外链。
 */
export const projects: ProjectItem[] = [
  {
    id: 'portfolio-website',
    title: '个人作品集网站',
    description: '记录文字与创作的个人站点，深色主题、文字优先，兼顾移动端阅读体验。',
    image: portfolioShot,
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    year: '2026',
  },
  {
    id: 'data-dashboard',
    title: '数据看板（示例）',
    description: '把内容与访问数据集中在一个界面里，支持筛选、图表展示与响应式布局。',
    image: dashboardShot,
    tags: ['React', 'TypeScript', 'Recharts'],
    year: '2025',
  },
  {
    id: 'ui-kit',
    title: '深色主题组件库（示例）',
    description: '一套可复用的基础组件，统一间距、圆角、配色与交互状态。',
    image: uiKitShot,
    tags: ['TypeScript', 'Tailwind CSS', 'Storybook'],
    year: '2025',
  },
]
