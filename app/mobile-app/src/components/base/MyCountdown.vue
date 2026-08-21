<template>
  <view class="countdown-container">
    <text v-if="label" class="countdown-label">{{ label }}</text>
    <view class="countdown-blocks">
      <view class="time-block">
        <text class="time-value">{{ hours }}</text>
      </view>
      <text class="time-separator">:</text>
      <view class="time-block">
        <text class="time-value">{{ minutes }}</text>
      </view>
      <text class="time-separator">:</text>
      <view class="time-block">
        <text class="time-value">{{ seconds }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  targetHours: { type: Number, default: 4 },
  label: { type: String, default: '距结束' },
})

const emit = defineEmits(['finish'])

const remainSeconds = ref(props.targetHours * 3600)
let timer: ReturnType<typeof setInterval> | null = null

const hours = computed(() => {
  const h = Math.floor(remainSeconds.value / 3600)
  return String(h).padStart(2, '0')
})

const minutes = computed(() => {
  const m = Math.floor((remainSeconds.value % 3600) / 60)
  return String(m).padStart(2, '0')
})

const seconds = computed(() => {
  const s = remainSeconds.value % 60
  return String(s).padStart(2, '0')
})

onMounted(() => {
  timer = setInterval(() => {
    if (remainSeconds.value > 0) {
      remainSeconds.value--
    } else {
      if (timer) clearInterval(timer)
      emit('finish')
    }
  }, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style lang="scss" scoped>
.countdown-container {
  display: flex;
  align-items: center;
}

.countdown-label {
  font-size: 22rpx;
  color: #FFFFFF;
  margin-right: 12rpx;
}

.countdown-blocks {
  display: flex;
  align-items: center;
}

.time-block {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40rpx;
  height: 32rpx;
  background-color: #222222;
  border-radius: 4rpx;
}

.time-value {
  font-size: 20rpx;
  color: #FFFFFF;
  font-weight: 700;
}

.time-separator {
  font-size: 20rpx;
  color: #FFFFFF;
  font-weight: 700;
  margin: 0 4rpx;
}
</style>
