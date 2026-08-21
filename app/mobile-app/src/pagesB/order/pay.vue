<template>
  <view class="pay-page">
    <!-- 支付金额头部 -->
    <view class="pay-header">
      <text class="pay-title">确认支付</text>
      <view class="pay-amount">
        <text class="pay-symbol">¥</text>
        <text class="pay-value">{{ amount }}</text>
      </view>
    </view>

    <!-- 账户余额 -->
    <view class="balance-section">
      <view class="balance-row">
        <text class="balance-label">账户余额</text>
        <text class="balance-value">¥{{ balance.toFixed(2) }}</text>
      </view>
      <view class="balance-row">
        <text class="balance-label">支付后余额</text>
        <text class="balance-after" :class="{ insufficient: balance < amount }">
          ¥{{ afterBalance.toFixed(2) }}
        </text>
      </view>
    </view>

    <!-- 支付方式选择 -->
    <view class="pay-methods">
      <view class="pay-method active">
        <view class="method-info">
          <text class="method-icon">💰</text>
          <text class="method-name">余额支付</text>
        </view>
        <view class="method-check">
          <text class="check-icon">✓</text>
        </view>
      </view>
    </view>

    <!-- 余额不足提示 or 确认支付按钮 -->
    <view v-if="balance < amount" class="insufficient-tip">
      <text>余额不足，请先充值</text>
    </view>
    <view v-else class="pay-btn" @tap="handlePay">
      <text>确认支付</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { payOrder } from '@/services/order'
import { useUserStore } from '@/stores/user'

/** 支付金额（从上一页传递） */
const amount = ref(0)
/** 订单 ID（从上一页传递） */
const orderId = ref<number>(0)
/** 用户余额 */
const balance = ref(0)

/** 支付后余额 */
const afterBalance = computed(() => Math.max(0, balance.value - amount.value))

onMounted(() => {
  // 获取页面参数
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  const options = currentPage.$page?.options || currentPage.options || {}
  amount.value = Number(options.amount) || 0
  orderId.value = Number(options.orderId) || 0

  // 从用户 store 获取余额
  const userStore = useUserStore()
  balance.value = (userStore.userInfo as any)?.balance || 0
})

/** 执行支付操作 */
async function handlePay() {
  if (balance.value < amount.value) {
    uni.showToast({ title: '余额不足', icon: 'none' })
    return
  }
  uni.showLoading({ title: '支付中...' })
  try {
    const res = await payOrder({ orderId: orderId.value, amount: amount.value })
    uni.hideLoading()

    if (res.success) {
      // 扣减本地余额
      const userStore = useUserStore()
      if ((userStore.userInfo as any)?.balance !== undefined) {
        (userStore.userInfo as any).balance -= amount.value
      }
      uni.showToast({ title: '支付成功', icon: 'success' })
      // 支付成功后跳转订单列表（用 redirectTo 避免 reLaunch 导致页面重载丢失 mock 状态）
      setTimeout(() => {
        uni.redirectTo({ url: '/pagesB/order/list' })
      }, 1500)
    } else {
      uni.showToast({ title: '支付失败', icon: 'none' })
    }
  } catch (e) {
    uni.hideLoading()
    uni.showToast({ title: '支付异常', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.pay-page {
  min-height: 100vh;
  background: #FFFFFF;
}

/* 支付金额头部 */
.pay-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80rpx 0;
  border-bottom: 1rpx solid #F5F5F5;
}

.pay-title {
  font-size: 32rpx;
  color: #222222;
  margin-bottom: 32rpx;
}

.pay-amount {
  display: flex;
  align-items: baseline;
}

.pay-symbol {
  font-size: 36rpx;
  color: #222222;
  font-weight: 600;
}

.pay-value {
  font-size: 72rpx;
  font-weight: 700;
  color: #222222;
}

/* 支付方式区域 */
.pay-methods {
  padding: 32rpx;
}

/* 账户余额区域 */
.balance-section {
  padding: 24rpx 32rpx;
  background: #FFFFFF;
  margin-bottom: 16rpx;
}

.balance-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12rpx 0;
}

.balance-label {
  font-size: 28rpx;
  color: #666666;
}

.balance-value {
  font-size: 30rpx;
  color: #222222;
  font-weight: 600;
}

.balance-after {
  font-size: 30rpx;
  color: #52c41a;
  font-weight: 600;

  &.insufficient {
    color: #E1251B;
  }
}

/* 余额不足提示 */
.insufficient-tip {
  margin: 64rpx 32rpx;
  height: 96rpx;
  background: #F5F5F5;
  border-radius: 999rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #999999;
}

.pay-method {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  border: 1rpx solid #EEEEEE;
  border-radius: 12rpx;

  &.active {
    border-color: #E1251B;
  }
}

.method-info {
  display: flex;
  align-items: center;
}

.method-icon {
  font-size: 48rpx;
  margin-right: 24rpx;
}

.method-name {
  font-size: 30rpx;
  color: #222222;
}

.method-check {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  background: #E1251B;
  display: flex;
  align-items: center;
  justify-content: center;
}

.check-icon {
  font-size: 24rpx;
  color: #FFFFFF;
}

/* 确认支付按钮 */
.pay-btn {
  margin: 64rpx 32rpx;
  height: 96rpx;
  background: linear-gradient(135deg, #E1251B, #FF6A00);
  border-radius: 999rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  color: #FFFFFF;
  font-weight: 600;
}
</style>
