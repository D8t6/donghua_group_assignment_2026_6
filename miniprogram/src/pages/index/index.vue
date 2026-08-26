<template>
  <view class="page">
    <!-- 顶部搜索栏 -->
    <view class="search-bar" @click="goSearch">
      <view class="search-box">
        <text class="search-icon">🔍</text>
        <text class="search-placeholder">搜索你想要的商品</text>
      </view>
    </view>

    <!-- 轮播 Banner -->
    <swiper class="banner" autoplay circular :interval="3500" indicator-dots indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#ffffff">
      <swiper-item v-for="(b, i) in banners" :key="i">
        <view class="banner-item" :style="b.bg">
          <view class="banner-text">
            <text class="banner-title">{{ b.title }}</text>
            <text class="banner-sub">{{ b.sub }}</text>
          </view>
        </view>
      </swiper-item>
    </swiper>

    <!-- 分类入口 -->
    <view class="category-grid card">
      <view class="category-item" v-for="(c, i) in categories" :key="c.id" @click="goCategory(c)">
        <view class="category-icon" :style="{ background: palette[i % palette.length] }">
          <text>{{ c.name.slice(0, 2) }}</text>
        </view>
        <text class="category-name ellipsis">{{ c.name }}</text>
      </view>
    </view>

    <!-- 限时秒杀 -->
    <view class="section card" v-if="seckill.length">
      <view class="section-header">
        <text class="section-title">限时秒杀</text>
        <text class="section-more" @click="goSeckill">更多 ›</text>
      </view>
      <scroll-view scroll-x class="seckill-scroll" :show-scrollbar="false">
        <view class="seckill-item" v-for="p in seckill" :key="p.id" @click="goDetail(p)">
          <image class="seckill-img" :src="img(p.mainImage)" mode="aspectFill" />
          <text class="seckill-price price">¥{{ formatPrice(p.price) }}</text>
        </view>
      </scroll-view>
    </view>

    <!-- 热销推荐 -->
    <view class="section card" v-if="hot.length">
      <view class="section-header">
        <text class="section-title">热销推荐</text>
      </view>
      <view class="product-grid">
        <view class="product-card" v-for="p in hot" :key="p.id" @click="goDetail(p)">
          <image class="product-img" :src="img(p.mainImage)" mode="aspectFill" />
          <text class="product-name ellipsis-2">{{ p.name }}</text>
          <view class="product-tags" v-if="p.tags && p.tags.length">
            <text class="tag" v-for="t in p.tags.slice(0, 2)" :key="t">{{ t }}</text>
          </view>
          <view class="product-price-row">
            <view class="price-box">
              <text class="price-symbol">¥</text>
              <text class="price">{{ formatPrice(p.price) }}</text>
            </view>
            <text class="sales">已售{{ formatSales(p.sales) }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 新品首发 -->
    <view class="section card" v-if="newList.length">
      <view class="section-header">
        <text class="section-title">新品首发</text>
      </view>
      <view class="product-grid">
        <view class="product-card" v-for="p in newList" :key="p.id" @click="goDetail(p)">
          <image class="product-img" :src="img(p.mainImage)" mode="aspectFill" />
          <text class="product-name ellipsis-2">{{ p.name }}</text>
          <view class="product-price-row">
            <view class="price-box">
              <text class="price-symbol">¥</text>
              <text class="price">{{ formatPrice(p.price) }}</text>
            </view>
            <text class="sales">已售{{ formatSales(p.sales) }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部提示 -->
    <view class="footer-tip">—— 已经到底啦 ——</view>
  </view>
</template>

<script>
import { getCategoryTree } from '../../api/category'
import { getHotProducts, getNewProducts, getSeckillProducts } from '../../api/product'
import { resolveImage } from '../../config'
import { formatPrice, formatSales } from '../../utils/format'

export default {
  data() {
    return {
      banners: [
        { title: '618 巅峰大促', sub: '全场满减 · 限时抢购', bg: 'background: linear-gradient(135deg, #e1251b, #ff6a00);' },
        { title: '数码新品首发', sub: '尖货抢先体验', bg: 'background: linear-gradient(135deg, #1a73e8, #00c6fb);' },
        { title: '限时秒杀', sub: '低至 1 折 · 手慢无', bg: 'background: linear-gradient(135deg, #ff6a00, #ffb300);' }
      ],
      palette: ['#ff6a00', '#1a73e8', '#00b578', '#ff4d6d', '#7c5cff', '#00a3a3'],
      categories: [],
      seckill: [],
      hot: [],
      newList: []
    }
  },
  onLoad() {
    this.loadData()
  },
  onPullDownRefresh() {
    this.loadData().finally(() => uni.stopPullDownRefresh())
  },
  methods: {
    formatPrice,
    formatSales,
    img(path) {
      return resolveImage(path)
    },
    async loadData() {
      try {
        // 并行拉取分类与三组商品数据
        const [cats, seckill, hot, newList] = await Promise.all([
          getCategoryTree(),
          getSeckillProducts(),
          getHotProducts(),
          getNewProducts()
        ])
        this.categories = (cats || []).filter(c => c.parentId === 0).slice(0, 8)
        this.seckill = (seckill || []).slice(0, 6)
        this.hot = (hot || []).slice(0, 6)
        this.newList = (newList || []).slice(0, 6)
      } catch (e) {
        console.error('首页数据加载失败', e)
      }
    },
    goSearch() {
      uni.navigateTo({ url: '/pages/product/list?focus=1' })
    },
    goSeckill() {
      uni.navigateTo({ url: '/pages/product/list?sort=seckill' })
    },
    goCategory(c) {
      uni.navigateTo({ url: '/pages/product/list?categoryId=' + c.id })
    },
    goDetail(p) {
      uni.navigateTo({ url: '/pages/product/detail?id=' + p.id })
    }
  }
}
</script>

<style>
.page {
  padding: 20rpx;
}

/* 搜索栏 */
.search-bar {
  padding: 12rpx 0 20rpx;
}
.search-box {
  display: flex;
  align-items: center;
  background-color: #ffffff;
  border-radius: 40rpx;
  padding: 16rpx 28rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
}
.search-icon {
  margin-right: 12rpx;
}
.search-placeholder {
  color: #999999;
  font-size: 26rpx;
}

/* Banner */
.banner {
  height: 280rpx;
  border-radius: 20rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
}
.banner-item {
  height: 280rpx;
  display: flex;
  align-items: center;
  padding: 0 40rpx;
}
.banner-text {
  display: flex;
  flex-direction: column;
}
.banner-title {
  color: #ffffff;
  font-size: 44rpx;
  font-weight: 700;
}
.banner-sub {
  color: rgba(255, 255, 255, 0.9);
  font-size: 26rpx;
  margin-top: 12rpx;
}

/* 分类 */
.category-grid {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 20rpx;
}
.category-item {
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 16rpx 0;
}
.category-icon {
  width: 88rpx;
  height: 88rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 30rpx;
  font-weight: 600;
}
.category-name {
  font-size: 24rpx;
  color: #333333;
  margin-top: 12rpx;
  max-width: 140rpx;
}

/* 区块 */
.section {
  margin-bottom: 20rpx;
}
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20rpx;
}
.section-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #333333;
  border-left: 8rpx solid #e1251b;
  padding-left: 16rpx;
}
.section-more {
  font-size: 24rpx;
  color: #999999;
}

