<template>
  <view class="cart-page">
    <!-- 标题 -->
    <view class="header">
      <text class="title">购物车</text>
      <text class="edit-btn" @tap="toggleEdit">{{ isEditing ? '完成' : '编辑' }}</text>
    </view>

    <!-- 购物车列表 -->
    <scroll-view scroll-y class="cart-scroll">
      <view v-if="cartStore.items.length === 0" class="empty">
        <MyEmpty text="购物车是空的" :show-action="true" action-text="去逛逛" @action="goHome" />
      </view>
      <view v-else>
        <CartItem 
          v-for="item in cartStore.items" 
          :key="item.id" 
          :item="item"
          :editing="isEditing"
          @toggle-select="cartStore.toggleSelect(item.id)"
          @increase="cartStore.updateQuantity(item.id, item.quantity + 1)"
          @decrease="cartStore.updateQuantity(item.id, item.quantity - 1)"
          @delete="handleDelete(item.id)"
        />
      </view>
    </scroll-view>

    <!-- 底部结算栏（正常模式） -->
    <view class="bottom-bar" v-if="cartStore.items.length > 0 && !isEditing">
      <view class="select-all" @tap="cartStore.toggleSelectAll()">
        <view class="checkbox" :class="{ checked: cartStore.isAllSelected }">
          <text v-if="cartStore.isAllSelected" class="check-icon">✓</text>
        </view>
        <text class="select-text">全选</text>
      </view>
      <view class="total-section">
        <text class="total-label">合计：</text>
        <MyPrice :price="cartStore.totalPrice" />
      </view>
      <view class="checkout-btn" :class="{ disabled: cartStore.selectedCount === 0 }" @tap="handleCheckout">
        <text>结算({{ cartStore.selectedCount }})</text>
      </view>
    </view>

    <!-- 底部删除栏（编辑模式） -->
    <view class="bottom-bar" v-if="cartStore.items.length > 0 && isEditing">
      <view class="select-all" @tap="cartStore.toggleSelectAll()">
        <view class="checkbox" :class="{ checked: cartStore.isAllSelected }">
          <text v-if="cartStore.isAllSelected" class="check-icon">✓</text>
        </view>
        <text class="select-text">全选</text>
      </view>
      <view class="delete-btn-edit" @tap="handleBatchDelete">
        <text>删除</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onPullDownRefresh } from '@dcloudio/uni-app'
import MyEmpty from '@/components/base/MyEmpty.vue'
import MyPrice from '@/components/base/MyPrice.vue'
import CartItem from '@/components/business/CartItem.vue'
import { useCart } from '@/composables/useCart'

const { cartStore, fetchCart, removeItem } = useCart()

// 编辑模式状态
const isEditing = ref(false)

onMounted(() => {
  fetchCart()
})

// 下拉刷新：重新加载购物车数据
onPullDownRefresh(async () => {
  try {
    await Promise.resolve(fetchCart())
  } catch (e) {
    console.error('刷新失败', e)
  } finally {
    uni.stopPullDownRefresh()
  }
})

function toggleEdit() {
  isEditing.value = !isEditing.value
}

/** 编辑模式下批量删除已选商品 */
function handleBatchDelete() {
  const selected = cartStore.selectedItems
  if (selected.length === 0) {
    uni.showToast({ title: '请选择要删除的商品', icon: 'none' })
    return
  }
  uni.showModal({
    title: '提示',
    content: `确定删除选中的 ${selected.length} 件商品吗？`,
    success: (res) => {
      if (res.confirm) {
        selected.forEach(item => removeItem(item.id))
        isEditing.value = false
      }
    },
  })
}

function handleDelete(itemId: number) {
  removeItem(itemId)
}

function handleCheckout() {
  if (cartStore.selectedCount === 0) {
    uni.showToast({ title: '请选择商品', icon: 'none' })
    return
  }
  uni.navigateTo({ url: '/pagesB/order/confirm' })
}

function goHome() {
  uni.switchTab({ url: '/pages/home/home' })
}
</script>

<style lang="scss" scoped>
.cart-page {
  min-height: 100vh;
  background: #F5F5F5;
  padding-bottom: 120rpx;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 32rpx;
  background: #FFFFFF;
}

.title {
  font-size: 36rpx;
  font-weight: 700;
  color: #222222;
}

.edit-btn {
  font-size: 28rpx;
  color: #666666;
}

.cart-scroll {
  height: calc(100vh - 200rpx);
}

.empty {
  padding: 120rpx 0;
}

.bottom-bar {
  position: fixed;
  bottom: 110rpx;
  left: 0;
  right: 0;
  height: 100rpx;
  background: #FFFFFF;
  display: flex;
  align-items: center;
  padding: 0 32rpx;
  border-top: 1rpx solid #F5F5F5;
  z-index: 100;
}

.select-all {
  display: flex;
  align-items: center;
}

.checkbox {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  border: 2rpx solid #DDDDDD;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &.checked {
    background: #E1251B;
    border-color: #E1251B;
  }
}

.check-icon {
  font-size: 24rpx;
  color: #FFFFFF;
}

.select-text {
  font-size: 28rpx;
  color: #666666;
  margin-left: 12rpx;
}

.total-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.total-label {
  font-size: 28rpx;
  color: #222222;
}

.checkout-btn {
  margin-left: 24rpx;
  padding: 16rpx 48rpx;
  background: #E1251B;
  border-radius: 999rpx;
  font-size: 28rpx;
  color: #FFFFFF;
  
  &.disabled {
    opacity: 0.6;
  }
}

.delete-btn-edit {
  margin-left: auto;
  padding: 16rpx 64rpx;
  background: #E1251B;
  border-radius: 999rpx;
  font-size: 28rpx;
  color: #FFFFFF;
}
</style>
