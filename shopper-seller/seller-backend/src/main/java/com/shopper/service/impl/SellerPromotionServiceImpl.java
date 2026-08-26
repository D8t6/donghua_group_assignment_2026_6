package com.shopper.service.impl;

import com.shopper.entity.Coupon;
import com.shopper.exception.BusinessException;
import com.shopper.repository.CouponRepository;
import com.shopper.service.SellerPromotionService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 营销活动服务实现（商家端：优惠券管理）
 *
 * <p>商家券 sellerId 强制取当前登录商家；编辑/删除/改状态前校验归属。</p>
 */
@Service
public class SellerPromotionServiceImpl implements SellerPromotionService {

    private final CouponRepository couponRepository;

    public SellerPromotionServiceImpl(CouponRepository couponRepository) {
        this.couponRepository = couponRepository;
    }

    @Override
    public List<Coupon> list(Long sellerId) {
        return couponRepository.findBySellerId(sellerId);
    }

    @Override
    @Transactional
    public Coupon save(Long sellerId, Coupon coupon) {
        if (coupon.getName() == null || coupon.getName().isBlank()) {
            throw new BusinessException("优惠券名称不能为空");
        }

        Coupon target;
        if (coupon.getId() != null) {
            // 编辑：校验归属
            target = couponRepository.findBySellerIdAndId(sellerId, coupon.getId());
            if (target == null) throw new BusinessException(403, "无权操作该优惠券");
        } else {
            // 新增：生成自增 ID，sellerId 强制取当前商家
            target = new Coupon();
            target.setId(nextId());
            target.setSellerId(sellerId);
        }

        // 仅更新允许的字段
        target.setName(coupon.getName());
        target.setType(coupon.getType() != null ? coupon.getType() : 1);
        target.setValue(coupon.getValue() != null ? coupon.getValue() : 0);
        target.setMinAmount(coupon.getMinAmount() != null ? coupon.getMinAmount() : 0);
        target.setStatus(coupon.getStatus() != null ? coupon.getStatus() : 0);
        target.setStartTime(coupon.getStartTime());
        target.setEndTime(coupon.getEndTime());

        return couponRepository.save(target);
    }

    @Override
    @Transactional
    public void delete(Long sellerId, Long id) {
        Coupon coupon = requireOwnedCoupon(sellerId, id);
        couponRepository.delete(coupon);
    }

    @Override
    @Transactional
    public Coupon updateStatus(Long sellerId, Long id, Integer status) {
        if (status == null || status < 0 || status > 2) {
            throw new BusinessException("优惠券状态不合法");
        }
        Coupon coupon = requireOwnedCoupon(sellerId, id);
        coupon.setStatus(status);
        return couponRepository.save(coupon);
    }

    /** 查询并校验优惠券归属本店 */
    private Coupon requireOwnedCoupon(Long sellerId, Long id) {
        Coupon coupon = couponRepository.findBySellerIdAndId(sellerId, id);
        if (coupon == null) throw new BusinessException(403, "无权操作该优惠券");
        return coupon;
    }

    /** 生成下一个优惠券 ID（课程项目简化） */
    private long nextId() {
        return couponRepository.count() > 0
                ? couponRepository.findAll().stream().mapToLong(Coupon::getId).max().getAsLong() + 1
                : 60001;
    }
}