package com.shopper.repository;

import com.shopper.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * 订单数据访问层
 *
 * <p>订单不含 sellerId，归属过滤在 Service 层通过 items 中的商品归属完成。</p>
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    /** 按状态分页查询（状态为空时由 Service 走 findAll） */
    org.springframework.data.domain.Page<Order> findByStatus(String status,
                                                            org.springframework.data.domain.Pageable pageable);
}