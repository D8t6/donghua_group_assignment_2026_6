package com.shopper.controller;

import com.shopper.common.Result;
import com.shopper.entity.CartItem;
import com.shopper.service.CartService;
import com.shopper.utils.SecurityUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * 顾客端购物车接口
 *
 * <p>当前登录用户从 {@link SecurityUtils} 解析，禁止前端传 userId。</p>
 */
@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    @GetMapping("/list")
    public Result<List<CartItem>> list() {
        return Result.success(cartService.getCartItems(SecurityUtils.getCurrentUserId()));
    }

    @PostMapping("/add")
    public Result<CartItem> add(@RequestBody Map<String, Object> params) {
        Long productId = Long.valueOf(params.get("productId").toString());
        Long skuId = Long.valueOf(params.get("skuId").toString());
        Integer quantity = params.get("quantity") != null
                ? Integer.valueOf(params.get("quantity").toString()) : 1;
        return Result.success(cartService.addItem(
                SecurityUtils.getCurrentUserId(), productId, skuId, quantity));
    }

    @PutMapping("/update/{id}")
    public Result<CartItem> update(@PathVariable Long id, @RequestBody Map<String, Object> params) {
        Integer quantity = Integer.valueOf(params.get("quantity").toString());
        return Result.success(cartService.updateQuantity(id, SecurityUtils.getCurrentUserId(), quantity));
    }

    @PutMapping("/select/{id}")
    public Result<CartItem> select(@PathVariable Long id, @RequestBody Map<String, Object> params) {
        Boolean selected = Boolean.valueOf(params.get("selected").toString());
        return Result.success(cartService.toggleSelected(id, SecurityUtils.getCurrentUserId(), selected));
    }

    @DeleteMapping("/remove/{id}")
    public Result<Void> remove(@PathVariable Long id) {
        cartService.removeItem(id, SecurityUtils.getCurrentUserId());
        return Result.success();
    }

    @DeleteMapping("/clear")
    public Result<Void> clear() {
        cartService.clearCart(SecurityUtils.getCurrentUserId());
        return Result.success();
    }
}
