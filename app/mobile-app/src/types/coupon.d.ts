/** 优惠券类型 */
export type CouponType = 1 | 2  // 1=满减, 2=折扣

/** 优惠券状态 */
export type CouponStatus = 0 | 1 | 2  // 0=未开始, 1=进行中, 2=已结束

/** 优惠券实体 */
export interface Coupon {
  id: number
  name?: string
  type: CouponType
  value: number
  minAmount?: number
  sellerId?: number | null
  status: CouponStatus
  startTime?: string
  endTime?: string
}
