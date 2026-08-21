<template>
  <view class="order-detail-page" v-if="order">
    <!-- 订单状态 -->
    <view class="status-section">
      <text class="status-text">{{ getStatusText(order.status) }}</text>
    </view>

    <!-- 收货地址 -->
    <view class="address-section">
      <view class="address-info">
        <view class="address-header">
          <text class="address-name">{{ order.consignee }}</text>
          <text class="address-phone">{{ order.phone }}</text>
        </view>
        <text class="address-detail">{{ order.address }}</text>
      </view>
    </view>

    <!-- 商品信息 -->
    <view class="goods-section">
      <view v-for="(item, i) in orderItems" :key="i" class="goods-item">
        <image class="goods-image" :src="item.image" mode="aspectFill" />
        <view class="goods-info">
          <text class="goods-name ellipsis">{{ item.productName }}</text>
          <text class="goods-spec">{{ item.spec }}</text>
        </view>
        <view class="goods-right">
          <MyPrice :price="item.price" />
          <text class="goods-qty">x{{ item.quantity }}</text>
        </view>
      </view>
    </view>

    <!-- 订单信息 -->
    <view class="info-section">
      <view class="info-row">
        <text class="info-label">订单编号</text>
        <text class="info-value">{{ order.orderNo }}</text>
      </view>
      <view class="info-row">
        <text class="info-label">下单时间</text>
        <text class="info-value">{{ order.createTime }}</text>
      </view>
      <view class="info-row">
        <text class="info-label">支付方式</text>
        <text class="info-value">{{ order.paymentMethod || '余额支付' }}</text>
      </view>
      <view class="info-row">
        <text class="info-label">订单备注</text>
        <text class="info-value">{{ order.remark || '无' }}</text>
      </view>
    </view>

    <!-- 金额信息 -->
    <view class="amount-section">
      <view class="amount-row">
        <text>商品金额</text>
        <text>¥{{ order.totalAmount }}</text>
      </view>
      <view class="amount-row">
        <text>运费</text>
        <text>¥0</text>
      </view>
      <view class="amount-row total">
        <text>实付金额</text>
        <MyPrice :price="order.payAmount" />
      </view>
    </view>

    <!-- 底部操作 -->
    <view class="bottom-bar" v-if="order.status === 'pending_payment' || order.status === 'pending_receipt' || order.status === 'completed'">
      <view v-if="order.status === 'pending_payment'" class="cancel-btn" @tap="handleCancel">
        <text>取消订单</text>
      </view>
      <view v-if="order.status === 'pending_payment'" class="pay-btn" @tap="handlePay">
        <text>立即支付</text>
      </view>
      <view v-if="order.status === 'pending_receipt'" class="pay-btn" @tap="handleConfirmReceive">
        <text>确认收货</text>
      </view>
      <view v-if="order.status === 'completed'" class="pay-btn" @tap="handleRepurchase">
        <text>再次购买</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import MyPrice from '@/components/base/MyPrice.vue'
import { useOrder } from '@/composables/useOrder'
import { getStatusText, parseOrderItems } from '@/utils/format'

const { currentOrder, fetchOrderDetail, cancelOrder, confirmReceive } = useOrder()

const order = computed(() => currentOrder.value)
const orderItems = computed(() => order.value ? parseOrderItems(order.value.items) : [])

onMounted(() => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  const options = currentPage.$page?.options || currentPage.options || {}
  const id = Number(options.id)
  
  if (id) {
    fetchOrderDetail(id)
  }
})

function handlePay() {
  if (!order.value) return
  uni.navigateTo({ 
    url: `/pagesB/order/pay?amount=${order.value.payAmount}&orderId=${order.value.id}` 
  })
}

/** 取消订单 */
function handleCancel() {
  if (!order.value) return
  cancelOrder(order.value.id)
}

/** 确认收货 */
function handleConfirmReceive() {
  if (!order.value) return
  confirmReceive(order.value.id)
}

/** 再次购买 - 跳转到第一个商品详情 */
function handleRepurchase() {
  if (!order.value || orderItems.value.length === 0) return
  const firstItem = orderItems.value[0]
  uni.navigateTo({ url: `/pagesA/product/detail?id=${firstItem.productId}` })
}
</script>

<style lang="scss" scoped>
.order-detail-page {
  min-height: 100vh;
  background: #F5F5F5;
  padding-bottom: 120rpx;
}

.status-section {
  background: linear-gradient(135deg, #E1251B, #FF6A00);
  padding: 48rpx 32rpx;
}

.status-text {
  font-size: 36rpx;
  font-weight: 700;
  color: #FFFFFF;
}

.address-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
  margin-bottom: 16rpx;
}

.address-header {
  display: flex;
  gap: 24rpx;
  margin-bottom: 12rpx;
}

.address-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #222222;
}

.address-phone {
  font-size: 26rpx;
  color: #666666;
}

.address-detail {
  font-size: 26rpx;
  color: #666666;
}

.goods-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
  margin-bottom: 16rpx;
}

.goods-item {
  display: flex;
  align-items: center;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #F5F5F5;
  
  &:last-child {
    border-bottom: none;
  }
}

.goods-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 8rpx;
}

.goods-info {
  flex: 1;
  margin-left: 24rpx;
}

.goods-name {
  font-size: 26rpx;
  color: #222222;
}

.goods-spec {
  font-size: 22rpx;
  color: #999999;
  margin-top: 8rpx;
}

.goods-right {
  text-align: right;
}

.goods-qty {
  font-size: 22rpx;
  color: #999999;
  display: block;
  margin-top: 8rpx;
}

.info-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
  margin-bottom: 16rpx;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 12rpx 0;
}

.info-label {
  font-size: 26rpx;
  color: #999999;
}

.info-value {
  font-size: 26rpx;
  color: #222222;
}

.amount-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
}

.amount-row {
  display: flex;
  justify-content: space-between;
  padding: 12rpx 0;
  font-size: 26rpx;
  color: #666666;
  
  &.total {
    border-top: 1rpx solid #F5F5F5;
    padding-top: 24rpx;
    margin-top: 12rpx;
    font-size: 30rpx;
    color: #222222;
    font-weight: 600;
  }
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100rpx;
  background: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 32rpx;
  border-top: 1rpx solid #F5F5F5;
}

.pay-btn {
  padding: 16rpx 64rpx;
  background: #E1251B;
  border-radius: 999rpx;
  font-size: 30rpx;
  color: #FFFFFF;
  font-weight: 600;
}

.cancel-btn {
  padding: 16rpx 48rpx;
  border: 1rpx solid #DDDDDD;
  border-radius: 999rpx;
  font-size: 30rpx;
  color: #666666;
}
</style>
