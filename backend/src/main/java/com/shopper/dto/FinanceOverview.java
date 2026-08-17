package com.shopper.dto;

/**
 * 财务总览 DTO
 *
 * <p>商家财务看板顶部汇总数据。</p>
 */
public record FinanceOverview(
        /** 今日销售额 */
        double todaySales,
        /** 本周销售额（周一开始） */
        double weekSales,
        /** 本月销售额 */
        double monthSales,
        /** 今日订单数 */
        long todayOrders,
        /** 有效订单总数（非待支付/非取消） */
        long validOrders,
        /** 客单价 = 总销售额 / 有效订单数 */
        double avgOrderAmount
) {
}