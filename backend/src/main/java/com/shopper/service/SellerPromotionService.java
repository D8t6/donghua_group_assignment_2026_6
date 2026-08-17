package com.shopper.service;

import com.shopper.entity.Coupon;

import java.util.List;

/**
 * 营销活动服务接口（商家端：优惠券管理）
 */
public interface SellerPromotionService {

    /** 本店优惠券列表 */
    List<Coupon> list(Long sellerId);

    /** 新增 / 编辑本店优惠券 */
    Coupon save(Long sellerId, Coupon coupon);

    /** 删除本店优惠券 */
    void delete(Long sellerId, Long id);

    /** 启用 / 停用优惠券（0=未开始，1=进行中，2=已结束） */
    Coupon updateStatus(Long sellerId, Long id, Integer status);
}