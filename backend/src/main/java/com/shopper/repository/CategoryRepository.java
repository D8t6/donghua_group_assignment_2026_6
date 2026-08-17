package com.shopper.repository;

import com.shopper.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * 商品分类数据访问层
 */
@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {

    /** 按父分类查询，排序号升序（顾客端分类树） */
    List<Category> findByParentIdOrderBySortOrderAsc(Long parentId);

    /** 全部分类，按排序号升序 */
    List<Category> findAllByOrderBySortOrderAsc();
}