package com.shopper.entity;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 订单（Order）实体
 *
 * <p>订单本身不直接含 sellerId，需通过 items 中商品归属判断是否属于本店。
 * items 以 JSON 字符串存入数据库，与 data/orders.json 保持一致。</p>
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "orders")
public class Order {

    /** 订单唯一 ID */
    @Id
    private Long id;

    /** 订单号（唯一） */
    private String orderNo;

    /** 下单用户 ID */
    private Long userId;

    /** 订单状态：pending_payment / pending_ship / pending_receipt / completed / cancelled */
    private String status;

    /** 商品总额 */
    private Double totalAmount;

    /** 优惠金额 */
    private Double discountAmount;

    /** 实付金额 */
    private Double payAmount;

    /** 支付方式 */
    private String paymentMethod;

    /** 收货地址 ID */
    private Long addressId;

    /** 收货人 */
    private String consignee;

    /** 联系电话 */
    private String phone;

    /** 收货地址详情 */
    private String address;

    /** 订单备注 */
    private String remark;

    /** 订单商品明细（JSON 数组字符串） */
    @Column(length = 4000)
    private String items;

    /** 下单时间（yyyy-MM-dd HH:mm:ss） */
    private String createTime;

    /** 支付时间 */
    private String paymentTime;

    /** 发货时间 */
    private String deliveryTime;

    /** 确认收货时间 */
    private String confirmTime;

    /**
     * items 写入方法：兼容前端直接传数组（转为 JSON 字符串）或已序列化的字符串
     */
    public void setItems(Object value) {
        if (value == null) {
            this.items = null;
        } else if (value instanceof String s) {
            this.items = s;
        } else {
            try {
                this.items = new ObjectMapper().writeValueAsString(value);
            } catch (JsonProcessingException e) {
                this.items = "[]";
            }
        }
    }

    public String getItems() {
        return items;
    }
}