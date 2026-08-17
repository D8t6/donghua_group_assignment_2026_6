package com.shopper.service;

import com.shopper.entity.Shop;

import java.util.Map;

/**
 * 店铺管理服务接口
 */
public interface SellerShopService {

    /** 查询当前商家店铺；不存在则自动创建默认店铺 */
    Shop getShop(Long sellerId);

    /** 修改店铺资料（店名/logo/简介）；不存在则创建 */
    Shop updateShop(Long sellerId, Map<String, Object> body);

    /** 切换营业状态（0=停业，1=营业中，2=停业整顿） */
    Shop updateStatus(Long sellerId, Integer status);
}