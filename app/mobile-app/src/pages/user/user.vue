<template>
  <view class="user-page">
    <!-- 用户信息 -->
    <view class="user-header">
      <view class="user-info" v-if="userStore.isLoggedIn">
        <image class="avatar" :src="userStore.avatar" mode="aspectFill" />
        <view class="info">
          <text class="nickname">{{ userStore.nickname }}</text>
          <text class="phone">{{ userStore.userInfo?.phone || '' }}</text>
        </view>
      </view>
      <view class="user-info" v-else @tap="goLogin">
        <view class="avatar-placeholder">
          <text>👤</text>
        </view>
        <view class="info">
          <text class="login-tip">点击登录</text>
        </view>
      </view>
    </view>

    <!-- 订单入口 -->
    <view class="order-section">
      <view class="section-header">
        <text class="section-title">我的订单</text>
        <text class="section-more" @tap="goOrderList('all')">全部订单 ></text>
      </view>
      <view class="order-icons">
        <view class="order-icon" @tap="goOrderList('pending_payment')">
          <text class="icon">💰</text>
          <text class="icon-text">待付款</text>
        </view>
        <view class="order-icon" @tap="goOrderList('pending_ship')">
          <text class="icon">📦</text>
          <text class="icon-text">待发货</text>
        </view>
        <view class="order-icon" @tap="goOrderList('pending_receipt')">
          <text class="icon">🚚</text>
          <text class="icon-text">待收货</text>
        </view>
        <view class="order-icon" @tap="goOrderList('completed')">
          <text class="icon">✅</text>
          <text class="icon-text">已完成</text>
        </view>
      </view>
    </view>

    <!-- 账户余额 -->
    <view class="balance-section" v-if="userStore.isLoggedIn">
      <view class="balance-left">
        <text class="balance-label">账户余额</text>
        <text class="balance-amount">¥{{ userStore.balance.toFixed(2) }}</text>
      </view>
      <view class="balance-right">
        <view class="balance-btn recharge-btn" @tap="handleRecharge">
          <text class="balance-btn-text">充值</text>
        </view>
        <view class="balance-btn withdraw-btn" @tap="handleWithdraw">
          <text class="balance-btn-text">提现</text>
        </view>
      </view>
    </view>

    <!-- 功能入口 -->
    <view class="menu-section">
      <view class="menu-item" @tap="goPage('/pagesC/user/profile')">
        <text class="menu-icon">👤</text>
        <text class="menu-text">个人信息</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @tap="goPage('/pagesC/user/address/list')">
        <text class="menu-icon">📍</text>
        <text class="menu-text">收货地址</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @tap="goPage('/pagesC/user/coupon/list')">
        <text class="menu-icon">🎫</text>
        <text class="menu-text">优惠券</text>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <!-- 退出登录 -->
    <view class="logout-btn" v-if="userStore.isLoggedIn" @tap="handleLogout">
      <text>退出登录</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

function goLogin() {
  uni.navigateTo({ url: '/pages/login/login' })
}

function goOrderList(status: string) {
  if (!userStore.isLoggedIn) {
    goLogin()
    return
  }
  uni.navigateTo({ url: `/pagesB/order/list?status=${status}` })
}

function goPage(url: string) {
  if (!userStore.isLoggedIn) {
    goLogin()
    return
  }
  uni.navigateTo({ url })
}

function handleLogout() {
  uni.showModal({
    title: '提示',
    content: '确定退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        userStore.logout()
      }
    },
  })
}

/** 充值提示（充值途径暂未开放） */
function handleRecharge() {
  uni.showToast({ title: '充值途径暂未开放', icon: 'none' })
}

/** 提现提示（余额功能仅 mock 演示） */
function handleWithdraw() {
  uni.showToast({ title: '余额提现功能开发中', icon: 'none' })
}
</script>

<style lang="scss" scoped>
.user-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.user-header {
  background: linear-gradient(135deg, #E1251B, #FF6A00);
  padding: 80rpx 32rpx 48rpx;
}

.user-info {
  display: flex;
  align-items: center;
}

.avatar {
  width: 128rpx;
  height: 128rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255,255,255,0.5);
}

.avatar-placeholder {
  width: 128rpx;
  height: 128rpx;
  border-radius: 50%;
  background: rgba(255,255,255,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48rpx;
}

.info {
  margin-left: 32rpx;
}

.nickname {
  font-size: 36rpx;
  font-weight: 700;
  color: #FFFFFF;
  display: block;
}

.phone {
  font-size: 26rpx;
  color: rgba(255,255,255,0.8);
  margin-top: 8rpx;
  display: block;
}

.login-tip {
  font-size: 32rpx;
  color: #FFFFFF;
  font-weight: 600;
}

.order-section {
  background: #FFFFFF;
  margin: 24rpx 32rpx;
  border-radius: 16rpx;
  padding: 24rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #222222;
}

.section-more {
  font-size: 24rpx;
  color: #999999;
}

.order-icons {
  display: flex;
}

.order-icon {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.icon {
  font-size: 48rpx;
  margin-bottom: 12rpx;
}

.icon-text {
  font-size: 24rpx;
  color: #666666;
}

/* 账户余额卡片 */
.balance-section {
  background: #FFFFFF;
  margin: 0 32rpx 24rpx;
  border-radius: 16rpx;
  padding: 28rpx 32rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.balance-left {
  display: flex;
  flex-direction: column;
}

.balance-label {
  font-size: 24rpx;
  color: #999999;
  margin-bottom: 8rpx;
}

.balance-amount {
  font-size: 40rpx;
  font-weight: 700;
  color: #E1251B;
}

.balance-right {
  display: flex;
  gap: 16rpx;
}

.balance-btn {
  padding: 12rpx 32rpx;
  border-radius: 32rpx;
  border: 1rpx solid #E1251B;
}

.recharge-btn {
  background: #E1251B;
}

.recharge-btn .balance-btn-text {
  color: #FFFFFF;
}

.withdraw-btn {
  background: #FFFFFF;
}

.withdraw-btn .balance-btn-text {
  color: #E1251B;
}

.balance-btn-text {
  font-size: 24rpx;
}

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
}

.menu-text {
  flex: 1;
  font-size: 28rpx;
  color: #222222;
}

.menu-arrow {
  font-size: 28rpx;
  color: #CCCCCC;
}

.logout-btn {
  margin: 48rpx 32rpx;
  height: 96rpx;
  background: #FFFFFF;
  border-radius: 999rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30rpx;
  color: #E1251B;
}
</style>
