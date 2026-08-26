# Ultrawork Notepad — 修复 mock 系统 Promise/回调不匹配导致页面卡加载
Started: 2026-08-17 16:49:30

## Scenarios (the contract)
- S1: 首页 hotProducts 显示 — nuni 请求 /api/product/hot → mock 调用 success 回调 → request.ts resolve → 页面显示热门商品
- S2: 首页 newProducts 显示 — /api/product/new → 同上
- S3: 首页 categories 显示 — /api/category/tree → mock 调用 success 回调 → 分类图标出现
- S4: 登录功能 — /api/user/login → mock 调用 success 回调 → token 存储 → 跳转
- S5: 购物车加载 — /api/cart/list → mock 调用 success 回调 → 购物车列表显示
- S6: 订单列表 — /api/order/list → mock 调用 success 回调 → 订单显示

## Now
Fixing mock modules: Promise.resolve → options.success callback
