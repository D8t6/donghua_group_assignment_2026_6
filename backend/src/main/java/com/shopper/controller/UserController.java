package com.shopper.controller;

import com.shopper.common.Result;
import com.shopper.entity.User;
import com.shopper.service.UserService;
import com.shopper.utils.SecurityUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * 顾客端用户接口
 *
 * <p>登录后返回 JWT；个人中心通过 {@link SecurityUtils} 从上下文取当前用户，
 * 禁止前端传 userId / 裸 token。</p>
 */
@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public Result<Map<String, Object>> login(@RequestBody Map<String, String> params) {
        String username = params.get("username");
        String password = params.get("password");
        Map<String, Object> data = userService.login(username, password);
        if (data == null) {
            return Result.error(401, "用户名或密码错误");
        }
        return Result.success(data);
    }

    @GetMapping("/profile")
    public Result<User> profile() {
        User user = userService.findById(SecurityUtils.getCurrentUserId());
        return Result.success(user);
    }
}