<template>
  <view class="seller-orders-page">
    <!-- 导航栏 -->
    <MyNavBar title="订单管理" />

    <!-- 订单状态 Tab -->
    <view class="tab-bar">
      <view
        v-for="tab in tabs"
        :key="tab.value"
        class="tab-item"
        :class="{ active: currentTab === tab.value }"
        @tap="switchTab(tab.value)"
      >
        <text class="tab-label">{{ tab.label }}</text>
        <view v-if="currentTab === tab.value" class="tab-indicator" />
      </view>
    </view>

    <!-- 订单列表 -->
    <scroll-view
      scroll-y
      class="order-scroll"
      @scrolltolower="loadMore"
    >
      <!-- 加载中 -->
      <view v-if="loading && orderList.length === 0" class="state-box">
        <MyLoading text="加载订单中..." />
      </view>

      <!-- 空状态 -->
      <view v-else-if="orderList.length === 0 && !loading" class="state-box">
        <MyEmpty text="暂无相关订单" />
      </view>

      <!-- 订单列表 -->
      <view v-else class="order-list">
        <view v-for="order in orderList" :key="order.id" class="order-wrapper">
          <!-- 使用 OrderCard 展示订单信息 -->
          <OrderCard :order="order" />

          <!-- 卖家操作栏：发货 / 取消 -->
          <view class="seller-actions">
            <!-- 买家信息 -->
            <view class="buyer-info">
              <text class="buyer-label">买家：</text>
              <text class="buyer-name">{{ order.consignee || '未知' }}</text>
              <text class="buyer-phone">{{ order.phone || '' }}</text>
            </view>
            <!-- 操作按钮 -->
            <view class="action-btns">
              <view
                v-if="order.status === 'pending_payment'"
                class="action-btn cancel-btn"
                @tap.stop="handleCancel(order)"
              >
                <text>取消订单</text>
              </view>
              <view
                v-if="order.status === 'pending_ship'"
                class="action-btn ship-btn"
                @tap.stop="handleShip(order)"
              >
                <text>确认发货</text>
              </view>
              <view
                v-if="order.status === 'pending_ship'"
                class="action-btn cancel-btn"
                @tap.stop="handleCancel(order)"
              >
                <text>取消订单</text>
              </view>
            </view>
          </view>
        </view>

        <!-- 加载更多 / 到底提示 -->
        <view class="load-more">
          <MyLoading v-if="loading" text="加载中..." />
          <text v-else-if="noMore" class="no-more">— 没有更多了 —</text>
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
import OrderCard from '@/components/business/OrderCard.vue'
import { getSellerOrders, shipOrder, cancelOrder } from '@/services/seller'
import type { Order } from '@/types'

/* ---------- 状态标签 ---------- */
const tabs = [
  { label: '全部', value: 'all' },
  { label: '待发货', value: 'pending_ship' },
  { label: '已发货', value: 'pending_receipt' },
  { label: '已完成', value: 'completed' },
  { label: '已取消', value: 'cancelled' },
]

const currentTab = ref('all')
const orderList = ref<Order[]>([])
const loading = ref(false)
const noMore = ref(false)
const currentPage = ref(1)
const pageSize = 10

