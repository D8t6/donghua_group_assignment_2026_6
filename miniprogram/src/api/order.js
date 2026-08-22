import { get, post, put } from './request'

// 订单接口（URL 与 Web 前端 src/api/order.ts 一致，并补上后补的取消/收货/退款）
export const getOrderList = () => get('/order/list')
export const getOrderDetail = (id) => get(`/order/${id}`)
export const createOrder = (data) => post('/order/create', data)
export const pay = (data) => post('/payment/pay', data)
export const cancelOrder = (id) => put(`/order/${id}/cancel`)
export const confirmReceipt = (id) => put(`/order/${id}/confirm`)
export const applyRefund = (id, data) => post(`/order/${id}/refund`, data)
