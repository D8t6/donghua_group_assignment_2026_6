import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { adminLogin as adminLoginAPI } from '@/services/admin'
import type { User } from '@/types'

export const useAdminStore = defineStore('admin', () => {
  // State
  const token = ref(uni.getStorageSync('adminToken') || '')
  const userInfo = ref<User | null>(null)
  
  // Getters
  const isLoggedIn = computed(() => !!token.value)
  
  // Actions
  async function login(username: string, password: string) {
    const res = await adminLoginAPI({ username, password })
    token.value = res.token
    userInfo.value = res.user
    uni.setStorageSync('adminToken', res.token)
    uni.setStorageSync('adminInfo', JSON.stringify(res.user))
    return res.user
  }
  
  function initFromStorage() {
    const storedToken = uni.getStorageSync('adminToken')
    const storedUser = uni.getStorageSync('adminInfo')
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
    uni.removeStorageSync('adminToken')
    uni.removeStorageSync('adminInfo')
    uni.reLaunch({ url: '/pages/login/login' })
  }
  
  return {
    token,
    userInfo,
    isLoggedIn,
    login,
    initFromStorage,
    logout,
  }
})
