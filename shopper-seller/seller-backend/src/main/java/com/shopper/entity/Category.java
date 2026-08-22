package com.shopper.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 商品分类（Category）实体
 *
 * <p>字段与 data/categories.json 保持 1:1 映射，parentId 支持多级分类。</p>
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "categories")
public class Category {

    /** 分类唯一 ID */
    @Id
    private Long id;

    /** 分类名称 */
    @Column(nullable = false, length = 50)
    private String name;

    /** 父分类 ID（0 表示顶级分类） */
    private Long parentId;

    /** 排序号 */
    private Integer sortOrder;
}