/* 秒杀横向滚动 */
.seckill-scroll {
  white-space: nowrap;
}
.seckill-item {
  display: inline-block;
  width: 200rpx;
  margin-right: 20rpx;
  vertical-align: top;
}
.seckill-img {
  width: 200rpx;
  height: 200rpx;
  border-radius: 12rpx;
  background-color: #f0f0f0;
}
.seckill-price {
  display: block;
  margin-top: 8rpx;
  font-size: 30rpx;
}

/* 商品网格 */
.product-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}
.product-card {
  width: 48.5%;
  margin-bottom: 24rpx;
}
.product-img {
  width: 100%;
  height: 320rpx;
  border-radius: 12rpx;
  background-color: #f0f0f0;
}
.product-name {
  font-size: 26rpx;
  color: #333333;
  line-height: 1.4;
  margin-top: 12rpx;
  height: 72rpx;
}
.product-tags {
  margin-top: 8rpx;
  display: flex;
  flex-wrap: wrap;
}
.tag {
  font-size: 20rpx;
  color: #e1251b;
  border: 1rpx solid #e1251b;
  border-radius: 6rpx;
  padding: 2rpx 8rpx;
  margin-right: 8rpx;
}
.product-price-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-top: 8rpx;
}
.price-box {
  display: flex;
  align-items: baseline;
}
.price {
  font-size: 34rpx;
}
.sales {
  font-size: 22rpx;
  color: #999999;
}

/* 底部 */
.footer-tip {
  text-align: center;
  color: #cccccc;
  font-size: 24rpx;
  padding: 30rpx 0;
}
</style>
