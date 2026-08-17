import request from './request'

export function getAddressList(): Promise<any> {
  return request.get('/address/list')
}
