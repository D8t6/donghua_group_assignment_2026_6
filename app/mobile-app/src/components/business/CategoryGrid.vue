<template>
  <view class="category-grid">
    <view v-for="(cat, i) in categories" :key="i" class="category-item" @tap="$emit('categoryTap', cat)">
      <view class="category-icon" :style="{ background: iconColors[i % iconColors.length] }">
        <text class="icon-text">{{ cat.name.charAt(0) }}</text>
      </view>
      <text class="category-name">{{ cat.name }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { Category } from '@/types'

defineProps({
  categories: { type: Array as () => Category[], default: () => [] },
})

defineEmits(['categoryTap'])

const iconColors = ['#E1251B', '#FF6A00', '#00B578', '#2575FC', '#6A11CB', '#11998E', '#FF4081', '#FFB300']
</script>

<style lang="scss" scoped>
.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24rpx;
  padding: 24rpx;
  background: #FFFFFF;
  border-radius: 12rpx;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.category-icon {
  width: 96rpx;
  height: 96rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12rpx;
}

.icon-text {
  font-size: 36rpx;
  color: #FFFFFF;
  font-weight: 700;
}

.category-name {
  font-size: 24rpx;
  color: #222222;
  text-align: center;
}
</style>
