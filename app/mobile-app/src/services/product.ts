import { http } from './request'
import type { Product } from '@/types'

export function getHotProducts() {
  return http.get<Product[]>('/product/hot')
}

export function getNewProducts() {
  return http.get<Product[]>('/product/new')
}

export function getSeckillProducts() {
  return http.get<Product[]>('/product/seckill')
}

export function getProductList(params?: { categoryId?: number; keyword?: string; sort?: string; page?: number; size?: number }) {
  return http.get<Product[]>('/product/list', params)
}

export function getProductDetail(id: number) {
  return http.get<{ product: Product; skus: any[]; reviews: any[] }>(`/product/${id}`)
}

export function searchProducts(keyword: string) {
  return http.get<Product[]>('/product/search', { keyword })
}
