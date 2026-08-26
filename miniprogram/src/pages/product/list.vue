<template>
  <view class="list-page">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-box">
        <text class="search-icon">🔍</text>
        <input
          class="search-input"
          v-model="keyword"
          :focus="autoFocus"
          placeholder="搜索商品"
          confirm-type="search"
          @confirm="onSearch"
        />
        <text v-if="keyword" class="clear" @click="clearSearch">✕</text>
      </view>
    </view>

    <!-- 加载中 -->
    <view v-if="loading" class="state">加载中...</view>

    <!-- 商品网格 -->
    <view v-else class="product-grid">
      <view class="product-card" v-for="p in list" :key="p.id" @click="goDetail(p)">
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

    <!-- 空状态 -->
    <view v-if="!loading && !list.length" class="state">没有找到相关商品</view>
  </view>
</template>

<script>
import { getProductList } from '../../api/product'
import { resolveImage } from '../../config'
import { formatPrice, formatSales } from '../../utils/format'

export default {
  data() {
    return {
      keyword: '',
      categoryId: null,
      sort: null,
      autoFocus: false,
      loading: false,
      list: []
    }
  },
  onLoad(options) {
    this.categoryId = options.categoryId ? Number(options.categoryId) : null
    if (options.keyword) this.keyword = decodeURIComponent(options.keyword)
    if (options.sort) this.sort = options.sort
    this.autoFocus = options.focus === '1'
    if (options.title) uni.setNavigationBarTitle({ title: decodeURIComponent(options.title) })
    this.load()
  },
  methods: {
    formatPrice,
    formatSales,
    img(path) {
      return resolveImage(path)
    },
    async load() {
      this.loading = true
      try {
        const params = {}
        if (this.categoryId) params.categoryId = this.categoryId
        if (this.keyword) params.keyword = this.keyword
        if (this.sort) params.sort = this.sort
        this.list = (await getProductList(params)) || []
      } catch (e) {
        this.list = []
      } finally {
        this.loading = false
      }
    },
    onSearch() {
      this.load()
    },
    clearSearch() {
      this.keyword = ''
      this.load()
    },
    goDetail(p) {
      uni.navigateTo({ url: '/pages/product/detail?id=' + p.id })
    }
  }
}
</script>

<style>
.list-page {
  padding: 20rpx;
}
.search-bar {
  margin-bottom: 20rpx;
}
.search-box {
  display: flex;
  align-items: center;
  background-color: #ffffff;
  border-radius: 40rpx;
  padding: 14rpx 28rpx;
}
.search-icon {
  margin-right: 12rpx;
}
.search-input {
  flex: 1;
  font-size: 26rpx;
}
.clear {
  color: #cccccc;
  padding-left: 12rpx;
}
.state {
  text-align: center;
  color: #999999;
  padding: 120rpx 0;
  font-size: 26rpx;
}
.product-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}
.product-card {
  width: 48.5%;
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 16rpx;
  box-sizing: border-box;
  margin-bottom: 20rpx;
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
</style>
