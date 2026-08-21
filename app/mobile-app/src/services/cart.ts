import { http } from './request'
import type { CartItem } from '@/types'

export function getCartList() {
  return http.get<CartItem[]>('/cart/list')
}

export function addToCart(data: {
  productId: number
  skuId: number
  productName: string
  spec: string
  price: number
  quantity: number
  image: string
}) {
  return http.post<any>('/cart/add', data)
}

export function removeFromCart(ids: number[]) {
  return http.post<any>('/cart/delete', { ids })
}

export function updateCartItem(data: { id: number; quantity?: number; selected?: boolean }) {
  return http.post<any>('/cart/update', data)
}

export function selectAll(selected: boolean) {
  return http.post<any>('/cart/selectAll', { selected })
}

export function getCartCount() {
  return http.get<number>('/cart/count')
}
