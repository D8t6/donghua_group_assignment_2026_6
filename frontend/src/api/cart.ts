import request from './request'

export function getCartList(): Promise<any> {
  return request.get('/cart/list')
}

export function addToCart(data: { productId: number; skuId: number; quantity?: number }): Promise<any> {
  return request.post('/cart/add', data)
}

export function updateCartItem(id: number, data: { quantity: number }): Promise<any> {
  return request.put(`/cart/update/${id}`, data)
}

export function toggleCartItemSelect(id: number, data: { selected: boolean }): Promise<any> {
  return request.put(`/cart/select/${id}`, data)
}

export function removeCartItem(id: number): Promise<any> {
  return request.delete(`/cart/remove/${id}`)
}

export function clearCart(): Promise<any> {
  return request.delete('/cart/clear')
}
