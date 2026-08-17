package com.shopper.controller;

import com.shopper.common.Result;
import com.shopper.entity.Address;
import com.shopper.repository.AddressRepository;
import com.shopper.utils.SecurityUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 顾客端收货地址接口
 *
 * <p>当前登录用户从 {@link SecurityUtils} 解析，禁止前端传 userId。</p>
 */
@RestController
@RequestMapping("/api/address")
public class AddressController {

    @Autowired
    private AddressRepository addressRepository;

    @GetMapping("/list")
    public Result<List<Address>> list() {
        return Result.success(addressRepository.findByUserId(SecurityUtils.getCurrentUserId()));
    }
}