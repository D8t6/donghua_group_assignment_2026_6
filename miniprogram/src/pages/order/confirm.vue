<template>
  <view class="confirm-page">
    <!-- 收货地址 -->
    <view class="address card" v-if="selectedAddress" @click="toggleAddress">
      <view class="addr-info">
        <text class="addr-name">{{ selectedAddress.name }} {{ selectedAddress.phone }}</text>
        <text class="addr-detail">{{ selectedAddress.province }}{{ selectedAddress.city }}{{ selectedAddress.district }}{{ selectedAddress.detail }}</text>
      </view>
      <text class="arrow">›</text>
    </view>
    <view v-else class="address card">暂无收货地址</view>

    <!-- 地址选择弹层 -->
    <view v-if="showAddrPicker" class="mask" @click="showAddrPicker = false">
      <view class="addr-picker" @click.stop>
        <view class="picker-title">选择收货地址</view>
        <view class="addr-option" v-for="a in addresses" :key="a.id" @click="pickAddress(a)">
          <view class="addr-option-info">
            <text class="addr-option-name">{{ a.name }} {{ a.phone }}</text>
            <text class="addr-option-detail">{{ a.province }}{{ a.city }}{{ a.district }}{{ a.detail }}</text>
          </view>
          <text v-if="a.id === selectedAddress.id" class="picked">✓</text>
        </view>
        <button class="manage-addr-btn" @click="goManageAddress">+ 管理收货地址</button>
      </view>
    </view>

    <!-- 商品清单 -->
    <view class="goods card">
      <view class="card-title">商品清单</view>
      <view class="goods-item" v-for="item in items" :key="item.id">
        <image class="goods-img" :src="img(item.image)" mode="aspectFill" />
        <view class="goods-info">
          <text class="goods-name ellipsis-2">{{ item.productName }}</text>
          <text class="goods-spec" v-if="item.spec">{{ item.spec }}</text>
        </view>
        <view class="goods-right">
          <text class="goods-price">¥{{ formatPrice(item.price) }}</text>
          <text class="goods-qty">x{{ item.quantity }}</text>
        </view>
      </view>
    </view>

    <!-- 金额 -->
    <view class="amount card">
      <view class="amount-row">
        <text>商品金额</text>
        <text>¥{{ formatPrice(totalPrice) }}</text>
      </view>
      <view class="amount-row">
        <text>运费</text>
        <text>免运费</text>
      </view>
      <view class="amount-row total">
        <text>实付金额</text>
        <text class="price">¥{{ formatPrice(totalPrice) }}</text>
      </view>
    </view>

    <!-- 备注 -->
    <view class="remark card">
      <text class="remark-label">订单备注</text>
      <input class="remark-input" v-model="remark" placeholder="选填" />
    </view>

    <view class="bottom-space"></view>

    <!-- 底部提交 -->
    <view class="bottom-bar">
      <view class="total-box">
        <text class="total-label">合计：</text>
        <view class="price-box">
          <text class="price-symbol">¥</text>
          <text class="total-price">{{ formatPrice(totalPrice) }}</text>
        </view>
      </view>
      <button class="submit-btn" :disabled="submitting" @click="submit">{{ submitting ? '提交中...' : '提交订单' }}</button>
    </view>
  </view>
</template>

<script>
import { getCartList } from '../../api/cart'
import { getAddressList } from '../../api/address'
import { createOrder, pay } from '../../api/order'
import { resolveImage } from '../../config'
import { formatPrice } from '../../utils/format'

