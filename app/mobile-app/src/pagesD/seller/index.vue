<template>
  <view class="seller-page">
    <!-- 渐变头部 -->
    <view class="seller-header">
      <view class="header-top">
        <view class="shop-info">
          <text class="shop-icon">🏪</text>
          <view class="shop-text">
            <text class="shop-name">{{ sellerStore.userInfo?.nickname || '商家中心' }}</text>
            <text class="shop-role">卖家</text>
          </view>
        </view>
        <view class="header-action" @tap="handleLogout">
          <text class="logout-icon">⏻</text>
        </view>
      </view>
      <text class="header-title">商家中心</text>
    </view>

    <!-- 数据统计卡片 -->
    <view class="stats-section">
      <view class="stats-grid">
        <view class="stat-card">
          <text class="stat-value">{{ todayOrders }}</text>
          <text class="stat-label">今日订单</text>
        </view>
        <view class="stat-card">
          <text class="stat-value">¥{{ todayRevenue }}</text>
          <text class="stat-label">今日收入</text>
        </view>
        <view class="stat-card">
          <text class="stat-value">{{ pendingOrders }}</text>
          <text class="stat-label">待处理订单</text>
        </view>
      </view>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-section">
      <view class="menu-item" @tap="goPage('/pagesD/seller/shop')">
        <text class="menu-icon">🏠</text>
        <text class="menu-text">店铺管理</text>
        <text class="menu-desc">管理店铺信息与状态</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @tap="goPage('/pagesD/seller/product-list')">
        <text class="menu-icon">📦</text>
        <text class="menu-text">商品管理</text>
        <text class="menu-desc">商品发布、编辑与上下架</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @tap="goPage('/pagesD/seller/orders')">
        <text class="menu-icon">📋</text>
        <text class="menu-text">订单管理</text>
        <text class="menu-desc">查看和处理订单</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @tap="goPage('/pagesD/seller/promotions')">
        <text class="menu-icon">🎯</text>
        <text class="menu-text">营销活动</text>
        <text class="menu-desc">优惠券与促销管理</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @tap="goPage('/pagesD/seller/finance')">
        <text class="menu-icon">💰</text>
        <text class="menu-text">财务中心</text>
        <text class="menu-desc">收入明细与财务报表</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <!-- 退出登录 -->
    <view class="logout-section" @tap="handleLogout">
      <text class="logout-text">退出登录</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useSellerStore } from '@/stores/seller'
import { getFinanceOverview } from '@/services/seller'

/** 商家状态管理 */
const sellerStore = useSellerStore()

/** 今日订单数 */
const todayOrders = ref(0)
/** 今日收入 */
const todayRevenue = ref('0.00')
/** 待处理订单数 */
const pendingOrders = ref(0)

/** 页面显示时获取数据 */
onShow(() => {
  sellerStore.initFromStorage()
  loadOverview()
})

/** 加载财务概览数据 */
async function loadOverview() {
  if (!sellerStore.isLoggedIn) return
  try {
    const data = await getFinanceOverview()
    todayOrders.value = data.todayOrders ?? 0
    todayRevenue.value = (data.todayRevenue ?? 0).toFixed(2)
    pendingOrders.value = data.pendingOrders ?? 0
  } catch (e) {
    console.error('获取概览数据失败', e)
  }
}

/** 跳转页面 */
function goPage(url: string) {
  uni.navigateTo({ url })
}

/** 退出登录 */
function handleLogout() {
  uni.showModal({
    title: '提示',
    content: '确定退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        sellerStore.logout()
      }
    },
  })
}
</script>

<style lang="scss" scoped>
/* 页面容器 */
.seller-page {
  min-height: 100vh;
  background: #F5F5F5;
}

/* 渐变头部 */
.seller-header {
  background: linear-gradient(135deg, #E1251B, #FF6A00);
  padding: 80rpx 32rpx 48rpx;
}

.header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32rpx;
}

.shop-info {
  display: flex;
  align-items: center;
}

.shop-icon {
  font-size: 48rpx;
  margin-right: 20rpx;
}

.shop-text {
  display: flex;
  flex-direction: column;
}

.shop-name {
  font-size: 32rpx;
  font-weight: 700;
  color: #FFFFFF;
}

.shop-role {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 4rpx;
}

.header-action {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
}

.logout-icon {
  font-size: 36rpx;
  color: #FFFFFF;
}

.header-title {
  font-size: 44rpx;
  font-weight: 700;
  color: #FFFFFF;
  display: block;
}

/* 统计卡片区域 */
.stats-section {
  padding: 24rpx 32rpx;
}

.stats-grid {
  display: flex;
  gap: 20rpx;
}

.stat-card {
  flex: 1;
  background: #FFFFFF;
  border-radius: 16rpx;
  padding: 28rpx 16rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 36rpx;
  font-weight: 700;
  color: #E1251B;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 22rpx;
  color: #999999;
}

/* 功能菜单区域 */
.menu-section {
  background: #FFFFFF;
  margin: 0 32rpx 24rpx;
  border-radius: 16rpx;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 32rpx;
  border-bottom: 1rpx solid #F5F5F5;

  &:last-child {
    border-bottom: none;
  }
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 24rpx;
  width: 48rpx;
  text-align: center;
}

.menu-text {
  font-size: 28rpx;
  font-weight: 600;
  color: #222222;
}

.menu-desc {
  flex: 1;
  font-size: 22rpx;
  color: #999999;
  margin-left: 16rpx;
}

.menu-arrow {
  font-size: 32rpx;
  color: #CCCCCC;
  margin-left: 12rpx;
}

/* 退出登录按钮 */
.logout-section {
  margin: 48rpx 32rpx;
  height: 96rpx;
  background: #FFFFFF;
  border-radius: 999rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logout-text {
  font-size: 30rpx;
  color: #E1251B;
  font-weight: 600;
}
</style>
