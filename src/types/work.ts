/** 创作类型标签 */
export type WorkCategory = '小说' | '散文' | '随笔' | '其他'

/** 单个作品的数据结构 */
export interface WorkItem {
  /** 唯一标识，用于路由 /work/:slug */
  slug: string
  /** 作品标题 */
  title: string
  /** 索引页展示的情绪概括短句 */
  excerpt: string
  /** 创作类型标签 */
  category: WorkCategory
  /** 创作时间，建议格式 YYYY-MM */
  date: string
  /** 详情页正文，按段落存放，便于渲染 */
  content: string[]
  /** 可选的创作手记 / 背景说明 */
  notes?: string
}
