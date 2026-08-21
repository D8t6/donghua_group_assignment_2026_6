/** 订单状态 */
export type OrderStatus = 'pending_payment' | 'pending_ship' | 'pending_receipt' | 'completed' | 'cancelled'

/** 订单实体 */
export interface Order {
  id: number
  orderNo: string
  userId: number
  /** 所属商家 ID，用于商家端订单过滤 */
  sellerId?: number
  status: OrderStatus
  totalAmount: number
  discountAmount?: number
  payAmount?: number
  paymentMethod?: string
  addressId?: number
  consignee?: string
  phone?: string
  address?: string
  remark?: string
  items: string | OrderItem[]
  createTime?: string
  paymentTime?: string
  deliveryTime?: string
  confirmTime?: string
}

/** 订单商品项 */
export interface OrderItem {
  productId: number
  productName: string
  skuId: number
  spec?: string
  price: number
  quantity: number
  image?: string
}
