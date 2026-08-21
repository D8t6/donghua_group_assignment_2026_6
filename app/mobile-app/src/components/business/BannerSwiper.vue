<template>
  <swiper class="banner-swiper" :indicator-dots="true" :autoplay="true" :interval="4000" circular>
    <swiper-item v-for="(banner, i) in banners" :key="i" @tap="$emit('tap', banner)">
      <ImageWithFallback class="banner-image" :src="banner.image" mode="aspectFill" width="100%" height="320rpx" />
    </swiper-item>
  </swiper>
</template>

<script setup lang="ts">
import ImageWithFallback from '@/components/base/ImageWithFallback.vue'

defineProps({
  banners: { type: Array, default: () => [] },
})

defineEmits(['tap'])
</script>

<style lang="scss" scoped>
.banner-swiper {
  width: 100%;
  height: 320rpx;
  border-radius: 16rpx;
  overflow: hidden;
}

.banner-image {
  width: 100%;
  height: 100%;
}
</style>
