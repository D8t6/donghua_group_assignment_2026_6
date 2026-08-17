package com.shopper.controller;

import com.shopper.common.Result;
import com.shopper.entity.Order;
import com.shopper.service.OrderService;
import com.shopper.utils.SecurityUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * 顾客端订单接口
 *
 * <p>当前登录用户从 {@link SecurityUtils} 解析，禁止前端传 userId。</p>
 */
@RestController
@RequestMapping("/api/order")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @GetMapping("/list")
    public Result<List<Order>> list() {
        return Result.success(orderService.getUserOrders(SecurityUtils.getCurrentUserId()));
    }

    @GetMapping("/{id}")
    public Result<Order> detail(@PathVariable Long id) {
        return Result.success(orderService.findById(id));
    }

    @PostMapping("/create")
    public Result<Order> create(@RequestBody Map<String, Object> params) {
        Long addressId = params.get("addressId") != null
                ? Long.valueOf(params.get("addressId").toString()) : null;
        String paymentMethod = params.getOrDefault("paymentMethod", "wechat").toString();
        String remark = params.getOrDefault("remark", "").toString();

        return Result.success(orderService.createOrder(
                SecurityUtils.getCurrentUserId(), addressId, paymentMethod, remark));
    }
}
