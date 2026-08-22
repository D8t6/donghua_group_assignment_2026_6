package com.shopper.service.impl;

import com.shopper.dto.PageResult;
import com.shopper.entity.Order;
import com.shopper.exception.BusinessException;
import com.shopper.repository.OrderRepository;
import com.shopper.service.SellerOrderService;
import com.shopper.support.SellerOrderSupport;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * 订单管理服务实现（商家端）
 *
 * <p>订单本身不含 sellerId，通过 {@link SellerOrderSupport} 依据
 * items 中的商品归属过滤出本店订单。发货/取消均校验归属与状态机。</p>
 */
@Service
public class SellerOrderServiceImpl implements SellerOrderService {

    private final OrderRepository orderRepository;
    private final SellerOrderSupport support;

    public SellerOrderServiceImpl(OrderRepository orderRepository, SellerOrderSupport support) {
        this.orderRepository = orderRepository;
        this.support = support;
    }

    @Override
    public PageResult<Map<String, Object>> list(Long sellerId, int page, int size, String status) {
        Set<Long> productIds = support.sellerProductIds(sellerId);

        // 课程项目数据量小：全量加载后按归属/状态过滤 + 手动分页
        List<Order> mine = orderRepository.findAll().stream()
                .filter(o -> support.belongsToSeller(o, productIds))
                .filter(o -> status == null || status.isEmpty() || status.equals(o.getStatus()))
                .sorted(Comparator.comparing(Order::getId).reversed())
                .toList();

        // 手动分页截取
        int from = Math.min((page - 1) * size, mine.size());
        int to = Math.min(from + size, mine.size());
        List<Map<String, Object>> pageData = mine.subList(from, to).stream()
                .map(this::toMap)
                .toList();

        return new PageResult<>(pageData, mine.size(), page, size);
    }

    @Override
    @Transactional
    public Map<String, Object> ship(Long sellerId, Long id) {
        Order order = requireOwnedOrder(sellerId, id);
        if (!"pending_ship".equals(order.getStatus())) {
            throw new BusinessException(400, "只有待发货状态的订单才能发货");
        }
        order.setStatus("pending_receipt");
        order.setDeliveryTime(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
        orderRepository.save(order);
        return toMap(order);
    }

    @Override
    @Transactional
    public Map<String, Object> cancel(Long sellerId, Long id) {
        Order order = requireOwnedOrder(sellerId, id);
        if ("completed".equals(order.getStatus()) || "cancelled".equals(order.getStatus())) {
            throw new BusinessException(400, "已完成/已取消的订单无法取消");
        }
        order.setStatus("cancelled");
        orderRepository.save(order);
        return toMap(order);
    }

    /** 查询订单并校验归属本店，否则抛 403/404 */
    private Order requireOwnedOrder(Long sellerId, Long id) {
        Order order = orderRepository.findById(id).orElse(null);
        if (order == null) throw new BusinessException(404, "订单不存在");
        Set<Long> productIds = support.sellerProductIds(sellerId);
        if (!support.belongsToSeller(order, productIds)) {
            throw new BusinessException(403, "无权操作该订单");
        }
        return order;
    }

    /** 订单实体 → 前端友好 Map（items 反序列化为数组） */
    private Map<String, Object> toMap(Order o) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", o.getId());
        map.put("orderNo", o.getOrderNo());
        map.put("userId", o.getUserId());
        map.put("status", o.getStatus());
        map.put("totalAmount", o.getTotalAmount());
        map.put("discountAmount", o.getDiscountAmount());
        map.put("payAmount", o.getPayAmount());
        map.put("paymentMethod", o.getPaymentMethod());
        map.put("consignee", o.getConsignee());
        map.put("phone", o.getPhone());
        map.put("address", o.getAddress());
        map.put("remark", o.getRemark());
        map.put("items", support.parseItems(o));
        map.put("createTime", o.getCreateTime());
        map.put("paymentTime", o.getPaymentTime());
        map.put("deliveryTime", o.getDeliveryTime());
        map.put("confirmTime", o.getConfirmTime());
        return map;
    }
}