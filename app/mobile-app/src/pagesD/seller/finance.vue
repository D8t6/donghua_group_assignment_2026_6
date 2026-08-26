<template>
  <view class="finance-page">
    <!-- 导航栏 -->
    <MyNavBar title="财务中心" />

    <scroll-view
      class="page-scroll"
      scroll-y
      :style="{ height: scrollHeight + 'px' }"
    >
      <!-- 顶部概览区域 -->
      <view class="overview-header">
        <text class="overview-title">经营概览</text>
        <view class="stat-grid">
          <view class="stat-card">
            <text class="stat-value">¥{{ formatMoney(statCards[0].value) }}</text>
            <text class="stat-label">{{ statCards[0].label }}</text>
          </view>
          <view class="stat-card">
            <text class="stat-value">¥{{ formatMoney(statCards[1].value) }}</text>
            <text class="stat-label">{{ statCards[1].label }}</text>
          </view>
          <view class="stat-card">
            <text class="stat-value">¥{{ formatMoney(statCards[2].value) }}</text>
            <text class="stat-label">{{ statCards[2].label }}</text>
          </view>
          <view class="stat-card">
            <text class="stat-value">¥{{ formatMoney(statCards[3].value) }}</text>
            <text class="stat-label">{{ statCards[3].label }}</text>
          </view>
        </view>
      </view>

      <!-- 加载状态 -->
      <MyLoading v-if="loading" text="加载财务数据..." />

      <template v-else>
        <!-- 订单指标快照 -->
        <view class="metric-section">
          <view class="metric-row">
            <view class="metric-item">
              <text class="metric-num">{{ overview?.todayOrders ?? 0 }}</text>
              <text class="metric-label">今日订单</text>
            </view>
            <view class="metric-divider" />
            <view class="metric-item">
              <text class="metric-num">{{ overview?.validOrders ?? 0 }}</text>
              <text class="metric-label">有效订单</text>
            </view>
            <view class="metric-divider" />
            <view class="metric-item">
              <text class="metric-num">¥{{ formatMoney(overview?.avgOrderAmount ?? 0) }}</text>
              <text class="metric-label">笔均客单</text>
            </view>
          </view>
        </view>

        <!-- 收入趋势 -->
        <view class="section-card">
          <view class="section-header">
            <text class="section-title">收入趋势</text>
            <text class="section-subtitle">近{{ trendData.length }}日</text>
          </view>
          <view v-if="trendData.length === 0" class="section-empty">
            <text class="empty-text">暂无趋势数据</text>
          </view>
          <view v-else class="trend-list">
            <view
              v-for="(item, idx) in trendData"
              :key="idx"
              class="trend-item"
            >
              <text class="trend-date">{{ formatDate(item.date) }}</text>
              <view class="trend-bar-wrap">
                <view
                  class="trend-bar"
                  :style="{ width: getBarWidth(item.amount) + '%' }"
                />
              </view>
              <text class="trend-amount">¥{{ formatMoney(item.amount) }}</text>
            </view>
          </view>
        </view>

        <!-- 热销商品排行 -->
        <view class="section-card">
          <view class="section-header">
            <text class="section-title">热销排行</text>
          </view>
          <view v-if="topProducts.length === 0" class="section-empty">
            <text class="empty-text">暂无热销数据</text>
          </view>
          <view v-else class="product-list">
            <view
              v-for="(item, idx) in topProducts"
              :key="item.productId"
              class="product-item"
            >
              <view class="rank-badge" :class="getRankClass(idx)">
                <text class="rank-text">{{ idx + 1 }}</text>
              </view>
              <view class="product-info">
                <text class="product-name">{{ item.productName }}</text>
                <view class="product-meta">
                  <text class="meta-text">销量 {{ item.quantity }}</text>
                  <text class="meta-dot">·</text>
                  <text class="meta-text">¥{{ formatMoney(item.amount) }}</text>
                </view>
              </view>
            </view>
          </view>
        </view>

        <!-- 最近订单 -->
        <view class="section-card">
          <view class="section-header">
            <text class="section-title">最近订单</text>
          </view>
          <view v-if="recentOrders.length === 0" class="section-empty">
            <text class="empty-text">暂无订单数据</text>
          </view>
          <view v-else class="order-list">
            <view
              v-for="order in recentOrders"
              :key="order.orderId"
              class="order-item"
            >
              <view class="order-top">
                <text class="order-no">{{ order.orderNo }}</text>
                <view class="order-status" :class="'status-' + order.status">
                  <text class="status-text">{{ getStatusLabel(order.status) }}</text>
                </view>
              </view>
              <view class="order-bottom">
                <text class="order-time">{{ order.createTime }}</text>
                <text class="order-amount">¥{{ formatMoney(order.payAmount) }}</text>
              </view>
            </view>
          </view>
        </view>

        <!-- 底部留白 -->
        <view class="footer-spacer" />
      </template>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import MyNavBar from '@/components/base/MyNavBar.vue'
