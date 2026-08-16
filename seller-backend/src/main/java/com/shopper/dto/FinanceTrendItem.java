package com.shopper.dto;

/**
 * 销售趋势单点 DTO（日期 → 销售额）
 */
public record FinanceTrendItem(
        /** 日期 yyyy-MM-dd */
        String date,
        /** 当日销售额 */
        double amount
) {
}