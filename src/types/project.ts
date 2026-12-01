/** 单个项目的数据结构 */
export interface ProjectItem {
  /** 唯一标识，用于列表 key */
  id: string
  /** 项目标题 */
  title: string
  /** 一两句话的项目描述 */
  description: string
  /** 项目截图地址（import 本地图片或使用 public 路径） */
  image: string
  /** 技术栈标签 */
  tags: string[]
  /** 可选的年份 / 时间 */
  year?: string
  /** 可选的项目链接，存在时整张卡片可点击 */
  link?: string
}
