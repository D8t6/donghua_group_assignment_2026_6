import type { Result } from '@/types'

const BASE_URL = '/api'

// Token 路由：seller 路径 → sellerToken, admin 路径 → adminToken, 其它 → user token
function getToken(url: string): string {
  if (url.includes('/seller/')) {
    return uni.getStorageSync('sellerToken') || ''
  }
  if (url.includes('/admin/')) {
    return uni.getStorageSync('adminToken') || ''
  }
  return uni.getStorageSync('token') || ''
}

interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  header?: Record<string, string>
  loading?: boolean
  showError?: boolean
}

export function request<T = any>(options: RequestOptions): Promise<T> {
  const { url, method = 'GET', data, header = {}, loading = true, showError = true } = options

  if (loading) {
    uni.showLoading({ title: '加载中...', mask: true })
  }

  return new Promise<T>((resolve, reject) => {
    const token = getToken(url)
    
    uni.request({
      url: `${BASE_URL}${url}`,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...header,
      },
      success: (res) => {
        if (loading) uni.hideLoading()
        
        const statusCode = res.statusCode
        const responseData = res.data as Result<T>

        if (statusCode >= 200 && statusCode < 300) {
          if (responseData.code === 200 || responseData.code === 0) {
            resolve(responseData.data)
          } else if (responseData.code === 401) {
            // 仅 401 才清除登录态并跳转登录页
            uni.removeStorageSync('token')
            uni.removeStorageSync('sellerToken')
            uni.removeStorageSync('adminToken')
            uni.reLaunch({ url: '/pages/login/login' })
            reject(new Error('登录已过期'))
          } else if (responseData.code === 404) {
            // 404 为业务错误（商品不存在/已下架），仅 toast 提示，不跳转登录
            if (showError) {
              uni.showToast({ title: responseData.msg || '商品不存在', icon: 'none' })
            }
            reject(new Error(responseData.msg || '商品不存在'))
          } else {
            if (showError) {
              uni.showToast({ title: responseData.msg || '请求失败', icon: 'none' })
            }
            reject(new Error(responseData.msg))
          }
        } else {
          // HTTP 非 2xx 响应：清除登录态并跳转登录页
          uni.removeStorageSync('token')
          uni.removeStorageSync('sellerToken')
          uni.removeStorageSync('adminToken')
          uni.reLaunch({ url: '/pages/login/login' })
          if (showError) {
            uni.showToast({ title: `请求失败(${statusCode})`, icon: 'none' })
          }
          reject(new Error(`HTTP ${statusCode}`))
        }
      },
      fail: (err) => {
        if (loading) uni.hideLoading()
        if (showError) {
          uni.showToast({ title: '网络异常', icon: 'none' })
        }
        reject(err)
      },
    })
  })
}

export const http = {
  get: <T = any>(url: string, data?: any, options?: Partial<RequestOptions>) =>
    request<T>({ url, method: 'GET', data, ...options }),
  
  post: <T = any>(url: string, data?: any, options?: Partial<RequestOptions>) =>
    request<T>({ url, method: 'POST', data, ...options }),
  
  put: <T = any>(url: string, data?: any, options?: Partial<RequestOptions>) =>
    request<T>({ url, method: 'PUT', data, ...options }),
  
  delete: <T = any>(url: string, data?: any, options?: Partial<RequestOptions>) =>
    request<T>({ url, method: 'DELETE', data, ...options }),
}
