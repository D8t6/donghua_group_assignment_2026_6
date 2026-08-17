package com.shopper.service;

import com.shopper.entity.Product;
import com.shopper.entity.ProductSku;
import com.shopper.repository.ProductRepository;
import com.shopper.repository.ProductSkuRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 顾客端商品服务
 *
 * <p>返回商品列表/详情时聚合 SKU，填充瞬态字段 price/originalPrice/skus，
 * 保证前端商品卡片与详情页能直接读取最低售价。</p>
 */
@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private ProductSkuRepository productSkuRepository;

    public List<Product> list(Long categoryId, String keyword, String sort) {
        List<Product> products;
        if (keyword != null && !keyword.isEmpty()) {
            products = productRepository.findByNameContaining(keyword);
        } else if (categoryId != null) {
            products = productRepository.findByCategoryId(categoryId);
        } else {
            products = productRepository.findAll();
        }
        // 仅返回上架商品，且填充聚合价格
        products = products.stream()
                .filter(p -> p.getStatus() == null || p.getStatus() == 1)
                .toList();
        products.forEach(this::fillPrice);
        return products;
    }

    public Product findById(Long id) {
        Product product = productRepository.findById(id).orElse(null);
        if (product != null) {
            fillPrice(product);
        }
        return product;
    }

    public List<ProductSku> getSkus(Long productId) {
        return productSkuRepository.findByProductId(productId);
    }

    public List<Product> getHotProducts() {
        return fillList(productRepository.findByIsHotTrue());
    }

    public List<Product> getNewProducts() {
        return fillList(productRepository.findByIsNewTrue());
    }

    public List<Product> getSeckillProducts() {
        return fillList(productRepository.findByIsSeckillTrue());
    }

    /** 列表统一填充价格并过滤下架商品 */
    private List<Product> fillList(List<Product> products) {
        products = products.stream()
                .filter(p -> p.getStatus() == null || p.getStatus() == 1)
                .toList();
        products.forEach(this::fillPrice);
        return products;
    }

    /**
     * 聚合 SKU 填充瞬态字段：
     * price/originalPrice 取最低售价与对应划线价，skus 附带完整规格列表
     */
    private void fillPrice(Product p) {
        List<ProductSku> skus = productSkuRepository.findByProductId(p.getId());
        if (!skus.isEmpty()) {
            double min = skus.stream().mapToDouble(ProductSku::getPrice).min().orElse(0);
            ProductSku minSku = skus.stream()
                    .filter(s -> s.getPrice() != null && s.getPrice() == min)
                    .findFirst().orElse(skus.get(0));
            p.setPrice(min);
            p.setOriginalPrice(minSku.getOriginalPrice() != null ? minSku.getOriginalPrice() : min);
            p.setSkus(skus);
        }
    }
}