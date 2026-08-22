package com.shopper.service;

import com.shopper.dto.FinanceOverview;
import com.shopper.dto.FinanceTrendItem;
import com.shopper.dto.TopProduct;

import java.util.List;

/**
 * 财务数据服务接口（商家端）
 */
public interface SellerFinanceService {

    /** 销售总览：今日/本周/本月销售额、订单数、客单价 */
    FinanceOverview overview(Long sellerId);

    /** 近 N 天销售趋势（按日聚合） */
    List<FinanceTrendItem> trend(Long sellerId, int days);

    /** 本店商品销量排行（按销售金额降序） */
    List<TopProduct> topProducts(Long sellerId);
}