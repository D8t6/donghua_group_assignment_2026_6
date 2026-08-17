import request from './request'

/**
 * 管理员端 API 封装：登录 / 数据看板 / 商品管理 / 订单管理 / 用户管理
 *
 * <p>响应拦截器已统一返回业务体 Result{code,msg,data}，
 * 此处所有函数标注 Promise<any>，规避 axios 泛型类型推导。</p>
 */

/* ===== 认证 ===== */
export function adminLogin(data: { username: string; password: string }): Promise<any> {
  return request.post('/admin/login', data)
}

/* ===== 数据看板 ===== */
export function getDashboard(): Promise<any> {
  return request.get('/admin/dashboard')
}

/* ===== 商品管理 ===== */
export function getProductList(params: { page?: number; size?: number; keyword?: string; categoryId?: number }): Promise<any> {
  return request.get('/admin/product/list', { params })
}
export function saveProduct(data: any): Promise<any> {
  return request.post('/admin/product/save', data)
}
export function deleteProduct(id: number): Promise<any> {
  return request.delete(`/admin/product/${id}`)
}

/* ===== 订单管理 ===== */
export function getOrderList(params: { page?: number; size?: number; status?: string }): Promise<any> {
  return request.get('/admin/order/list', { params })
}
export function shipOrder(id: number): Promise<any> {
  return request.put(`/admin/order/${id}/ship`)
}
export function cancelOrder(id: number): Promise<any> {
  return request.put(`/admin/order/${id}/cancel`)
}

/* ===== 用户管理 ===== */
export function getUserList(params: { page?: number; size?: number; keyword?: string; role?: string }): Promise<any> {
  return request.get('/admin/user/list', { params })
}
export function updateUserStatus(id: number, data: { role: string }): Promise<any> {
  return request.put(`/admin/user/${id}/status`, data)
}
