import { http } from './request'
import type { Address } from '@/types'

export function getAddressList() {
  return http.get<Address[]>('/address/list')
}

export function addAddress(data: any) {
  return http.post('/address/add', data)
}

export function updateAddress(data: any) {
  return http.post('/address/update', data)
}

export function deleteAddress(id: number) {
  return http.post(`/address/delete/${id}`)
}
