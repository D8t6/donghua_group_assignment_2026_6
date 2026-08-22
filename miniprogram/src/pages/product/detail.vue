<template>
  <view class="detail-page" v-if="product">
    <!-- 商品图轮播 -->
    <swiper class="gallery" circular indicator-dots indicator-active-color="#e1251b">
      <swiper-item v-for="(imgUrl, i) in galleryImages" :key="i">
        <image class="gallery-img" :src="img(imgUrl)" mode="aspectFill" />
      </swiper-item>
    </swiper>

    <!-- 价格区 -->
    <view class="info card">
      <view class="price-row">
        <view class="price-box">
          <text class="price-symbol">¥</text>
          <text class="price">{{ formatPrice(currentPrice) }}</text>
        </view>
        <text class="original" v-if="currentOriginal > currentPrice">¥{{ formatPrice(currentOriginal) }}</text>
      </view>
      <text class="name">{{ product.name }}</text>
      <text class="sub" v-if="product.description">{{ product.description }}</text>
      <view class="meta-row" v-if="product.tags && product.tags.length">
        <text class="tag" v-for="t in product.tags" :key="t">{{ t }}</text>
      </view>
      <view class="meta-row">
        <text class="meta">销量 {{ formatSales(product.sales) }}</text>
        <text class="meta" v-if="product.rating">评分 {{ product.rating }}</text>
      </view>
    </view>

    <!-- SKU 选择 -->
    <view class="sku card" v-if="skus.length">
      <view class="card-title">选择规格</view>
      <view class="sku-list">
        <view
          class="sku-item"
          :class="{ active: selectedSku && selectedSku.id === s.id }"
          v-for="s in skus"
          :key="s.id"
          @click="selectSku(s)"
        >
          <text>{{ s.spec }}</text>
        </view>
      </view>
      <view class="stock-tip" v-if="selectedSku">库存 {{ selectedSku.stock }} 件</view>
    </view>

    <!-- 评价 -->
    <view class="reviews card" v-if="reviews.length">
      <view class="card-title">用户评价（{{ reviews.length }}）</view>
      <view class="review-item" v-for="r in reviews" :key="r.id">
        <view class="review-head">
          <text class="review-user">{{ r.userName }}</text>
          <text class="review-rating">★ {{ r.rating }}</text>
        </view>
        <text class="review-content">{{ r.content }}</text>
      </view>
    </view>

    <!-- 底部占位（避免被操作栏遮挡） -->
    <view class="bottom-space"></view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="bar-icon" @click="goCart">
        <text>🛒</text>
        <text class="bar-label">购物车</text>
      </view>
      <button class="btn add-cart" @click="addCart">加入购物车</button>
      <button class="btn buy-now" @click="buyNow">立即购买</button>
    </view>
  </view>

  <view v-else class="loading">加载中...</view>
</template>

<script>
import { getProductDetail } from '../../api/product'
import { addToCart } from '../../api/cart'
import { resolveImage } from '../../config'
import { formatPrice, formatSales } from '../../utils/format'

export default {
  data() {
    return {
      id: null,
      product: null,
      skus: [],
      reviews: [],
      selectedSku: null
    }
  },
  computed: {
    galleryImages() {
      if (this.product && this.product.images && this.product.images.length) return this.product.images
      return this.product ? [this.product.mainImage] : []
    },
    currentPrice() {
      return this.selectedSku ? this.selectedSku.price : this.product ? this.product.price : null
    },
    currentOriginal() {
      return this.selectedSku ? (this.selectedSku.originalPrice || this.selectedSku.price) : this.product ? this.product.originalPrice : null
    }
  },
  onLoad(options) {
    this.id = Number(options.id)
    this.load()
  },
  methods: {
    formatPrice,
    formatSales,
    img(path) {
      return resolveImage(path)
    },
    async load() {
      try {
        const data = await getProductDetail(this.id)
        this.product = data.product
        this.skus = data.skus || []
        this.reviews = data.reviews || []
        if (this.skus.length) this.selectedSku = this.skus[0]
      } catch (e) {
        uni.showToast({ title: '商品加载失败', icon: 'none' })
      }
    },
    selectSku(s) {
      this.selectedSku = s
    },
    async addCart() {
      if (!this.selectedSku) return
      try {
        await addToCart({ productId: this.product.id, skuId: this.selectedSku.id, quantity: 1 })
        uni.showToast({ title: '已加入购物车', icon: 'success' })
      } catch (e) {
        // 未登录等错误已在 request 层提示
      }
    },
    buyNow() {
      uni.showToast({ title: '下单功能开发中', icon: 'none' })
    },
    goCart() {
      uni.switchTab({ url: '/pages/cart/cart' })
    }
  }
}
</script>

<style>
.detail-page {
  padding-bottom: 120rpx;
}
.gallery {
  height: 600rpx;
}
.gallery-img {
  width: 100%;
  height: 600rpx;
  background-color: #f0f0f0;
}
.info {
  margin: 20rpx;
}
.price-row {
  display: flex;
  align-items: baseline;
}
.price {
  font-size: 52rpx;
}
.original {
  color: #999999;
  text-decoration: line-through;
  font-size: 26rpx;
  margin-left: 16rpx;
}
.name {
  font-size: 32rpx;
  font-weight: 700;
  color: #333333;
  display: block;
  margin-top: 16rpx;
  line-height: 1.4;
}
.sub {
  font-size: 24rpx;
  color: #999999;
  display: block;
  margin-top: 12rpx;
  line-height: 1.5;
}
.meta-row {
  display: flex;
  align-items: center;
  margin-top: 16rpx;
  flex-wrap: wrap;
}
.tag {
  font-size: 22rpx;
  color: #e1251b;
  border: 1rpx solid #e1251b;
  border-radius: 6rpx;
  padding: 4rpx 12rpx;
  margin-right: 12rpx;
}
.meta {
  font-size: 24rpx;
  color: #999999;
  margin-right: 24rpx;
}
.sku,
.reviews {
  margin: 20rpx;
}
.card-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #333333;
  margin-bottom: 20rpx;
}
.sku-list {
  display: flex;
  flex-wrap: wrap;
}
.sku-item {
  padding: 14rpx 28rpx;
  border: 1rpx solid #dddddd;
  border-radius: 8rpx;
  margin: 0 20rpx 20rpx 0;
  font-size: 26rpx;
  color: #333333;
}
.sku-item.active {
  border-color: #e1251b;
  color: #e1251b;
  background-color: rgba(225, 37, 27, 0.05);
}
.stock-tip {
  font-size: 24rpx;
  color: #999999;
}
.review-item {
  padding: 16rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}
.review-head {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8rpx;
}
.review-user {
  font-size: 26rpx;
  color: #333333;
  font-weight: 600;
}
.review-rating {
  font-size: 24rpx;
  color: #ff9500;
}
.review-content {
  font-size: 26rpx;
  color: #666666;
  line-height: 1.5;
}
.bottom-space {
  height: 120rpx;
}
.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  padding: 12rpx 24rpx;
  box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.06);
}
.bar-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 24rpx;
  font-size: 40rpx;
}
.bar-label {
  font-size: 20rpx;
  color: #666666;
}
.btn {
  flex: 1;
  height: 80rpx;
  line-height: 80rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
  margin: 0;
}
.btn::after {
  border: none;
}
.add-cart {
  background-color: #ffb300;
  color: #ffffff;
  margin-right: 20rpx;
}
.buy-now {
  background-color: #e1251b;
  color: #ffffff;
}
.loading {
  text-align: center;
  color: #999999;
  padding: 200rpx 0;
}
</style>
