package com.shopper.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopper.entity.Address;
import com.shopper.entity.CartItem;
import com.shopper.entity.Order;
import com.shopper.entity.ProductSku;
import com.shopper.exception.BusinessException;
import com.shopper.repository.AddressRepository;
import com.shopper.repository.CartItemRepository;
import com.shopper.repository.OrderRepository;
import com.shopper.repository.ProductSkuRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductSkuRepository productSkuRepository;

    @Autowired
    private AddressRepository addressRepository;

    public List<Order> getUserOrders(Long userId) {
        return orderRepository.findByUserIdOrderByCreateTimeDesc(userId);
    }

    public Order findById(Long id) {
        return orderRepository.findById(id).orElse(null);
    }

    /**
     * 从购物车已选商品创建订单
     *
     * @param userId        当前用户 ID
     * @param addressId     收货地址 ID
     * @param paymentMethod 支付方式
     * @param remark        订单备注
     * @return 创建的订单
     */
    @Transactional
    public Order createOrder(Long userId, Long addressId, String paymentMethod, String remark) {
        // 1. 查询购物车已选商品
        List<CartItem> selectedItems = cartItemRepository.findByUserId(userId).stream()
                .filter(CartItem::getSelected)
                .toList();

        if (selectedItems.isEmpty()) {
            throw new BusinessException("请选择要结算的商品");
        }

        // 2. 校验库存并计算总金额
        double totalAmount = 0;
        List<Map<String, Object>> orderItems = new ArrayList<>();

        for (CartItem cartItem : selectedItems) {
            ProductSku sku = productSkuRepository.findById(cartItem.getSkuId()).orElse(null);
            if (sku == null) {
                throw new BusinessException("商品规格已失效：" + cartItem.getProductName());
            }
            if (sku.getStock() < cartItem.getQuantity()) {
                throw new BusinessException("库存不足：" + cartItem.getProductName() + " " + cartItem.getSpec());
            }

            double itemTotal = cartItem.getPrice() * cartItem.getQuantity();
            totalAmount += itemTotal;

            // 构建订单商品明细
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("productId", cartItem.getProductId());
            item.put("skuId", cartItem.getSkuId());
            item.put("productName", cartItem.getProductName());
            item.put("spec", cartItem.getSpec());
            item.put("price", cartItem.getPrice());
            item.put("quantity", cartItem.getQuantity());
            item.put("image", cartItem.getImage());
            item.put("subtotal", itemTotal);
            orderItems.add(item);
        }

        // 3. 查询收货地址
        Address address = null;
        String consignee = "";
        String phone = "";
        String addressDetail = "";

        if (addressId != null) {
            address = addressRepository.findById(addressId).orElse(null);
        }
        if (address == null) {
            // 没有指定地址时，取用户的默认地址
            List<Address> addresses = addressRepository.findByUserId(userId);
            address = addresses.stream()
                    .filter(a -> Boolean.TRUE.equals(a.getIsDefault()))
                    .findFirst()
                    .orElse(addresses.isEmpty() ? null : addresses.get(0));
        }

        if (address != null) {
            consignee = address.getName();
            phone = address.getPhone();
            addressDetail = (address.getProvince() != null ? address.getProvince() : "")
                    + (address.getCity() != null ? address.getCity() : "")
                    + (address.getDistrict() != null ? address.getDistrict() : "")
                    + (address.getDetail() != null ? address.getDetail() : "");
        } else {
            throw new BusinessException("请先添加收货地址");
        }

        // 4. 生成订单号：时间戳 + 4位随机数
        String orderNo = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmmss"))
                + String.format("%04d", new Random().nextInt(10000));

        // 5. 创建订单
        Order order = new Order();
        order.setOrderNo(orderNo);
        order.setUserId(userId);
        order.setStatus("pending_payment");
        order.setTotalAmount(totalAmount);
        order.setDiscountAmount(0.0);
        order.setPayAmount(totalAmount);
        order.setPaymentMethod(paymentMethod);
        order.setAddressId(address != null ? address.getId() : null);
        order.setConsignee(consignee);
        order.setPhone(phone);
        order.setAddress(addressDetail);
        order.setRemark(remark);
        order.setItems(orderItems);
        order.setCreateTime(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));

        Order saved = orderRepository.save(order);

        // 6. 扣减库存
        for (CartItem cartItem : selectedItems) {
            ProductSku sku = productSkuRepository.findById(cartItem.getSkuId()).orElse(null);
            if (sku != null) {
                sku.setStock(sku.getStock() - cartItem.getQuantity());
                sku.setSold(sku.getSold() + cartItem.getQuantity());
                productSkuRepository.save(sku);
            }
        }

        // 7. 清除购物车中已结算的商品
        for (CartItem cartItem : selectedItems) {
            cartItemRepository.deleteById(cartItem.getId());
        }

        return saved;
    }
}
