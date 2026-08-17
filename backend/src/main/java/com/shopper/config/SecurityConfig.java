package com.shopper.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import jakarta.servlet.http.HttpServletResponse;

/**
 * 安全配置（合并后统一）
 *
 * <p>全端采用 无状态 JWT 鉴权：</p>
 * <ul>
 *   <li>放行：顾客端公开接口（商品/分类/促销/支付/登录）、商家与管理员登录、Knife4j 文档、H2 控制台</li>
 *   <li>其余请求（购物车/订单/地址/个人中心/商家/管理员后台）需通过 {@link JwtAuthenticationFilter} 校验 Token</li>
 *   <li>通过 {@code @EnableMethodSecurity} 支持 Controller 上的 {@code @PreAuthorize}</li>
 * </ul>
 *
 * <p>跨域由主平台的 {@link CorsConfig}（CorsFilter）统一处理。</p>
 */
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    /** 密码加密器：BCrypt（顾客/商家/管理员登录共用） */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            // 前后端分离 + JWT，禁用 CSRF 与 Session
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

            // 授权规则：公开接口放行，其余需要认证
            .authorizeHttpRequests(auth -> auth
                // 商家登录、顾客登录、管理员登录
                .requestMatchers("/api/auth/**", "/api/user/login", "/api/admin/login").permitAll()
                // 顾客端公开接口：商品/分类/促销/支付
                .requestMatchers("/api/product/**", "/api/category/**", "/api/promotion/**", "/api/payment/**").permitAll()
                // 文档与控制台
                .requestMatchers("/doc.html", "/swagger-ui.html", "/swagger-ui/**",
                        "/v3/api-docs/**", "/webjars/**", "/h2-console/**", "/favicon.ico").permitAll()
                .anyRequest().authenticated()
            )

            // 未认证访问：返回 JSON 401（而非 Spring Security 默认的空体 403），
            // 便于前端拦截器识别登录态失效并跳转登录页
            .exceptionHandling(ex -> ex
                .authenticationEntryPoint((request, response, authException) -> {
                    response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                    response.setContentType("application/json;charset=UTF-8");
                    response.getWriter().write("{\"code\":401,\"msg\":\"未登录或登录已过期\",\"data\":null}");
                })
            )

            // H2 控制台需要允许 iframe
            .headers(headers -> headers.frameOptions(fo -> fo.sameOrigin()))

            // 在用户名密码过滤器之前执行 JWT 过滤器
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}