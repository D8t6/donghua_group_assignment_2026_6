package com.shopper.utils;

import com.shopper.exception.BusinessException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

/**
 * 安全上下文工具类
 *
 * <p>统一从 Spring Security {@link SecurityContextHolder} 中读取当前登录身份，
 * 禁止在 Controller 参数里接收裸 token 或 sellerId，防止伪造越权。</p>
 */
public class SecurityUtils {

    private static final String ROLE_PREFIX = "ROLE_";

    /** 上下文中的鉴权主体类型：由 JwtAuthenticationFilter 写入 */
    public record Principal(Long userId, String role) {
    }

    /**
     * 获取当前登录用户 ID
     *
     * @throws BusinessException 401 未登录
     */
    public static Long getCurrentUserId() {
        Principal principal = getPrincipal();
        if (principal == null || principal.userId() == null) {
            throw new BusinessException(401, "未登录或登录已过期");
        }
        return principal.userId();
    }

    /**
     * 获取当前登录商家 ID（sellerId）
     *
     * <p>商家端专用：当前用户即商家，userId 即 sellerId。</p>
     */
    public static Long getCurrentSellerId() {
        return getCurrentUserId();
    }

    /** 获取当前登录用户角色（大写，不含 ROLE_ 前缀） */
    public static String getCurrentRole() {
        Principal principal = getPrincipal();
        return principal != null ? principal.role() : null;
    }

    private static Principal getPrincipal() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !(auth.getPrincipal() instanceof Principal p)) {
            return null;
        }
        return p;
    }

    /** 便捷方法：将角色拼成 Spring Security 的 authority 字符串 */
    public static String toAuthority(String role) {
        if (role == null || role.isBlank()) return null;
        String upper = role.toUpperCase();
        return upper.startsWith(ROLE_PREFIX) ? upper : ROLE_PREFIX + upper;
    }
}