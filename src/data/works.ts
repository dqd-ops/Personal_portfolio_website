import type { WorkItem } from '../types/work'

/**
 * 作品数据源：所有作品都在这里维护。
 * 新增作品时按 WorkItem 结构追加即可，索引页与详情页会自动读取。
 *
 * 示例：
 * {
 *   slug: 'first-story',
 *   title: '第一篇小说',
 *   excerpt: '关于告别，也关于重新开始。',
 *   category: '小说',
 *   date: '2026-01',
 *   content: ['第一段……', '第二段……'],
 *   notes: '写于某个失眠的凌晨。',
 * }
 */
export const works: WorkItem[] = []