import MyLoading from '@/components/base/MyLoading.vue'
import {
  getFinanceOverview,
  getFinanceTrend,
  getTopProducts,
  getFinanceOrders,
} from '@/services/seller'
import type {
  FinanceOverview,
  FinanceTrendItem,
  TopProduct,
  FinanceOrderItem,
} from '@/types'

/** 页面滚动区域高度（状态栏 + 导航栏之后） */
const scrollHeight = ref(0)

/** 加载状态 */
const loading = ref(true)

/** 财务概览数据 */
const overview = ref<FinanceOverview | null>(null)

/** 收入趋势数据 */
const trendData = ref<FinanceTrendItem[]>([])

/** 热销商品排行 */
const topProducts = ref<TopProduct[]>([])

/** 最近订单 */
const recentOrders = ref<FinanceOrderItem[]>([])

/**
 * 四大核心指标卡片
 * 总收入 = 今日销售额，本月收入 = 本月销售额
 * 待结算 ≈ 近一周销售（平台结算周期内），已结算 = 本月剩余已清算
 */
const statCards = computed(() => {
  const o = overview.value
  const monthSales = o?.monthSales ?? 0
  const weekSales = o?.weekSales ?? 0
  return [
    { label: '总收入', value: o?.todaySales ?? 0 },
    { label: '本月收入', value: monthSales },
    { label: '待结算', value: weekSales },
    { label: '已结算', value: Math.max(monthSales - weekSales, 0) },
  ]
})

/** 趋势数据中最大金额（用于计算柱状条宽度） */
const maxTrendAmount = computed(() => {
  if (trendData.value.length === 0) return 1
  return Math.max(...trendData.value.map((t) => t.amount), 1)
})

/* ========================= 工具方法 ========================= */

