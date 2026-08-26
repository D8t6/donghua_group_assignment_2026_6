package com.shopper.controller.seller;

import com.shopper.common.Result;
import com.shopper.dto.PageResult;
import com.shopper.service.SellerOrderService;
import com.shopper.utils.SecurityUtils;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * 订单管理接口（商家端）
 *
 * <p>仅 SELLER 角色可访问；订单归属通过 items 中的商品归属校验。</p>
 */
@RestController
@RequestMapping("/api/seller/order")
@PreAuthorize("hasRole('SELLER')")
public class SellerOrderController {

    private final SellerOrderService orderService;

    public SellerOrderController(SellerOrderService orderService) {
        this.orderService = orderService;
    }

    /** 本店订单分页列表（状态筛选） */
    @GetMapping("/list")
    public Result<PageResult<Map<String, Object>>> list(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String status) {
        return Result.success(orderService.list(SecurityUtils.getCurrentSellerId(), page, size, status));
    }

    /** 发货：pending_ship → pending_receipt */
    @PutMapping("/{id}/ship")
    public Result<Map<String, Object>> ship(@PathVariable Long id) {
        return Result.success(orderService.ship(SecurityUtils.getCurrentSellerId(), id));
    }

    /** 取消订单 */
    @PutMapping("/{id}/cancel")
    public Result<Map<String, Object>> cancel(@PathVariable Long id) {
        return Result.success(orderService.cancel(SecurityUtils.getCurrentSellerId(), id));
    }
}