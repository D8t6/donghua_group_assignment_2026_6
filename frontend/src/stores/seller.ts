import { defineStore } from 'pinia'
import { ref } from 'vue'

/**
 * 商家登录状态 store
 *
 * <p>与路由守卫配合：登录成功后写入 localStorage，退出时清理。
 * 商家登录信息拆分存储为 sellerUser（用户对象）与 sellerToken（JWT），
 * 供 request.ts 依据路径 `/seller/*` 读取。</p>
 */
export const useSellerStore = defineStore('seller', () => {
  const user = ref<any>(null)
  const token = ref('')

  // 初始化：从 localStorage 恢复
  const stored = localStorage.getItem('sellerUser')
  if (stored) {
    try { user.value = JSON.parse(stored) } catch (_) { /* 忽略 */ }
  }
  token.value = localStorage.getItem('sellerToken') || ''

  function setAuth(u: any, t: string) {
    user.value = u
    token.value = t
    localStorage.setItem('sellerUser', JSON.stringify(u))
    localStorage.setItem('sellerToken', t)
  }

  function logout() {
    user.value = null
    token.value = ''
    localStorage.removeItem('sellerUser')
    localStorage.removeItem('sellerToken')
  }

  return { user, token, setAuth, logout }
})