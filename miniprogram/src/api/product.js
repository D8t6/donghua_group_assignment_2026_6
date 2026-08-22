import { get } from './request'

// 商品相关接口（URL 与 Web 前端 src/api/product.ts 保持一致）
export const getHotProducts = () => get('/product/hot')
export const getNewProducts = () => get('/product/new')
export const getSeckillProducts = () => get('/product/seckill')
export const getProductList = (params) => get('/product/list', params)
export const getProductDetail = (id) => get(`/product/${id}`)
export const searchProducts = (keyword) => get('/product/search', { keyword })
