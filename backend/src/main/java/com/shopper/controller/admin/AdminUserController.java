package com.shopper.controller.admin;

import com.shopper.common.Result;
import com.shopper.dto.PageResult;
import com.shopper.entity.User;
import com.shopper.repository.UserRepository;
import com.shopper.utils.SecurityUtils;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * 管理员用户管理
 *
 * <p>分页 + 关键词（用户名/昵称）+ 角色筛选；角色变更：封禁 role='' / 解封 role='user' / 设为商家 role='seller'。
 * 安全增强：管理员账号不可被修改，且不可操作自己（防止误封/自降权）。</p>
 */
@RestController
@RequestMapping("/api/admin/user")
public class AdminUserController {

    private final UserRepository userRepository;

    public AdminUserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /** 分页 + 关键词 + 角色筛选 */
    @GetMapping("/list")
    public Result<PageResult<User>> list(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String role) {

        Pageable pageable = PageRequest.of(page - 1, size);
        Page<User> userPage;
        if (keyword != null && !keyword.isEmpty()) {
            userPage = userRepository.findByUsernameContainingOrNicknameContaining(keyword, keyword, pageable);
        } else if (role != null && !role.isEmpty()) {
            userPage = userRepository.findByRole(role, pageable);
        } else {
            userPage = userRepository.findAll(pageable);
        }

        return Result.success(new PageResult<>(userPage.getContent(), userPage.getTotalElements(), page, size));
    }

    /** 修改用户角色 / 封禁状态 */
    @PutMapping("/{id}/status")
    public Result<User> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) return Result.error(404, "用户不存在");

        // 管理员账号不可被修改，防止越权操作其它管理员
        if ("admin".equals(user.getRole())) {
            return Result.error(403, "管理员不可被修改");
        }
        // 不可操作自己，防止误封/自降权
        Long currentUserId = SecurityUtils.getCurrentUserId();
        if (currentUserId != null && currentUserId.equals(id)) {
            return Result.error(403, "不能操作自己");
        }

        if (body.containsKey("role")) {
            user.setRole(body.get("role"));
        }
        userRepository.save(user);
        return Result.success(user);
    }
}
