import request from './request'

export function getOrderList(): Promise<any> {
  return request.get('/order/list')
}

export function getOrderDetail(id: number): Promise<any> {
  return request.get(`/order/${id}`)
}

export function createOrder(data: {
  addressId?: number
  paymentMethod?: string
  remark?: string
}): Promise<any> {
  return request.post('/order/create', data)
}

export function pay(data: { orderId: number }): Promise<any> {
  return request.post('/payment/pay', data)
}
