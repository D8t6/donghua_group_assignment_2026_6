package com.shopper.service;

import com.shopper.entity.User;
import com.shopper.repository.UserRepository;
import com.shopper.utils.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

/**
 * 顾客端用户服务
 *
 * <p>登录改为 BCrypt 校验 + JWT 签发（与商家/管理员统一），
 * 返回 token + user 结构，前端写入 localStorage 后供拦截器携带。</p>
 */
@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JwtUtil jwtUtil;

    /**
     * 顾客登录
     *
     * @return token + user 的 Map；用户名或密码错误返回 null
     */
    public Map<String, Object> login(String username, String password) {
        User user = userRepository.findByUsername(username);
        if (user == null || !passwordEncoder.matches(password, user.getPassword())) {
            return null;
        }
        String token = jwtUtil.generateToken(user.getId(), user.getRole());
        Map<String, Object> result = new HashMap<>();
        result.put("token", token);
        result.put("user", user);
        return result;
    }

    public User findById(Long id) {
        return userRepository.findById(id).orElse(null);
    }
}