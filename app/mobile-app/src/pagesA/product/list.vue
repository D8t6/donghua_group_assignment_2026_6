<template>
  <view class="product-list-page">
    <!-- 搜索栏 -->
    <view class="search-section">
      <SearchBar v-model="keyword" @search="handleSearch" />
    </view>

    <!-- 排序栏 -->
    <view class="sort-bar">
      <view 
        v-for="(item, i) in sortOptions" 
        :key="i" 
        class="sort-item"
        :class="{ active: currentSort === item.value }"
        @tap="changeSort(item.value)"
      >
        <text>{{ item.label }}</text>
      </view>
    </view>

    <!-- 商品列表 -->
    <scroll-view scroll-y class="product-scroll" @scrolltolower="loadMore">
      <view v-if="loading && products.length === 0" class="loading">
        <MyLoading />
      </view>
      <view v-else-if="products.length === 0" class="empty">
        <MyEmpty text="暂无商品" />
      </view>
      <view v-else class="product-grid">
        <ProductCard v-for="item in products" :key="item.id" :product="item" />
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onPullDownRefresh } from '@dcloudio/uni-app'
import SearchBar from '@/components/base/SearchBar.vue'
import MyLoading from '@/components/base/MyLoading.vue'
import MyEmpty from '@/components/base/MyEmpty.vue'
import ProductCard from '@/components/business/ProductCard.vue'
import { getProductList } from '@/services/product'
import type { Product } from '@/types'

// 搜索关键词
const keyword = ref('')
// 当前排序方式
const currentSort = ref('default')
// 商品列表数据
const products = ref<Product[]>([])
// 加载状态
const loading = ref(false)
// 分类 ID（从页面参数获取）
const categoryId = ref<number | null>(null)
// 分页状态
const page = ref(1)
const pageSize = ref(10)
const noMore = ref(false)

// 排序选项
const sortOptions = [
  { label: '综合', value: 'default' },
  { label: '销量', value: 'sales' },
  { label: '价格↑', value: 'price_asc' },
  { label: '价格↓', value: 'price_desc' },
]

// 页面挂载时读取路由参数并加载数据
onMounted(() => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  const options = currentPage.$page?.options || currentPage.options || {}
  
  if (options.categoryId) {
    categoryId.value = Number(options.categoryId)
  }
  if (options.keyword) {
    keyword.value = options.keyword
  }
  
  loadProducts()
})

// 下拉刷新：重置分页并重新加载商品列表
onPullDownRefresh(async () => {
  try {
    await loadProducts()
  } catch (e) {
    console.error('刷新失败', e)
  } finally {
    uni.stopPullDownRefresh()
  }
})

/**
 * 加载商品列表数据（首页加载 / 重置分页）
 */
async function loadProducts() {
  loading.value = true
  page.value = 1
  noMore.value = false
  try {
    const list = await getProductList({
      categoryId: categoryId.value || undefined,
      keyword: keyword.value || undefined,
      sort: currentSort.value,
      page: page.value,
      size: pageSize.value,
    })
    products.value = list
    if (list.length < pageSize.value) {
      noMore.value = true
    }
  } catch (e) {
    console.error('获取商品列表失败', e)
  } finally {
    loading.value = false
  }
}

/**
 * 切换排序方式
 */
function changeSort(sort: string) {
  currentSort.value = sort
  loadProducts()
}

/**
 * 触发搜索
 */
function handleSearch() {
  loadProducts()
}

/**
 * 触底加载更多（分页加载）
 */
async function loadMore() {
  if (loading.value || noMore.value) return
  loading.value = true
  try {
    page.value += 1
    const list = await getProductList({
      categoryId: categoryId.value || undefined,
      keyword: keyword.value || undefined,
      sort: currentSort.value,
      page: page.value,
      size: pageSize.value,
    })
    if (list.length === 0 || list.length < pageSize.value) {
      noMore.value = true
    }
    products.value = [...products.value, ...list]
  } catch (e) {
    console.error('加载更多失败', e)
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.product-list-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.search-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
}

.sort-bar {
  display: flex;
  background: #FFFFFF;
  padding: 20rpx 32rpx;
  border-bottom: 1rpx solid #F5F5F5;
}

.sort-item {
  flex: 1;
  text-align: center;
  font-size: 26rpx;
  color: #666666;
  
  &.active {
    color: #E1251B;
    font-weight: 600;
  }
}

.product-scroll {
  height: calc(100vh - 200rpx);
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
