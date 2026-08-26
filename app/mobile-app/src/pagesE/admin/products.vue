<template>
  <view class="admin-products-page">
    <!-- 导航栏 -->
    <MyNavBar title="商品管理" />

    <!-- 搜索 + 分类筛选 -->
    <view class="filter-section">
      <view class="search-row">
        <SearchBar v-model="keyword" placeholder="搜索商品名称" @search="handleSearch" />
      </view>
      <scroll-view scroll-x class="category-scroll">
        <view class="category-list">
          <view
            v-for="cat in categoryTabs"
            :key="cat.value"
            class="category-tag"
            :class="{ active: currentCategory === cat.value }"
            @tap="switchCategory(cat.value)"
          >
            <text class="category-tag-text">{{ cat.label }}</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 商品列表 -->
    <scroll-view scroll-y class="product-scroll" @scrolltolower="loadMore">
      <!-- 加载中 -->
      <view v-if="loading && list.length === 0" class="state-box">
        <MyLoading text="加载商品中..." />
      </view>
      <!-- 空状态 -->
      <view v-else-if="!loading && list.length === 0" class="state-box">
        <MyEmpty text="暂无商品数据" />
      </view>
      <!-- 列表内容 -->
      <view v-else class="product-list">
        <view v-for="item in list" :key="item.id" class="product-card">
          <!-- 商品图片 -->
          <view class="card-left">
            <image
              class="product-img"
              :src="item.mainImage || '/static/images/default-product.png'"
              mode="aspectFill"
            />
          </view>
          <!-- 商品信息 -->
          <view class="card-right">
            <view class="info-top">
              <text class="product-name ellipsis-2">{{ item.name }}</text>
              <view class="status-badge" :class="item.status === 1 ? 'on' : 'off'">
                <text class="status-badge-text">{{ item.status === 1 ? '上架' : '下架' }}</text>
              </view>
            </view>
            <view class="info-mid">
              <view class="price-row">
                <text class="price-symbol">¥</text>
                <text class="price-value">{{ (item.price ?? item.minPrice ?? 0).toFixed(2) }}</text>
                <text v-if="item.originalPrice" class="original-price">¥{{ item.originalPrice.toFixed(2) }}</text>
              </view>
              <text class="stock-text">库存 {{ item.totalStock ?? '-' }}</text>
            </view>
            <!-- 操作按钮 -->
            <view class="info-bottom">
              <view class="action-btn edit-btn" @tap="handleEdit(item)">
                <text class="action-btn-text">编辑</text>
              </view>
              <view class="action-btn delete-btn" @tap="handleDelete(item)">
                <text class="action-btn-text">删除</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onPullDownRefresh } from '@dcloudio/uni-app'
import MyNavBar from '@/components/base/MyNavBar.vue'
import MyLoading from '@/components/base/MyLoading.vue'
import MyEmpty from '@/components/base/MyEmpty.vue'
import SearchBar from '@/components/base/SearchBar.vue'
import { getAdminProducts, deleteAdminProduct } from '@/services/admin'
import type { Product, PageResult } from '@/types'

/** 搜索关键词 */
const keyword = ref('')
/** 当前选中的分类 */
const currentCategory = ref<number | null>(null)
/** 商品列表 */
const list = ref<Product[]>([])
/** 加载状态 */
const loading = ref(false)
/** 当前页码 */
const page = ref(1)
/** 总页数 */
const totalPages = ref(1)

/** 分类筛选标签 */
const categoryTabs = [
  { label: '全部', value: null as number | null },
  { label: '热门', value: -1 },
  { label: '新品', value: -2 },
  { label: '秒杀', value: -3 },
]

/** 页面挂载时加载数据 */
onMounted(() => {
  loadProducts()
})

// 下拉刷新：重置分页并重新加载商品列表
onPullDownRefresh(async () => {
  try {
    await loadProducts(true)
  } catch (e) {
    console.error('刷新失败', e)
  } finally {
    uni.stopPullDownRefresh()
  }
})

/**
 * 加载商品列表
 * @param reset 是否重置列表（切换筛选/搜索时）
 */
async function loadProducts(reset = false) {
  if (reset) {
    page.value = 1
    list.value = []
  }
  loading.value = true
  try {
    // 构建查询参数
    const params: Record<string, any> = {
      page: page.value,
      size: 10,
    }
    if (keyword.value) {
      params.keyword = keyword.value
    }
    if (currentCategory.value !== null) {
      // 特殊分类标签映射为后端可识别的查询
      if (currentCategory.value === -1) params.isHot = true
      else if (currentCategory.value === -2) params.isNew = true
      else if (currentCategory.value === -3) params.isSeckill = true
      else params.categoryId = currentCategory.value
    }
    const res: PageResult<Product> = await getAdminProducts(params as any)
    if (reset || page.value === 1) {
      list.value = res.list || []
    } else {
      list.value = [...list.value, ...(res.list || [])]
    }
    totalPages.value = res.totalPages || 1
  } catch (e) {
    console.error('获取商品列表失败', e)
  } finally {
    loading.value = false
  }
}

