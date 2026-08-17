package com.shopper.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 优惠券（Coupon）实体
 *
 * <p>sellerId 用于区分平台券（为空）与商家券（非空，归属某店铺）。
 * 商家端只能管理 sellerId 为自己店铺的优惠券。</p>
 *
 * <p>合并后统一采用商家端契约：type(1=满减, 2=折扣)、value(面额/折扣率)、
 * minAmount(使用门槛)、status(0=未开始, 1=进行中, 2=已结束)。</p>
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "coupons")
public class Coupon {

    /** 优惠券唯一 ID */
    @Id
    private Long id;

    /** 优惠券名称 */
    @Column(length = 100)
    private String name;

    /** 优惠券类型：1=满减，2=折扣 */
    private Integer type;

    /** 优惠面额（满减为减免金额，折扣为折扣率如 0.9） */
    @Column(name = "coupon_value")
    private Double value;

    /** 使用门槛：满多少金额可用 */
    private Double minAmount;

    /** 所属商家 ID（空=平台券，非空=商家券；商家端专属字段） */
    private Long sellerId;

    /** 优惠券状态：0=未开始，1=进行中，2=已结束 */
    private Integer status;

    /** 生效时间（yyyy-MM-dd HH:mm:ss） */
    @Column(length = 30)
    private String startTime;

    /** 失效时间（yyyy-MM-dd HH:mm:ss） */
    @Column(length = 30)
    private String endTime;
}