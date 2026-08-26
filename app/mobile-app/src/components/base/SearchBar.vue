<template>
  <view class="search-bar">
    <view class="search-input-wrapper" @tap="$emit('focus')">
      <text class="search-icon">🔍</text>
      <input 
        class="search-input"
        type="text"
        :value="modelValue"
        :placeholder="placeholder"
        confirm-type="search"
        @input="handleInput"
        @confirm="handleConfirm"
      />
      <text v-if="modelValue" class="clear-icon" @tap.stop="handleClear">✕</text>
    </view>
    <view v-if="showAction" class="search-action" @tap="handleConfirm">
      <text class="action-text">搜索</text>
    </view>
  </view>
</template>

<script setup lang="ts">
const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: '搜索商品' },
  showAction: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'focus', 'search'])

const handleInput = (e: any) => {
  emit('update:modelValue', e.detail.value)
}

const handleConfirm = () => {
  emit('search', props.modelValue)
}

const handleClear = () => {
  emit('update:modelValue', '')
  emit('search', '')
}
</script>

<style lang="scss" scoped>
.search-bar {
  display: flex;
  align-items: center;
  padding: 16rpx 24rpx;
  background-color: #FFFFFF;
}

.search-input-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  height: 72rpx;
  padding: 0 24rpx;
  background-color: #F5F5F5;
  border-radius: 999rpx;
}

.search-icon {
  font-size: 28rpx;
  margin-right: 12rpx;
}

.search-input {
  flex: 1;
  font-size: 28rpx;
  color: #222222;
}

.clear-icon {
  font-size: 24rpx;
  color: #999999;
  padding: 8rpx;
}

.search-action {
  margin-left: 16rpx;
}

.action-text {
  font-size: 28rpx;
  color: #E1251B;
}
</style>
