/** 店铺实体 */
export interface Shop {
  id: number
  sellerId: number
  shopName: string
  logo?: string
  description?: string
  status?: 0 | 1 | 2
  createTime?: string
}
