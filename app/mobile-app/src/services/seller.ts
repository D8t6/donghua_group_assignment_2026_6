import { http } from './request'
import type { Shop, Product, Coupon, PageResult, FinanceOverview, FinanceTrendItem, TopProduct } from '@/types'

// 店铺
export function getShop() {
  return http.get<Shop>('/seller/shop')
}

export function updateShop(data: Partial<Shop>) {
  return http.put<Shop>('/seller/shop', data)
}

export function updateShopStatus(status: number) {
  return http.put<Shop>('/seller/shop/status', { status })
}

// 商品
export function getSellerProducts(params?: { page?: number; size?: number; keyword?: string; status?: number }) {
  return http.get<PageResult<Product>>('/seller/product/list', params)
}

export function saveProduct(data: Partial<Product>) {
  return http.post<Product>('/seller/product/save', data)
}

export function deleteProduct(id: number) {
  return http.delete(`/seller/product/${id}`)
}

export function updateProductStatus(id: number, status: number) {
  return http.put(`/seller/product/${id}/status`, { status })
}

export function updateProductFlag(id: number, flag: string, value: boolean) {
  return http.put(`/seller/product/${id}/${flag}`, { value })
}

// 订单
export function getSellerOrders(params?: { page?: number; size?: number; status?: string }) {
  return http.get<PageResult<any>>('/seller/order/list', params)
}

export function shipOrder(id: number) {
  return http.put(`/seller/order/${id}/ship`)
}

export function cancelOrder(id: number) {
  return http.put(`/seller/order/${id}/cancel`)
}

// 优惠券
export function getSellerCoupons() {
  return http.get<Coupon[]>('/seller/promotion/coupon/list')
}

export function saveCoupon(data: Partial<Coupon>) {
  return http.post<Coupon>('/seller/promotion/coupon/save', data)
}

export function deleteCoupon(id: number) {
  return http.delete(`/seller/promotion/coupon/${id}`)
}

export function updateCouponStatus(id: number, status: number) {
  return http.put(`/seller/promotion/coupon/${id}/status`, { status })
}

// 财务
export function getFinanceOverview() {
  return http.get<FinanceOverview>('/seller/finance/overview')
}

export function getFinanceTrend(days?: number) {
  return http.get<FinanceTrendItem[]>('/seller/finance/trend', { days })
}

export function getFinanceOrders(params?: { page?: number; size?: number }) {
  return http.get<PageResult<any>>('/seller/finance/orders', params)
}

export function getTopProducts() {
  return http.get<TopProduct[]>('/seller/finance/top-products')
}
