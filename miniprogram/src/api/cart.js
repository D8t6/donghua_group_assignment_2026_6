import { get, post, put, del } from './request'

// 购物车接口（URL 与 Web 前端 src/api/cart.ts 一致）
export const getCartList = () => get('/cart/list')
export const addToCart = (data) => post('/cart/add', data)
export const updateCartItem = (id, data) => put(`/cart/update/${id}`, data)
export const toggleCartItemSelect = (id, data) => put(`/cart/select/${id}`, data)
export const removeCartItem = (id) => del(`/cart/remove/${id}`)
