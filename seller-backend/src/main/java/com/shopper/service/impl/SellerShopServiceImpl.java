package com.shopper.service.impl;

import com.shopper.entity.Shop;
import com.shopper.entity.User;
import com.shopper.exception.BusinessException;
import com.shopper.repository.ShopRepository;
import com.shopper.repository.UserRepository;
import com.shopper.service.SellerShopService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Map;

/**
 * 店铺管理服务实现
 *
 * <p>一个商家（sellerId）对应一家店铺。店铺不存在时自动创建默认店铺，
 * 后续编辑资料时更新对应字段。</p>
 */
@Service
public class SellerShopServiceImpl implements SellerShopService {

    private final ShopRepository shopRepository;
    private final UserRepository userRepository;

    public SellerShopServiceImpl(ShopRepository shopRepository, UserRepository userRepository) {
        this.shopRepository = shopRepository;
        this.userRepository = userRepository;
    }

    @Override
    public Shop getShop(Long sellerId) {
        Shop shop = shopRepository.findBySellerId(sellerId);
        if (shop == null) {
            // 首次访问自动创建默认店铺
            shop = createDefaultShop(sellerId);
        }
        return shop;
    }

    @Override
    @Transactional
    public Shop updateShop(Long sellerId, Map<String, Object> body) {
        Shop shop = shopRepository.findBySellerId(sellerId);
        if (shop == null) {
            shop = createDefaultShop(sellerId);
        }

        // 仅更新允许的字段，防止越权字段注入
        if (body.containsKey("shopName")) shop.setShopName(body.get("shopName").toString());
        if (body.containsKey("logo")) shop.setLogo(body.get("logo").toString());
        if (body.containsKey("description")) shop.setDescription(body.get("description").toString());

        return shopRepository.save(shop);
    }

    @Override
    @Transactional
    public Shop updateStatus(Long sellerId, Integer status) {
        if (status == null || status < 0 || status > 2) {
            throw new BusinessException("营业状态不合法");
        }
        Shop shop = shopRepository.findBySellerId(sellerId);
        if (shop == null) {
            throw new BusinessException(404, "店铺不存在，请先完善店铺资料");
        }
        shop.setStatus(status);
        return shopRepository.save(shop);
    }

    /** 以商家用户信息自动创建默认店铺 */
    private Shop createDefaultShop(Long sellerId) {
        User user = userRepository.findById(sellerId).orElse(null);
        Shop shop = new Shop();
        shop.setId(sellerId);                       // 店铺 ID 复用商家 ID，保持简单
        shop.setSellerId(sellerId);
        shop.setShopName(user != null && user.getShopName() != null
                ? user.getShopName() : "店铺 " + sellerId);
        shop.setLogo("");
        shop.setDescription("欢迎光临，正品保障。");
        shop.setStatus(1);
        shop.setCreateTime(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
        return shopRepository.save(shop);
    }
}