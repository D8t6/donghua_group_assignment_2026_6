import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  getCartList,
  addToCart as apiAddToCart,
  removeCartItem as apiRemoveItem,
  updateCartItem as apiUpdateItem,
  toggleCartItemSelect as apiToggleSelect,
  clearCart as apiClearCart
} from '@/api/cart'

export const useCartStore = defineStore('cart', () => {
  const items = ref<any[]>([])

  const selectedItems = computed(() => items.value.filter(i => i.selected))
  const totalCount = computed(() => items.value.reduce((s, i) => s + i.quantity, 0))
  const selectedCount = computed(() => selectedItems.value.reduce((s, i) => s + i.quantity, 0))
  const totalPrice = computed(() =>
    selectedItems.value.reduce((s, i) => s + i.price * i.quantity, 0)
  )

  /** 从后端获取购物车列表 */
  async function fetchCart() {
    const res = await getCartList()
    if (res.code === 200) {
      items.value = (res.data || []).map((i: any) => ({
        ...i,
        selected: i.selected ?? true
      }))
    }
  }

  /** 添加商品到购物车 */
  async function addItem(params: { productId: number; skuId: number; quantity?: number }) {
    const res = await apiAddToCart(params)
    if (res.code === 200) {
      await fetchCart()
      return true
    }
    return false
  }

  /** 删除购物车商品 */
  async function removeItem(id: number) {
    const res = await apiRemoveItem(id)
    if (res.code === 200) {
      await fetchCart()
      return true
    }
    return false
  }

  /** 更新购物车商品数量 */
  async function updateQuantity(id: number, quantity: number) {
    const res = await apiUpdateItem(id, { quantity })
    if (res.code === 200) {
      const item = items.value.find(i => i.id === id)
      if (item) item.quantity = quantity
      return true
    }
    return false
  }

  /** 切换单个商品勾选状态 */
  async function toggleSelect(id: number) {
    const item = items.value.find(i => i.id === id)
    if (!item) return false
    const newSelected = !item.selected
    const res = await apiToggleSelect(id, { selected: newSelected })
    if (res.code === 200) {
      item.selected = newSelected
      return true
    }
    return false
  }

  /** 全选/取消全选 */
  async function toggleAll(val: boolean) {
    const tasks = items.value.map(item =>
      apiToggleSelect(item.id, { selected: val })
    )
    await Promise.allSettled(tasks)
    items.value.forEach(i => { i.selected = val })
  }

  /** 清空购物车 */
  async function clearCart() {
    const res = await apiClearCart()
    if (res.code === 200) {
      items.value = []
      return true
    }
    return false
  }

  return {
    items, selectedItems, totalCount, selectedCount, totalPrice,
    fetchCart, addItem, removeItem, updateQuantity, toggleSelect, toggleAll, clearCart
  }
})
