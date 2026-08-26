import axios from 'axios'
import { ElMessage } from 'element-plus'

/**
 * axios 实例封装
 *
 * <p>自动附加商家 Token；统一处理 401/403/业务错误提示。</p>
 */
const request = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 请求拦截：附加 Authorization
request.interceptors.request.use(config => {
  const token = localStorage.getItem('sellerToken')
  if (token) {
    config.headers.Authorization = token
  }
  return config
})

// 响应拦截：统一处理业务码
request.interceptors.response.use(
  response => {
    const res = response.data
    if (res.code === 401) {
      localStorage.removeItem('sellerUser')
      localStorage.removeItem('sellerToken')
      window.location.href = '/seller/login'
      return Promise.reject(new Error(res.msg))
    }
    if (res.code === 403) {
      ElMessage.error(res.msg || '无权限访问')
      return Promise.reject(new Error(res.msg))
    }
    if (res.code !== 200) {
      ElMessage.error(res.msg || '请求失败')
      return Promise.reject(new Error(res.msg))
    }
    return res
  },
  error => {
    // 后端未认证/无权限时可能返回空响应体的 401/403（Spring Security 默认行为），
    // 此时拿不到业务消息。统一视为登录态失效：清除本地登录信息并跳回登录页。
    const status = error.response?.status
    if (status === 401 || status === 403) {
      localStorage.removeItem('sellerUser')
      localStorage.removeItem('sellerToken')
      if (window.location.pathname !== '/seller/login') {
        window.location.href = '/seller/login'
      }
      ElMessage.error(error.response?.data?.msg || '登录已过期，请重新登录')
      return Promise.reject(error)
    }
    ElMessage.error(error.response?.data?.msg || error.message || '网络错误')
    return Promise.reject(error)
  }
)

export default request