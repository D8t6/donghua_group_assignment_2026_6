import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItem } from '@/types'

export const useCartStore = defineStore('cart', () => {
  // State
  const items = ref<CartItem[]>([])
  /** 立即购买的单品（独立于购物车，仅用于直接购买流程） */
  const buyNowItem = ref<CartItem | null>(null)
  
  // Getters
  const selectedItems = computed(() => items.value.filter(i => i.selected))
  const totalCount = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
  const selectedCount = computed(() => selectedItems.value.reduce((sum, i) => sum + i.quantity, 0))
  const totalPrice = computed(() => selectedItems.value.reduce((sum, i) => sum + i.price * i.quantity, 0))
  const isAllSelected = computed(() => items.value.length > 0 && items.value.every(i => i.selected))
  
  // Actions
  function setItems(data: CartItem[]) {
    items.value = data.map(item => ({ ...item, selected: true }))
    saveToStorage()
  }
  
  function addToCart(item: CartItem) {
    const existing = items.value.find(i => i.skuId === item.skuId)
    if (existing) {
      existing.quantity += item.quantity
    } else {
      items.value.push({ ...item, selected: true })
    }
    saveToStorage()
  }
  
  function removeFromCart(itemId: number) {
    items.value = items.value.filter(i => i.id !== itemId)
    saveToStorage()
  }
  
  function updateQuantity(itemId: number, quantity: number) {
    const item = items.value.find(i => i.id === itemId)
    if (item) {
      item.quantity = quantity
      saveToStorage()
    }
  }
  
  function toggleSelect(itemId: number) {
    const item = items.value.find(i => i.id === itemId)
    if (item) {
      item.selected = !item.selected
      saveToStorage()
    }
  }
  
  function toggleSelectAll() {
    const newState = !isAllSelected.value
    items.value.forEach(i => i.selected = newState)
    saveToStorage()
  }
  
  /** 清除已选中的商品 */
  function clearSelected() {
    items.value = items.value.filter(item => !item.selected)
    saveToStorage()
  }

  function clearCart() {
    items.value = []
    saveToStorage()
  }
  
  /** 设置立即购买商品（独立于购物车） */
  function setBuyNow(item: CartItem) {
    buyNowItem.value = { ...item }
  }
  
  /** 清除立即购买商品 */
  function clearBuyNow() {
    buyNowItem.value = null
  }
  
  function saveToStorage() {
    uni.setStorageSync('cartItems', JSON.stringify(items.value))
  }
  
  function initFromStorage() {
    const stored = uni.getStorageSync('cartItems')
    if (stored) {
      try {
        items.value = JSON.parse(stored)
      } catch (e) {
        items.value = []
      }
    }
  }
  
  return {
    items,
    buyNowItem,
    selectedItems,
    totalCount,
    selectedCount,
    totalPrice,
    isAllSelected,
    setItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleSelect,
    toggleSelectAll,
    clearSelected,
    clearCart,
    setBuyNow,
    clearBuyNow,
    initFromStorage,
  }
})
