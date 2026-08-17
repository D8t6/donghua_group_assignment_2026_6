package com.shopper.repository;

import com.shopper.entity.Coupon;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 优惠券数据访问层
 *
 * <p>合并后统一商家端契约：sellerId 区分平台券（空）与商家券（非空）。</p>
 */
@Repository
public interface CouponRepository extends JpaRepository<Coupon, Long> {

    /** 按状态查询（顾客端：进行中的优惠券 status=1） */
    List<Coupon> findByStatus(Integer status);

    /** 某商家的全部优惠券 */
    List<Coupon> findBySellerId(Long sellerId);

    /** 某商家的某张优惠券（用于归属校验） */
    Coupon findBySellerIdAndId(Long sellerId, Long id);
}