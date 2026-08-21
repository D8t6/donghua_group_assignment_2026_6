<template>
  <view class="product-list-page">
    <!-- 顶部导航栏 -->
    <MyNavBar title="商品管理" :showBack="true">
      <template #right>
        <view class="nav-add" @tap="goAdd">
          <text class="nav-add-icon">+</text>
        </view>
      </template>
    </MyNavBar>

    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-input-wrap">
        <text class="search-icon">🔍</text>
        <input
          class="search-input"
          v-model="keyword"
          placeholder="搜索商品名称"
          placeholder-class="search-placeholder"
          confirm-type="search"
          @confirm="handleSearch"
        />
        <text
          v-if="keyword"
          class="search-clear"
          @tap="clearKeyword"
        >×</text>
      </view>
      <view class="search-btn" @tap="handleSearch">
        <text class="search-btn-text">搜索</text>
      </view>
    </view>

    <!-- 状态筛选标签 -->
    <view class="filter-tabs">
      <view
        v-for="tab in statusTabs"
        :key="tab.value"
        class="filter-tab"
        :class="{ active: currentStatus === tab.value }"
        @tap="switchTab(tab.value)"
      >
        <text class="filter-tab-text">{{ tab.label }}</text>
        <view v-if="currentStatus === tab.value" class="filter-tab-line" />
      </view>
    </view>

    <!-- 商品列表 -->
    <scroll-view
      scroll-y
      class="product-scroll"
      @scrolltolower="loadMore"
      :style="{ height: scrollHeight + 'px' }"
    >
      <!-- 加载中 -->
      <view v-if="loading && list.length === 0" class="loading-wrap">
        <MyLoading text="加载商品中..." />
      </view>

      <!-- 空状态 -->
      <view v-else-if="!loading && list.length === 0" class="empty-wrap">
        <MyEmpty
          text="暂无商品数据"
          :showAction="true"
          actionText="去添加商品"
          @action="goAdd"
        />
      </view>

      <!-- 商品列表 -->
      <view v-else class="product-list">
        <view
          v-for="item in list"
          :key="item.id"
          class="product-card"
        >
          <!-- 商品图片 -->
          <view class="card-image-wrap">
            <image
              class="card-image"
              :src="item.mainImage || '/static/images/empty.png'"
              mode="aspectFill"
            />
            <!-- 状态标签 -->
            <view
              class="card-status-tag"
              :class="item.status === 1 ? 'on' : 'off'"
            >
              <text class="status-tag-text">
                {{ item.status === 1 ? '上架' : '下架' }}
              </text>
            </view>
          </view>

          <!-- 商品信息 -->
          <view class="card-info">
            <text class="card-name">{{ item.name }}</text>
            <view class="card-price-row">
              <text class="card-price">¥{{ (item.minPrice || item.price || 0).toFixed(2) }}</text>
              <text v-if="item.originalPrice" class="card-original-price">
                ¥{{ item.originalPrice.toFixed(2) }}
              </text>
            </view>
            <view class="card-meta">
              <text class="card-stock">库存: {{ item.totalStock ?? '—' }}</text>
              <text class="card-sales">销量: {{ item.sales ?? 0 }}</text>
            </view>
          </view>

          <!-- 操作栏 -->
          <view class="card-actions">
            <view class="action-btn" @tap="goEdit(item.id)">
              <text class="action-icon">✏️</text>
              <text class="action-text">编辑</text>
            </view>
            <view
              class="action-btn"
              @tap="toggleStatus(item)"
            >
              <text class="action-icon">{{ item.status === 1 ? '⬇️' : '⬆️' }}</text>
              <text class="action-text">{{ item.status === 1 ? '下架' : '上架' }}</text>
            </view>
            <view class="action-btn danger" @tap="confirmDelete(item)">
              <text class="action-icon">🗑️</text>
              <text class="action-text">删除</text>
            </view>
          </view>
        </view>

        <!-- 加载更多提示 -->
        <view class="load-more">
          <MyLoading v-if="loading" text="加载更多..." />
          <text v-else-if="noMore" class="no-more-text">— 没有更多了 —</text>
        </view>
      </view>
    </scroll-view>

    <!-- FAB 添加按钮 -->
    <view class="fab" @tap="goAdd">
      <text class="fab-icon">+</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow, onPullDownRefresh } from '@dcloudio/uni-app'
import MyNavBar from '@/components/base/MyNavBar.vue'
import MyLoading from '@/components/base/MyLoading.vue'
import MyEmpty from '@/components/base/MyEmpty.vue'
import { getSellerProducts, deleteProduct, updateProductStatus } from '@/services/seller'
import { useSellerStore } from '@/stores/seller'
import type { Product } from '@/types'

/** 商家状态管理 */
const sellerStore = useSellerStore()

