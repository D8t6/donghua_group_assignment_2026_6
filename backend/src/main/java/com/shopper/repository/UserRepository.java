package com.shopper.repository;

import com.shopper.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * 用户数据访问层
 *
 * <p>管理员端用户管理需要的关键词 / 角色分页查询均为新增方法，向后兼容既有调用。</p>
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    User findByUsername(String username);

    /** 按用户名或昵称模糊搜索（分页） */
    Page<User> findByUsernameContainingOrNicknameContaining(String username, String nickname, Pageable pageable);

    /** 按角色查询（分页） */
    Page<User> findByRole(String role, Pageable pageable);
}
