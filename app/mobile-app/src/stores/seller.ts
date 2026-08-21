import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'

export const useSellerStore = defineStore('seller', () => {
  // State
  const token = ref(uni.getStorageSync('sellerToken') || '')
  const userInfo = ref<User | null>(null)
  
  // Getters
  const isLoggedIn = computed(() => !!token.value)
  
  // Actions
  function setAuth(user: User, authToken: string) {
    token.value = authToken
    userInfo.value = user
    uni.setStorageSync('sellerToken', authToken)
    uni.setStorageSync('sellerInfo', JSON.stringify(user))
  }
  
  function initFromStorage() {
    const storedToken = uni.getStorageSync('sellerToken')
    const storedUser = uni.getStorageSync('sellerInfo')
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
    uni.removeStorageSync('sellerToken')
    uni.removeStorageSync('sellerInfo')
    uni.reLaunch({ url: '/pages/login/login' })
  }
  
  return {
    token,
    userInfo,
    isLoggedIn,
    setAuth,
    initFromStorage,
    logout,
  }
})
