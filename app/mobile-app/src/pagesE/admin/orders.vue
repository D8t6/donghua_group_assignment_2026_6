<template>
  <view class="admin-orders-page">
    <!-- 导航栏 -->
    <MyNavBar title="订单管理" />

    <!-- 状态选项卡 -->
    <view class="tab-section">
      <scroll-view scroll-x class="tab-scroll">
        <view class="tab-list">
          <view
            v-for="tab in statusTabs"
            :key="tab.value"
            class="tab-item"
            :class="{ active: currentStatus === tab.value }"
            @tap="switchStatus(tab.value)"
          >
            <text class="tab-text">{{ tab.label }}</text>
            <view v-if="currentStatus === tab.value" class="tab-indicator" />
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 订单列表 -->
    <scroll-view scroll-y class="order-scroll" @scrolltolower="loadMore">
      <!-- 加载中 -->
      <view v-if="loading && list.length === 0" class="state-box">
        <MyLoading text="加载订单中..." />
      </view>
      <!-- 空状态 -->
      <view v-else-if="!loading && list.length === 0" class="state-box">
        <MyEmpty text="暂无订单数据" />
      </view>
      <!-- 列表内容 -->
      <view v-else class="order-list">
        <view v-for="order in list" :key="order.id" class="order-card">
          <!-- 卡片头部：订单号 + 状态 -->
          <view class="card-header">
            <text class="order-no">订单号: {{ order.orderNo }}</text>
            <text class="order-status" :class="'status-' + order.status">
              {{ statusMap[order.status] || order.status }}
            </text>
          </view>

          <!-- 商品明细 -->
          <view class="card-items">
            <view
              v-for="(item, idx) in parseItems(order.items)"
              :key="idx"
              class="order-item"
            >
              <image
                class="item-img"
                :src="item.image || '/static/images/default-product.png'"
                mode="aspectFill"
              />
              <view class="item-info">
                <text class="item-name ellipsis">{{ item.productName }}</text>
                <text v-if="item.spec" class="item-spec">{{ item.spec }}</text>
              </view>
              <view class="item-right">
                <text class="item-price">¥{{ item.price.toFixed(2) }}</text>
                <text class="item-qty">×{{ item.quantity }}</text>
              </view>
            </view>
          </view>

          <!-- 卡片底部：买家 + 总价 + 操作 -->
          <view class="card-footer">
            <view class="footer-info">
              <text class="buyer-text">买家: {{ order.consignee || '未知' }}</text>
              <text class="pay-time">{{ order.createTime || '' }}</text>
            </view>
            <view class="footer-right">
              <text class="total-text">
                合计:
                <text class="total-price">¥{{ (order.payAmount ?? order.totalAmount ?? 0).toFixed(2) }}</text>
              </text>
            </view>
          </view>

          <!-- 操作按钮（仅待发货/已发货显示） -->
          <view v-if="order.status === 'pending_ship' || order.status === 'pending_receipt'" class="card-actions">
            <view
              v-if="order.status === 'pending_ship'"
              class="action-btn ship-btn"
              @tap="handleShip(order)"
            >
              <text class="action-btn-text">确认发货</text>
            </view>
            <view
              v-if="order.status === 'pending_ship'"
              class="action-btn cancel-btn"
              @tap="handleCancel(order)"
            >
              <text class="action-btn-text">取消订单</text>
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
import { getAdminOrders, shipAdminOrder, cancelAdminOrder } from '@/services/admin'
import type { Order, OrderItem, PageResult } from '@/types'

/** 当前选中的状态筛选 */
const currentStatus = ref('')
/** 订单列表 */
const list = ref<Order[]>([])
/** 加载状态 */
const loading = ref(false)
/** 当前页码 */
const page = ref(1)
/** 总页数 */
const totalPages = ref(1)

/** 状态选项卡 */
const statusTabs = [
  { label: '全部', value: '' },
  { label: '待发货', value: 'pending_ship' },
  { label: '已发货', value: 'pending_receipt' },
  { label: '已完成', value: 'completed' },
  { label: '已取消', value: 'cancelled' },
]

/** 订单状态中文映射 */
const statusMap: Record<string, string> = {
  pending_payment: '待付款',
  pending_ship: '待发货',
  pending_receipt: '已发货',
  completed: '已完成',
  cancelled: '已取消',
}

/** 页面挂载时加载数据 */
onMounted(() => {
  loadOrders()
})

// 下拉刷新：重置分页并重新加载订单列表
onPullDownRefresh(async () => {
  try {
    await loadOrders(true)
  } catch (e) {
    console.error('刷新失败', e)
  } finally {
    uni.stopPullDownRefresh()
  }
})

/**
 * 加载订单列表
 * @param reset 是否重置列表（切换筛选时）
 */
async function loadOrders(reset = false) {
  if (reset) {
    page.value = 1
    list.value = []
  }
  loading.value = true
  try {
    const params: Record<string, any> = {
      page: page.value,
      size: 10,
    }
    if (currentStatus.value) {
      params.status = currentStatus.value
    }
    const res: PageResult<Order> = await getAdminOrders(params as any)
    if (reset || page.value === 1) {
      list.value = res.list || []
    } else {
      list.value = [...list.value, ...(res.list || [])]
    }
    totalPages.value = res.totalPages || 1
  } catch (e) {
    console.error('获取订单列表失败', e)
  } finally {
    loading.value = false
  }
}

/** 切换状态选项卡 */
function switchStatus(status: string) {
  currentStatus.value = status
  loadOrders(true)
}

/** 触底加载更多 */
function loadMore() {
  if (page.value < totalPages.value && !loading.value) {
    page.value++
    loadOrders()
  }
}

