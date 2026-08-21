<template>
  <view class="product-detail-page">
    <!-- 自定义导航栏 -->
    <MyNavBar :title="isDelisted ? '商品已下架' : (product.name || '商品详情')" :showBack="true" />

    <!-- 商品已下架占位 -->
    <view v-if="isDelisted" class="delisted-overlay">
      <text class="delisted-icon">🚫</text>
      <text class="delisted-text">该商品已下架</text>
      <text class="delisted-hint">商品已被管理员移除，暂不可查看</text>
      <view class="delisted-btn" @tap="goBack">
        <text class="delisted-btn-text">返回上一页</text>
      </view>
    </view>

    <!-- 商品图片轮播（仅商品正常时显示） -->
    <template v-if="!isDelisted">
    <swiper class="product-swiper" :indicator-dots="true" :autoplay="true" circular>
      <swiper-item v-for="(img, i) in productImages" :key="i">
        <image class="product-image" :src="img" mode="aspectFill" />
      </swiper-item>
    </swiper>

    <!-- 商品信息 -->
    <view class="product-info">
      <view class="price-row">
        <MyPrice :price="currentPrice" />
        <text v-if="product.originalPrice" class="original-price">¥{{ product.originalPrice }}</text>
        <text class="sales">已售{{ product.sales || 0 }}件</text>
      </view>
      <text class="product-name">{{ product.name }}</text>
      <view class="tags-row" v-if="product.tags && product.tags.length">
        <MyTag v-for="(tag, i) in product.tags" :key="i" :text="tag" type="hot" size="small" />
      </view>
    </view>

    <!-- SKU 选择 -->
    <view class="sku-section">
      <view class="sku-title">选择规格</view>
      <view class="sku-list">
        <view 
          v-for="(sku, i) in skus" 
          :key="i" 
          class="sku-item"
          :class="{ active: selectedSku?.id === sku.id }"
          @tap="selectSku(sku)"
        >
          <text>{{ sku.spec }}</text>
        </view>
      </view>
    </view>

    <!-- 商品详情 -->
    <view class="detail-section">
      <view class="detail-title">商品详情</view>
      <rich-text class="detail-content" :nodes="(product as any).description || ''" />
    </view>
    </template>

    <!-- 底部操作栏（下架时不显示） -->
    <view v-if="!isDelisted" class="bottom-bar">
      <view class="bar-left">
        <view class="bar-icon" @tap="goHome">
          <text>🏠</text>
          <text class="bar-text">首页</text>
        </view>
        <view class="bar-icon" @tap="goCart">
          <text>🛒</text>
          <text class="bar-text">购物车</text>
          <view v-if="cartCount > 0" class="badge">{{ cartCount }}</view>
        </view>
      </view>
      <view class="bar-right">
        <view class="add-cart-btn" @tap="handleAddCart">
          <text>加入购物车</text>
        </view>
        <view class="buy-btn" @tap="handleBuyNow">
          <text>立即购买</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import MyNavBar from '@/components/base/MyNavBar.vue'
import MyPrice from '@/components/base/MyPrice.vue'
import MyTag from '@/components/base/MyTag.vue'
import { getProductDetail } from '@/services/product'
import { useCart } from '@/composables/useCart'
import type { Product } from '@/types'

// 商品数据
const product = ref<Product>({})
// SKU 列表
const skus = ref<any[]>([])
// 当前选中的 SKU
const selectedSku = ref<any>(null)
// 商品图片列表
const productImages = ref<string[]>([])
// 商品是否已下架/不存在
const isDelisted = ref(false)
// 购物车相关
const { cartStore, addCart } = useCart()

// 当前价格（优先使用 SKU 价格）
const currentPrice = computed(() => selectedSku.value?.price || product.value.price || 0)
// 购物车总数量
const cartCount = computed(() => cartStore.totalCount)

// 页面挂载时读取商品 ID 并加载详情
onMounted(async () => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  const options = currentPage.$page?.options || currentPage.options || {}
  const id = Number(options.id)
  
  if (id) {
    try {
      const res = await getProductDetail(id)
      product.value = res.product
      skus.value = res.skus || []
      productImages.value = (product.value.images || [product.value.mainImage]).filter(Boolean)
      // 默认选中第一个 SKU
      if (skus.value.length > 0) {
        selectedSku.value = skus.value[0]
      }
    } catch (e) {
      // 商品不存在或已下架，设置下架状态
      console.error('获取商品详情失败', e)
      isDelisted.value = true
    }
  }
})

/**
 * 选择 SKU 规格
 */
function selectSku(sku: any) {
  selectedSku.value = sku
}

