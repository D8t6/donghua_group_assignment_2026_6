package com.shopper.repository;

import com.shopper.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 商品数据访问层
 *
 * <p>商家端所有查询必须以 sellerId 过滤，保证数据隔离。</p>
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    /** 某商家的全部商品 */
    Page<Product> findBySellerId(Long sellerId, Pageable pageable);

    /** 某商家的全部商品（无分页，用于构建归属 ID 集合） */
    List<Product> findBySellerId(Long sellerId);

    /** 某商家的商品，按上下架状态筛选 */
    Page<Product> findBySellerIdAndStatus(Long sellerId, Integer status, Pageable pageable);

    /** 某商家的商品，按名称关键词模糊搜索 */
    @Query("SELECT p FROM Product p " +
           "WHERE p.sellerId = :sellerId " +
           "AND (:keyword IS NULL OR p.name LIKE %:keyword%) " +
           "AND (:status IS NULL OR p.status = :status)")
    Page<Product> search(@Param("sellerId") Long sellerId,
                         @Param("keyword") String keyword,
                         @Param("status") Integer status,
                         Pageable pageable);
}