/**
 * 解析订单商品项（items 可能是 JSON 字符串或数组）
 * @param items 订单商品数据
 * @returns 解析后的 OrderItem 数组
 */
function parseItems(items: string | OrderItem[]): OrderItem[] {
  if (Array.isArray(items)) return items
  try {
    return JSON.parse(items)
  } catch {
    return []
  }
}

/**
 * 确认发货
 * @param order 订单实体
 */
async function handleShip(order: Order) {
  const modalRes = await new Promise<any>((resolve) => {
    uni.showModal({
      title: '确认发货',
      content: `确定要对订单「${order.orderNo}」进行发货操作吗？`,
      confirmColor: '#E1251B',
      success: resolve,
    })
  })
  if (!modalRes.confirm) return

  try {
    await shipAdminOrder(order.id)
    uni.showToast({ title: '发货成功', icon: 'success' })
    loadOrders(true)
  } catch (e) {
    console.error('发货失败', e)
    uni.showToast({ title: '发货失败', icon: 'none' })
  }
}

/**
 * 取消订单
 * @param order 订单实体
 */
async function handleCancel(order: Order) {
  const modalRes = await new Promise<any>((resolve) => {
    uni.showModal({
      title: '取消订单',
      content: `确定要取消订单「${order.orderNo}」吗？取消后不可恢复。`,
      confirmColor: '#E1251B',
      success: resolve,
    })
  })
  if (!modalRes.confirm) return

  try {
    await cancelAdminOrder(order.id)
    uni.showToast({ title: '已取消', icon: 'success' })
    loadOrders(true)
  } catch (e) {
    console.error('取消订单失败', e)
    uni.showToast({ title: '取消失败', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.admin-orders-page {
  min-height: 100vh;
  background: $bg-page;
}

/* ========== 状态选项卡 ========== */
.tab-section {
  background: $bg-card;
  border-bottom: 1rpx solid $border-color;
}

.tab-scroll {
  white-space: nowrap;
}

.tab-list {
  display: inline-flex;
  padding: 0 $spacing-md;
}

.tab-item {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-base $spacing-md;
  transition: color 0.2s;

  &.active {
    .tab-text {
      color: $brand-primary;
      font-weight: $font-weight-bold;
    }
  }
}

.tab-text {
  font-size: $font-size-base;
  color: $text-secondary;
  white-space: nowrap;
}

.tab-indicator {
  position: absolute;
  bottom: 4rpx;
  left: 50%;
  transform: translateX(-50%);
  width: 40rpx;
  height: 6rpx;
  border-radius: $radius-round;
  background: $gradient-primary;
}

/* ========== 订单列表 ========== */
.order-scroll {
  height: calc(100vh - 260rpx);
  padding: $spacing-sm;
}

.state-box {
  padding: 120rpx 0;
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
}

/* ========== 订单卡片 ========== */
.order-card {
  background: $bg-card;
  border-radius: $radius-base;
  padding: $spacing-base;
  box-shadow: $shadow-sm;
}

/* 卡片头部 */
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: $spacing-sm;
  border-bottom: 1rpx solid $border-color;
}

.order-no {
  font-size: $font-size-sm;
  color: $text-secondary;
}

.order-status {
  font-size: $font-size-sm;
  font-weight: $font-weight-bold;
}

/* 状态颜色 */
.status-pending_payment { color: $color-warning; }
.status-pending_ship { color: $brand-primary; }
.status-pending_receipt { color: #1890FF; }
.status-completed { color: $color-success; }
.status-cancelled { color: $text-light; }

/* 商品明细 */
.card-items {
  padding: $spacing-sm 0;
}

.order-item {
  display: flex;
  align-items: center;
  padding: $spacing-xs 0;

  & + & {
    border-top: 1rpx solid $border-color;
  }
}

.item-img {
  width: 100rpx;
  height: 100rpx;
  border-radius: $radius-sm;
  background: $bg-page;
  flex-shrink: 0;
  margin-right: $spacing-sm;
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-name {
  font-size: $font-size-base;
  color: $text-primary;
  line-height: 1.4;
}

.item-spec {
  display: block;
  margin-top: $spacing-xs;
  font-size: $font-size-sm;
  color: $text-light;
}

.item-right {
  flex-shrink: 0;
  text-align: right;
  margin-left: $spacing-sm;
}

.item-price {
  display: block;
  font-size: $font-size-base;
  color: $text-primary;
  font-weight: $font-weight-medium;
}

.item-qty {
  display: block;
  font-size: $font-size-sm;
  color: $text-light;
  margin-top: 4rpx;
}

/* 卡片底部 */
.card-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-top: $spacing-sm;
  border-top: 1rpx solid $border-color;
}

.footer-info {
  display: flex;
  flex-direction: column;
  gap: 4rpx;
}

.buyer-text {
  font-size: $font-size-sm;
  color: $text-secondary;
}

.pay-time {
  font-size: $font-size-xs;
  color: $text-light;
}

.total-text {
  font-size: $font-size-sm;
  color: $text-primary;
}

.total-price {
  color: $text-price;
  font-weight: $font-weight-bold;
  font-size: $font-size-lg;
}

/* 操作按钮区 */
.card-actions {
  display: flex;
  justify-content: flex-end;
  gap: $spacing-sm;
  padding-top: $spacing-base;
  margin-top: $spacing-sm;
  border-top: 1rpx solid $border-color;
}

.action-btn {
  padding: $spacing-xs $spacing-base;
  border-radius: $radius-sm;
}

.ship-btn {
  background: $brand-primary;

  .action-btn-text { color: $text-white; }
}

.cancel-btn {
  background: rgba($text-light, 0.12);

  .action-btn-text { color: $text-light; }
}

.action-btn-text {
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
}
</style>
