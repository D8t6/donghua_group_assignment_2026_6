<template>
  <view class="search-page">
    <!-- 搜索栏 -->
    <view class="search-section">
      <SearchBar v-model="keyword" @search="handleSearch" :auto-focus="true" />
    </view>

    <!-- 搜索历史 -->
    <view class="history-section" v-if="history.length > 0 && products.length === 0">
      <view class="section-header">
        <text class="section-title">搜索历史</text>
        <text class="clear-btn" @tap="clearHistory">清空</text>
      </view>
      <view class="history-list">
        <view 
          v-for="(item, i) in history" 
          :key="i" 
          class="history-item"
          @tap="tapHistory(item)"
        >
          <text>{{ item }}</text>
        </view>
      </view>
    </view>

    <!-- 搜索结果 -->
    <scroll-view scroll-y class="result-scroll">
      <view v-if="loading" class="loading">
        <MyLoading />
      </view>
      <view v-else-if="products.length === 0 && keyword" class="empty">
        <MyEmpty text="未找到相关商品" />
      </view>
      <view v-else-if="products.length > 0" class="product-grid">
        <ProductCard v-for="item in products" :key="item.id" :product="item" />
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import SearchBar from '@/components/base/SearchBar.vue'
import MyLoading from '@/components/base/MyLoading.vue'
import MyEmpty from '@/components/base/MyEmpty.vue'
import ProductCard from '@/components/business/ProductCard.vue'
import { searchProducts } from '@/services/product'
import type { Product } from '@/types'

// 搜索关键词
const keyword = ref('')
// 搜索结果列表
const products = ref<Product[]>([])
// 加载状态
const loading = ref(false)
// 搜索历史记录
const history = ref<string[]>([])

// 页面挂载时加载搜索历史
onMounted(() => {
  const stored = uni.getStorageSync('searchHistory')
  if (stored) {
    try {
      history.value = JSON.parse(stored)
    } catch (e) {
      history.value = []
    }
  }
})

/**
 * 执行搜索
 */
async function handleSearch() {
  if (!keyword.value.trim()) return
  
  addToHistory(keyword.value)
  loading.value = true
  try {
    products.value = await searchProducts(keyword.value)
  } catch (e) {
    console.error('搜索失败', e)
  } finally {
    loading.value = false
  }
}

/**
 * 点击搜索历史项，触发搜索
 */
function tapHistory(item: string) {
  keyword.value = item
  handleSearch()
}

/**
 * 将关键词添加到搜索历史
 * - 去重：如果已存在则移到最前面
 * - 上限：最多保留 10 条
 */
function addToHistory(kw: string) {
  const index = history.value.indexOf(kw)
  if (index > -1) {
    history.value.splice(index, 1)
  }
  history.value.unshift(kw)
  if (history.value.length > 10) {
    history.value = history.value.slice(0, 10)
  }
  uni.setStorageSync('searchHistory', JSON.stringify(history.value))
}

/**
 * 清空搜索历史
 */
function clearHistory() {
  history.value = []
  uni.removeStorageSync('searchHistory')
}
</script>

<style lang="scss" scoped>
.search-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.search-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
}

.history-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
  margin-top: 16rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #222222;
}

.clear-btn {
  font-size: 24rpx;
  color: #999999;
}

.history-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.history-item {
  padding: 12rpx 24rpx;
  background: #F5F5F5;
  border-radius: 999rpx;
  font-size: 24rpx;
  color: #666666;
}

.result-scroll {
  padding: 16rpx;
}

.loading, .empty {
  padding: 120rpx 0;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16rpx;
}
</style>
