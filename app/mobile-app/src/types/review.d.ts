/** 评价实体 */
export interface Review {
  id: number
  productId: number
  userId: number
  userName: string
  rating: number
  content?: string
  createTime?: string
}
