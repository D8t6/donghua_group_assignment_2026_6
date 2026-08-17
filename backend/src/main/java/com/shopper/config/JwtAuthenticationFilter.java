package com.shopper.config;

import com.shopper.utils.JwtUtil;
import com.shopper.utils.SecurityUtils;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

/**
 * JWT 认证过滤器
 *
 * <p>每次请求校验 Authorization 头中的 Token，解析出 userId 与 role 后写入
 * {@link SecurityContextHolder}，供 {@code @PreAuthorize} 与 SecurityUtils 使用。
 * 顾客 / 商家 / 管理员统一走该过滤器。</p>
 *
 * <p>Token 无效或缺失时直接放行（不抛异常），由 Spring Security 的授权规则统一拦截。</p>
 */
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final String AUTH_HEADER = "Authorization";
    private static final String BEARER_PREFIX = "Bearer ";

    private final JwtUtil jwtUtil;

    public JwtAuthenticationFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    protected void doFilterInternal(@NonNull HttpServletRequest request,
                                    @NonNull HttpServletResponse response,
                                    @NonNull FilterChain filterChain) throws ServletException, IOException {
        // 若已存在认证信息（理论上不会），跳过
        if (SecurityContextHolder.getContext().getAuthentication() != null) {
            filterChain.doFilter(request, response);
            return;
        }

        String token = resolveToken(request);
        if (token != null && jwtUtil.validateToken(token)) {
            Long userId = jwtUtil.getUserIdFromToken(token);
            String role = jwtUtil.getRoleFromToken(token);
            if (userId != null) {
                // 构造认证主体（复用 SecurityUtils.Principal），authority 形如 ROLE_SELLER
                UsernamePasswordAuthenticationToken auth = new UsernamePasswordAuthenticationToken(
                        new SecurityUtils.Principal(userId, role),
                        null,
                        role != null ? List.of(new SimpleGrantedAuthority("ROLE_" + role.toUpperCase()))
                                    : List.of()
                );
                auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }

        filterChain.doFilter(request, response);
    }

    /** 从请求头提取裸 Token（兼容 Bearer 前缀与直接携带） */
    private String resolveToken(HttpServletRequest request) {
        String header = request.getHeader(AUTH_HEADER);
        if (header == null || header.isBlank()) return null;
        return header.startsWith(BEARER_PREFIX) ? header.substring(BEARER_PREFIX.length()).trim() : header.trim();
    }
}