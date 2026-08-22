<template>
  <view class="detail-page">
    <view v-if="loading" class="loading">加载中...</view>

    <block v-else>
      <!-- 状态头 -->
      <view class="status-header" :style="{ background: statusMeta.color }">
        <text class="status-text">{{ statusMeta.text }}</text>
        <text class="status-tip">{{ statusMeta.tip }}</text>
      </view>

      <!-- 收货地址 -->
      <view class="card address-card">
        <text class="addr-icon">📍</text>
        <view class="addr-info">
          <text class="addr-name">{{ order.consignee }} {{ order.phone }}</text>
          <text class="addr-detail">{{ order.address }}</text>
        </view>
      </view>

      <!-- 商品明细 -->
      <view class="card">
        <view class="card-title">商品明细</view>
        <view class="goods-item" v-for="(it, idx) in itemList" :key="idx">
          <image class="goods-img" :src="img(it.image)" mode="aspectFill" />
          <view class="goods-info">
            <text class="goods-name ellipsis-2">{{ it.productName }}</text>
            <text class="goods-spec" v-if="it.spec">{{ it.spec }}</text>
          </view>
          <view class="goods-right">
            <text class="goods-price">¥{{ formatPrice(it.price) }}</text>
            <text class="goods-qty">x{{ it.quantity }}</text>
          </view>
        </view>
      </view>

      <!-- 金额明细 -->
      <view class="card">
        <view class="card-title">金额明细</view>
        <view class="amount-row">
          <text>商品金额</text>
          <text>¥{{ formatPrice(order.totalAmount) }}</text>
        </view>
        <view class="amount-row" v-if="order.discountAmount">
          <text>优惠金额</text>
          <text class="minus">-¥{{ formatPrice(order.discountAmount) }}</text>
        </view>
        <view class="amount-row">
          <text>运费</text>
          <text>免运费</text>
        </view>
        <view class="amount-row total">
          <text>实付金额</text>
          <text class="price">¥{{ formatPrice(order.payAmount) }}</text>
        </view>
      </view>

      <!-- 退款信息 -->
      <view class="card" v-if="order.status === 'refunding' || order.status === 'refunded'">
        <view class="card-title">退款信息</view>
        <view class="info-row">
          <text class="info-label">退款原因</text>
          <text class="info-value">{{ order.refundReason || '未填写' }}</text>
        </view>
        <view class="info-row">
          <text class="info-label">申请时间</text>
          <text class="info-value">{{ order.refundApplyTime }}</text>
        </view>
        <view class="info-row" v-if="order.refundReviewTime">
          <text class="info-label">处理时间</text>
          <text class="info-value">{{ order.refundReviewTime }}</text>
        </view>
        <view class="refund-tip" v-if="order.status === 'refunding'">
          退款申请已提交，等待商家/管理员审核。如长时间未处理，请联系平台客服。
        </view>
      </view>

      <!-- 订单进度时间线 -->
      <view class="card">
        <view class="card-title">订单进度</view>
        <view class="timeline">
          <view class="tl-item" v-for="(t, idx) in timeline" :key="idx">
            <view class="tl-left">
              <view class="tl-dot" :class="{ on: t.done }"></view>
              <view class="tl-line" v-if="idx < timeline.length - 1" :class="{ on: t.done }"></view>
            </view>
            <view class="tl-content">
              <text class="tl-title" :class="{ on: t.done }">{{ t.title }}</text>
              <text class="tl-time" v-if="t.time">{{ t.time }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 订单信息 -->
      <view class="card">
        <view class="card-title">订单信息</view>
        <view class="info-row">
          <text class="info-label">订单编号</text>
          <text class="info-value">{{ order.orderNo }}</text>
        </view>
        <view class="info-row">
          <text class="info-label">下单时间</text>
          <text class="info-value">{{ order.createTime }}</text>
        </view>
        <view class="info-row" v-if="order.paymentTime">
          <text class="info-label">支付时间</text>
          <text class="info-value">{{ order.paymentTime }}</text>
        </view>
        <view class="info-row" v-if="order.deliveryTime">
          <text class="info-label">发货时间</text>
          <text class="info-value">{{ order.deliveryTime }}</text>
        </view>
        <view class="info-row" v-if="order.confirmTime">
          <text class="info-label">确认收货</text>
          <text class="info-value">{{ order.confirmTime }}</text>
        </view>
        <view class="info-row">
          <text class="info-label">支付方式</text>
          <text class="info-value">{{ payMethodText(order.paymentMethod) }}</text>
        </view>
        <view class="info-row" v-if="order.remark">
          <text class="info-label">订单备注</text>
          <text class="info-value">{{ order.remark }}</text>
        </view>
      </view>

      <view class="bottom-space"></view>

      <!-- 底部操作栏 -->
      <view class="bottom-bar" v-if="showActions">
        <button v-if="order.status === 'pending_payment'" class="act-btn ghost" @click="cancel">取消订单</button>
        <button v-if="order.status === 'pending_payment'" class="act-btn primary" @click="payOrder">去支付</button>
        <button v-if="order.status === 'pending_ship' || order.status === 'pending_receipt'" class="act-btn ghost" @click="applyRefund">申请退款</button>
        <button v-if="order.status === 'pending_receipt'" class="act-btn primary" @click="confirmReceipt">确认收货</button>
      </view>
    </block>
  </view>
</template>

<script>
import { getOrderDetail, cancelOrder, confirmReceipt, applyRefund, pay } from '../../api/order'
import { resolveImage } from '../../config'
import { formatPrice } from '../../utils/format'

export default {
  data() {
    return {
      orderId: null,
      loading: true,
      order: {},
      itemList: [],
      statusMetaMap: {
        pending_payment: { text: '待支付', color: '#ff9800', tip: '请尽快完成支付' },
        pending_ship: { text: '待发货', color: '#e1251b', tip: '商家正在备货' },
        pending_receipt: { text: '待收货', color: '#2196f3', tip: '商品已发出，请留意查收' },
        completed: { text: '已完成', color: '#4caf50', tip: '交易完成，感谢购买' },
        cancelled: { text: '已取消', color: '#9e9e9e', tip: '订单已取消' },
        refunding: { text: '退款中', color: '#ff9800', tip: '退款申请审核中' },
        refunded: { text: '已退款', color: '#4caf50', tip: '退款已完成' }
      }
    }
  },
  computed: {
    statusMeta() {
      return this.statusMetaMap[this.order.status] || { text: this.order.status || '', color: '#9e9e9e', tip: '' }
    },
    timeline() {
      const o = this.order
      const list = []
      list.push({ title: '提交订单', time: o.createTime, done: true })
      list.push({ title: '支付成功', time: o.paymentTime, done: !!o.paymentTime })
      list.push({ title: '商品发货', time: o.deliveryTime, done: !!o.deliveryTime })
      list.push({ title: '确认收货', time: o.confirmTime, done: !!o.confirmTime })
      if (o.status === 'refunding' || o.status === 'refunded') {
        list.push({ title: '申请退款', time: o.refundApplyTime, done: true })
        list.push({ title: '退款完成', time: o.refundReviewTime, done: !!o.refundReviewTime })
      }
      return list
    },
    showActions() {
      const s = this.order.status
      return s === 'pending_payment' || s === 'pending_ship' || s === 'pending_receipt'
    }
  },
  onLoad(options) {
    this.orderId = options.id
    this.load()
  },
  methods: {
    formatPrice,
    img(path) {
      return resolveImage(path)
    },
    payMethodText(m) {
      return { wechat: '微信支付', alipay: '支付宝' }[m] || m
    },
    async load() {
      try {
        const o = await getOrderDetail(this.orderId)
        this.order = o || {}
        let list = []
        if (o && o.items) {
          try { list = JSON.parse(o.items) } catch (e) { list = [] }
        }
        this.itemList = list
      } catch (e) {
        // 错误已在 request 层提示
      } finally {
        this.loading = false
      }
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
    async cancel() {
      const ok = await this.confirm('确定取消该订单吗？')
      if (!ok) return
      try {
        await cancelOrder(this.orderId)
        uni.showToast({ title: '已取消', icon: 'none' })
        this.load()
      } catch (e) {}
    },
    async payOrder() {
      try {
        await pay({ orderId: this.orderId })
        uni.showToast({ title: '支付成功', icon: 'success' })
        this.load()
      } catch (e) {}
    },
    async confirmReceipt() {
      const ok = await this.confirm('确认已收到货吗？')
      if (!ok) return
      try {
        await confirmReceipt(this.orderId)
        uni.showToast({ title: '已确认收货', icon: 'success' })
        this.load()
      } catch (e) {}
    },
    applyRefund() {
      uni.showModal({
        title: '申请退款',
        editable: true,
        placeholderText: '请输入退款原因',
        success: async (res) => {
          if (res.confirm) {
            try {
              await applyRefund(this.orderId, { reason: res.content || '不想要了' })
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
.detail-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 140rpx;
}
.loading {
  text-align: center;
  padding-top: 200rpx;
  color: #999999;
  font-size: 28rpx;
}
.status-header {
  padding: 48rpx 32rpx;
  display: flex;
  flex-direction: column;
}
.status-text {
  font-size: 44rpx;
  font-weight: 700;
  color: #ffffff;
}
.status-tip {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.9);
  margin-top: 12rpx;
}
.card {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin: 20rpx;
}
.card-title {
  font-size: 28rpx;
  font-weight: 700;
  color: #333333;
  margin-bottom: 16rpx;
}
.address-card {
  display: flex;
  align-items: center;
}
.addr-icon {
  font-size: 44rpx;
  margin-right: 16rpx;
}
.addr-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.addr-name {
  font-size: 30rpx;
  color: #333333;
  font-weight: 700;
}
.addr-detail {
  font-size: 24rpx;
  color: #666666;
  margin-top: 8rpx;
  line-height: 1.5;
}
.goods-item {
  display: flex;
  align-items: center;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #f5f5f5;
}
.goods-item:last-child {
  border-bottom: none;
}
.goods-img {
  width: 120rpx;
  height: 120rpx;
  border-radius: 12rpx;
  background-color: #f0f0f0;
  margin-right: 20rpx;
  flex-shrink: 0;
}
.goods-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.goods-name {
  font-size: 26rpx;
  color: #333333;
  line-height: 1.4;
}
.goods-spec {
  font-size: 22rpx;
  color: #999999;
  margin-top: 8rpx;
  align-self: flex-start;
  background-color: #f5f5f5;
  padding: 4rpx 12rpx;
  border-radius: 6rpx;
}
.goods-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin-left: 16rpx;
}
.goods-price {
  font-size: 28rpx;
  color: #333333;
}
.goods-qty {
  font-size: 24rpx;
  color: #999999;
  margin-top: 8rpx;
}
.amount-row {
  display: flex;
  justify-content: space-between;
  font-size: 26rpx;
  color: #333333;
  padding: 12rpx 0;
}
.amount-row .minus {
  color: #e1251b;
}
.amount-row.total {
  border-top: 1rpx solid #f5f5f5;
  margin-top: 8rpx;
  padding-top: 20rpx;
}
.amount-row.total .price {
  font-size: 34rpx;
  color: #e1251b;
}
.info-row {
  display: flex;
  justify-content: space-between;
  font-size: 26rpx;
  padding: 12rpx 0;
}
.info-label {
  color: #999999;
}
.info-value {
  color: #333333;
  text-align: right;
  margin-left: 20rpx;
  word-break: break-all;
}
.refund-tip {
  margin-top: 16rpx;
  padding: 16rpx;
  background-color: #fff7e6;
  border-radius: 8rpx;
  font-size: 24rpx;
  color: #ff9800;
  line-height: 1.5;
}
.timeline {
  padding: 8rpx 0;
}
.tl-item {
  display: flex;
}
.tl-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 20rpx;
}
.tl-dot {
  width: 20rpx;
  height: 20rpx;
  border-radius: 50%;
  background-color: #dddddd;
  flex-shrink: 0;
}
.tl-dot.on {
  background-color: #e1251b;
}
.tl-line {
  width: 2rpx;
  flex: 1;
  background-color: #dddddd;
  margin: 6rpx 0;
}
.tl-line.on {
  background-color: #e1251b;
}
.tl-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding-bottom: 32rpx;
}
.tl-title {
  font-size: 26rpx;
  color: #999999;
}
.tl-title.on {
  color: #333333;
  font-weight: 600;
}
.tl-time {
  font-size: 22rpx;
  color: #bbbbbb;
  margin-top: 6rpx;
}
.bottom-space {
  height: 20rpx;
}
.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ffffff;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 16rpx 24rpx;
  box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.06);
}
.act-btn {
  height: 64rpx;
  line-height: 64rpx;
  border-radius: 32rpx;
  font-size: 26rpx;
  padding: 0 32rpx;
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
