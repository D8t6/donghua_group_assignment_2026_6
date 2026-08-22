<template>
  <view class="user-page">
    <!-- 顶部用户信息 -->
    <view class="user-header">
      <view class="avatar">👤</view>
      <view class="user-info">
        <text class="nickname">{{ isLogin ? (user.nickname || user.username) : '未登录' }}</text>
        <text class="sub">{{ isLogin ? '欢迎回来' : '登录后可查看订单与售后' }}</text>
      </view>
      <text v-if="!isLogin" class="arrow">›</text>
    </view>

    <!-- 未登录：明确的登录按钮 -->
    <button v-if="!isLogin" class="login-btn" @click="goLogin">立即登录</button>

    <!-- 功能菜单 -->
    <view class="menu card">
      <view class="menu-item" v-for="m in menus" :key="m.key" @click="onMenuClick(m)">
        <text class="menu-icon">{{ m.icon }}</text>
        <text class="menu-text">{{ m.text }}</text>
      </view>
    </view>

    <!-- 退出登录 -->
    <button v-if="isLogin" class="logout-btn" @click="logout">退出登录</button>
  </view>
</template>

<script>
export default {
  data() {
    return {
      user: null,
      menus: [
        { key: 'order', icon: '📦', text: '我的订单' },
        { key: 'refund', icon: '↩️', text: '退款/售后' },
        { key: 'address', icon: '📍', text: '收货地址' },
        { key: 'coupon', icon: '🎫', text: '优惠券' }
      ]
    }
  },
  computed: {
    isLogin() {
      return !!(this.user && this.user.token)
    }
  },
  onShow() {
    this.user = uni.getStorageSync('user')
  },
  methods: {
    goLogin() {
      uni.navigateTo({ url: '/pages/login/login' })
    },
    onMenuClick(m) {
      if (!this.isLogin) {
        uni.showToast({ title: '请先登录', icon: 'none' })
        return
      }
      if (m.key === 'order' || m.key === 'refund') {
        uni.navigateTo({ url: '/pages/order/list' + (m.key === 'refund' ? '?tab=refund' : '') })
      } else if (m.key === 'address') {
        uni.navigateTo({ url: '/pages/address/list' })
      } else {
        uni.showToast({ title: m.text + ' 开发中', icon: 'none' })
      }
    },
    logout() {
      uni.showModal({
        title: '提示',
        content: '确定退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            uni.removeStorageSync('user')
            this.user = null
            uni.showToast({ title: '已退出登录', icon: 'none' })
          }
        }
      })
    }
  }
}
</script>

<style>
.user-page {
  padding: 20rpx;
}
.user-header {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #e1251b, #ff6a00);
  border-radius: 20rpx;
  padding: 40rpx 32rpx;
  margin-bottom: 20rpx;
}
.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 60rpx;
}
.user-info {
  margin-left: 24rpx;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.nickname {
  color: #ffffff;
  font-size: 36rpx;
  font-weight: 700;
}
.sub {
  color: rgba(255, 255, 255, 0.85);
  font-size: 24rpx;
  margin-top: 8rpx;
}
.arrow {
  color: rgba(255, 255, 255, 0.8);
  font-size: 40rpx;
}
.login-btn {
  margin: 40rpx 20rpx;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 44rpx;
  background-color: #e1251b;
  color: #ffffff;
  font-size: 30rpx;
}
.login-btn::after {
  border: none;
}
.menu {
  display: flex;
  flex-wrap: wrap;
}
.menu-item {
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32rpx 0;
}
.menu-icon {
  font-size: 52rpx;
}
.menu-text {
  font-size: 24rpx;
  color: #333333;
  margin-top: 12rpx;
}
.logout-btn {
  margin: 40rpx 20rpx;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 44rpx;
  background-color: #ffffff;
  color: #e1251b;
  font-size: 30rpx;
}
.logout-btn::after {
  border: none;
}
</style>
