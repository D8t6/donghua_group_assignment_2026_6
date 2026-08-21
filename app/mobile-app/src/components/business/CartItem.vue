<template>
  <view class="cart-item">
    <view class="checkbox-wrapper" @tap="$emit('toggleSelect')">
      <view class="checkbox" :class="{ checked: item.selected }">
        <text v-if="item.selected" class="check-icon">✓</text>
      </view>
    </view>
    <image class="item-image" :src="item.image" mode="aspectFill" />
    <view class="item-info">
      <text class="item-name ellipsis-2">{{ item.productName }}</text>
      <text class="item-spec">{{ item.spec }}</text>
      <view class="item-bottom">
        <MyPrice :price="item.price" />
        <!-- 编辑模式下显示删除按钮，正常模式下显示数量控制 -->
        <view v-if="editing" class="delete-action" @tap="$emit('delete')">
          <text class="delete-action-text">删除</text>
        </view>
        <view v-else class="quantity-control">
          <view class="qty-btn" @tap="$emit('decrease')">
            <text>-</text>
          </view>
          <text class="qty-value">{{ item.quantity }}</text>
          <view class="qty-btn" @tap="$emit('increase')">
            <text>+</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import MyPrice from '@/components/base/MyPrice.vue'
import type { CartItem } from '@/types'

defineProps({
  item: { type: Object as () => CartItem, required: true },
  editing: { type: Boolean, default: false },
})

defineEmits(['toggleSelect', 'increase', 'decrease', 'delete'])
</script>

<style lang="scss" scoped>
.cart-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  background: #FFFFFF;
  border-bottom: 1rpx solid #F5F5F5;
}

.checkbox-wrapper {
  padding: 16rpx;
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

.item-image {
  width: 180rpx;
  height: 180rpx;
  border-radius: 8rpx;
  margin: 0 24rpx;
}

.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 180rpx;
}

.item-name {
  font-size: 26rpx;
  color: #222222;
  line-height: 1.4;
}

.item-spec {
  font-size: 22rpx;
  color: #999999;
  margin-top: 8rpx;
}

.item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.quantity-control {
  display: flex;
  align-items: center;
  border: 1rpx solid #EEEEEE;
  border-radius: 8rpx;
}

.qty-btn {
  width: 56rpx;
  height: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #222222;
}

.qty-value {
  width: 64rpx;
  text-align: center;
  font-size: 26rpx;
  color: #222222;
  border-left: 1rpx solid #EEEEEE;
  border-right: 1rpx solid #EEEEEE;
  height: 48rpx;
  line-height: 48rpx;
}

.delete-btn {
  padding: 16rpx;
}

.delete-icon {
  font-size: 28rpx;
  color: #999999;
}

.delete-action {
  padding: 8rpx 24rpx;
}

.delete-action-text {
  font-size: 24rpx;
  color: #E1251B;
}
</style>
