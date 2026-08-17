package com.shopper.controller.admin;

import com.shopper.common.Result;
import com.shopper.entity.Order;
import com.shopper.repository.OrderRepository;
import com.shopper.repository.ProductRepository;
import com.shopper.repository.UserRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 管理员数据看板
 *
 * <p>统计商品总数、用户总数、今日订单数、今日收入（排除待支付/已取消），
 * 逻辑与管理员后台保持一致，数据契约以电商平台为准。</p>
 */
@RestController
@RequestMapping("/api/admin/dashboard")
public class AdminDashboardController {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;

    public AdminDashboardController(ProductRepository productRepository,
                                    UserRepository userRepository,
                                    OrderRepository orderRepository) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
    }

    @GetMapping
    public Result<Map<String, Object>> dashboard() {
        // 商品 / 用户总数
        long productCount = productRepository.count();
        long userCount = userRepository.count();

        // 今日（本地时区 yyyy-MM-dd）下单单据
        String today = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd"));
        List<Order> allOrders = orderRepository.findAll();
        List<Order> todayOrders = allOrders.stream()
                .filter(o -> o.getCreateTime() != null && o.getCreateTime().startsWith(today))
                .toList();

        // 今日收入：排除待支付 / 已取消
        double todayRevenue = todayOrders.stream()
                .filter(o -> !"pending_payment".equals(o.getStatus()) && !"cancelled".equals(o.getStatus()))
                .mapToDouble(o -> o.getPayAmount() != null ? o.getPayAmount() : 0)
                .sum();

        Map<String, Object> data = new HashMap<>();
        data.put("productCount", productCount);
        data.put("userCount", userCount);
        data.put("todayOrders", todayOrders.size());
        data.put("todayRevenue", Math.round(todayRevenue * 100.0) / 100.0);
        return Result.success(data);
    }
}
