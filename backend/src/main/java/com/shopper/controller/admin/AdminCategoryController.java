package com.shopper.controller.admin;

import com.shopper.common.Result;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/category")
public class AdminCategoryController {

    @GetMapping("/list")
    public Result<?> list() {
        return Result.error(501, "功能开发中 - 分类管理");
    }

    @PostMapping("/save")
    public Result<?> save() {
        return Result.error(501, "功能开发中 - 新增/编辑分类");
    }
}
