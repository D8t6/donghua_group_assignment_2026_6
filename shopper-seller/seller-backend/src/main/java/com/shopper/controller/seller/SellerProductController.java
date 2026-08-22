package com.shopper.controller.seller;

import com.shopper.common.Result;
import com.shopper.dto.PageResult;
import com.shopper.entity.Product;
import com.shopper.service.SellerProductService;
import com.shopper.utils.SecurityUtils;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * 商品管理接口（商家端）
 *
 * <p>仅 SELLER 角色可访问；sellerId 从 JWT 上下文中解析，
 * Service 层校验商品归属，防止越权管理他人商品。</p>
 */
@RestController
@RequestMapping("/api/seller/product")
@PreAuthorize("hasRole('SELLER')")
public class SellerProductController {

    private final SellerProductService productService;

    public SellerProductController(SellerProductService productService) {
        this.productService = productService;
    }

    /** 本店商品分页列表（关键词 + 上下架状态筛选） */
    @GetMapping("/list")
    public Result<PageResult<Product>> list(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Integer status) {
        return Result.success(productService.list(
                SecurityUtils.getCurrentSellerId(), page, size, keyword, status));
    }

    /** 新增 / 编辑本店商品（连带 SKU） */
    @PostMapping("/save")
    public Result<Product> save(@RequestBody Map<String, Object> body) {
        return Result.success(productService.save(SecurityUtils.getCurrentSellerId(), body));
    }

    /** 删除本店商品（连带 SKU） */
    @DeleteMapping("/{id}")
    public Result<?> delete(@PathVariable Long id) {
        productService.delete(SecurityUtils.getCurrentSellerId(), id);
        return Result.success("商品已删除");
    }

    /** 上架 / 下架 */
    @PutMapping("/{id}/status")
    public Result<Product> updateStatus(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        Integer status = body.get("status") != null ? Integer.parseInt(body.get("status").toString()) : null;
        return Result.success(productService.updateStatus(SecurityUtils.getCurrentSellerId(), id, status));
    }

    /** 设置 / 取消热销 */
    @PutMapping("/{id}/hot")
    public Result<Product> setHot(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        Boolean value = body.get("value") != null ? Boolean.parseBoolean(body.get("value").toString()) : false;
        return Result.success(productService.updateFlag(SecurityUtils.getCurrentSellerId(), id, "hot", value));
    }

    /** 设置 / 取消新品 */
    @PutMapping("/{id}/new")
    public Result<Product> setNew(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        Boolean value = body.get("value") != null ? Boolean.parseBoolean(body.get("value").toString()) : false;
        return Result.success(productService.updateFlag(SecurityUtils.getCurrentSellerId(), id, "new", value));
    }

    /** 设置 / 取消秒杀 */
    @PutMapping("/{id}/seckill")
    public Result<Product> setSeckill(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        Boolean value = body.get("value") != null ? Boolean.parseBoolean(body.get("value").toString()) : false;
        return Result.success(productService.updateFlag(SecurityUtils.getCurrentSellerId(), id, "seckill", value));
    }
}