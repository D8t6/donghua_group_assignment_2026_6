<template>
  <view class="cart-page">
    <!-- 未登录 -->
    <view v-if="!isLogin" class="empty">
      <text class="empty-icon">🔒</text>
      <text class="empty-title">请先登录</text>
      <text class="empty-desc">登录后可查看购物车</text>
      <button class="empty-btn" @click="goLogin">去登录</button>
    </view>

    <!-- 已登录，加载中 -->
    <view v-else-if="loading" class="empty">
      <text class="empty-title">加载中...</text>
    </view>

    <!-- 空购物车 -->
    <view v-else-if="!list.length" class="empty">
      <text class="empty-icon">🛒</text>
      <text class="empty-title">购物车是空的</text>
      <text class="empty-desc">去挑点好东西吧</text>
      <button class="empty-btn" @click="goHome">去逛逛</button>
    </view>

    <!-- 购物车列表 -->
    <template v-else>
      <scroll-view scroll-y class="cart-list">
        <view class="cart-item" v-for="item in list" :key="item.id">
          <view class="check" @click="toggle(item)">
            <view class="check-icon" :class="{ on: item.selected }">
              <text v-if="item.selected">✓</text>
            </view>
          </view>
          <image class="item-img" :src="img(item.image)" mode="aspectFill" @click="goDetail(item)" />
          <view class="item-info">
            <view class="item-name-row">
              <text class="item-name ellipsis-2">{{ item.productName }}</text>
              <text class="item-del" @click="remove(item)">✕</text>
            </view>
            <text class="item-spec" v-if="item.spec">{{ item.spec }}</text>
            <view class="item-bottom">
              <view class="price-box">
                <text class="price-symbol">¥</text>
                <text class="price">{{ formatPrice(item.price) }}</text>
              </view>
              <view class="qty">
                <view class="qty-btn" :class="{ disabled: item.quantity <= 1 }" @click="changeQty(item, -1)">-</view>
                <text class="qty-num">{{ item.quantity }}</text>
                <view class="qty-btn" @click="changeQty(item, 1)">+</view>
              </view>
            </view>
          </view>
        </view>
      </scroll-view>

      <!-- 底部结算栏 -->
      <view class="settle-bar">
        <view class="all-check" @click="toggleAll">
          <view class="check-icon" :class="{ on: allSelected }">
            <text v-if="allSelected">✓</text>
          </view>
          <text class="all-text">全选</text>
        </view>
        <view class="settle-info">
          <text class="settle-label">合计：</text>
          <view class="price-box">
            <text class="price-symbol">¥</text>
            <text class="settle-price">{{ formatPrice(totalPrice) }}</text>
          </view>
        </view>
        <button class="settle-btn" @click="checkout">去结算({{ selectedCount }})</button>
      </view>
    </template>
  </view>
</template>

<script>
import { getCartList, updateCartItem, toggleCartItemSelect, removeCartItem } from '../../api/cart'
import { resolveImage } from '../../config'
import { formatPrice } from '../../utils/format'

export default {
  data() {
    return {
      list: [],
      loading: false,
      isLogin: false
    }
  },
  computed: {
    allSelected() {
      return this.list.length > 0 && this.list.every(i => i.selected)
    },
    totalPrice() {
      return this.list.filter(i => i.selected).reduce((sum, i) => sum + i.price * i.quantity, 0)
    },
    selectedCount() {
      return this.list.filter(i => i.selected).reduce((sum, i) => sum + i.quantity, 0)
    }
  },
  onShow() {
    const user = uni.getStorageSync('user')
    this.isLogin = !!(user && user.token)
    if (this.isLogin) {
      this.load()
    } else {
      this.list = []
    }
  },
  methods: {
    formatPrice,
    img(path) {
      return resolveImage(path)
    },
    async load() {
      this.loading = true
      try {
        this.list = (await getCartList()) || []
      } catch (e) {
        this.list = []
      } finally {
        this.loading = false
      }
    },
    goLogin() {
      uni.navigateTo({ url: '/pages/login/login' })
    },
    goHome() {
      uni.switchTab({ url: '/pages/index/index' })
    },
    goDetail(item) {
      uni.navigateTo({ url: '/pages/product/detail?id=' + item.productId })
    },
    async toggle(item) {
      const target = !item.selected
      item.selected = target // 乐观更新
      try {
        await toggleCartItemSelect(item.id, { selected: target })
      } catch (e) {
        item.selected = !target // 失败回滚
      }
    },
    async toggleAll() {
      const target = !this.allSelected
      const prev = this.list.map(i => i.selected)
      this.list.forEach(i => { i.selected = target })
      try {
        await Promise.all(this.list.map(i => toggleCartItemSelect(i.id, { selected: target })))
      } catch (e) {
        this.list.forEach((i, idx) => { i.selected = prev[idx] }) // 失败回滚
      }
    },
    async changeQty(item, delta) {
      const target = item.quantity + delta
      if (target < 1) return
      const prev = item.quantity
      item.quantity = target // 乐观更新
      try {
        await updateCartItem(item.id, { quantity: target })
      } catch (e) {
        item.quantity = prev // 失败回滚
      }
    },
    remove(item) {
      uni.showModal({
        title: '提示',
        content: '确定删除该商品吗？',
        success: async (res) => {
          if (res.confirm) {
            try {
              await removeCartItem(item.id)
              this.list = this.list.filter(i => i.id !== item.id)
              uni.showToast({ title: '已删除', icon: 'none' })
            } catch (e) {
              // 错误已在 request 层提示
            }
          }
        }
      })
    },
    checkout() {
      if (!this.selectedCount) {
        uni.showToast({ title: '请先勾选商品', icon: 'none' })
        return
      }
      uni.navigateTo({ url: '/pages/order/confirm' })
    }
  }
}
</script>

