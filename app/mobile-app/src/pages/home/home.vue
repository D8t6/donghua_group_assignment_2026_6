<template>
  <view class="home-page">
    <!-- 搜索栏 -->
    <view class="search-section">
      <SearchBar v-model="searchKeyword" @search="handleSearch" />
    </view>

    <!-- 轮播图 -->
    <view class="banner-section">
      <BannerSwiper :banners="banners" @tap="handleBannerTap" />
    </view>

    <!-- 秒杀专区 -->
    <view v-if="seckillProducts.length > 0" class="section seckill-section">
      <view class="section-header">
        <text class="section-title seckill-title">限时秒杀</text>
        <text class="seckill-countdown">抢购中</text>
      </view>
      <scroll-view scroll-x class="product-scroll">
        <view v-for="item in seckillProducts" :key="item.id" class="scroll-item">
          <ProductCard :product="item" />
        </view>
      </scroll-view>
    </view>

    <!-- 分类入口 -->
    <view class="category-section">
      <CategoryGrid :categories="categories" @categoryTap="handleCategoryTap" />
    </view>

    <!-- 热门商品 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">热门商品</text>
        <text class="section-more" @tap="goMore('hot')">查看更多 ></text>
      </view>
      <scroll-view scroll-x class="product-scroll">
        <view v-for="item in hotProducts" :key="item.id" class="scroll-item">
          <ProductCard :product="item" />
        </view>
      </scroll-view>
    </view>

    <!-- 新品推荐 -->
    <view class="section">
      <view class="section-header">
        <text class="section-title">新品推荐</text>
        <text class="section-more" @tap="goMore('new')">查看更多 ></text>
      </view>
      <view class="product-grid">
        <ProductCard v-for="item in newProducts" :key="item.id" :product="item" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onPullDownRefresh } from '@dcloudio/uni-app'
import SearchBar from '@/components/base/SearchBar.vue'
import BannerSwiper from '@/components/business/BannerSwiper.vue'
import CategoryGrid from '@/components/business/CategoryGrid.vue'
import ProductCard from '@/components/business/ProductCard.vue'
import { useProduct } from '@/composables/useProduct'
import { getCategoryTree } from '@/services/category'
import type { Category } from '@/types'

/** 搜索关键词 */
const searchKeyword = ref('')

/** 轮播图数据 */
const banners = ref([
  { id: 1, image: 'https://picsum.photos/seed/banner1/750/300', link: '/pagesA/product/list?categoryId=1' },
  { id: 2, image: 'https://picsum.photos/seed/banner2/750/300', link: '/pagesA/product/list?categoryId=2' },
])

/** 分类数据 */
const categories = ref<Category[]>([])

// 商品数据 composable
const { hotProducts, newProducts, seckillProducts, fetchHotProducts, fetchNewProducts, fetchSeckillProducts } = useProduct()

// 页面加载时并行获取首页数据
onMounted(async () => {
  await Promise.all([
    fetchHotProducts(),
    fetchNewProducts(),
    fetchSeckillProducts(),
    loadCategories(),
  ])
})

// 下拉刷新：重新加载首页所有数据
onPullDownRefresh(async () => {
  try {
    await Promise.all([
      fetchHotProducts(),
      fetchNewProducts(),
      fetchSeckillProducts(),
      loadCategories(),
    ])
  } catch (e) {
    console.error('刷新失败', e)
  } finally {
    uni.stopPullDownRefresh()
  }
})

/** 加载分类树 */
async function loadCategories() {
  try {
    categories.value = await getCategoryTree()
  } catch (e) {
    console.error('获取分类失败', e)
  }
}

/** 处理搜索 */
function handleSearch() {
  if (searchKeyword.value.trim()) {
    uni.navigateTo({ url: `/pagesA/product/list?keyword=${searchKeyword.value}` })
  }
}

/** 轮播图点击 */
function handleBannerTap(banner: any) {
  if (banner.link) {
    uni.navigateTo({ url: banner.link })
  }
}

/** 分类点击 */
function handleCategoryTap(category: Category) {
  uni.navigateTo({ url: `/pagesA/product/list?categoryId=${category.id}` })
}

/** 查看更多 */
function goMore(type: string) {
  uni.navigateTo({ url: `/pagesA/product/list?sort=${type}` })
}
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.search-section {
  background: linear-gradient(135deg, #E1251B, #FF6A00);
  padding: 24rpx 32rpx;
}

.banner-section {
  padding: 24rpx 32rpx;
}

.category-section {
  margin: 0 32rpx 24rpx;
}

.section {
  background: #FFFFFF;
  border-radius: 16rpx;
  margin: 0 32rpx 24rpx;
  padding: 24rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #222222;
}

.section-more {
  font-size: 24rpx;
  color: #999999;
}

.product-scroll {
  white-space: nowrap;
}

.scroll-item {
  display: inline-block;
  width: 280rpx;
  margin-right: 16rpx;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16rpx;
}

.seckill-section {
  background: linear-gradient(135deg, #FFF5F5, #FFFFFF);
  border: 2rpx solid rgba(225, 37, 27, 0.1);
}

.seckill-title {
  color: #E1251B;
}

.seckill-countdown {
  font-size: 22rpx;
  color: #FFFFFF;
  background: #E1251B;
  padding: 4rpx 16rpx;
  border-radius: 999rpx;
}
</style>
