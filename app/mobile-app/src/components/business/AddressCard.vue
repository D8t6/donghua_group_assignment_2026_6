<template>
  <view class="address-card" :class="{ active: active }" @tap="$emit('select')">
    <view class="address-info">
      <view class="address-header">
        <text class="address-name">{{ address.name }}</text>
        <text class="address-phone">{{ address.phone }}</text>
        <text v-if="address.isDefault" class="default-tag">默认</text>
      </view>
      <text class="address-detail">{{ address.province }}{{ address.city }}{{ address.district }}{{ address.detail }}</text>
    </view>
    <view v-if="showEdit" class="address-edit" @tap.stop="$emit('edit')">
      <text class="edit-icon">✎</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { Address } from '@/types'

defineProps({
  address: { type: Object as () => Address, required: true },
  active: { type: Boolean, default: false },
  showEdit: { type: Boolean, default: false },
})

defineEmits(['select', 'edit'])
</script>

<style lang="scss" scoped>
.address-card {
  display: flex;
  align-items: center;
  padding: 24rpx;
  background: #FFFFFF;
  border-radius: 12rpx;
  margin-bottom: 16rpx;
  
  &.active {
    border: 2rpx solid #E1251B;
  }
}

.address-info {
  flex: 1;
}

.address-header {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 12rpx;
}

.address-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #222222;
}

.address-phone {
  font-size: 26rpx;
  color: #666666;
}

.default-tag {
  font-size: 20rpx;
  color: #E1251B;
  border: 1rpx solid #E1251B;
  border-radius: 4rpx;
  padding: 2rpx 8rpx;
}

.address-detail {
  font-size: 26rpx;
  color: #666666;
  line-height: 1.4;
}

.address-edit {
  padding: 16rpx;
}

.edit-icon {
  font-size: 32rpx;
  color: #999999;
}
</style>
