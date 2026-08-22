package com.shopper.service;

import com.shopper.dto.PageResult;

import java.util.Map;

/**
 * 订单管理服务接口（商家端）
 */
public interface SellerOrderService {

    /** 本店订单分页列表（状态筛选，按 items 归属过滤） */
    PageResult<Map<String, Object>> list(Long sellerId, int page, int size, String status);

    /** 发货：pending_ship → pending_receipt */
    Map<String, Object> ship(Long sellerId, Long id);

    /** 取消订单（仅允许未完成/未取消的本店订单） */
    Map<String, Object> cancel(Long sellerId, Long id);
}