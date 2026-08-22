package com.shopper.service.impl;

import com.shopper.entity.User;
import com.shopper.exception.BusinessException;
import com.shopper.repository.UserRepository;
import com.shopper.service.AuthService;
import com.shopper.utils.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

/**
 * 认证服务实现
 *
 * <p>商家端登录：校验用户名密码（BCrypt），且仅允许 SELLER 角色登录。
 * 普通用户（USER）登录返回 403，防止非商家进入后台。</p>
 */
@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthServiceImpl(UserRepository userRepository,
                           PasswordEncoder passwordEncoder,
                           JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @Override
    public Map<String, Object> login(String username, String password) {
        User user = userRepository.findByUsername(username);
        if (user == null || !passwordEncoder.matches(password, user.getPassword())) {
            return null;
        }

        // 商家端仅允许商家角色登录
        if (!"seller".equalsIgnoreCase(user.getRole())) {
            throw new BusinessException(403, "无权限访问商家后台");
        }

        String token = jwtUtil.generateToken(user.getId(), user.getRole());
        Map<String, Object> result = new HashMap<>();
        result.put("token", token);
        result.put("user", user);
        return result;
    }
}