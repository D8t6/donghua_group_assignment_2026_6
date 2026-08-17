package com.shopper.repository;

import com.shopper.entity.Order;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 订单数据访问层
 *
 * <p>既支持顾客端按用户 / 状态查询，也支持管理员端分页查询。
 * 新增的 {@link #findByStatus(String, Pageable)} 为分页版，向后兼容既有调用。</p>
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserIdOrderByCreateTimeDesc(Long userId);
    List<Order> findByStatus(String status);

    /** 按状态分页查询（管理员端订单管理用） */
    Page<Order> findByStatus(String status, Pageable pageable);
}
