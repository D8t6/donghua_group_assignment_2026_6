package com.shopper.controller.admin;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopper.common.Result;
import com.shopper.dto.PageResult;
import com.shopper.entity.Product;
import com.shopper.entity.ProductSku;
import com.shopper.repository.ProductRepository;
import com.shopper.repository.ProductSkuRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

/**
 * 管理员商品管理
 *
 * <p>管理员可查看 / 新增 / 编辑 / 删除全量商品（不受 sellerId 限制）。
 * 逻辑与管理员后台一致，并兼容电商平台契约：新增默认 status=1 上架，编辑时若 body 含 status 则同步更新；
 * 保存商品时若携带 skus 则整批替换（与商家端行为一致）。</p>
 */
@RestController
@RequestMapping("/api/admin/product")
public class AdminProductController {

    private final ProductRepository productRepository;
    private final ProductSkuRepository productSkuRepository;
    private final ObjectMapper objectMapper;

    public AdminProductController(ProductRepository productRepository,
                                  ProductSkuRepository productSkuRepository,
                                  ObjectMapper objectMapper) {
        this.productRepository = productRepository;
        this.productSkuRepository = productSkuRepository;
        this.objectMapper = objectMapper;
    }

    /** 分页 + 关键词 + 分类查询全量商品，填充 minPrice / totalStock */
    @GetMapping("/list")
    public Result<PageResult<Product>> list(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long categoryId) {

        Pageable pageable = PageRequest.of(page - 1, size);
        Page<Product> productPage = productRepository.adminSearch(keyword, categoryId, pageable);

        // 填充 SKU 聚合字段：最低价 / 总库存
        productPage.getContent().forEach(p -> {
            List<ProductSku> skus = productSkuRepository.findByProductId(p.getId());
            if (!skus.isEmpty()) {
                p.setMinPrice(skus.stream().mapToDouble(ProductSku::getPrice).min().orElse(0));
                p.setTotalStock(skus.stream().mapToInt(ProductSku::getStock).sum());
            }
        });

        return Result.success(new PageResult<>(productPage.getContent(), productPage.getTotalElements(), page, size));
    }

    /** 新增 / 编辑商品（有 id 编辑，无 id 新增，ID 取 max+1） */
    @PostMapping("/save")
    public Result<Product> save(@RequestBody Map<String, Object> body) {
        Product product;
        Object idObj = body.get("id");

        if (idObj != null) {
            // 编辑已有商品
            long id = Long.parseLong(idObj.toString());
            product = productRepository.findById(id).orElse(null);
            if (product == null) return Result.error(404, "商品不存在");
        } else {
            // 新增：生成自增 ID，默认上架（status=1），保证顾客端可见
            product = new Product();
            product.setId(nextProductId());
            product.setSales(0);
            product.setStatus(1);
            product.setCreateTime(LocalDateTime.now());
        }

        // 仅更新允许的字段（与商家端保持一致，管理员额外可指定 sellerId）
        if (body.containsKey("name")) product.setName((String) body.get("name"));
        if (body.containsKey("description")) product.setDescription((String) body.get("description"));
        if (body.containsKey("brand")) product.setBrand((String) body.get("brand"));
        if (body.containsKey("categoryId")) product.setCategoryId(Long.parseLong(body.get("categoryId").toString()));
        if (body.containsKey("sellerId")) product.setSellerId(Long.parseLong(body.get("sellerId").toString()));
        if (body.containsKey("mainImage")) product.setMainImage((String) body.get("mainImage"));
        if (body.containsKey("images")) product.setImages(objectMapper.convertValue(body.get("images"), List.class));
        if (body.containsKey("tags")) product.setTags(objectMapper.convertValue(body.get("tags"), List.class));
        if (body.containsKey("rating")) product.setRating(Double.parseDouble(body.get("rating").toString()));
        if (body.containsKey("isHot")) product.setIsHot((Boolean) body.get("isHot"));
        if (body.containsKey("isNew")) product.setIsNew((Boolean) body.get("isNew"));
        if (body.containsKey("isSeckill")) product.setIsSeckill((Boolean) body.get("isSeckill"));
        if (body.containsKey("status")) product.setStatus(Integer.parseInt(body.get("status").toString()));

        productRepository.save(product);

        // SKU 整批替换（若前端携带 skus）
        if (body.containsKey("skus")) {
            productSkuRepository.deleteByProductId(product.getId());
            List<Map<String, Object>> skus = objectMapper.convertValue(body.get("skus"), List.class);
            for (Map<String, Object> sku : skus) {
                ProductSku s = new ProductSku();
                s.setId(nextSkuId());
                s.setProductId(product.getId());
                s.setSpec((String) sku.getOrDefault("spec", ""));
                s.setPrice(sku.get("price") != null ? Double.parseDouble(sku.get("price").toString()) : 0);
                s.setOriginalPrice(sku.get("originalPrice") != null ? Double.parseDouble(sku.get("originalPrice").toString()) : null);
                s.setStock(sku.get("stock") != null ? Integer.parseInt(sku.get("stock").toString()) : 0);
                s.setImage((String) sku.getOrDefault("image", ""));
                s.setSkuCode((String) sku.getOrDefault("skuCode", ""));
                productSkuRepository.save(s);
            }
        }

        return Result.success(product);
    }

    /** 删除商品（连带删除关联 SKU） */
    @DeleteMapping("/{id}")
    public Result<?> delete(@PathVariable Long id) {
        if (!productRepository.existsById(id)) {
            return Result.error(404, "商品不存在");
        }
        productSkuRepository.deleteByProductId(id);
        productRepository.deleteById(id);
        return Result.success("商品已删除");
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
