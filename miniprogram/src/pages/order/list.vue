<template>
  <view class="order-page">
    <!-- 状态 tab -->
    <view class="tabs">
      <view
        class="tab"
        :class="{ active: activeTab === t.key }"
        v-for="t in tabs"
        :key="t.key"
        @click="switchTab(t.key)"
      >
        {{ t.text }}
      </view>
    </view>

    <!-- 加载中 -->
    <view v-if="loading" class="state">加载中...</view>

    <!-- 空 -->
    <view v-else-if="!filteredList.length" class="state">
      <text class="state-icon">📭</text>
      <text class="state-text">暂无相关订单</text>
    </view>

    <!-- 订单列表 -->
    <view v-else class="order-list">
      <view class="order-card" v-for="order in filteredList" :key="order.id">
        <view class="order-head">
          <text class="order-no">订单号：{{ order.orderNo }}</text>
          <text class="order-status">{{ statusText(order.status) }}</text>
        </view>

        <view class="order-items">
          <view class="order-item" v-for="(it, idx) in order.itemList" :key="idx">
            <image class="order-img" :src="img(it.image)" mode="aspectFill" />
            <view class="order-item-info">
              <text class="order-item-name ellipsis-2">{{ it.productName }}</text>
              <text class="order-item-spec" v-if="it.spec">{{ it.spec }}</text>
            </view>
            <view class="order-item-right">
              <text class="order-item-price">¥{{ formatPrice(it.price) }}</text>
              <text class="order-item-qty">x{{ it.quantity }}</text>
            </view>
          </view>
        </view>

        <view class="order-foot">
          <text class="order-detail-link" @click="goDetail(order)">查看详情 ›</text>
          <text class="order-amount">实付：¥{{ formatPrice(order.payAmount) }}</text>
        </view>

        <view class="order-actions" v-if="order.status === 'pending_payment' || order.status === 'pending_ship' || order.status === 'pending_receipt'">
          <button v-if="order.status === 'pending_payment'" class="act-btn ghost" @click="cancel(order)">取消订单</button>
          <button v-if="order.status === 'pending_payment'" class="act-btn primary" @click="payOrder(order)">去支付</button>
          <button v-if="order.status === 'pending_ship' || order.status === 'pending_receipt'" class="act-btn ghost" @click="applyRefund(order)">申请退款</button>
          <button v-if="order.status === 'pending_receipt'" class="act-btn primary" @click="confirmReceipt(order)">确认收货</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { getOrderList, cancelOrder, confirmReceipt, applyRefund, pay } from '../../api/order'
import { resolveImage } from '../../config'
import { formatPrice } from '../../utils/format'

export default {
  data() {
    return {
      list: [],
      loading: false,
      activeTab: 'all',
      tabs: [
        { key: 'all', text: '全部' },
        { key: 'pending_payment', text: '待支付' },
        { key: 'pending_ship', text: '待发货' },
        { key: 'pending_receipt', text: '待收货' },
        { key: 'completed', text: '已完成' },
        { key: 'refund', text: '退款/售后' }
      ]
    }
  },
  computed: {
    filteredList() {
      if (this.activeTab === 'all') return this.list
      if (this.activeTab === 'refund') return this.list.filter(o => o.status === 'refunding' || o.status === 'refunded')
      if (this.activeTab === 'completed') return this.list.filter(o => o.status === 'completed' || o.status === 'cancelled')
      return this.list.filter(o => o.status === this.activeTab)
    }
  },
  onLoad(options) {
    if (options.tab === 'refund') this.activeTab = 'refund'
  },
  onShow() {
    this.load()
  },
  methods: {
    formatPrice,
    img(path) {
      return resolveImage(path)
    },
    statusText(status) {
      const map = {
        pending_payment: '待支付',
        pending_ship: '待发货',
        pending_receipt: '待收货',
        completed: '已完成',
        cancelled: '已取消',
        refunding: '退款中',
        refunded: '已退款'
      }
      return map[status] || status
    },
    async load() {
      this.loading = true
      try {
        const list = (await getOrderList()) || []
        this.list = list.map(o => {
          let itemList = []
          if (o.items) {
            try { itemList = JSON.parse(o.items) } catch (e) { itemList = [] }
          }
          return { ...o, itemList }
        })
      } catch (e) {
        this.list = []
      } finally {
        this.loading = false
      }
    },
    switchTab(key) {
      this.activeTab = key
    },
    goDetail(order) {
      uni.navigateTo({ url: '/pages/order/detail?id=' + order.id })
    },
    confirm(content) {
      return new Promise((resolve) => {
        uni.showModal({
          title: '提示',
          content,
          success: (res) => resolve(res.confirm)
        })
      })
    },
    async cancel(order) {
      const ok = await this.confirm('确定取消该订单吗？')
      if (!ok) return
      try {
        await cancelOrder(order.id)
        uni.showToast({ title: '已取消', icon: 'none' })
        this.load()
      } catch (e) {}
    },
    async payOrder(order) {
      try {
        await pay({ orderId: order.id })
        uni.showToast({ title: '支付成功', icon: 'success' })
        this.load()
      } catch (e) {}
    },
    async confirmReceipt(order) {
      const ok = await this.confirm('确认已收到货吗？')
      if (!ok) return
      try {
        await confirmReceipt(order.id)
        uni.showToast({ title: '已确认收货', icon: 'success' })
        this.load()
      } catch (e) {}
    },
    applyRefund(order) {
      uni.showModal({
        title: '申请退款',
        editable: true,
        placeholderText: '请输入退款原因',
        success: async (res) => {
          if (res.confirm) {
            try {
              await applyRefund(order.id, { reason: res.content || '不想要了' })
              uni.showToast({ title: '已提交退款申请', icon: 'none' })
              this.load()
            } catch (e) {}
          }
        }
      })
    }
  }
}
</script>

