import axios from 'axios'
import { ElMessage } from 'element-plus'

/**
 * axios 实例封装（三端共用）
 *
 * <p>合并后顾客端 / 商家端 / 管理员共用同一 axios 实例，
 * 请求拦截器依据当前路由路径分发对应角色的 Token：
 * - `/seller/*` → 读取 sellerToken（商家）
 * - `/admin/*`  → 读取 adminToken（管理员）
 * - 其它路径    → 读取 user 存储中的 token（顾客）</p>
 */
const request = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 根据当前路径解析应携带的 Token
function getTokenByPath(): string {
  const path = window.location.pathname
  // 商家端路由前缀
  if (path.startsWith('/seller')) {
    return localStorage.getItem('sellerToken') || ''
  }
  // 管理员端路由前缀
  if (path.startsWith('/admin')) {
    return localStorage.getItem('adminToken') || ''
  }
  // 顾客端：登录信息整体存放在 localStorage['user'] = { token, user }
  const userStr = localStorage.getItem('user')
  if (userStr) {
    try {
      const user = JSON.parse(userStr)
      return user.token || ''
    } catch (e) {
      /* 解析失败时按未登录处理 */
    }
  }
  return ''
}

// 登录态失效：清除对应端的登录态，统一跳回商城登录页
// 商城登录页会按用户名识别角色（普通用户/商家/管理员），登录后自动分流，无需再跳各端独立登录页
function clearAuthByPath(path: string) {
  if (path.startsWith('/seller')) {
    localStorage.removeItem('sellerUser')
    localStorage.removeItem('sellerToken')
  } else if (path.startsWith('/admin')) {
    localStorage.removeItem('adminUser')
    localStorage.removeItem('adminToken')
  } else {
    localStorage.removeItem('user')
  }
  if (path !== '/auth/login') {
    window.location.href = '/auth/login'
  }
}

// 请求拦截：按路径附加对应角色的 Authorization
request.interceptors.request.use(config => {
  const token = getTokenByPath()
  if (token) {
    config.headers.Authorization = token
  }
  return config
})

// 响应拦截：统一处理业务码与网络异常
request.interceptors.response.use(
  response => {
    const res = response.data
    if (res.code === 401) {
      // 登录失效：清除对应端登录态并跳回各自登录页
      clearAuthByPath(window.location.pathname)
      return Promise.reject(new Error(res.msg))
    }
    if (res.code === 403) {
      // 无权限访问
      ElMessage.error(res.msg || '无权限访问')
      return Promise.reject(new Error(res.msg))
    }
    if (res.code === 501) {
      ElMessage.warning(res.msg || '功能开发中')
    }
    return res
  },
  error => {
    // 后端未认证/无权限时可能返回空响应体的 401/403（Spring Security 默认行为），
    // 此时拿不到业务消息，统一视为登录态失效：清除本地登录信息并跳回登录页。
    const status = error.response?.status
    if (status === 401 || status === 403) {
      const path = window.location.pathname
      clearAuthByPath(path)
      ElMessage.error(error.response?.data?.msg || '登录已过期，请重新登录')
      return Promise.reject(error)
    }
    ElMessage.error(error.response?.data?.msg || error.message || '网络错误')
    return Promise.reject(error)
  }
)

export default request