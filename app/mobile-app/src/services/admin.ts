import { http } from './request'
import type { Product, User, PageResult } from '@/types'

export function adminLogin(data: { username: string; password: string }) {
  return http.post<{ token: string; user: User }>('/admin/login', data)
}

export function getDashboard() {
  return http.get<{ productCount: number; userCount: number; todayOrders: number; todayRevenue: number }>('/admin/dashboard')
}

export function getAdminProducts(params?: { page?: number; size?: number; keyword?: string; categoryId?: number }) {
  return http.get<PageResult<Product>>('/admin/product/list', params)
}

export function saveAdminProduct(data: Partial<Product>) {
  return http.post<Product>('/admin/product/save', data)
}

export function deleteAdminProduct(id: number) {
  return http.delete(`/admin/product/${id}`)
}

export function getAdminOrders(params?: { page?: number; size?: number; status?: string }) {
  return http.get<PageResult<any>>('/admin/order/list', params)
}

export function shipAdminOrder(id: number) {
  return http.put(`/admin/order/${id}/ship`)
}

export function cancelAdminOrder(id: number) {
  return http.put(`/admin/order/${id}/cancel`)
}

export function getAdminUsers(params?: { page?: number; size?: number; keyword?: string; role?: string }) {
  return http.get<PageResult<User>>('/admin/user/list', params)
}

export function updateUserStatus(id: number, role: string) {
  return http.put(`/admin/user/${id}/status`, { role })
}
