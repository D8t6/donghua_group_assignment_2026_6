package com.shopper.repository;

import com.shopper.entity.Coupon;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 优惠券数据访问层
 */
@Repository
public interface CouponRepository extends JpaRepository<Coupon, Long> {

    /** 某商家的全部优惠券 */
    List<Coupon> findBySellerId(Long sellerId);

    /** 某商家的某张优惠券（用于归属校验） */
    Coupon findBySellerIdAndId(Long sellerId, Long id);
}