import request from './request'

/**
 * 商家端 API 封装：店铺 / 商品 / 订单 / 营销 / 财务
 *
 * <p>响应拦截器已统一返回业务体 Result{code,msg,data}，
 * 此处所有函数标注 Promise<any>，规避 axios 泛型类型推导。</p>
 */

/* ===== 认证 ===== */
export function sellerLogin(data: { username: string; password: string }): Promise<any> {
  return request.post('/auth/login', data)
}

/* ===== 店铺 ===== */
export function getShop(): Promise<any> {
  return request.get('/seller/shop')
}
export function updateShop(data: any): Promise<any> {
  return request.put('/seller/shop', data)
}
export function updateShopStatus(status: number): Promise<any> {
  return request.put('/seller/shop/status', { status })
}

/* ===== 商品 ===== */
export function getProductList(params: { page?: number; size?: number; keyword?: string; status?: number }): Promise<any> {
  return request.get('/seller/product/list', { params })
}
export function saveProduct(data: any): Promise<any> {
  return request.post('/seller/product/save', data)
}
export function deleteProduct(id: number): Promise<any> {
  return request.delete(`/seller/product/${id}`)
}
export function updateProductStatus(id: number, status: number): Promise<any> {
  return request.put(`/seller/product/${id}/status`, { status })
}
export function updateProductFlag(id: number, flag: 'hot' | 'new' | 'seckill', value: boolean): Promise<any> {
  return request.put(`/seller/product/${id}/${flag}`, { value })
}

/* ===== 订单 ===== */
export function getOrderList(params: { page?: number; size?: number; status?: string }): Promise<any> {
  return request.get('/seller/order/list', { params })
}
export function shipOrder(id: number): Promise<any> {
  return request.put(`/seller/order/${id}/ship`)
}
export function cancelOrder(id: number): Promise<any> {
  return request.put(`/seller/order/${id}/cancel`)
}

/* ===== 营销活动 ===== */
export function getCouponList(): Promise<any> {
  return request.get('/seller/promotion/coupon/list')
}
export function saveCoupon(data: any): Promise<any> {
  return request.post('/seller/promotion/coupon/save', data)
}
export function deleteCoupon(id: number): Promise<any> {
  return request.delete(`/seller/promotion/coupon/${id}`)
}
export function updateCouponStatus(id: number, status: number): Promise<any> {
  return request.put(`/seller/promotion/coupon/${id}/status`, { status })
}

/* ===== 财务 ===== */
export function getFinanceOverview(): Promise<any> {
  return request.get('/seller/finance/overview')
}
export function getFinanceTrend(days = 7): Promise<any> {
  return request.get('/seller/finance/trend', { params: { days } })
}
export function getFinanceOrders(params: { page?: number; size?: number }): Promise<any> {
  return request.get('/seller/finance/orders', { params })
}
export function getTopProducts(): Promise<any> {
  return request.get('/seller/finance/top-products')
}