/**
 * 加入购物车
 */
function handleAddCart() {
  if (!selectedSku.value && skus.value.length > 0) {
    uni.showToast({ title: '请选择规格', icon: 'none' })
    return
  }
  addCart({
    id: Date.now(),
    productId: product.value.id,
    skuId: selectedSku.value?.id || 0,
    productName: product.value.name,
    image: product.value.mainImage,
    spec: selectedSku.value?.spec || '',
    price: currentPrice.value,
    quantity: 1,
    selected: true,
  })
}

/**
 * 立即购买，跳转到订单确认页（仅购买当前商品，不加入购物车）
 */
function handleBuyNow() {
  if (!selectedSku.value && skus.value.length > 0) {
    uni.showToast({ title: '请选择规格', icon: 'none' })
    return
  }
  // 设置立即购买商品（独立于购物车）
  cartStore.setBuyNow({
    id: Date.now(),
    productId: product.value.id,
    skuId: selectedSku.value?.id || 0,
    productName: product.value.name,
    image: product.value.mainImage,
    spec: selectedSku.value?.spec || '',
    price: currentPrice.value,
    quantity: 1,
    selected: true,
  })
  // 跳转订单确认页
  uni.navigateTo({ url: '/pagesB/order/confirm' })
}

/**
 * 跳转到首页
 */
function goHome() {
  uni.switchTab({ url: '/pages/home/home' })
}

/**
 * 跳转到购物车
 */
function goCart() {
  uni.switchTab({ url: '/pages/cart/cart' })
}

/**
 * 返回上一页
 */
function goBack() {
  uni.navigateBack({ delta: 1 })
}
</script>

<style lang="scss" scoped>
.product-detail-page {
  min-height: 100vh;
  background: #F5F5F5;
  padding-bottom: 120rpx;
}

.product-swiper {
  width: 100%;
  height: 750rpx;
}

.product-image {
  width: 100%;
  height: 100%;
}

.product-info {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
  margin-bottom: 16rpx;
}

.price-row {
  display: flex;
  align-items: baseline;
}

.original-price {
  font-size: 24rpx;
  color: #999999;
  text-decoration: line-through;
  margin-left: 16rpx;
}

.sales {
  font-size: 22rpx;
  color: #999999;
  margin-left: auto;
}

.product-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #222222;
  margin: 16rpx 0;
}

.tags-row {
  display: flex;
  gap: 12rpx;
}

.sku-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
  margin-bottom: 16rpx;
}

.sku-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #222222;
  margin-bottom: 16rpx;
}

.sku-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.sku-item {
  padding: 16rpx 32rpx;
  border: 1rpx solid #EEEEEE;
  border-radius: 8rpx;
  font-size: 26rpx;
  color: #666666;
  
  &.active {
    border-color: #E1251B;
    color: #E1251B;
    background: #FFF0E6;
  }
}

.detail-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
}

.detail-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #222222;
  margin-bottom: 16rpx;
}

.detail-content {
  font-size: 26rpx;
  color: #666666;
  line-height: 1.6;
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100rpx;
  background: #FFFFFF;
  display: flex;
  border-top: 1rpx solid #F5F5F5;
}

.bar-left {
  display: flex;
  width: 240rpx;
}

.bar-icon {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.bar-text {
  font-size: 20rpx;
  color: #666666;
}

.badge {
  position: absolute;
  top: 8rpx;
  right: 16rpx;
  background: #E1251B;
  color: #FFFFFF;
  font-size: 20rpx;
  min-width: 32rpx;
  height: 32rpx;
  border-radius: 16rpx;
  text-align: center;
  line-height: 32rpx;
  padding: 0 8rpx;
}

.bar-right {
  flex: 1;
  display: flex;
}

.add-cart-btn, .buy-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #FFFFFF;
}

.add-cart-btn {
  background: #FF6A00;
}

.buy-btn {
  background: #E1251B;
}

/* 商品已下架样式 */
.delisted-overlay {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 200rpx 60rpx 120rpx;
}

.delisted-icon {
  font-size: 120rpx;
  margin-bottom: 32rpx;
}

.delisted-text {
  font-size: 36rpx;
  font-weight: 600;
  color: #222222;
  margin-bottom: 16rpx;
}

.delisted-hint {
  font-size: 26rpx;
  color: #999999;
  margin-bottom: 60rpx;
}

.delisted-btn {
  padding: 24rpx 80rpx;
  background: #E1251B;
  border-radius: 48rpx;
}

.delisted-btn-text {
  font-size: 28rpx;
  color: #FFFFFF;
}
</style>
