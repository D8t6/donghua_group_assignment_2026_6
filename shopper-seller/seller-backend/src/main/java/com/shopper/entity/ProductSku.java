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
 * <p>一个商品对应多个 SKU（如"曜石黑 8G+128G"）。
 * 售价与库存用于聚合商品的最低售价与总库存。</p>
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

    /** 规格名称，如"红色 128G" */
    @Column(length = 200)
    private String name;

    /** 售价 */
    private Double price;

    /** 划线价（原价，可空） */
    private Double originalPrice;

    /** 库存数量 */
    private Integer stock;

    /** 规格主图 */
    @Column(length = 500)
    private String image;

    /** 规格编号（可选） */
    @Column(length = 50)
    private String skuCode;
}