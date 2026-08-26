import { get } from './request'

// 收货地址接口（URL 与 Web 前端 src/api/address.ts 一致）
export const getAddressList = () => get('/address/list')