<style>
.order-page {
  min-height: 100vh;
  background-color: #f5f5f5;
}
.tabs {
  display: flex;
  background-color: #ffffff;
  padding: 20rpx 0;
  position: sticky;
  top: 0;
  z-index: 5;
}
.tab {
  flex: 1;
  text-align: center;
  font-size: 26rpx;
  color: #333333;
  padding: 12rpx 0;
}
.tab.active {
  color: #e1251b;
  font-weight: 700;
}
.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 200rpx 0;
}
.state-icon {
  font-size: 80rpx;
}
.state-text {
  font-size: 26rpx;
  color: #999999;
  margin-top: 20rpx;
}
.order-list {
  padding: 20rpx;
}
.order-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}
.order-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16rpx;
  border-bottom: 1rpx solid #f5f5f5;
}
.order-no {
  font-size: 24rpx;
  color: #999999;
}
.order-status {
  font-size: 26rpx;
  color: #e1251b;
  font-weight: 600;
}
.order-item {
  display: flex;
  align-items: center;
  padding: 16rpx 0;
}
.order-img {
  width: 120rpx;
  height: 120rpx;
  border-radius: 12rpx;
  background-color: #f0f0f0;
  margin-right: 20rpx;
  flex-shrink: 0;
}
.order-item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.order-item-name {
  font-size: 26rpx;
  color: #333333;
  line-height: 1.4;
}
.order-item-spec {
  font-size: 22rpx;
  color: #999999;
  margin-top: 8rpx;
  align-self: flex-start;
  background-color: #f5f5f5;
  padding: 4rpx 12rpx;
  border-radius: 6rpx;
}
.order-item-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin-left: 16rpx;
}
.order-item-price {
  font-size: 28rpx;
  color: #333333;
}
.order-item-qty {
  font-size: 24rpx;
  color: #999999;
  margin-top: 8rpx;
}
.order-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 0;
  border-top: 1rpx solid #f5f5f5;
}
.order-detail-link {
  font-size: 24rpx;
  color: #999999;
}
.order-amount {
  font-size: 26rpx;
  color: #333333;
}
.order-actions {
  display: flex;
  justify-content: flex-end;
  padding-top: 16rpx;
}
.act-btn {
  height: 60rpx;
  line-height: 60rpx;
  border-radius: 30rpx;
  font-size: 24rpx;
  padding: 0 28rpx;
  margin: 0 0 0 16rpx;
}
.act-btn::after {
  border: none;
}
.act-btn.ghost {
  background-color: #ffffff;
  color: #666666;
  border: 1rpx solid #dddddd;
}
.act-btn.primary {
  background-color: #e1251b;
  color: #ffffff;
}
</style>
