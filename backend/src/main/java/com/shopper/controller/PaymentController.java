package com.shopper.controller;

import com.shopper.common.Result;
import com.shopper.entity.Order;
import com.shopper.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Map;

@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    @Autowired
    private OrderRepository orderRepository;

    /**
     * 模拟支付
     * <p>接收 orderId，将订单状态从 pending_payment 更新为 pending_ship。</p>
     */
    @PostMapping("/pay")
    public Result<Map<String, Object>> pay(@RequestBody Map<String, Object> params) {
        String orderIdStr = params.get("orderId") != null ? params.get("orderId").toString() : null;

        if (orderIdStr != null) {
            Long orderId = Long.valueOf(orderIdStr);
            Order order = orderRepository.findById(orderId).orElse(null);
            if (order != null && "pending_payment".equals(order.getStatus())) {
                order.setStatus("pending_ship");
                order.setPaymentTime(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
                orderRepository.save(order);
            }
        }

        return Result.success(Map.of(
                "success", true,
                "message", "模拟支付成功",
                "tradeNo", "MOCK" + System.currentTimeMillis()
        ));
    }
}