/** 触发搜索 */
function handleSearch() {
  loadProducts(true)
}

/** 切换分类 */
function switchCategory(value: number | null) {
  currentCategory.value = value
  loadProducts(true)
}

/** 触底加载更多 */
function loadMore() {
  if (page.value < totalPages.value && !loading.value) {
    page.value++
    loadProducts()
  }
}

/**
 * 编辑商品
 * @param item 商品实体
 */
function handleEdit(item: Product) {
  uni.navigateTo({ url: `/pagesD/seller/product-edit?id=${item.id}` })
}

/**
 * 删除商品
 * @param item 商品实体
 */
async function handleDelete(item: Product) {
  const modalRes = await new Promise<any>((resolve) => {
    uni.showModal({
      title: '确认删除',
      content: `确定要删除商品「${item.name}」吗？删除后不可恢复。`,
      confirmColor: '#E1251B',
      success: resolve,
    })
  })
  if (!modalRes.confirm) return

  try {
    await deleteAdminProduct(item.id)
    uni.showToast({ title: '删除成功', icon: 'success' })
    loadProducts(true)
  } catch (e) {
    console.error('删除商品失败', e)
    uni.showToast({ title: '删除失败', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.admin-products-page {
  min-height: 100vh;
  background: $bg-page;
}

/* ========== 筛选区 ========== */
.filter-section {
  background: $bg-card;
  padding-bottom: $spacing-sm;
}

.search-row {
  padding: $spacing-sm $spacing-md;
}

.category-scroll {
  white-space: nowrap;
  padding: 0 $spacing-md;
}

.category-list {
  display: inline-flex;
  gap: $spacing-sm;
  padding: $spacing-xs 0;
}

.category-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-xs $spacing-base;
  border-radius: $radius-round;
  background: $bg-page;
  transition: all 0.2s ease;

  &.active {
    background: $brand-primary;

    .category-tag-text {
      color: $text-white;
    }
  }
}

.category-tag-text {
  font-size: $font-size-sm;
  color: $text-secondary;
  white-space: nowrap;
}

/* ========== 列表滚动区 ========== */
.product-scroll {
  height: calc(100vh - 320rpx);
  padding: $spacing-sm;
}

.state-box {
  padding: 120rpx 0;
}

/* ========== 商品卡片 ========== */
.product-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
}

.product-card {
  display: flex;
  background: $bg-card;
  border-radius: $radius-base;
  padding: $spacing-base;
  box-shadow: $shadow-sm;
}

.card-left {
  flex-shrink: 0;
  margin-right: $spacing-base;
}

.product-img {
  width: 160rpx;
  height: 160rpx;
  border-radius: $radius-sm;
  background: $bg-page;
}

.card-right {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
}

/* 顶部：名称 + 状态 */
.info-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: $spacing-sm;
}

.product-name {
  flex: 1;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $text-primary;
  line-height: 1.4;
}

.status-badge {
  flex-shrink: 0;
  padding: 4rpx $spacing-xs;
  border-radius: $radius-xs;
  font-size: $font-size-xs;

  &.on {
    background: rgba($brand-primary, 0.1);

    .status-badge-text { color: $brand-primary; }
  }

  &.off {
    background: rgba($text-light, 0.15);

    .status-badge-text { color: $text-light; }
  }
}

.status-badge-text {
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
}

/* 中部：价格 + 库存 */
.info-mid {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: $spacing-xs;
}

.price-row {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: $font-size-sm;
  color: $text-price;
  font-weight: $font-weight-bold;
}

.price-value {
  font-size: $font-size-xl;
  color: $text-price;
  font-weight: $font-weight-bold;
}

.original-price {
  margin-left: $spacing-xs;
  font-size: $font-size-sm;
  color: $text-light;
  text-decoration: line-through;
}

.stock-text {
  font-size: $font-size-sm;
  color: $text-light;
}

/* 底部：操作按钮 */
.info-bottom {
  display: flex;
  justify-content: flex-end;
  gap: $spacing-sm;
  margin-top: $spacing-sm;
}

.action-btn {
  padding: $spacing-xs $spacing-base;
  border-radius: $radius-sm;
  transition: opacity 0.2s;
}

.edit-btn {
  background: rgba($brand-primary, 0.08);

  .action-btn-text { color: $brand-primary; }
}

.delete-btn {
  background: rgba($text-light, 0.12);

  .action-btn-text { color: $text-light; }
}

.action-btn-text {
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
}
</style>
