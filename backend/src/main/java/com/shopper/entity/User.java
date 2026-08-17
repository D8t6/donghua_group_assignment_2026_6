package com.shopper.entity;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 用户（User）实体
 *
 * <p>合并后统一为商家端契约：密码序列化时只写不读（WRITE_ONLY），防止泄露；
 * 商家用户 userId 即店铺 sellerId。字段与 data/users.json 保持 1:1 映射。</p>
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
@JsonInclude(JsonInclude.Include.NON_NULL)
public class User {

    /** 用户唯一 ID */
    @Id
    private Long id;

    /** 用户名（唯一） */
    @Column(nullable = false, unique = true, length = 50)
    private String username;

    /** 密码（BCrypt 加密，序列化时只写不读，防止泄露） */
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @Column(nullable = false)
    private String password;

    /** 昵称 */
    @Column(length = 50)
    private String nickname;

    /** 手机号 */
    @Column(length = 20)
    private String phone;

    /** 头像 URL */
    @Column(length = 200)
    private String avatar;

    /** 角色：SELLER / ADMIN / USER */
    @Column(length = 20, nullable = false)
    private String role;

    /** 店铺名称（商家冗余字段） */
    @Column(length = 100)
    private String shopName;

    /** 创建时间（yyyy-MM-dd HH:mm:ss） */
    @Column(length = 30)
    private String createTime;
}