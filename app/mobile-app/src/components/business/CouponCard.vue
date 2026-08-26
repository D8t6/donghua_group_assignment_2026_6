<template>
  <view class="coupon-card">
    <view class="coupon-left">
      <view class="coupon-amount">
        <text class="coupon-symbol">¥</text>
        <text class="coupon-value">{{ coupon.value }}</text>
      </view>
      <text class="coupon-condition">满{{ coupon.minAmount }}可用</text>
    </view>
    <view class="coupon-right">
      <text class="coupon-name">{{ coupon.name }}</text>
      <text class="coupon-time">{{ coupon.startTime }} ~ {{ coupon.endTime }}</text>
      <view class="coupon-status" :class="statusClass">
        <text>{{ statusText }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Coupon } from '@/types'

const props = defineProps({
  coupon: { type: Object as () => Coupon, required: true },
})

const statusText = computed(() => {
  const map: Record<number, string> = { 0: '未开始', 1: '可使用', 2: '已过期' }
  return map[props.coupon.status] || ''
})

const statusClass = computed(() => {
  const map: Record<number, string> = { 0: 'pending', 1: 'active', 2: 'expired' }
  return map[props.coupon.status] || ''
})
</script>

<style lang="scss" scoped>
.coupon-card {
  display: flex;
  background: #FFFFFF;
  border-radius: 12rpx;
  overflow: hidden;
  margin-bottom: 16rpx;
}

.coupon-left {
  width: 200rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #E1251B, #FF6A00);
  color: #FFFFFF;
}

.coupon-symbol {
  font-size: 24rpx;
}

.coupon-value {
  font-size: 48rpx;
  font-weight: 700;
}

.coupon-condition {
  font-size: 20rpx;
  margin-top: 8rpx;
  opacity: 0.9;
}

.coupon-right {
  flex: 1;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.coupon-name {
  font-size: 28rpx;
  font-weight: 600;
  color: #222222;
}

.coupon-time {
  font-size: 22rpx;
  color: #999999;
  margin-top: 8rpx;
}

.coupon-status {
  font-size: 22rpx;
  padding: 8rpx 16rpx;
  border-radius: 999rpx;
  align-self: flex-start;
  
  &.active {
    background: #FFF0E6;
    color: #E1251B;
  }
  
  &.pending {
    background: #F5F5F5;
    color: #999999;
  }
  
  &.expired {
    background: #F5F5F5;
    color: #999999;
  }
}
</style>
