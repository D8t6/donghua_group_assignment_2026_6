package com.shopper.dto;

import java.util.List;
import java.util.Map;

/**
 * 财务订单明细 DTO
 *
 * <p>分页展示本店订单及商品明细，供财务明细页使用。</p>
 */
public record FinanceOrderItem(
        Long orderId,
        String orderNo,
        String status,
        Double payAmount,
        String createTime,
        List<Map<String, Object>> items
) {
}