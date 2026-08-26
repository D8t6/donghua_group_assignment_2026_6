<template>
  <view class="price-container">
    <text class="price-symbol">¥</text>
    <text class="price-value">{{ integerPart }}</text>
    <text class="price-decimal">.{{ decimalPart }}</text>
    <text v-if="originalPrice" class="original-price">¥{{ originalPrice }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  price: { type: Number, default: 0 },
  originalPrice: { type: Number, default: 0 },
  size: { type: String, default: 'normal' }, // small, normal, large
})

const integerPart = computed(() => {
  const parts = props.price.toFixed(2).split('.')
  return parts[0]
})

const decimalPart = computed(() => {
  const parts = props.price.toFixed(2).split('.')
  return parts[1]
})
</script>

<style lang="scss" scoped>
.price-container {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 20rpx;
  color: #E1251B;
  font-weight: 700;
}

.price-value {
  font-size: 36rpx;
  color: #E1251B;
  font-weight: 700;
}

.price-decimal {
  font-size: 24rpx;
  color: #E1251B;
  font-weight: 700;
}

.original-price {
  font-size: 22rpx;
  color: #999999;
  text-decoration: line-through;
  margin-left: 12rpx;
}
</style>
