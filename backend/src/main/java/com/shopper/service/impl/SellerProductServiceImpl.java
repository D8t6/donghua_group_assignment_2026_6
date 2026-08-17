package com.shopper.service.impl;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopper.dto.PageResult;
import com.shopper.entity.Product;
import com.shopper.entity.ProductSku;
import com.shopper.exception.BusinessException;
import com.shopper.repository.ProductRepository;
import com.shopper.repository.ProductSkuRepository;
import com.shopper.service.SellerProductService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * 商品管理服务实现（商家端）
 *
 * <p>所有操作先校验 sellerId 归属，防止越权管理其他商家商品。
 * 保存商品时连带保存 SKU（编辑时整批替换）。
 * SKU 规格字段统一使用 spec（与顾客端契约一致）。</p>
 */
@Service
public class SellerProductServiceImpl implements SellerProductService {

    private final ProductRepository productRepository;
    private final ProductSkuRepository productSkuRepository;
    private final ObjectMapper objectMapper;

    public SellerProductServiceImpl(ProductRepository productRepository,
                                    ProductSkuRepository productSkuRepository,
                                    ObjectMapper objectMapper) {
        this.productRepository = productRepository;
        this.productSkuRepository = productSkuRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    public PageResult<Product> list(Long sellerId, int page, int size, String keyword, Integer status) {
        Pageable pageable = PageRequest.of(page - 1, size);
        Page<Product> productPage = productRepository.search(sellerId, keyword, status, pageable);

        // 填充 SKU 聚合字段：最低价 / 总库存
        productPage.getContent().forEach(p -> {
            List<ProductSku> skus = productSkuRepository.findByProductId(p.getId());
            if (!skus.isEmpty()) {
                p.setMinPrice(skus.stream().mapToDouble(ProductSku::getPrice).min().orElse(0));
                p.setTotalStock(skus.stream().mapToInt(ProductSku::getStock).sum());
            }
        });

        return new PageResult<>(productPage.getContent(), productPage.getTotalElements(), page, size);
    }

    @Override
    @Transactional
    public Product save(Long sellerId, Map<String, Object> body) {
        Product product;
        Object idObj = body.get("id");

        if (idObj != null) {
            // 编辑：校验归属
            long id = Long.parseLong(idObj.toString());
            product = productRepository.findById(id).orElse(null);
            if (product == null) throw new BusinessException(404, "商品不存在");
            if (!sellerId.equals(product.getSellerId())) throw new BusinessException(403, "无权操作该商品");
        } else {
            // 新增：生成自增 ID，sellerId 强制取当前登录商家
            product = new Product();
            product.setId(nextProductId());
            product.setSellerId(sellerId);
            product.setSales(0);
            product.setRating(0.0);
            product.setCreateTime(LocalDateTime.now());
        }

        // 仅更新允许的字段
        if (body.containsKey("name")) product.setName((String) body.get("name"));
        if (body.containsKey("description")) product.setDescription((String) body.get("description"));
        if (body.containsKey("brand")) product.setBrand((String) body.get("brand"));
        if (body.containsKey("categoryId")) product.setCategoryId(Long.parseLong(body.get("categoryId").toString()));
        if (body.containsKey("mainImage")) product.setMainImage((String) body.get("mainImage"));
        if (body.containsKey("images")) product.setImages(objectMapper.convertValue(body.get("images"), List.class));
        if (body.containsKey("tags")) product.setTags(objectMapper.convertValue(body.get("tags"), List.class));
        if (body.containsKey("isHot")) product.setIsHot((Boolean) body.get("isHot"));
        if (body.containsKey("isNew")) product.setIsNew((Boolean) body.get("isNew"));
        if (body.containsKey("isSeckill")) product.setIsSeckill((Boolean) body.get("isSeckill"));
        if (body.containsKey("status")) product.setStatus(Integer.parseInt(body.get("status").toString()));

        productRepository.save(product);

        // 处理 SKU：编辑时整批替换（先删旧再存新）
        if (body.containsKey("skus")) {
            productSkuRepository.deleteByProductId(product.getId());
            List<Map<String, Object>> skus = objectMapper.convertValue(body.get("skus"), List.class);
            for (Map<String, Object> sku : skus) {
                ProductSku s = new ProductSku();
                s.setId(nextSkuId());
                s.setProductId(product.getId());
                // 规格统一读 spec（与顾客端契约一致）
                s.setSpec((String) sku.getOrDefault("spec", ""));
                s.setPrice(sku.get("price") != null ? Double.parseDouble(sku.get("price").toString()) : 0);
                s.setOriginalPrice(sku.get("originalPrice") != null ? Double.parseDouble(sku.get("originalPrice").toString()) : null);
                s.setStock(sku.get("stock") != null ? Integer.parseInt(sku.get("stock").toString()) : 0);
                s.setImage((String) sku.getOrDefault("image", ""));
                s.setSkuCode((String) sku.getOrDefault("skuCode", ""));
                productSkuRepository.save(s);
            }
        }

        return product;
    }

    @Override
    @Transactional
    public void delete(Long sellerId, Long id) {
        Product product = requireOwnedProduct(sellerId, id);
        // 连带删除 SKU
        productSkuRepository.deleteByProductId(id);
        productRepository.delete(product);
    }

    @Override
    @Transactional
    public Product updateStatus(Long sellerId, Long id, Integer status) {
        Product product = requireOwnedProduct(sellerId, id);
        if (status == null || (status != 0 && status != 1)) {
            throw new BusinessException("上下架状态不合法");
        }
        product.setStatus(status);
        return productRepository.save(product);
    }

    @Override
    @Transactional
    public Product updateFlag(Long sellerId, Long id, String flag, Boolean value) {
        Product product = requireOwnedProduct(sellerId, id);
        boolean bool = Boolean.TRUE.equals(value);
        switch (flag) {
            case "hot" -> product.setIsHot(bool);
            case "new" -> product.setIsNew(bool);
            case "seckill" -> product.setIsSeckill(bool);
            default -> throw new BusinessException("不支持的营销标记: " + flag);
        }
        return productRepository.save(product);
    }

    /** 查询并校验商品归属本店，否则抛 403 */
    private Product requireOwnedProduct(Long sellerId, Long id) {
        Product product = productRepository.findById(id).orElse(null);
        if (product == null) throw new BusinessException(404, "商品不存在");
        if (!sellerId.equals(product.getSellerId())) throw new BusinessException(403, "无权操作该商品");
        return product;
    }

    /** 生成下一个商品 ID：当前最大 ID + 1（课程项目简化） */
    private long nextProductId() {
        return productRepository.count() > 0
                ? productRepository.findAll().stream().mapToLong(Product::getId).max().getAsLong() + 1
                : 10001;
    }

    /** 生成下一个 SKU ID：当前最大 ID + 1（课程项目简化） */
    private long nextSkuId() {
        return productSkuRepository.count() > 0
                ? productSkuRepository.findAll().stream().mapToLong(ProductSku::getId).max().getAsLong() + 1
                : 20001;
    }
}