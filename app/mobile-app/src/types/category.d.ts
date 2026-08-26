/** 分类实体 */
export interface Category {
  id: number
  name: string
  icon?: string
  parentId?: number
  sortOrder?: number
  children?: Category[]
}
