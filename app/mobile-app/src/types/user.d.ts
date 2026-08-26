/** 用户角色 */
export type UserRole = 'user' | 'admin' | 'seller'

/** 用户实体 */
export interface User {
  id: number
  username: string
  nickname?: string
  phone?: string
  avatar?: string
  role: UserRole
  shopName?: string
  createTime?: string
  /** 账户余额（元），仅 mock 使用 */
  balance?: number
}

/** 登录请求 */
export interface LoginRequest {
  username: string
  password: string
  /** 指定登录角色，用于三端统一登录页切换身份 */
  role?: UserRole
}

/** 登录响应 */
export interface LoginResponse {
  token: string
  user: User
}
