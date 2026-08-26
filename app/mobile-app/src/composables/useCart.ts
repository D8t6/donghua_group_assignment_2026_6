import { useCartStore } from '@/stores/cart'
import { getCartList, addToCart as addCartApi, removeFromCart as removeFromCartApi, updateCartItem } from '@/services/cart'
import type { CartItem } from '@/types'

export function useCart() {
  const cartStore = useCartStore()
  
  async function fetchCart() {
    try {
      const items = await getCartList()
      cartStore.setItems(items)
    } catch (e) {
      console.error('获取购物车失败', e)
    }
  }
  
  function addCart(product: CartItem) {
    cartStore.addToCart(product)
    // fire and forget: 同步到服务端，不阻塞本地操作
    addCartApi({
      productId: product.productId,
      skuId: product.skuId,
      productName: product.productName,
      spec: product.spec,
      price: product.price,
      quantity: product.quantity,
      image: product.image,
    }).catch(() => {})
    uni.showToast({ title: '已加入购物车', icon: 'success' })
  }
  
  function removeItem(itemId: number) {
    uni.showModal({
      title: '提示',
      content: '确定删除该商品吗？',
      success: (res) => {
        if (res.confirm) {
          cartStore.removeFromCart(itemId)
          // fire and forget: 同步到服务端
          removeFromCartApi([itemId]).catch(() => {})
        }
      },
    })
  }
  
  function updateQty(itemId: number, qty: number) {
    if (qty < 1) return
    cartStore.updateQuantity(itemId, qty)
    // fire and forget: 同步到服务端
    updateCartItem({ id: itemId, quantity: qty }).catch(() => {})
  }
  
  function toggleSelect(itemId: number) {
    cartStore.toggleSelect(itemId)
  }
  
  function toggleSelectAll() {
    cartStore.toggleSelectAll()
  }
  
  function clearCart() {
    cartStore.clearCart()
  }
  
  return {
    cartStore,
    fetchCart,
    addCart,
    removeItem,
    updateQty,
    toggleSelect,
    toggleSelectAll,
    clearCart,
  }
}
