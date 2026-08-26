<template>
  <view class="stars-container">
    <text 
      v-for="i in 5" 
      :key="i" 
      class="star"
      :class="{ active: i <= rating }"
    >★</text>
    <text v-if="showText" class="rating-text">{{ rating.toFixed(1) }}</text>
  </view>
</template>

<script setup lang="ts">
defineProps({
  rating: { type: Number, default: 0 },
  showText: { type: Boolean, default: false },
})
</script>

<style lang="scss" scoped>
.stars-container {
  display: flex;
  align-items: center;
}

.star {
  font-size: 24rpx;
  color: #DDDDDD;
  margin-right: 4rpx;
  
  &.active {
    color: #FF6A00;
  }
}

.rating-text {
  font-size: 22rpx;
  color: #FF6A00;
  margin-left: 8rpx;
}
</style>
