package com.shopper.service;

import com.shopper.entity.CartItem;
import com.shopper.entity.Product;
import com.shopper.entity.ProductSku;
import com.shopper.exception.BusinessException;
import com.shopper.repository.CartItemRepository;
import com.shopper.repository.ProductRepository;
import com.shopper.repository.ProductSkuRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CartService {

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductSkuRepository productSkuRepository;

    public List<CartItem> getCartItems(Long userId) {
        return cartItemRepository.findByUserId(userId);
    }

    /**
     * 添加商品到购物车
     * <p>若购物车中已存在相同 SKU，则累加数量；否则新建购物车项。</p>
     */
    @Transactional
    public CartItem addItem(Long userId, Long productId, Long skuId, Integer quantity) {
        // 查询 SKU 和商品信息，填充冗余字段
        ProductSku sku = productSkuRepository.findById(skuId)
                .orElseThrow(() -> new BusinessException("商品规格不存在"));
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new BusinessException("商品不存在"));

        // 检查购物车中是否已有相同 SKU
        CartItem existing = cartItemRepository.findByUserIdAndSkuId(userId, skuId);
        int totalQty = (existing != null ? existing.getQuantity() : 0) + quantity;
        if (sku.getStock() < totalQty) {
            throw new BusinessException("库存不足");
        }

        if (existing != null) {
            existing.setQuantity(totalQty);
            return cartItemRepository.save(existing);
        }

        // 新建购物车项
        CartItem item = new CartItem();
        item.setUserId(userId);
        item.setProductId(productId);
        item.setSkuId(skuId);
        item.setProductName(product.getName());
        item.setSpec(sku.getSpec());
        item.setPrice(sku.getPrice());
        item.setQuantity(quantity);
        item.setImage(sku.getImage() != null ? sku.getImage() : product.getMainImage());
        item.setSelected(true);
        return cartItemRepository.save(item);
    }

    /**
     * 更新购物车商品数量
     */
    @Transactional
    public CartItem updateQuantity(Long id, Long userId, Integer quantity) {
        CartItem item = cartItemRepository.findById(id)
                .orElseThrow(() -> new BusinessException("购物车商品不存在"));
        if (!item.getUserId().equals(userId)) {
            throw new BusinessException(403, "无权操作");
        }
        if (quantity < 1) {
            throw new BusinessException("数量不能小于1");
        }
        // 校验库存
        ProductSku sku = productSkuRepository.findById(item.getSkuId()).orElse(null);
        if (sku != null && sku.getStock() < quantity) {
            throw new BusinessException("库存不足");
        }
        item.setQuantity(quantity);
        return cartItemRepository.save(item);
    }

    /**
     * 切换购物车商品勾选状态
     */
    @Transactional
    public CartItem toggleSelected(Long id, Long userId, Boolean selected) {
        CartItem item = cartItemRepository.findById(id)
                .orElseThrow(() -> new BusinessException("购物车商品不存在"));
        if (!item.getUserId().equals(userId)) {
            throw new BusinessException(403, "无权操作");
        }
        item.setSelected(selected);
        return cartItemRepository.save(item);
    }

    /**
     * 删除购物车中的单个商品
     */
    @Transactional
    public void removeItem(Long id, Long userId) {
        CartItem item = cartItemRepository.findById(id)
                .orElseThrow(() -> new BusinessException("购物车商品不存在"));
        if (!item.getUserId().equals(userId)) {
            throw new BusinessException(403, "无权操作");
        }
        cartItemRepository.deleteById(id);
    }

    /**
     * 清空用户购物车
     */
    @Transactional
    public void clearCart(Long userId) {
        cartItemRepository.deleteByUserId(userId);
    }

    /**
     * 获取用户购物车中已选中的商品（结算用）
     */
    public List<CartItem> getSelectedItems(Long userId) {
        return cartItemRepository.findByUserId(userId).stream()
                .filter(CartItem::getSelected)
                .toList();
    }
}
