import request from './request'

export function login(data: { username: string; password: string }): Promise<any> {
  return request.post('/user/login', data)
}

export function getProfile(): Promise<any> {
  return request.get('/user/profile')
}
