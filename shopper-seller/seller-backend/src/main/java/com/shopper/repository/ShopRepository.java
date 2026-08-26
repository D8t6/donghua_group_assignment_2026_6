package com.shopper.repository;

import com.shopper.entity.Shop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * 店铺数据访问层
 */
@Repository
public interface ShopRepository extends JpaRepository<Shop, Long> {

    /** 按商家 ID 查询其店铺（一个商家一家店） */
    Shop findBySellerId(Long sellerId);
}