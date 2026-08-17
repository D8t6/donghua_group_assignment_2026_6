package com.shopper.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 商品 SKU（规格单元）实体
 *
 * <p>合并商家端与顾客端契约：spec 为规格名（对应 data/product-skus.json 的 spec 字段），
 * 商家端编辑保存时写入 spec。sold 为累计已售（保留主平台字段）。</p>
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "product_skus")
public class ProductSku {

    /** SKU 唯一 ID */
    @Id
    private Long id;

    /** 所属商品 ID（逻辑外键关联 Product.id） */
    private Long productId;

    /** 规格名称，如"雅丹黑 12+256GB" */
    @Column(length = 200)
    private String spec;

    /** 售价 */
    private Double price;

    /** 划线价（原价，可空） */
    private Double originalPrice;

    /** 库存数量 */
    private Integer stock;

    /** 累计已售（顾客端展示用） */
    @Column(columnDefinition = "INT DEFAULT 0")
    private Integer sold;

    /** 规格主图 */
    @Column(length = 500)
    private String image;

    /** 规格编号（可选） */
    @Column(length = 50)
    private String skuCode;
}