package com.shopper;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Shopper 商家端后端启动类
 *
 * <p>独立于平台管理员后端的商家（Seller）专属服务，
 * 提供店铺、商品、订单、营销活动与财务数据管理能力。</p>
 *
 * <p>端口 9190，H2 文件数据库 ./data/shopper-seller，
 * 启动时自动通过 {@code DataInitRunner} 从 resources/data/*.json 灌入初始数据。</p>
 */
@SpringBootApplication
public class ShopperSellerApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShopperSellerApplication.class, args);
    }
}