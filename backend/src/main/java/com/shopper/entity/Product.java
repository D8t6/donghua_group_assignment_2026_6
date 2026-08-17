package com.shopper.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.shopper.config.JsonListConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 商品（Product）实体
 *
 * <p>合并自商家端与顾客端，字段与 data/products.json 保持 1:1 映射。
 * sellerId 为商品归属字段：商家端所有查询必须以它过滤，防止越权。</p>
 *
 * <p>顾客端兼容字段（非数据库列，由 Service 层聚合填充）：</p>
 * <ul>
 *   <li>{@link #price} / {@link #originalPrice}：最低售价 / 划线价</li>
 *   <li>{@link #minPrice} / {@link #totalStock}：商家端展示的最低售价 / 总库存</li>
 *   <li>{@link #skus}：SKU 列表</li>
 * </ul>
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "products")
public class Product {

    /** 商品唯一 ID */
    @Id
    private Long id;

    /** 商品名称 */
    @Column(nullable = false, length = 200)
    private String name;

    /** 商品描述 */
    @Column(length = 2000)
    private String description;

    /** 品牌 */
    @Column(length = 50)
    private String brand;

    /** 所属分类 ID（逻辑外键关联 Category.id） */
    private Long categoryId;

    /** 所属商家 ID（逻辑外键关联 User.id，数据隔离关键字段） */
    private Long sellerId;

    /** 主图 URL */
    private String mainImage;

    /** 轮播图列表（JSON 存储） */
    @Convert(converter = JsonListConverter.class)
    @Column(length = 2000)
    private List<String> images;

    /** 标签列表（JSON 存储） */
    @Convert(converter = JsonListConverter.class)
    @Column(length = 500)
    private List<String> tags;

    /** 累计销量 */
    @Column(columnDefinition = "INT DEFAULT 0")
    private Integer sales;

    /** 综合评分 */
    @Column(columnDefinition = "DOUBLE DEFAULT 0")
    private Double rating;

    /** 是否热销 */
    private Boolean isHot;

    /** 是否新品 */
    private Boolean isNew;

    /** 是否秒杀 */
    private Boolean isSeckill;

    /** 上下架状态：0=下架，1=上架（商家端管理） */
    @Column(columnDefinition = "INT DEFAULT 1")
    private Integer status;

    /** 创建时间 */
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createTime;

    /** 最低售价（由 SKU 聚合，非数据库字段，商家端展示用） */
    @Transient
    private Double minPrice;

    /** 总库存（由 SKU 聚合，非数据库字段，商家端展示用） */
    @Transient
    private Integer totalStock;

    /** 最低售价（顾客端展示用，与 minPrice 同值） */
    @Transient
    private Double price;

    /** 最低划线价（顾客端展示用） */
    @Transient
    private Double originalPrice;

    /** SKU 列表（顾客端详情页用，非数据库字段） */
    @Transient
    private List<ProductSku> skus;
}