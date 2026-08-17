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
 * <p>合并顾客端查询（分类/热销/新品/秒杀/关键词）与商家端查询
 * （按 sellerId 过滤 + 分页 + 状态筛选），保证数据契约统一。</p>
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    /* ===== 顾客端 ===== */

    /** 按分类查询 */
    List<Product> findByCategoryId(Long categoryId);

    /** 热销商品 */
    List<Product> findByIsHotTrue();

    /** 新品 */
    List<Product> findByIsNewTrue();

    /** 秒杀商品 */
    List<Product> findByIsSeckillTrue();

    /** 某商家的全部商品（无分页，用于构建归属 ID 集合） */
    List<Product> findBySellerId(Long sellerId);

    /** 按名称模糊搜索 */
    List<Product> findByNameContaining(String keyword);

    /* ===== 商家端 ===== */

    /** 某商家的全部商品（分页） */
    Page<Product> findBySellerId(Long sellerId, Pageable pageable);

    /** 某商家的商品，按上下架状态筛选 */
    Page<Product> findBySellerIdAndStatus(Long sellerId, Integer status, Pageable pageable);

    /** 某商家的商品，按名称关键词 + 上下架状态筛选 */
    @Query("SELECT p FROM Product p " +
           "WHERE p.sellerId = :sellerId " +
           "AND (:keyword IS NULL OR p.name LIKE %:keyword%) " +
           "AND (:status IS NULL OR p.status = :status)")
    Page<Product> search(@Param("sellerId") Long sellerId,
                         @Param("keyword") String keyword,
                         @Param("status") Integer status,
                         Pageable pageable);

    /* ===== 管理员端（合并新增，向后兼容：均为新增方法，不影响既有调用） ===== */

    /** 全量商品查询：分页 + 关键词 + 分类（无 sellerId 过滤，管理员可看全部商品） */
    @Query("SELECT p FROM Product p " +
           "WHERE (:keyword IS NULL OR p.name LIKE %:keyword%) " +
           "AND (:categoryId IS NULL OR p.categoryId = :categoryId)")
    Page<Product> adminSearch(@Param("keyword") String keyword,
                              @Param("categoryId") Long categoryId,
                              Pageable pageable);
}