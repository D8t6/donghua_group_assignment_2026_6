package com.shopper.repository;

import com.shopper.entity.ProductSku;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 商品 SKU 数据访问层
 *
 * <p>顾客端按商品查 SKU，商家端删除商品时连带删除 SKU。</p>
 */
@Repository
public interface ProductSkuRepository extends JpaRepository<ProductSku, Long> {

    /** 某商品的全部 SKU */
    List<ProductSku> findByProductId(Long productId);

    /** 删除某商品的全部 SKU（商品删除时联动） */
    void deleteByProductId(Long productId);
}