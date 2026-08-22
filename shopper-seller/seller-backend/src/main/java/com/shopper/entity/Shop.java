package com.shopper.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 店铺（Shop）实体
 *
 * <p>商家端独有：一个商家（sellerId）对应一家店铺。
 * 字段与 data/shops.json 保持 1:1 映射。</p>
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "shops")
public class Shop {

    /** 店铺唯一 ID */
    @Id
    private Long id;

    /** 所属商家用户 ID（逻辑外键关联 User.id，唯一） */
    @Column(nullable = false, unique = true)
    private Long sellerId;

    /** 店铺名称 */
    @Column(nullable = false, length = 100)
    private String shopName;

    /** 店铺 Logo 图片 URL */
    @Column(length = 500)
    private String logo;

    /** 店铺简介 */
    @Column(length = 1000)
    private String description;

    /** 营业状态：0=停业，1=营业中，2=停业整顿 */
    private Integer status;

    /** 创建时间（yyyy-MM-dd HH:mm:ss） */
    @Column(length = 30)
    private String createTime;
}