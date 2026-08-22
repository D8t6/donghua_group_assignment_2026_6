package com.shopper.controller;

import com.shopper.common.Result;
import com.shopper.dto.LoginRequest;
import com.shopper.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * 认证接口（商家登录）
 *
 * <p>放行路径，无需 Token；成功返回 token + 用户信息。</p>
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public Result<Map<String, Object>> login(@Valid @RequestBody LoginRequest request) {
        Map<String, Object> result = authService.login(request.getUsername(), request.getPassword());
        if (result == null) {
            return Result.error(401, "用户名或密码错误");
        }
        return Result.success(result);
    }
}