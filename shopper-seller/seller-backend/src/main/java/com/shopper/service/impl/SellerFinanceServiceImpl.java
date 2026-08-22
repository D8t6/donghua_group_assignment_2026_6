package com.shopper.service.impl;

import com.shopper.dto.FinanceOverview;
import com.shopper.dto.FinanceTrendItem;
import com.shopper.dto.TopProduct;
import com.shopper.entity.Order;
import com.shopper.repository.OrderRepository;
import com.shopper.service.SellerFinanceService;
import com.shopper.support.SellerOrderSupport;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * 财务数据服务实现（商家端）
 *
 * <p>财务口径统一为：归属本店且状态非 pending_payment / cancelled 的订单，
 * 按 payAmount 求和。时间字段为 "yyyy-MM-dd HH:mm:ss" 字符串，按前缀匹配日期。</p>
 */
@Service
public class SellerFinanceServiceImpl implements SellerFinanceService {

    private static final DateTimeFormatter DATE_FMT = DateTimeFormatter.ofPattern("yyyy-MM-dd");

    private final OrderRepository orderRepository;
    private final SellerOrderSupport support;

    public SellerFinanceServiceImpl(OrderRepository orderRepository, SellerOrderSupport support) {
        this.orderRepository = orderRepository;
        this.support = support;
    }

    @Override
    public FinanceOverview overview(Long sellerId) {
        List<Order> valid = validOrders(sellerId);

        LocalDate today = LocalDate.now();
        LocalDate weekStart = today.with(DayOfWeek.MONDAY);
        String todayStr = today.format(DATE_FMT);
        String weekStr = weekStart.format(DATE_FMT);
        String monthStr = today.format(DateTimeFormatter.ofPattern("yyyy-MM"));

        double totalSales = 0;
        double todaySales = 0;
        double weekSales = 0;
        double monthSales = 0;
        long todayOrders = 0;

        for (Order o : valid) {
            double pay = o.getPayAmount() != null ? o.getPayAmount() : 0;
            totalSales += pay;
            String day = dayOf(o);

            if (day != null) {
                if (day.startsWith(todayStr)) {
                    todaySales += pay;
                    todayOrders++;
                }
                if (day.startsWith(weekStr)) weekSales += pay;
                if (day.startsWith(monthStr)) monthSales += pay;
            }
        }

        long validCount = valid.size();
        double avg = validCount > 0 ? totalSales / validCount : 0;
        return new FinanceOverview(
                round2(todaySales), round2(weekSales), round2(monthSales),
                todayOrders, validCount, round2(avg));
    }

    @Override
    public List<FinanceTrendItem> trend(Long sellerId, int days) {
        int n = Math.min(Math.max(days, 1), 90); // 限制 1~90 天
        List<Order> valid = validOrders(sellerId);

        // 日期 → 当日销售额
        Map<String, Double> byDay = new HashMap<>();
        for (Order o : valid) {
            String day = dayOf(o);
            if (day == null) continue;
            byDay.merge(day, o.getPayAmount() != null ? o.getPayAmount() : 0, Double::sum);
        }

        // 从早到晚补齐每一天，缺失填 0
        List<FinanceTrendItem> result = new ArrayList<>();
        LocalDate start = LocalDate.now().minusDays(n - 1L);
        for (int i = 0; i < n; i++) {
            String d = start.plusDays(i).format(DATE_FMT);
            result.add(new FinanceTrendItem(d, round2(byDay.getOrDefault(d, 0.0))));
        }
        return result;
    }

    @Override
    public List<TopProduct> topProducts(Long sellerId) {
        Set<Long> productIds = support.sellerProductIds(sellerId);
        List<Order> valid = validOrders(sellerId);

        // 商品 → 累计销量 / 累计金额
        Map<Long, TopProduct> agg = new LinkedHashMap<>();
        for (Order o : valid) {
            for (Map<String, Object> item : support.parseItems(o)) {
                Object pidObj = item.get("productId");
                if (pidObj == null) continue;
                long pid = Long.parseLong(pidObj.toString());
                if (!productIds.contains(pid)) continue;

                long qty = item.get("quantity") != null ? Long.parseLong(item.get("quantity").toString()) : 1;
                double price = item.get("price") != null ? Double.parseDouble(item.get("price").toString()) : 0;
                String name = item.get("productName") != null ? item.get("productName").toString() : ("商品" + pid);

                TopProduct prev = agg.get(pid);
                if (prev == null) {
                    agg.put(pid, new TopProduct(pid, name, qty, round2(price * qty)));
                } else {
                    agg.put(pid, new TopProduct(pid, name, prev.quantity() + qty, round2(prev.amount() + price * qty)));
                }
            }
        }

        return agg.values().stream()
                .sorted(Comparator.comparingDouble(TopProduct::amount).reversed())
                .toList();
    }

    /** 获取归属本店的有效订单（排除待支付与已取消） */
    private List<Order> validOrders(Long sellerId) {
        Set<Long> productIds = support.sellerProductIds(sellerId);
        return orderRepository.findAll().stream()
                .filter(o -> support.belongsToSeller(o, productIds))
                .filter(o -> !"pending_payment".equals(o.getStatus()) && !"cancelled".equals(o.getStatus()))
                .toList();
    }

    /** 提取订单日期（yyyy-MM-dd），无法解析时返回 null */
    private String dayOf(Order o) {
        String createTime = o.getCreateTime();
        if (createTime == null || createTime.length() < 10) return null;
        return createTime.substring(0, 10);
    }

    private double round2(double v) {
        return Math.round(v * 100.0) / 100.0;
    }
}