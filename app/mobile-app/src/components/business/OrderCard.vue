<template>
  <view class="order-card" @tap="handleTap">
    <view class="order-header">
      <text class="order-no">订单号：{{ order.orderNo }}</text>
      <text class="order-status" :style="{ color: statusColor }">{{ statusText }}</text>
    </view>
    <view class="order-items">
      <view v-for="(item, i) in orderItems" :key="i" class="order-item">
        <image class="item-image" :src="item.image" mode="aspectFill" />
        <view class="item-info">
          <text class="item-name ellipsis">{{ item.productName }}</text>
          <text class="item-spec">{{ item.spec }}</text>
        </view>
        <view class="item-right">
          <text class="item-price">¥{{ item.price }}</text>
          <text class="item-qty">x{{ item.quantity }}</text>
        </view>
      </view>
    </view>
    <view class="order-footer">
      <text class="total-text">共{{ totalCount }}件 合计：<text class="total-price">¥{{ order.payAmount || order.totalAmount }}</text></text>
      <view class="order-actions">
        <view v-if="order.status === 'pending_payment'" class="action-btn" @tap.stop="$emit('cancel')">
          <text>取消订单</text>
        </view>
        <view v-if="order.status === 'pending_payment'" class="action-btn primary" @tap.stop="$emit('pay')">
          <text>去支付</text>
        </view>
        <view v-if="order.status === 'pending_receipt'" class="action-btn primary" @tap.stop="$emit('confirm')">
          <text>确认收货</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getStatusText, getStatusColor, parseOrderItems } from '@/utils/format'
import type { Order } from '@/types'

const props = defineProps({
  order: { type: Object as () => Order, required: true },
})

defineEmits(['pay', 'confirm', 'cancel'])

const orderItems = computed(() => parseOrderItems(props.order.items))
const statusText = computed(() => getStatusText(props.order.status))
const statusColor = computed(() => getStatusColor(props.order.status))
const totalCount = computed(() => orderItems.value.reduce((sum, i) => sum + i.quantity, 0))

const handleTap = () => {
  uni.navigateTo({ url: `/pagesB/order/detail?id=${props.order.id}` })
}
</script>

<style lang="scss" scoped>
.order-card {
  background: #FFFFFF;
  border-radius: 12rpx;
  margin-bottom: 16rpx;
  overflow: hidden;
}

.order-header {
  display: flex;
  justify-content: space-between;
  padding: 24rpx;
  border-bottom: 1rpx solid #F5F5F5;
}

.order-no {
  font-size: 24rpx;
  color: #999999;
}

.order-status {
  font-size: 24rpx;
  font-weight: 600;
}

.order-items {
  padding: 16rpx 24rpx;
}

.order-item {
  display: flex;
  align-items: center;
  padding: 12rpx 0;
}

.item-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 8rpx;
}

.item-info {
  flex: 1;
  margin-left: 24rpx;
}

.item-name {
  font-size: 26rpx;
  color: #222222;
}

.item-spec {
  font-size: 22rpx;
  color: #999999;
  margin-top: 8rpx;
}

.item-right {
  text-align: right;
}

.item-price {
  font-size: 26rpx;
  color: #222222;
}

.item-qty {
  font-size: 22rpx;
  color: #999999;
  display: block;
  margin-top: 8rpx;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 24rpx;
  border-top: 1rpx solid #F5F5F5;
}

.total-text {
  font-size: 24rpx;
  color: #666666;
}

.total-price {
  color: #E1251B;
  font-weight: 700;
}

.order-actions {
  display: flex;
  gap: 16rpx;
}

.action-btn {
  padding: 12rpx 32rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
  
  &.primary {
    background: #E1251B;
    color: #FFFFFF;
  }
  
  &:not(.primary) {
    border: 1rpx solid #DDDDDD;
    color: #666666;
  }
}
</style>
