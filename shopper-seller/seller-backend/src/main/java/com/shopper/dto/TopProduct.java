package com.shopper.dto;

/**
 * 商品销量排行 DTO
 */
public record TopProduct(
        Long productId,
        String productName,
        long quantity,
        double amount
) {
}