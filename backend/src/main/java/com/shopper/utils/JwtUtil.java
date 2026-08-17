package com.shopper.utils;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SignatureException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

/**
 * JWT 工具类
 *
 * <p>负责签发 / 解析 Token。claims 中携带 userId 与 role，
 * 供 {@link SecurityUtils} 获取当前登录用户身份（顾客/商家/管理员共用）。</p>
 */
@Component
public class JwtUtil {

    private final SecretKey secretKey;

    @Value("${jwt.expiration:86400000}")
    private long expiration;

    public JwtUtil(@Value("${jwt.secret}") String secret) {
        this.secretKey = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    /**
     * 生成 JWT Token
     *
     * @param userId 用户 ID
     * @param role   用户角色（SELLER / ADMIN / USER）
     * @return 签发的 JWT 字符串
     */
    public String generateToken(Long userId, String role) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("userId", userId);
        claims.put("role", role);

        Date now = new Date();
        Date expiry = new Date(now.getTime() + expiration);

        return Jwts.builder()
                .claims(claims)
                .subject(String.valueOf(userId))
                .issuedAt(now)
                .expiration(expiry)
                .signWith(secretKey)
                .compact();
    }

    /** 从 Token 解析用户 ID */
    public Long getUserIdFromToken(String token) {
        Claims claims = parseToken(token);
        return claims != null ? Long.valueOf(claims.getSubject()) : null;
    }

    /** 从 Token 解析用户角色 */
    public String getRoleFromToken(String token) {
        Claims claims = parseToken(token);
        return claims != null ? claims.get("role", String.class) : null;
    }

    /** 校验 Token 是否有效 */
    public boolean validateToken(String token) {
        return parseToken(token) != null;
    }

    /**
     * 解析 Token，失败返回 null（不抛异常）
     *
     * <p>签名错误 / 格式错误 / 空 Token 均返回 null；
     * Token 过期时返回其中的 claims，由上层自行判断。</p>
     */
    private Claims parseToken(String token) {
        if (token == null || token.isBlank()) return null;
        try {
            return Jwts.parser()
                    .verifyWith(secretKey)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
        } catch (ExpiredJwtException e) {
            return e.getClaims();
        } catch (SignatureException | MalformedJwtException | IllegalArgumentException e) {
            return null;
        }
    }
}