/** 搜索关键词 */
const keyword = ref('')
/** 当前状态筛选: -1 全部, 0 下架, 1 上架 */
const currentStatus = ref(-1)
/** 商品列表 */
const list = ref<Product[]>([])
/** 加载状态 */
const loading = ref(false)
/** 当前页码 */
const page = ref(1)
/** 每页条数 */
const pageSize = ref(10)
/** 总页数 */
const totalPages = ref(1)
/** 页面可用高度（用于 scroll-view） */
const scrollHeight = ref(600)

/** 是否没有更多数据 */
const noMore = computed(() => page.value >= totalPages.value)

/** 状态筛选标签 */
const statusTabs = [
  { label: '全部', value: -1 },
  { label: '已上架', value: 1 },
  { label: '已下架', value: 0 },
]

/** 页面显示时初始化 */
onShow(() => {
  sellerStore.initFromStorage()
  // 计算 scroll-view 高度
  const sysInfo = uni.getSystemInfoSync()
  scrollHeight.value = sysInfo.windowHeight - 300 // 减去搜索栏+筛选栏高度
  // 重置并加载
  page.value = 1
  list.value = []
  loadProducts()
})

// 下拉刷新：重置分页并重新加载商品列表
onPullDownRefresh(async () => {
  try {
    page.value = 1
    list.value = []
    await loadProducts()
  } catch (e) {
    console.error('刷新失败', e)
  } finally {
    uni.stopPullDownRefresh()
  }
})

