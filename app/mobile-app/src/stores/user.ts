import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as loginAPI, getProfile, updateProfile as updateProfileAPI } from '@/services/user'
import type { User } from '@/types'

export const useUserStore = defineStore('user', () => {
  // State
  const token = ref(uni.getStorageSync('token') || '')
  const userInfo = ref<User | null>(null)
  
  // Getters
  const isLoggedIn = computed(() => !!token.value)
  const isAdmin = computed(() => userInfo.value?.role === 'admin')
  const isSeller = computed(() => userInfo.value?.role === 'seller')
  const userId = computed(() => userInfo.value?.id)
  const nickname = computed(() => userInfo.value?.nickname || userInfo.value?.username || '未登录')
  const avatar = computed(() => userInfo.value?.avatar || '/static/images/avatar-default.png')
  /** 账户余额（元） */
  const balance = computed(() => userInfo.value?.balance ?? 0)
  
  // Actions
  async function login(username: string, password: string, role?: 'user' | 'seller' | 'admin') {
    const res = await loginAPI({ username, password, role })
    token.value = res.token
    userInfo.value = res.user
    
    // 按角色分发 Token
    uni.setStorageSync('token', res.token)
    if (res.user.role === 'seller') {
      uni.setStorageSync('sellerToken', res.token)
      uni.setStorageSync('sellerInfo', JSON.stringify(res.user))
    } else if (res.user.role === 'admin') {
      uni.setStorageSync('adminToken', res.token)
      uni.setStorageSync('adminInfo', JSON.stringify(res.user))
    }
    uni.setStorageSync('userInfo', JSON.stringify(res.user))
    
    return res.user
  }
  
  async function fetchUserInfo() {
    if (!token.value) return
    try {
      const res = await getProfile()
      userInfo.value = res
      uni.setStorageSync('userInfo', JSON.stringify(res))
    } catch (e) {
      console.error('获取用户信息失败', e)
    }
  }
  
  function initFromStorage() {
    const storedToken = uni.getStorageSync('token')
    const storedUser = uni.getStorageSync('userInfo')
    if (storedToken) {
      token.value = storedToken
    }
    if (storedUser) {
      try {
        userInfo.value = JSON.parse(storedUser)
      } catch (e) {
        userInfo.value = null
      }
    }
  }
  
  function logout() {
    token.value = ''
    userInfo.value = null
    uni.removeStorageSync('token')
    uni.removeStorageSync('userInfo')
    uni.removeStorageSync('sellerToken')
    uni.removeStorageSync('sellerInfo')
    uni.removeStorageSync('adminToken')
    uni.removeStorageSync('adminInfo')
    uni.reLaunch({ url: '/pages/login/login' })
  }
  
  function syncRoleAuth() {
    if (userInfo.value?.role === 'seller') {
      uni.setStorageSync('sellerToken', token.value)
    } else if (userInfo.value?.role === 'admin') {
      uni.setStorageSync('adminToken', token.value)
    }
  }
  
  /** 更新用户资料 */
  async function updateProfile(data: { nickname?: string; phone?: string; avatar?: string }) {
    const res = await updateProfileAPI(data)
    userInfo.value = res
    uni.setStorageSync('userInfo', JSON.stringify(res))
    return res
  }
  
  return {
    token,
    userInfo,
    isLoggedIn,
    isAdmin,
    isSeller,
    userId,
    nickname,
    avatar,
    balance,
    login,
    fetchUserInfo,
    initFromStorage,
    logout,
    syncRoleAuth,
    updateProfile,
  }
})
