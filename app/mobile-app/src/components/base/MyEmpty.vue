<template>
  <view class="empty-container">
    <view class="empty-icon">
      <text class="empty-emoji">📭</text>
    </view>
    <text class="empty-text">{{ text }}</text>
    <view v-if="showAction" class="empty-action" @tap="$emit('action')">
      <text class="empty-action-text">{{ actionText }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
defineProps({
  text: { type: String, default: '暂无数据' },
  showAction: { type: Boolean, default: false },
  actionText: { type: String, default: '去看看' },
})

defineEmits(['action'])
</script>

<style lang="scss" scoped>
.empty-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120rpx 40rpx;
}

.empty-icon {
  width: 240rpx;
  height: 240rpx;
  margin-bottom: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
.empty-emoji {
  font-size: 120rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}

.empty-action {
  margin-top: 32rpx;
  padding: 16rpx 48rpx;
  border-radius: 999rpx;
  background: linear-gradient(135deg, #E1251B, #FF6A00);
}

.empty-action-text {
  font-size: 28rpx;
  color: #FFFFFF;
}
</style>
