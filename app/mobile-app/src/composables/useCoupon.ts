import { ref } from 'vue'
import { getCoupons, claimCoupon } from '@/services/promotion'
import type { Coupon } from '@/types'

export function useCoupon() {
  const couponList = ref<Coupon[]>([])
  const loading = ref(false)
  
  async function fetchCoupons() {
    loading.value = true
    try {
      couponList.value = await getCoupons()
    } catch (e) {
      console.error('获取优惠券失败', e)
    } finally {
      loading.value = false
    }
  }
  
  async function claimCoupon(couponId: number) {
    try {
      await claimCoupon(couponId)
      uni.showToast({ title: '领取成功', icon: 'success' })
    } catch (e) {
      uni.showToast({ title: '领取失败，请重试', icon: 'none' })
    }
  }
  
  function useCouponOnOrder(couponId: number) {
    // 选择优惠券后返回
    uni.$emit('selectCoupon', couponId)
    uni.navigateBack()
  }
  
  return {
    couponList,
    loading,
    fetchCoupons,
    claimCoupon,
    useCouponOnOrder,
  }
}
