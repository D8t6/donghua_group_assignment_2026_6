package com.shopper.support;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopper.entity.Order;
import com.shopper.entity.Product;
import com.shopper.repository.ProductRepository;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * 商家订单归属支持组件
 *
 * <p>订单不含 sellerId，需要借助商品归属（Product.sellerId）判断某订单是否属于本店。
 * 同时提供 items JSON 解析能力，供订单列表与财务统计复用。</p>
 */
@Component
public class SellerOrderSupport {

    private final ProductRepository productRepository;
    private final ObjectMapper objectMapper;

    public SellerOrderSupport(ProductRepository productRepository, ObjectMapper objectMapper) {
        this.productRepository = productRepository;
        this.objectMapper = objectMapper;
    }

    /**
     * 构建某商家名下所有商品 ID 集合
     *
     * @param sellerId 商家 ID
     * @return 商品 ID 集合（用于判断订单 items 归属）
     */
    public Set<Long> sellerProductIds(Long sellerId) {
        List<Product> products = productRepository.findBySellerId(sellerId);
        Set<Long> ids = new HashSet<>();
        products.forEach(p -> ids.add(p.getId()));
        return ids;
    }

    /**
     * 判断订单是否属于本店
     *
     * <p>规则：订单 items 中存在任一商品属于本店即视为本店订单。</p>
     */
    public boolean belongsToSeller(Order order, Set<Long> sellerProductIds) {
        List<Map<String, Object>> items = parseItems(order);
        return items.stream().anyMatch(item -> {
            Object pid = item.get("productId");
            return pid != null && sellerProductIds.contains(Long.valueOf(pid.toString()));
        });
    }

    /**
     * 解析订单 items JSON 为对象列表
     *
     * <p>解析失败返回空列表，不影响主流程。</p>
     */
    public List<Map<String, Object>> parseItems(Order order) {
        String items = order != null ? order.getItems() : null;
        if (items == null || items.isBlank()) return List.of();
        try {
            return objectMapper.readValue(items, new TypeReference<List<Map<String, Object>>>() {});
        } catch (Exception e) {
            return List.of();
        }
    }
}