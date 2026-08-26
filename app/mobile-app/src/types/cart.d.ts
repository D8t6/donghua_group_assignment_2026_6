/** 购物车项 */
export interface CartItem {
  id: number
  userId: number
  productId: number
  skuId: number
  productName: string
  spec?: string
  price: number
  quantity: number
  image?: string
  selected?: boolean
}
