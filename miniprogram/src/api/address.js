import { get, post, put, del } from './request'

// 收货地址接口（URL 与 Web 前端 src/api/address.ts 一致）
export const getAddressList = () => get('/address/list')
export const addAddress = (data) => post('/address/add', data)
export const updateAddress = (id, data) => put(`/address/${id}`, data)
export const deleteAddress = (id) => del(`/address/${id}`)
export const setDefaultAddress = (id) => put(`/address/${id}/default`, {})
