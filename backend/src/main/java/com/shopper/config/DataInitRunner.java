package com.shopper.config;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopper.entity.*;
import com.shopper.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.util.StreamUtils;

import java.nio.charset.StandardCharsets;
import java.util.List;

/**
 * 数据初始化器（合并 main + seller 两版）
 *
 * <p>应用启动时若数据库为空，则从 resources/data/*.json 灌入初始数据，加载顺序与依赖一致：</p>
 * <ul>
 *   <li>用户密码为明文，入库前统一 BCrypt 加密（顾客/商家/管理员共用）</li>
 *   <li>店铺表：由商家端新增，与 users 中的 seller 用户一一对应</li>
 *   <li>商品 status 为空时补默认值 1（上架）</li>
 *   <li>同时加载顾客端独有表：cart-items / addresses / reviews</li>
 *   <li>全部数据契约与 data/*.json 保持 1:1</li>
 * </ul>
 */
@Component
public class DataInitRunner implements CommandLineRunner {

    private final ResourceLoader resourceLoader;
    private final ObjectMapper objectMapper;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final ShopRepository shopRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final ProductSkuRepository productSkuRepository;
    private final CartItemRepository cartItemRepository;
    private final OrderRepository orderRepository;
    private final AddressRepository addressRepository;
    private final CouponRepository couponRepository;
    private final ReviewRepository reviewRepository;

    public DataInitRunner(ResourceLoader resourceLoader,
                          ObjectMapper objectMapper,
                          PasswordEncoder passwordEncoder,
                          UserRepository userRepository,
                          ShopRepository shopRepository,
                          CategoryRepository categoryRepository,
                          ProductRepository productRepository,
                          ProductSkuRepository productSkuRepository,
                          CartItemRepository cartItemRepository,
                          OrderRepository orderRepository,
                          AddressRepository addressRepository,
                          CouponRepository couponRepository,
                          ReviewRepository reviewRepository) {
        this.resourceLoader = resourceLoader;
        this.objectMapper = objectMapper;
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
        this.shopRepository = shopRepository;
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
        this.productSkuRepository = productSkuRepository;
        this.cartItemRepository = cartItemRepository;
        this.orderRepository = orderRepository;
        this.addressRepository = addressRepository;
        this.couponRepository = couponRepository;
        this.reviewRepository = reviewRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // 幂等判断：已有数据则跳过，避免重复导入
        if (userRepository.count() > 0) {
            return;
        }

        // 用户数据单独加载 —— 明文密码 → BCrypt 加密
        Resource userRes = resourceLoader.getResource("classpath:data/users.json");
        if (userRes.exists()) {
            String json = StreamUtils.copyToString(userRes.getInputStream(), StandardCharsets.UTF_8);
            List<User> users = objectMapper.readValue(json, new TypeReference<List<User>>() {});
            users.forEach(u -> u.setPassword(passwordEncoder.encode(u.getPassword())));
            userRepository.saveAll(users);
        }

        // 店铺（商家端新增）
        loadData("data/shops.json", new TypeReference<List<Shop>>() {}, shopRepository);

        loadData("data/categories.json", new TypeReference<List<Category>>() {}, categoryRepository);

        // 商品：补上下架默认值（缺省视为上架）
        List<Product> products = readData("data/products.json", new TypeReference<List<Product>>() {});
        products.forEach(p -> { if (p.getStatus() == null) p.setStatus(1); });
        productRepository.saveAll(products);

        loadData("data/product-skus.json", new TypeReference<List<ProductSku>>() {}, productSkuRepository);
        loadData("data/cart-items.json", new TypeReference<List<CartItem>>() {}, cartItemRepository);
        loadData("data/orders.json", new TypeReference<List<Order>>() {}, orderRepository);
        loadData("data/addresses.json", new TypeReference<List<Address>>() {}, addressRepository);
        loadData("data/coupons.json", new TypeReference<List<Coupon>>() {}, couponRepository);
        loadData("data/reviews.json", new TypeReference<List<Review>>() {}, reviewRepository);
    }

    /** 读取并批量保存指定 JSON 数据文件 */
    private <T> void loadData(String path, TypeReference<List<T>> typeRef,
                              org.springframework.data.jpa.repository.JpaRepository<T, ?> repo) throws Exception {
        List<T> list = readData(path, typeRef);
        if (!list.isEmpty()) {
            repo.saveAll(list);
        }
    }

    /** 读取 JSON 数据文件为对象列表（文件不存在时返回空列表） */
    private <T> List<T> readData(String path, TypeReference<List<T>> typeRef) throws Exception {
        Resource resource = resourceLoader.getResource("classpath:" + path);
        if (!resource.exists()) return List.of();
        String json = StreamUtils.copyToString(resource.getInputStream(), StandardCharsets.UTF_8);
        return objectMapper.readValue(json, typeRef);
    }
}