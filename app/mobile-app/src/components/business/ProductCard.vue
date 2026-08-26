<template>
  <view class="product-card" @tap="handleTap">
    <ImageWithFallback class="product-image" :src="product.mainImage" mode="aspectFill" width="100%" height="340rpx" />
    <view class="product-info">
      <view class="product-tags" v-if="product.tags && product.tags.length">
        <MyTag v-for="(tag, i) in product.tags.slice(0, 2)" :key="i" :text="tag" type="hot" size="small" />
      </view>
      <text class="product-name ellipsis-2">{{ product.name }}</text>
      <view class="product-price-row">
        <MyPrice :price="product.price || 0" />
        <text v-if="product.originalPrice" class="original-price">¥{{ product.originalPrice }}</text>
      </view>
      <view class="product-meta">
        <text class="sales">已售{{ product.sales || 0 }}件</text>
        <MyStars :rating="product.rating || 0" :show-text="true" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import ImageWithFallback from '@/components/base/ImageWithFallback.vue'
import MyTag from '@/components/base/MyTag.vue'
import MyPrice from '@/components/base/MyPrice.vue'
import MyStars from '@/components/base/MyStars.vue'
import type { Product } from '@/types'

const props = defineProps({
  product: { type: Object as () => Product, required: true },
})

const handleTap = () => {
  uni.navigateTo({ url: `/pagesA/product/detail?id=${props.product.id}` })
}
</script>

<style lang="scss" scoped>
.product-card {
  background: #FFFFFF;
  border-radius: 12rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.product-image {
  width: 100%;
  height: 340rpx;
}

.product-info {
  padding: 16rpx;
}

.product-tags {
  display: flex;
  gap: 8rpx;
  margin-bottom: 8rpx;
}

.product-name {
  font-size: 26rpx;
  color: #222222;
  line-height: 1.4;
  margin-bottom: 8rpx;
}

.product-price-row {
  display: flex;
  align-items: baseline;
}

.original-price {
  font-size: 22rpx;
  color: #999999;
  text-decoration: line-through;
  margin-left: 12rpx;
}

.product-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8rpx;
}

.sales {
  font-size: 22rpx;
  color: #999999;
}
</style>