/** 格式化金额：千分位 + 两位小数 */
function formatMoney(val: number): string {
  return val.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/** 格式化日期：2024-01-15 → 01-15 */
function formatDate(dateStr: string): string {
  const parts = dateStr.split('-')
  if (parts.length >= 3) return `${parts[1]}-${parts[2]}`
  return dateStr
}

/** 趋势柱状条宽度百分比 */
function getBarWidth(amount: number): number {
  return Math.round((amount / maxTrendAmount.value) * 100)
}

/** 排名样式 class：前三名高亮 */
function getRankClass(idx: number): string {
  if (idx === 0) return 'rank-1'
  if (idx === 1) return 'rank-2'
  if (idx === 2) return 'rank-3'
  return ''
}

/** 订单状态中文映射 */
function getStatusLabel(status: string): string {
  const map: Record<string, string> = {
    PENDING: '待付款',
    PAID: '已付款',
    SHIPPED: '已发货',
    COMPLETED: '已完成',
    CANCELLED: '已取消',
  }
  return map[status] || status
}

/* ========================= 数据加载 ========================= */

onLoad(() => {
  // 计算可用滚动高度
  const sysInfo = uni.getSystemInfoSync()
  scrollHeight.value = sysInfo.windowHeight - 44 // 减去导航栏高度
  loadData()
})

/** 并发加载全部财务数据 */
async function loadData() {
  loading.value = true
  try {
    const [overviewData, trendItems, productsData, ordersData] = await Promise.all([
      getFinanceOverview(),
      getFinanceTrend(7),
      getTopProducts(),
      getFinanceOrders({ page: 1, size: 5 }),
    ])
    overview.value = overviewData
    trendData.value = trendItems ?? []
    topProducts.value = productsData ?? []
    recentOrders.value = (ordersData as any)?.records ?? (ordersData as any) ?? []
  } catch (e) {
    console.error('加载财务数据失败', e)
    uni.showToast({ title: '数据加载失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
/* 页面容器 */
.finance-page {
  min-height: 100vh;
  background: #F5F5F5;
}

/* 可滚动内容区域 */
.page-scroll {
  width: 100%;
}

/* ========================= 概览头部 ========================= */
.overview-header {
  background: linear-gradient(160deg, #E1251B 0%, #FF6A00 100%);
  padding: 32rpx 32rpx 40rpx;
  border-radius: 0 0 32rpx 32rpx;
}

.overview-title {
  font-size: 28rpx;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.85);
  display: block;
  margin-bottom: 24rpx;
}

/* 2x2 统计网格 */
.stat-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20rpx;
}

.stat-card {
  width: calc(50% - 10rpx);
  background: rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(12px);
  border-radius: 20rpx;
  padding: 28rpx 24rpx;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

.stat-value {
  font-size: 36rpx;
  font-weight: 700;
  color: #FFFFFF;
  margin-bottom: 8rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stat-label {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.75);
}

/* ========================= 订单指标快照 ========================= */
.metric-section {
  background: #FFFFFF;
  margin: 24rpx 32rpx;
  border-radius: 16rpx;
}

.metric-row {
  display: flex;
  align-items: center;
}

.metric-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 28rpx 0;
}

.metric-num {
  font-size: 32rpx;
  font-weight: 700;
  color: #222222;
  margin-bottom: 8rpx;
}

.metric-label {
  font-size: 22rpx;
  color: #999999;
}

.metric-divider {
  width: 1rpx;
  height: 56rpx;
  background: #F0F0F0;
}

/* ========================= 通用区块卡片 ========================= */
.section-card {
  background: #FFFFFF;
  margin: 24rpx 32rpx;
  border-radius: 16rpx;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28rpx 32rpx 0;
}

.section-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #222222;
}

.section-subtitle {
  font-size: 22rpx;
  color: #999999;
}

.section-empty {
  padding: 48rpx 0;
  display: flex;
  justify-content: center;
}

.empty-text {
  font-size: 26rpx;
  color: #CCCCCC;
}

/* ========================= 收入趋势 ========================= */
.trend-list {
  padding: 20rpx 32rpx 28rpx;
}

.trend-item {
  display: flex;
  align-items: center;
  padding: 16rpx 0;
}

.trend-date {
  width: 100rpx;
  font-size: 24rpx;
  color: #666666;
  flex-shrink: 0;
}

.trend-bar-wrap {
  flex: 1;
  height: 20rpx;
  background: #F5F5F5;
  border-radius: 10rpx;
  margin: 0 20rpx;
  overflow: hidden;
}

.trend-bar {
  height: 100%;
  background: linear-gradient(90deg, #E1251B, #FF6A00);
  border-radius: 10rpx;
  transition: width 0.3s ease;
  min-width: 4rpx;
}

.trend-amount {
  width: 140rpx;
  text-align: right;
  font-size: 24rpx;
  font-weight: 600;
  color: #E1251B;
  flex-shrink: 0;
}

/* ========================= 热销排行 ========================= */
.product-list {
  padding: 16rpx 32rpx 20rpx;
}

.product-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #F5F5F5;

  &:last-child {
    border-bottom: none;
  }
}

.rank-badge {
  width: 44rpx;
  height: 44rpx;
  border-radius: 12rpx;
  background: #F0F0F0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
  flex-shrink: 0;

  &.rank-1 {
    background: linear-gradient(135deg, #E1251B, #FF6A00);
    .rank-text { color: #FFFFFF; font-weight: 700; }
  }

  &.rank-2 {
    background: linear-gradient(135deg, #FF6A00, #FFAA00);
    .rank-text { color: #FFFFFF; font-weight: 700; }
  }

  &.rank-3 {
    background: linear-gradient(135deg, #FFAA00, #FFD700);
    .rank-text { color: #FFFFFF; font-weight: 700; }
  }
}

.rank-text {
  font-size: 24rpx;
  font-weight: 600;
  color: #999999;
}

.product-info {
  flex: 1;
  min-width: 0;
}

.product-name {
  font-size: 28rpx;
  color: #222222;
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-bottom: 6rpx;
}

.product-meta {
  display: flex;
  align-items: center;
}

.meta-text {
  font-size: 22rpx;
  color: #999999;
}

.meta-dot {
  font-size: 22rpx;
  color: #CCCCCC;
  margin: 0 10rpx;
}

/* ========================= 最近订单 ========================= */
.order-list {
  padding: 8rpx 32rpx 20rpx;
}

.order-item {
  padding: 24rpx 0;
  border-bottom: 1rpx solid #F5F5F5;

  &:last-child {
    border-bottom: none;
  }
}

.order-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12rpx;
}

.order-no {
  font-size: 26rpx;
  color: #222222;
  font-weight: 500;
}

.order-status {
  padding: 4rpx 14rpx;
  border-radius: 6rpx;

  &.status-PENDING { background: #FFF3E0; .status-text { color: #FF9800; } }
  &.status-PAID { background: #E3F2FD; .status-text { color: #2196F3; } }
  &.status-SHIPPED { background: #E8F5E9; .status-text { color: #4CAF50; } }
  &.status-COMPLETED { background: #F1F8E9; .status-text { color: #8BC34A; } }
  &.status-CANCELLED { background: #F5F5F5; .status-text { color: #999999; } }
}

.status-text {
  font-size: 20rpx;
}

.order-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.order-time {
  font-size: 22rpx;
  color: #999999;
}

.order-amount {
  font-size: 28rpx;
  font-weight: 700;
  color: #E1251B;
}

/* ========================= 底部留白 ========================= */
.footer-spacer {
  height: 48rpx;
}
</style>