export default {
  data() {
    return {
      items: [],
      addresses: [],
      selectedAddress: null,
      showAddrPicker: false,
      remark: '',
      submitting: false
    }
  },
  computed: {
    totalPrice() {
      return this.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    }
  },
  onShow() {
    this.load()
  },
  methods: {
    formatPrice,
    img(path) {
      return resolveImage(path)
    },
    async load() {
      try {
        const [cart, addrs] = await Promise.all([getCartList(), getAddressList()])
        this.items = (cart || []).filter(i => i.selected)
        this.addresses = addrs || []
        if (this.addresses.length) {
          this.selectedAddress = this.addresses.find(a => a.isDefault) || this.addresses[0]
        }
      } catch (e) {
        // 错误已在 request 层提示
      }
    },
    toggleAddress() {
      if (this.addresses.length > 1) this.showAddrPicker = true
    },
    pickAddress(a) {
      this.selectedAddress = a
      this.showAddrPicker = false
    },
    goManageAddress() {
      this.showAddrPicker = false
      uni.navigateTo({ url: '/pages/address/list' })
    },
    async submit() {
      if (!this.items.length) {
        uni.showToast({ title: '没有可结算的商品', icon: 'none' })
        return
      }
      if (!this.selectedAddress) {
        uni.showToast({ title: '请选择收货地址', icon: 'none' })
        return
      }
      this.submitting = true
      try {
        // 1. 创建订单（后端从购物车已选商品生成，并扣库存、清购物车）
        const order = await createOrder({
          addressId: this.selectedAddress.id,
          paymentMethod: 'wechat',
          remark: this.remark
        })
        // 2. 自动模拟支付（课程项目简化，跳过真实支付）
        await pay({ orderId: order.id })
        uni.showToast({ title: '下单成功', icon: 'success' })
        setTimeout(() => {
          uni.redirectTo({ url: '/pages/order/list' })
        }, 500)
      } catch (e) {
        // 错误已在 request 层提示
      } finally {
        this.submitting = false
      }
    }
  }
}
</script>

<style>
.confirm-page {
  padding: 20rpx;
  padding-bottom: 140rpx;
}
.card {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}
.address {
  display: flex;
  align-items: center;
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
.arrow {
  color: #cccccc;
  font-size: 40rpx;
  margin-left: 12rpx;
}
.mask {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 10;
}
.addr-picker {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ffffff;
  border-radius: 24rpx 24rpx 0 0;
  padding: 32rpx;
  max-height: 60vh;
  overflow-y: auto;
}
.picker-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #333333;
  text-align: center;
  margin-bottom: 24rpx;
}
.addr-option {
  display: flex;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}
.addr-option-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.addr-option-name {
  font-size: 28rpx;
  color: #333333;
}
.addr-option-detail {
  font-size: 24rpx;
  color: #666666;
  margin-top: 8rpx;
  line-height: 1.5;
}
.picked {
  color: #e1251b;
  font-size: 36rpx;
  font-weight: 700;
}
.manage-addr-btn {
  margin-top: 24rpx;
  height: 76rpx;
  line-height: 76rpx;
  border-radius: 38rpx;
  background-color: #fff5f4;
  color: #e1251b;
  font-size: 26rpx;
}
.manage-addr-btn::after {
  border: none;
}
.card-title {
  font-size: 28rpx;
  font-weight: 700;
  color: #333333;
  margin-bottom: 16rpx;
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
.amount-row.total {
  border-top: 1rpx solid #f5f5f5;
  margin-top: 8rpx;
  padding-top: 20rpx;
}
.amount-row.total .price {
  font-size: 34rpx;
}
.remark {
  display: flex;
  align-items: center;
}
.remark-label {
  font-size: 26rpx;
  color: #333333;
  margin-right: 20rpx;
}
.remark-input {
  flex: 1;
  font-size: 26rpx;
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
  align-items: center;
  padding: 16rpx 24rpx;
  box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.06);
}
.total-box {
  flex: 1;
  display: flex;
  align-items: baseline;
  justify-content: flex-end;
  margin-right: 20rpx;
}
.total-label {
  font-size: 26rpx;
  color: #333333;
}
.price-box {
  display: flex;
  align-items: baseline;
}
.price-symbol {
  font-size: 24rpx;
}
.total-price {
  font-size: 40rpx;
}
.submit-btn {
  width: 240rpx;
  height: 80rpx;
  line-height: 80rpx;
  border-radius: 40rpx;
  background-color: #e1251b;
  color: #ffffff;
  font-size: 28rpx;
  margin: 0;
}
.submit-btn::after {
  border: none;
}
.submit-btn[disabled] {
  background-color: #f0a09a;
  color: #ffffff;
}
</style>
