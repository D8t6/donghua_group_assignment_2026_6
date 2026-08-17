package com.shopper.controller.admin;

import com.shopper.common.Result;
import com.shopper.entity.User;
import com.shopper.repository.UserRepository;
import com.shopper.utils.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

/**
 * 管理员认证接口
 *
 * <p>管理员登录：BCrypt 校验 + JWT 签发，仅允许 ADMIN / SELLER 角色进入管理后台。</p>
 */
@RestController
@RequestMapping("/api/admin")
public class AdminAuthController {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public Result<Map<String, Object>> login(@RequestBody Map<String, String> params) {
        String username = params.get("username");
        String password = params.get("password");
        User user = userRepository.findByUsername(username);
        if (user == null || !passwordEncoder.matches(password, user.getPassword())) {
            return Result.error(401, "用户名或密码错误");
        }
        if (!"admin".equals(user.getRole()) && !"seller".equals(user.getRole())) {
            return Result.error(403, "无权限访问管理后台");
        }
        String token = jwtUtil.generateToken(user.getId(), user.getRole());
        Map<String, Object> data = new HashMap<>();
        data.put("token", token);
        data.put("user", user);
        return Result.success(data);
    }
}