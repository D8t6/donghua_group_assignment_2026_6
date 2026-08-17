package com.shopper.service;

import java.util.Map;

/**
 * 认证服务接口（商家登录）
 */
public interface AuthService {

    /**
     * 商家登录
     *
     * @param username 用户名
     * @param password 密码
     * @return token + user 的 Map；用户名或密码错误返回 null
     */
    Map<String, Object> login(String username, String password);
}