/**
 * 获取本地存储
 */
export function getStorage<T = any>(key: string, defaultValue?: T): T | undefined {
  try {
    const value = uni.getStorageSync(key)
    if (value === '' || value === null || value === undefined) {
      return defaultValue
    }
    return value as T
  } catch (e) {
    console.error(`getStorage error: ${key}`, e)
    return defaultValue
  }
}

/**
 * 设置本地存储
 */
export function setStorage(key: string, value: any): void {
  try {
    uni.setStorageSync(key, value)
  } catch (e) {
    console.error(`setStorage error: ${key}`, e)
  }
}

/**
 * 移除本地存储
 */
export function removeStorage(key: string): void {
  try {
    uni.removeStorageSync(key)
  } catch (e) {
    console.error(`removeStorage error: ${key}`, e)
  }
}

/**
 * 清空所有存储
 */
export function clearStorage(): void {
  try {
    uni.clearStorageSync()
  } catch (e) {
    console.error('clearStorage error', e)
  }
}

// Storage Keys 常量
export const STORAGE_KEYS = {
  TOKEN: 'token',
  SELLER_TOKEN: 'sellerToken',
  ADMIN_TOKEN: 'adminToken',
  USER_INFO: 'userInfo',
  SELLER_INFO: 'sellerInfo',
  ADMIN_INFO: 'adminInfo',
  CART_ITEMS: 'cartItems',
  SEARCH_HISTORY: 'searchHistory',
  THEME: 'theme',
} as const
