import request from './request'

export function getHotProducts(): Promise<any> {
  return request.get('/product/hot')
}

export function getNewProducts(): Promise<any> {
  return request.get('/product/new')
}

export function getSeckillProducts(): Promise<any> {
  return request.get('/product/seckill')
}

export function getProductList(params?: { categoryId?: number; keyword?: string; sort?: string }): Promise<any> {
  return request.get('/product/list', { params })
}

export function getProductDetail(id: number): Promise<any> {
  return request.get(`/product/${id}`)
}

export function searchProducts(keyword: string): Promise<any> {
  return request.get('/product/search', { params: { keyword } })
}
