package com.shopper.controller;

import com.shopper.common.Result;
import com.shopper.entity.Coupon;
import com.shopper.repository.CouponRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 顾客端促销接口
 *
 * <p>契约已统一为商家端数字状态：1=进行中，仅返回进行中的平台券。</p>
 */
@RestController
@RequestMapping("/api/promotion")
public class PromotionController {

    @Autowired
    private CouponRepository couponRepository;

    @GetMapping("/coupons")
    public Result<List<Coupon>> coupons() {
        return Result.success(couponRepository.findByStatus(1));
    }
}