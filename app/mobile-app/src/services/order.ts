import { http } from './request'
import type { Order } from '@/types'

/** 创建订单 */
export function createOrder(data: {
  items: { productId: number; skuId: number; productName: string; spec: string; price: number; quantity: number; image: string }[]
  addressId: number
  consignee: string
  phone: string
  address: string
  remark?: string
  totalAmount: number
  payAmount: number
}) {
  return http.post<Order>('/order/create', data)
}

export function getOrderList() {
  return http.get<Order[]>('/order/list')
}

export function getOrderDetail(id: number) {
  return http.get<Order>(`/order/${id}`)
}

export function payOrder(data: any) {
  return http.post<{ success: boolean; tradeNo: string }>('/payment/pay', data)
}
