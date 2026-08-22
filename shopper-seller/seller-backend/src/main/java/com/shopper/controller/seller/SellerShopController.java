package com.shopper.controller.seller;

import com.shopper.common.Result;
import com.shopper.entity.Shop;
import com.shopper.service.SellerShopService;
import com.shopper.utils.SecurityUtils;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * 店铺管理接口（商家端）
 *
 * <p>仅 SELLER 角色可访问；商家身份从 JWT 上下文中解析，禁止前端传入 sellerId。</p>
 */
@RestController
@RequestMapping("/api/seller/shop")
@PreAuthorize("hasRole('SELLER')")
public class SellerShopController {

    private final SellerShopService shopService;

    public SellerShopController(SellerShopService shopService) {
        this.shopService = shopService;
    }

    /** 查询本店资料（不存在时自动创建默认店铺） */
    @GetMapping
    public Result<Shop> get() {
        return Result.success(shopService.getShop(SecurityUtils.getCurrentSellerId()));
    }

    /** 修改店铺资料（店名 / logo / 简介） */
    @PutMapping
    public Result<Shop> update(@RequestBody Map<String, Object> body) {
        return Result.success(shopService.updateShop(SecurityUtils.getCurrentSellerId(), body));
    }

    /** 营业 / 停业切换 */
    @PutMapping("/status")
    public Result<Shop> updateStatus(@RequestBody Map<String, Object> body) {
        Integer status = body.get("status") != null ? Integer.parseInt(body.get("status").toString()) : null;
        return Result.success(shopService.updateStatus(SecurityUtils.getCurrentSellerId(), status));
    }
}