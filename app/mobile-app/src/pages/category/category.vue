<template>
  <view class="category-page">
    <!-- 搜索栏 -->
    <view class="search-section">
      <SearchBar v-model="searchKeyword" @search="handleSearch" />
    </view>

    <view class="category-content">
      <!-- 左侧分类列表 -->
      <scroll-view scroll-y class="category-list">
        <view 
          v-for="(cat, i) in categories" 
          :key="i" 
          class="category-item"
          :class="{ active: currentCategoryId === cat.id }"
          @tap="selectCategory(cat)"
        >
          <text class="category-name">{{ cat.name }}</text>
        </view>
      </scroll-view>

      <!-- 右侧商品列表 -->
      <scroll-view scroll-y class="product-list">
        <view v-if="products.length === 0" class="empty">
          <MyEmpty text="暂无商品" />
        </view>
        <view v-else class="product-grid">
          <ProductCard v-for="item in products" :key="item.id" :product="item" />
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import SearchBar from '@/components/base/SearchBar.vue'
import MyEmpty from '@/components/base/MyEmpty.vue'
import ProductCard from '@/components/business/ProductCard.vue'
import { getCategoryTree } from '@/services/category'
import { getProductList } from '@/services/product'
import type { Category, Product } from '@/types'

const searchKeyword = ref('')
const categories = ref<Category[]>([])
const currentCategoryId = ref<number | null>(null)
const products = ref<Product[]>([])

onMounted(async () => {
  try {
    categories.value = await getCategoryTree()
    if (categories.value.length > 0) {
      selectCategory(categories.value[0])
    }
  } catch (e) {
    console.error('获取分类失败', e)
  }
})

watch(currentCategoryId, async (id) => {
  if (id) {
    try {
      products.value = await getProductList({ categoryId: id })
    } catch (e) {
      console.error('获取商品失败', e)
      products.value = []
    }
  }
})

function selectCategory(cat: Category) {
  currentCategoryId.value = cat.id
}

function handleSearch() {
  if (searchKeyword.value.trim()) {
    uni.navigateTo({ url: `/pagesA/product/list?keyword=${searchKeyword.value}` })
  }
}
</script>

<style lang="scss" scoped>
.category-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.search-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
}

.category-content {
  display: flex;
  height: calc(100vh - 120rpx);
}

.category-list {
  width: 200rpx;
  background: #F5F5F5;
}

.category-item {
  padding: 32rpx 24rpx;
  text-align: center;
  border-left: 6rpx solid transparent;
  
  &.active {
    background: #FFFFFF;
    border-left-color: #E1251B;
    
    .category-name {
      color: #E1251B;
      font-weight: 600;
    }
  }
}

.category-name {
  font-size: 28rpx;
  color: #666666;
}

.product-list {
  flex: 1;
  background: #FFFFFF;
  padding: 16rpx;
}

.empty {
  padding: 120rpx 0;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16rpx;
}
</style>