/** 加载商品列表 */
async function loadProducts() {
  loading.value = true
  try {
    const params: Record<string, any> = {
      page: page.value,
      size: pageSize.value,
    }
    // 关键词搜索
    if (keyword.value.trim()) {
      params.keyword = keyword.value.trim()
    }
    // 状态筛选
    if (currentStatus.value >= 0) {
      params.status = currentStatus.value
    }
    const res = await getSellerProducts(params)
    list.value = res.list || []
    totalPages.value = res.totalPages || 1
  } catch (e) {
    console.error('获取商品列表失败', e)
    uni.showToast({ title: '加载失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}

/** 触底加载更多 */
function loadMore() {
  if (loading.value || noMore.value) return
  page.value++
  loadMoreData()
}

/** 加载下一页数据（追加到列表） */
async function loadMoreData() {
  loading.value = true
  try {
    const params: Record<string, any> = {
      page: page.value,
      size: pageSize.value,
    }
    if (keyword.value.trim()) {
      params.keyword = keyword.value.trim()
    }
    if (currentStatus.value >= 0) {
      params.status = currentStatus.value
    }
    const res = await getSellerProducts(params)
    list.value = [...list.value, ...(res.list || [])]
    totalPages.value = res.totalPages || 1
  } catch (e) {
    console.error('加载更多失败', e)
    page.value-- // 回退页码
  } finally {
    loading.value = false
  }
}

/** 执行搜索 */
function handleSearch() {
  page.value = 1
  list.value = []
  loadProducts()
}

/** 清空搜索关键词 */
function clearKeyword() {
  keyword.value = ''
  handleSearch()
}

/** 切换状态筛选 */
function switchTab(status: number) {
  if (currentStatus.value === status) return
  currentStatus.value = status
  page.value = 1
  list.value = []
  loadProducts()
}

/** 跳转添加商品 */
function goAdd() {
  uni.navigateTo({ url: '/pagesD/seller/product-edit' })
}

/** 跳转编辑商品 */
function goEdit(id: number) {
  uni.navigateTo({ url: `/pagesD/seller/product-edit?id=${id}` })
}

/** 切换商品上下架状态 */
async function toggleStatus(item: Product) {
  const newStatus = item.status === 1 ? 0 : 1
  const actionText = newStatus === 1 ? '上架' : '下架'

  uni.showModal({
    title: '确认操作',
    content: `确定要${actionText}该商品吗？`,
    confirmColor: '#E1251B',
    success: async (res) => {
      if (!res.confirm) return
      try {
        await updateProductStatus(item.id, newStatus)
        item.status = newStatus as 0 | 1
        uni.showToast({ title: `已${actionText}`, icon: 'success' })
      } catch (e) {
        console.error(`${actionText}失败`, e)
        uni.showToast({ title: `${actionText}失败`, icon: 'none' })
      }
    },
  })
}

/** 确认删除商品 */
function confirmDelete(item: Product) {
  uni.showModal({
    title: '确认删除',
    content: `确定要删除「${item.name}」吗？此操作不可恢复。`,
    confirmColor: '#E1251B',
    success: async (res) => {
      if (!res.confirm) return
      try {
        await deleteProduct(item.id)
        list.value = list.value.filter((p) => p.id !== item.id)
        uni.showToast({ title: '已删除', icon: 'success' })
      } catch (e) {
        console.error('删除失败', e)
        uni.showToast({ title: '删除失败', icon: 'none' })
      }
    },
  })
}
</script>

<style lang="scss" scoped>
/* 页面容器 */
.product-list-page {
  min-height: 100vh;
  background: $bg-page;
}

/* 顶部导航添加按钮 */
.nav-add {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-add-icon {
  font-size: 44rpx;
  color: $brand-primary;
  font-weight: $font-weight-bold;
}

/* 搜索栏 */
.search-bar {
  display: flex;
  align-items: center;
  padding: $spacing-sm $spacing-md;
  background: $bg-card;
  gap: $spacing-sm;
}

.search-input-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  background: $bg-page;
  border-radius: $radius-round;
  padding: 0 $spacing-md;
  height: 72rpx;
}

.search-icon {
  font-size: 28rpx;
  margin-right: $spacing-xs;
}

.search-input {
  flex: 1;
  font-size: $font-size-base;
  color: $text-primary;
}

.search-placeholder {
  color: $text-light;
  font-size: $font-size-base;
}

.search-clear {
  font-size: 36rpx;
  color: $text-light;
  padding: 0 $spacing-xs;
}

.search-btn {
  padding: 0 $spacing-md;
  height: 72rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: $gradient-primary;
  border-radius: $radius-round;
}

.search-btn-text {
  font-size: $font-size-sm;
  color: $text-white;
  font-weight: $font-weight-medium;
}

/* 状态筛选标签 */
.filter-tabs {
  display: flex;
  background: $bg-card;
  padding: 0 $spacing-md;
  border-bottom: 1rpx solid $border-color;
}

.filter-tab {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-base 0;
}

.filter-tab-text {
  font-size: $font-size-base;
  color: $text-secondary;
  transition: color 0.2s;
}

.filter-tab.active .filter-tab-text {
  color: $brand-primary;
  font-weight: $font-weight-bold;
}

.filter-tab-line {
  position: absolute;
  bottom: 0;
  width: 48rpx;
  height: 4rpx;
  border-radius: 2rpx;
  background: $brand-primary;
}

/* 滚动区域 */
.product-scroll {
  background: $bg-page;
}

.loading-wrap,
.empty-wrap {
  padding: 120rpx 0;
}

/* 商品列表 */
.product-list {
  padding: $spacing-sm;
}

/* 商品卡片 */
.product-card {
  background: $bg-card;
  border-radius: $radius-md;
  margin-bottom: $spacing-sm;
  overflow: hidden;
  box-shadow: $shadow-sm;
}

/* 图片区域 */
.card-image-wrap {
  position: relative;
  width: 100%;
  height: 320rpx;
}

.card-image {
  width: 100%;
  height: 100%;
}

.card-status-tag {
  position: absolute;
  top: $spacing-sm;
  left: 0;
  padding: 4rpx $spacing-sm 4rpx $spacing-base;
  border-radius: 0 $radius-round $radius-round 0;
  background: rgba(0, 0, 0, 0.5);
}

.card-status-tag.on {
  background: rgba($color-success, 0.85);
}

.card-status-tag.off {
  background: rgba($text-light, 0.85);
}

.status-tag-text {
  font-size: $font-size-xs;
  color: $text-white;
  font-weight: $font-weight-medium;
}

/* 商品信息 */
.card-info {
  padding: $spacing-base $spacing-md $spacing-xs;
}

.card-name {
  font-size: $font-size-md;
  color: $text-primary;
  font-weight: $font-weight-medium;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
  margin-bottom: $spacing-xs;
}

.card-price-row {
  display: flex;
  align-items: baseline;
  gap: $spacing-xs;
  margin-bottom: $spacing-xs;
}

.card-price {
  font-size: $font-size-lg;
  color: $text-price;
  font-weight: $font-weight-bold;
}

.card-original-price {
  font-size: $font-size-sm;
  color: $text-light;
  text-decoration: line-through;
}

.card-meta {
  display: flex;
  gap: $spacing-md;
}

.card-stock,
.card-sales {
  font-size: $font-size-sm;
  color: $text-light;
}

/* 操作栏 */
.card-actions {
  display: flex;
  border-top: 1rpx solid $border-color-light;
  padding: $spacing-sm 0;
}

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6rpx;
  padding: $spacing-xs 0;
}

.action-btn + .action-btn {
  border-left: 1rpx solid $border-color-light;
}

.action-icon {
  font-size: 26rpx;
}

.action-text {
  font-size: $font-size-sm;
  color: $text-secondary;
}

.action-btn.danger .action-text {
  color: $color-danger;
}

/* 加载更多 */
.load-more {
  padding: $spacing-md 0 $spacing-xl;
  display: flex;
  justify-content: center;
}

.no-more-text {
  font-size: $font-size-sm;
  color: $text-light;
}

/* FAB 悬浮按钮 */
.fab {
  position: fixed;
  right: 40rpx;
  bottom: 120rpx;
  width: 112rpx;
  height: 112rpx;
  border-radius: 50%;
  background: $gradient-primary;
  box-shadow: $shadow-lg;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  transition: transform 0.2s;

  &:active {
    transform: scale(0.9);
  }
}

.fab-icon {
  font-size: 52rpx;
  color: $text-white;
  font-weight: $font-weight-bold;
  line-height: 1;
}
</style>
