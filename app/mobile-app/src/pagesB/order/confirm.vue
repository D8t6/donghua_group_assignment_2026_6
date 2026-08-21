<template>
  <view class="confirm-page">
    <!-- 收货地址 -->
    <view class="address-section" @tap="selectAddress">
      <view v-if="address" class="address-info">
        <view class="address-header">
          <text class="address-name">{{ address.name }}</text>
          <text class="address-phone">{{ address.phone }}</text>
        </view>
        <text class="address-detail">{{ address.province }}{{ address.city }}{{ address.district }}{{ address.detail }}</text>
      </view>
      <view v-else class="no-address">
        <text>请选择收货地址</text>
      </view>
      <text class="arrow">></text>
    </view>

    <!-- 商品列表 -->
    <view class="goods-section">
      <view v-for="item in orderItems" :key="item.id" class="goods-item">
        <image class="goods-image" :src="item.image" mode="aspectFill" />
        <view class="goods-info">
          <text class="goods-name ellipsis-2">{{ item.productName }}</text>
          <text class="goods-spec">{{ item.spec }}</text>
          <view class="goods-bottom">
            <MyPrice :price="item.price" />
            <text class="goods-qty">x{{ item.quantity }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 优惠券 -->
    <view class="coupon-section" @tap="selectCoupon">
      <text class="section-label">优惠券</text>
      <view class="coupon-value">
        <text v-if="selectedCoupon">-¥{{ selectedCoupon.value }}</text>
        <text v-else class="no-coupon">暂无可用</text>
      </view>
      <text class="arrow">></text>
    </view>

    <!-- 备注 -->
    <view class="remark-section">
      <text class="section-label">订单备注</text>
      <input class="remark-input" v-model="remark" placeholder="选填" />
    </view>

    <!-- 金额明细 -->
    <view class="amount-section">
      <view class="amount-row">
        <text>商品金额</text>
        <text>¥{{ goodsTotal }}</text>
      </view>
      <view class="amount-row">
        <text>运费</text>
        <text>¥{{ shippingFee }}</text>
      </view>
      <view v-if="selectedCoupon" class="amount-row">
        <text>优惠券</text>
        <text class="discount">-¥{{ selectedCoupon.value }}</text>
      </view>
      <view class="amount-row total">
        <text>实付金额</text>
        <MyPrice :price="payAmount" />
      </view>
    </view>

    <!-- 底部提交栏 -->
    <view class="bottom-bar">
      <view class="total-section">
        <text class="total-label">合计：</text>
        <MyPrice :price="payAmount" />
      </view>
      <view class="submit-btn" @tap="handleSubmit">
        <text>提交订单</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import MyPrice from '@/components/base/MyPrice.vue'
import { useCart } from '@/composables/useCart'
import { getAddressList } from '@/services/address'
import { createOrder } from '@/services/order'
import type { Address, Coupon } from '@/types'

const { cartStore } = useCart()

const address = ref<Address | null>(null)
const orderItems = ref<any[]>([])
const selectedCoupon = ref<Coupon | null>(null)
const remark = ref('')
const shippingFee = ref(0)

/** 商品总金额 */
const goodsTotal = computed(() => {
  return orderItems.value.reduce((sum, i) => sum + i.price * i.quantity, 0)
})

/** 实付金额：商品总额 + 运费 - 优惠券 */
const payAmount = computed(() => {
  let total = goodsTotal.value + shippingFee.value
  if (selectedCoupon.value) {
    total -= selectedCoupon.value.value
  }
  return Math.max(0, total)
})

onMounted(async () => {
  // 监听优惠券选择事件（从优惠券列表页返回）
  uni.$on('selectCoupon', (coupon: any) => {
    selectedCoupon.value = coupon
  })

  // 优先使用立即购买的商品，否则从购物车获取已选商品
  if (cartStore.buyNowItem) {
    orderItems.value = [cartStore.buyNowItem]
  } else {
    orderItems.value = cartStore.selectedItems
  }

  // 获取默认收货地址
  try {
    const list = await getAddressList()
    const defaultAddr = list.find(a => a.isDefault) || list[0]
    if (defaultAddr) {
      address.value = defaultAddr
    }
  } catch (e) {
    console.error('获取地址失败', e)
  }
})

// 清理优惠券选择事件监听
onUnmounted(() => {
  uni.$off('selectCoupon')
})

/** 跳转选择收货地址 */
function selectAddress() {
  uni.navigateTo({ url: '/pagesC/user/address/list?select=1' })
}

/** 跳转选择优惠券 */
function selectCoupon() {
  uni.navigateTo({ url: '/pagesC/user/coupon/list?select=1' })
}

/** 提交订单 */
async function handleSubmit() {
  if (!address.value) {
    uni.showToast({ title: '请选择收货地址', icon: 'none' })
    return
  }
  if (orderItems.value.length === 0) {
    uni.showToast({ title: '请选择商品', icon: 'none' })
    return
  }

  uni.showLoading({ title: '提交订单中...' })
  try {
    const order = await createOrder({
      items: orderItems.value.map(item => ({
        productId: item.productId,
        skuId: item.skuId,
        productName: item.productName,
        spec: item.spec,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      addressId: address.value.id,
      consignee: address.value.name,
      phone: address.value.phone,
      address: `${address.value.province}${address.value.city}${address.value.district}${address.value.detail}`,
      remark: remark.value || undefined,
      totalAmount: goodsTotal.value + shippingFee.value,
      payAmount: payAmount.value,
    })
    uni.hideLoading()

    // 清除已下单的商品
    if (cartStore.buyNowItem) {
      // 立即购买模式：清除 buyNowItem
      cartStore.clearBuyNow()
    } else {
      // 购物车模式：清除已选商品
      cartStore.clearSelected()
    }

    // 跳转支付页，传递订单号和金额
    uni.redirectTo({
      url: `/pagesB/order/pay?orderId=${order.id}&amount=${payAmount.value}`,
    })
  } catch (e) {
    uni.hideLoading()
    uni.showToast({ title: '下单失败，请重试', icon: 'none' })
    console.error('创建订单失败', e)
  }
}
</script>

<style lang="scss" scoped>
.confirm-page {
  min-height: 100vh;
  background: #F5F5F5;
  padding-bottom: 120rpx;
}

/* 收货地址区域 */
.address-section {
  display: flex;
  align-items: center;
  padding: 32rpx;
  background: #FFFFFF;
  margin-bottom: 16rpx;
}

.address-info {
  flex: 1;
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

.no-address {
  flex: 1;
  color: #999999;
}

.arrow {
  font-size: 32rpx;
  color: #CCCCCC;
}

/* 商品列表区域 */
.goods-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
  margin-bottom: 16rpx;
}

.goods-item {
  display: flex;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #F5F5F5;

  &:last-child {
    border-bottom: none;
  }
}

.goods-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 8rpx;
}

.goods-info {
  flex: 1;
  margin-left: 24rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.goods-name {
  font-size: 26rpx;
  color: #222222;
}

.goods-spec {
  font-size: 22rpx;
  color: #999999;
}

.goods-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.goods-qty {
  font-size: 24rpx;
  color: #999999;
}

/* 优惠券、备注、金额通用样式 */
.coupon-section,
.remark-section,
.amount-section {
  background: #FFFFFF;
  padding: 24rpx 32rpx;
  margin-bottom: 16rpx;
}

.section-label {
  font-size: 28rpx;
  color: #222222;
}

.coupon-value {
  flex: 1;
  text-align: right;
  color: #E1251B;
}

.no-coupon {
  color: #999999;
}

.remark-input {
  margin-top: 16rpx;
  font-size: 26rpx;
}

/* 金额明细行 */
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

.discount {
  color: #E1251B;
}

/* 底部固定提交栏 */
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

.total-section {
  display: flex;
  align-items: center;
}

.total-label {
  font-size: 28rpx;
  color: #222222;
}

.submit-btn {
  margin-left: 32rpx;
  padding: 16rpx 64rpx;
  background: #E1251B;
  border-radius: 999rpx;
  font-size: 30rpx;
  color: #FFFFFF;
  font-weight: 600;
}
</style>