<style>
.cart-page {
  min-height: 100vh;
  background-color: #f5f5f5;
}
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 200rpx;
}
.empty-icon {
  font-size: 100rpx;
}
.empty-title {
  font-size: 32rpx;
  color: #333333;
  font-weight: 700;
  margin-top: 24rpx;
}
.empty-desc {
  font-size: 24rpx;
  color: #999999;
  margin-top: 12rpx;
}
.empty-btn {
  margin-top: 40rpx;
  width: 240rpx;
  height: 72rpx;
  line-height: 72rpx;
  border-radius: 36rpx;
  background-color: #e1251b;
  color: #ffffff;
  font-size: 28rpx;
}
.empty-btn::after {
  border: none;
}
.cart-list {
  padding-bottom: 140rpx;
}
.cart-item {
  display: flex;
  align-items: center;
  background-color: #ffffff;
  margin: 20rpx;
  padding: 24rpx;
  border-radius: 16rpx;
}
.check {
  margin-right: 20rpx;
}
.check-icon {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  border: 2rpx solid #cccccc;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 26rpx;
}
.check-icon.on {
  background-color: #e1251b;
  border-color: #e1251b;
}
.item-img {
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  background-color: #f0f0f0;
  margin-right: 20rpx;
  flex-shrink: 0;
}
.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.item-name-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.item-name {
  font-size: 28rpx;
  color: #333333;
  line-height: 1.4;
  flex: 1;
  margin-right: 12rpx;
}
.item-del {
  font-size: 28rpx;
  color: #cccccc;
  padding: 0 8rpx;
}
.item-spec {
  font-size: 22rpx;
  color: #999999;
  margin-top: 8rpx;
  background-color: #f5f5f5;
  padding: 4rpx 12rpx;
  border-radius: 6rpx;
  align-self: flex-start;
}
.item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20rpx;
}
.price-box {
  display: flex;
  align-items: baseline;
}
.price {
  font-size: 34rpx;
}
.price-symbol {
  font-size: 24rpx;
}
.qty {
  display: flex;
  align-items: center;
}
.qty-btn {
  width: 52rpx;
  height: 52rpx;
  line-height: 48rpx;
  text-align: center;
  border: 1rpx solid #dddddd;
  border-radius: 6rpx;
  font-size: 32rpx;
  color: #333333;
}
.qty-btn.disabled {
  color: #cccccc;
}
.qty-num {
  min-width: 64rpx;
  text-align: center;
  font-size: 28rpx;
  color: #333333;
}
.settle-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  padding: 16rpx 24rpx;
  box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.06);
}
.all-check {
  display: flex;
  align-items: center;
  margin-right: 20rpx;
}
.all-text {
  font-size: 26rpx;
  color: #333333;
  margin-left: 10rpx;
}
.settle-info {
  flex: 1;
  display: flex;
  align-items: baseline;
  justify-content: flex-end;
  margin-right: 20rpx;
}
.settle-label {
  font-size: 26rpx;
  color: #333333;
}
.settle-price {
  font-size: 36rpx;
}
.settle-btn {
  width: 220rpx;
  height: 72rpx;
  line-height: 72rpx;
  border-radius: 36rpx;
  background-color: #e1251b;
  color: #ffffff;
  font-size: 28rpx;
  margin: 0;
}
.settle-btn::after {
  border: none;
}
</style>