/* ---------- 加载订单 ---------- */
async function fetchOrders(reset = false) {
  if (loading.value) return
  if (reset) {
    currentPage.value = 1
    orderList.value = []
    noMore.value = false
  }

  loading.value = true
  try {
    const params: Record<string, any> = {
      page: currentPage.value,
      size: pageSize,
    }
    // 非"全部"时传状态过滤
    if (currentTab.value !== 'all') {
      params.status = currentTab.value
    }

    const res = await getSellerOrders(params)
    const list = res?.list ?? []

    if (reset) {
      orderList.value = list
    } else {
      orderList.value = [...orderList.value, ...list]
    }

    // 判断是否还有更多
    if (list.length < pageSize || orderList.value.length >= (res?.total ?? 0)) {
      noMore.value = true
    }
  } catch (e) {
    console.error('获取订单列表失败', e)
    uni.showToast({ title: '加载失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}

/* ---------- 切换 Tab ---------- */
function switchTab(value: string) {
  if (currentTab.value === value) return
  currentTab.value = value
  fetchOrders(true)
}

/* ---------- 加载更多 ---------- */
function loadMore() {
  if (noMore.value || loading.value) return
  currentPage.value++
  fetchOrders()
}

/* ---------- 发货 ---------- */
async function handleShip(order: Order) {
  const confirmed = await new Promise<boolean>((resolve) => {
    uni.showModal({
      title: '确认发货',
      content: `确定对订单 ${order.orderNo} 进行发货操作？`,
      confirmColor: '#E1251B',
      success: (res) => resolve(res.confirm),
    })
  })
  if (!confirmed) return

  try {
    await shipOrder(order.id)
    uni.showToast({ title: '发货成功', icon: 'success' })
    fetchOrders(true) // 刷新列表
  } catch (e) {
    console.error('发货失败', e)
    uni.showToast({ title: '发货失败，请重试', icon: 'none' })
  }
}

/* ---------- 取消订单 ---------- */
async function handleCancel(order: Order) {
  const confirmed = await new Promise<boolean>((resolve) => {
    uni.showModal({
      title: '取消订单',
      content: `确定取消订单 ${order.orderNo}？取消后不可恢复。`,
      confirmColor: '#E1251B',
      success: (res) => resolve(res.confirm),
    })
  })
  if (!confirmed) return

  try {
    await cancelOrder(order.id)
    uni.showToast({ title: '已取消', icon: 'success' })
    fetchOrders(true)
  } catch (e) {
    console.error('取消订单失败', e)
    uni.showToast({ title: '取消失败，请重试', icon: 'none' })
  }
}

/* ---------- 生命周期 ---------- */
onMounted(() => {
  fetchOrders(true)
})

// 下拉刷新：重新加载订单列表
onPullDownRefresh(async () => {
  try {
    await fetchOrders(true)
  } catch (e) {
    console.error('刷新失败', e)
  } finally {
    uni.stopPullDownRefresh()
  }
})
</script>

<style lang="scss" scoped>
/* ---- 页面容器 ---- */
.seller-orders-page {
  min-height: 100vh;
  background: #F5F5F5;
}

/* ---- 状态 Tab 栏 ---- */
.tab-bar {
  display: flex;
  background: #FFFFFF;
  border-bottom: 1rpx solid #F0F0F0;
  position: sticky;
  top: 0;
  z-index: 10;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24rpx 0 20rpx;
  position: relative;
  transition: color 0.2s;

  &.active {
    .tab-label {
      color: #E1251B;
      font-weight: 600;
    }
  }
}

.tab-label {
  font-size: 26rpx;
  color: #666666;
  line-height: 1;
}

.tab-indicator {
  position: absolute;
  bottom: 0;
  width: 40rpx;
  height: 6rpx;
  border-radius: 3rpx;
  background: linear-gradient(135deg, #E1251B, #FF4D4D);
}

/* ---- 订单滚动区 ---- */
.order-scroll {
  height: calc(100vh - 200rpx);
}

.state-box {
  padding: 160rpx 0;
  display: flex;
  justify-content: center;
}

/* ---- 订单列表 ---- */
.order-list {
  padding: 16rpx 24rpx;
}

.order-wrapper {
  margin-bottom: 20rpx;
  border-radius: 12rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

/* ---- 卖家操作栏 ---- */
.seller-actions {
  background: #FFFFFF;
  padding: 20rpx 24rpx;
  border-top: 1rpx solid #F5F5F5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.buyer-info {
  display: flex;
  align-items: center;
  flex: 1;
  overflow: hidden;
}

.buyer-label {
  font-size: 24rpx;
  color: #999999;
  flex-shrink: 0;
}

.buyer-name {
  font-size: 24rpx;
  color: #333333;
  font-weight: 500;
  margin-right: 12rpx;
}

.buyer-phone {
  font-size: 22rpx;
  color: #999999;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---- 操作按钮 ---- */
.action-btns {
  display: flex;
  gap: 16rpx;
  flex-shrink: 0;
}

.action-btn {
  padding: 12rpx 28rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
  line-height: 1.2;
  text {
    font-size: 24rpx;
  }
}

.ship-btn {
  background: linear-gradient(135deg, #E1251B, #FF4D4D);
  color: #FFFFFF;
  text {
    color: #FFFFFF;
  }
}

.cancel-btn {
  border: 1rpx solid #DDDDDD;
  color: #666666;
  background: #FFFFFF;
  text {
    color: #666666;
  }
}

/* ---- 加载更多 ---- */
.load-more {
  padding: 32rpx 0 48rpx;
  display: flex;
  justify-content: center;
}

.no-more {
  font-size: 24rpx;
  color: #CCCCCC;
}
</style>
