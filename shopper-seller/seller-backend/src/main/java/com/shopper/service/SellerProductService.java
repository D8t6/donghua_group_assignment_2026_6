package com.shopper.service;

import com.shopper.dto.PageResult;
import com.shopper.entity.Product;

import java.util.Map;

/**
 * 商品管理服务接口（商家端）
 */
public interface SellerProductService {

    /** 本店商品分页列表（关键词 + 上下架筛选），填充最低价/总库存 */
    PageResult<Product> list(Long sellerId, int page, int size, String keyword, Integer status);

    /** 新增 / 编辑本店商品（连带 SKU 批量保存） */
    Product save(Long sellerId, Map<String, Object> body);

    /** 删除本店商品（连带 SKU） */
    void delete(Long sellerId, Long id);

    /** 上架 / 下架 */
    Product updateStatus(Long sellerId, Long id, Integer status);

    /** 设置营销标记：hot=热销 / new=新品 / seckill=秒杀 */
    Product updateFlag(Long sellerId, Long id, String flag, Boolean value);
}