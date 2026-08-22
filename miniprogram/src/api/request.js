import { BASE_URL } from '../config'

/**
 * 请求封装（小程序端，顾客单一身份）
 *
 * 对比 Web 前端的 request.ts（axios + localStorage + ElMessage），
 * 小程序环境替换为 uni.request + uni Storage + uni.showToast。
 * 后端统一返回 { code, msg, data, timestamp }，code 200 为成功。
 */

// 读取登录 token（顾客端登录信息存于 uni Storage 的 'user' 字段）
function getToken() {
  const user = uni.getStorageSync('user')
  return (user && user.token) || ''
}

function request(options) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        Authorization: 'Bearer ' + getToken(),
        'Content-Type': 'application/json'
      },
      success: (res) => {
        const result = res.data
        if (!result || typeof result.code === 'undefined') {
          uni.showToast({ title: '服务响应异常', icon: 'none' })
          return reject(new Error('invalid response'))
        }
        if (result.code === 200) {
          resolve(result.data)
        } else if (result.code === 401) {
          // 登录接口自身的 401 = 用户名或密码错误，不是 token 失效
          if (options.url.indexOf('/login') !== -1) {
            uni.showToast({ title: result.msg || '用户名或密码错误', icon: 'none' })
            reject(result)
            return
          }
          // 其余 401 = token 失效：清除本地登录态并跳登录页
          uni.removeStorageSync('user')
          uni.showToast({ title: '请先登录', icon: 'none' })
          setTimeout(() => uni.navigateTo({ url: '/pages/login/login' }), 500)
          reject(result)
        } else {
          uni.showToast({ title: result.msg || '请求失败', icon: 'none' })
          reject(result)
        }
      },
      fail: (err) => {
        uni.showToast({ title: '网络错误，请确认后端已启动', icon: 'none' })
        reject(err)
      }
    })
  })
}

export const get = (url, params) => request({ url, method: 'GET', data: params })
export const post = (url, data) => request({ url, method: 'POST', data })
export const put = (url, data) => request({ url, method: 'PUT', data })
export const del = (url, data) => request({ url, method: 'DELETE', data })

export default request
