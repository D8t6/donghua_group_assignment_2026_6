package com.shopper.controller.seller;

import com.shopper.common.Result;
import com.shopper.entity.Coupon;
import com.shopper.service.SellerPromotionService;
import com.shopper.utils.SecurityUtils;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * 营销活动接口（商家端：优惠券管理）
 *
 * <p>仅 SELLER 角色可访问；商家券归属通过 sellerId 强制约束。</p>
 */
@RestController
@RequestMapping("/api/seller/promotion")
@PreAuthorize("hasRole('SELLER')")
public class SellerPromotionController {

    private final SellerPromotionService promotionService;

    public SellerPromotionController(SellerPromotionService promotionService) {
        this.promotionService = promotionService;
    }

    /** 本店优惠券列表 */
    @GetMapping("/coupon/list")
    public Result<List<Coupon>> list() {
        return Result.success(promotionService.list(SecurityUtils.getCurrentSellerId()));
    }

    /** 新增 / 编辑本店优惠券 */
    @PostMapping("/coupon/save")
    public Result<Coupon> save(@RequestBody Coupon coupon) {
        return Result.success(promotionService.save(SecurityUtils.getCurrentSellerId(), coupon));
    }

    /** 删除本店优惠券 */
    @DeleteMapping("/coupon/{id}")
    public Result<?> delete(@PathVariable Long id) {
        promotionService.delete(SecurityUtils.getCurrentSellerId(), id);
        return Result.success("优惠券已删除");
    }

    /** 启用 / 停用优惠券 */
    @PutMapping("/coupon/{id}/status")
    public Result<Coupon> updateStatus(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        Integer status = body.get("status") != null ? Integer.parseInt(body.get("status").toString()) : null;
        return Result.success(promotionService.updateStatus(SecurityUtils.getCurrentSellerId(), id, status));
    }
}