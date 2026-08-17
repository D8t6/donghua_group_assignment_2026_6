import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as apiLogin } from '@/api/user'

export const useUserStore = defineStore('user', () => {
  const user = ref<any>(null)
  const token = ref('')

  const isLoggedIn = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const isSeller = computed(() => user.value?.role === 'seller')

  function init() {
    const stored = localStorage.getItem('user')
    if (stored) {
      try {
        const data = JSON.parse(stored)
        user.value = data.user
        token.value = data.token
      } catch (e) {}
    }
  }

  // 按角色同步分发 Token 到对应端的 storage，供 request.ts 按路径读取
  function syncRoleAuth(u: any, t: string) {
    if (!u) return
    if (u.role === 'seller') {
      localStorage.setItem('sellerUser', JSON.stringify(u))
      localStorage.setItem('sellerToken', t)
    } else if (u.role === 'admin') {
      localStorage.setItem('adminUser', JSON.stringify(u))
      localStorage.setItem('adminToken', t)
    }
  }

  async function login(username: string, password: string) {
    try {
      const res = await apiLogin({ username, password })
      if (res.code === 200) {
        user.value = res.data.user
        token.value = res.data.token
        localStorage.setItem('user', JSON.stringify(res.data))
        syncRoleAuth(res.data.user, res.data.token)
        return true
      }
    } catch (e) {
      console.error('[UserStore] login error:', e)
    }
    return false
  }

  function logout() {
    user.value = null
    token.value = ''
    localStorage.removeItem('user')
    // 一并清理可能同步过的商家/管理员登录态
    localStorage.removeItem('sellerUser')
    localStorage.removeItem('sellerToken')
    localStorage.removeItem('adminUser')
    localStorage.removeItem('adminToken')
  }

  init()

  return { user, token, isLoggedIn, isAdmin, isSeller, login, logout, init }
})