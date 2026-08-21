<template>
  <view class="tag" :class="[type, size]">
    <text class="tag-text">{{ text }}</text>
  </view>
</template>

<script setup lang="ts">
defineProps({
  text: { type: String, default: '' },
  type: { type: String, default: 'primary' }, // primary, hot, new, seckill
  size: { type: String, default: 'small' }, // small, medium
})
</script>

<style lang="scss" scoped>
.tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4rpx;
  
  &.primary {
    background-color: #E1251B;
    .tag-text { color: #FFFFFF; }
  }
  
  &.hot {
    background-color: #E1251B;
    .tag-text { color: #FFFFFF; }
  }
  
  &.new {
    background-color: #FF6A00;
    .tag-text { color: #FFFFFF; }
  }
  
  &.seckill {
    background-color: #FF6A00;
    .tag-text { color: #FFFFFF; }
  }
  
  &.small {
    padding: 2rpx 8rpx;
    .tag-text { font-size: 18rpx; }
  }
  
  &.medium {
    padding: 4rpx 12rpx;
    .tag-text { font-size: 20rpx; }
  }
}
</style>
