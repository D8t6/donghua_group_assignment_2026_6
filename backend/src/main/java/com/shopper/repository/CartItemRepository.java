package com.shopper.repository;

import com.shopper.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUserId(Long userId);

    /** 按用户+SKU 查询（添加购物车时判断是否已存在相同规格商品） */
    CartItem findByUserIdAndSkuId(Long userId, Long skuId);

    /** 按用户清空购物车 */
    void deleteByUserId(Long userId);
}
