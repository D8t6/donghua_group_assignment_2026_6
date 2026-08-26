<template>
  <view class="coupon-list-page">
    <scroll-view scroll-y class="coupon-scroll">
      <view v-if="loading" class="loading">
        <MyLoading />
      </view>
      <view v-else-if="couponList.length === 0" class="empty">
        <MyEmpty text="暂无优惠券" />
      </view>
      <view v-else>
        <CouponCard 
          v-for="coupon in couponList" 
          :key="coupon.id" 
          :coupon="coupon"
        />
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import MyLoading from '@/components/base/MyLoading.vue'
import MyEmpty from '@/components/base/MyEmpty.vue'
import CouponCard from '@/components/business/CouponCard.vue'
import { useCoupon } from '@/composables/useCoupon'

const { couponList, loading, fetchCoupons } = useCoupon()

onMounted(() => {
  fetchCoupons()
})
</script>

<style lang="scss" scoped>
.coupon-list-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.coupon-scroll {
  height: 100vh;
  padding: 16rpx;
}

.loading, .empty {
  padding: 120rpx 0;
}
</style>
