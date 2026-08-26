import { http } from './request'
import type { Coupon } from '@/types'

export function getCoupons() {
  return http.get<Coupon[]>('/promotion/coupons')
}

export function claimCoupon(couponId: number) {
  return http.post('/promotion/coupon/claim', { couponId })
}
