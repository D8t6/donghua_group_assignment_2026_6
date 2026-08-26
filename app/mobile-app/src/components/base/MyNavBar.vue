<template>
  <view class="navbar" :style="{ paddingTop: statusBarHeight + 'px' }">
    <view class="navbar-content">
      <view v-if="showBack" class="navbar-back" @tap="handleBack">
        <text class="back-icon">‹</text>
      </view>
      <view class="navbar-title">
        <text class="title-text">{{ title }}</text>
      </view>
      <view class="navbar-right">
        <slot name="right" />
      </view>
    </view>
  </view>
  <!-- 占位元素 -->
  <view :style="{ height: (statusBarHeight + 44) + 'px' }" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { getStatusBarHeight } from '@/utils/platform'

defineProps({
  title: { type: String, default: '' },
  showBack: { type: Boolean, default: true },
})

const statusBarHeight = ref(getStatusBarHeight())

const handleBack = () => {
  uni.navigateBack({ delta: 1 })
}
</script>

<style lang="scss" scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  background-color: #FFFFFF;
}

.navbar-content {
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 16rpx;
}

.navbar-back {
  width: 80rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-icon {
  font-size: 48rpx;
  color: #222222;
  font-weight: bold;
}

.navbar-title {
  flex: 1;
  text-align: center;
}

.title-text {
  font-size: 34rpx;
  font-weight: 600;
  color: #222222;
}

.navbar-right {
  width: 80rpx;
}
</style>
