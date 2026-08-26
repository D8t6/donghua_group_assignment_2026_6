<template>
  <view class="order-list-page">
    <!-- 订单状态 Tab -->
    <view class="tab-bar">
      <view 
        v-for="(tab, i) in tabs" 
        :key="i" 
        class="tab-item"
        :class="{ active: currentTab === tab.value }"
        @tap="changeTab(tab.value)"
      >
        <text>{{ tab.label }}</text>
      </view>
    </view>

    <!-- 订单列表 -->
    <scroll-view scroll-y class="order-scroll">
      <view v-if="loading" class="loading">
        <MyLoading />
      </view>
      <view v-else-if="filteredOrders.length === 0" class="empty">
        <MyEmpty text="暂无订单" />
      </view>
      <view v-else>
        <OrderCard 
          v-for="order in filteredOrders" 
          :key="order.id" 
          :order="order"
          @pay="payOrder(order.id, order.payAmount || order.totalAmount)"
          @confirm="confirmReceive(order.id)"
          @cancel="cancelOrder(order.id)"
        />
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { onPullDownRefresh } from '@dcloudio/uni-app'
import MyLoading from '@/components/base/MyLoading.vue'
import MyEmpty from '@/components/base/MyEmpty.vue'
import OrderCard from '@/components/business/OrderCard.vue'
import { useOrder } from '@/composables/useOrder'

const { orderList, loading, fetchOrders, payOrder, confirmReceive, cancelOrder } = useOrder()

const currentTab = ref('all')

const tabs = [
  { label: '全部', value: 'all' },
  { label: '待付款', value: 'pending_payment' },
  { label: '待发货', value: 'pending_ship' },
  { label: '待收货', value: 'pending_receipt' },
  { label: '已完成', value: 'completed' },
]

const filteredOrders = computed(() => {
  if (currentTab.value === 'all') return orderList.value
  return orderList.value.filter(o => o.status === currentTab.value)
})

onMounted(() => {
  fetchOrders()
})

// 下拉刷新：重新加载订单列表
onPullDownRefresh(async () => {
  try {
    await Promise.resolve(fetchOrders())
  } catch (e) {
    console.error('刷新失败', e)
  } finally {
    uni.stopPullDownRefresh()
  }
})

function changeTab(value: string) {
  currentTab.value = value
}
</script>

<style lang="scss" scoped>
.order-list-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.tab-bar {
  display: flex;
  background: #FFFFFF;
  border-bottom: 1rpx solid #F5F5F5;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 24rpx 0;
  font-size: 28rpx;
  color: #666666;
  position: relative;
  
  &.active {
    color: #E1251B;
    font-weight: 600;
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 48rpx;
      height: 4rpx;
      background: #E1251B;
      border-radius: 2rpx;
    }
  }
}

.order-scroll {
  height: calc(100vh - 100rpx);
  padding: 16rpx;
}

.loading, .empty {
  padding: 120rpx 0;
}
</style>
