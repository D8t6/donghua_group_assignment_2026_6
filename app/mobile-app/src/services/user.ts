import { http } from './request'
import type { User, LoginRequest, LoginResponse } from '@/types'

export function login(data: LoginRequest) {
  return http.post<LoginResponse>('/user/login', data)
}

export function getProfile() {
  return http.get<User>('/user/profile')
}

export function register(data: { username: string; password: string; nickname?: string }) {
  return http.post('/user/register', data)
}

/** 更新用户资料 */
export function updateProfile(data: { nickname?: string; phone?: string; avatar?: string }) {
  return http.post<User>('/user/profile', data)
}
