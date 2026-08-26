package com.shopper.controller.seller;

import com.shopper.common.Result;
import com.shopper.dto.FinanceOverview;
import com.shopper.dto.FinanceTrendItem;
import com.shopper.dto.PageResult;
import com.shopper.dto.TopProduct;
import com.shopper.service.SellerFinanceService;
import com.shopper.service.SellerOrderService;
import com.shopper.utils.SecurityUtils;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * 财务数据接口（商家端）
 *
 * <p>仅 SELLER 角色可访问；口径统一为归属本店且非待支付/非取消的订单。</p>
 */
@RestController
@RequestMapping("/api/seller/finance")
@PreAuthorize("hasRole('SELLER')")
public class SellerFinanceController {

    private final SellerFinanceService financeService;
    private final SellerOrderService orderService;

    public SellerFinanceController(SellerFinanceService financeService, SellerOrderService orderService) {
        this.financeService = financeService;
        this.orderService = orderService;
    }

    /** 销售总览：今日/本周/本月销售额、订单数、客单价 */
    @GetMapping("/overview")
    public Result<FinanceOverview> overview() {
        return Result.success(financeService.overview(SecurityUtils.getCurrentSellerId()));
    }

    /** 销售趋势：近 N 天按日聚合（默认 7 天） */
    @GetMapping("/trend")
    public Result<List<FinanceTrendItem>> trend(@RequestParam(defaultValue = "7") int days) {
        return Result.success(financeService.trend(SecurityUtils.getCurrentSellerId(), days));
    }

    /** 本店订单金额明细（分页） */
    @GetMapping("/orders")
    public Result<PageResult<Map<String, Object>>> orders(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size) {
        return Result.success(orderService.list(SecurityUtils.getCurrentSellerId(), page, size, null));
    }

    /** 本店商品销量排行 */
    @GetMapping("/top-products")
    public Result<List<TopProduct>> topProducts() {
        return Result.success(financeService.topProducts(SecurityUtils.getCurrentSellerId()));
    }
}