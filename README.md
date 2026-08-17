# Shopper 电商平台

基于 Spring Boot + Vue 3 的电商实验项目，借鉴京东商城模式，数据本地化存储，支持多端移植。

**本项目已完成两次合并**：

1. **商家端（shopper-seller）合并**：顾客端、商家端、管理员端统一为单一后端（端口 8080）与单一前端；前端风格以 main 的电商体系为主、业务内容以 seller 的完整功能为主、数据契约统一。
2. **管理员后台（shopper_admin_backend）并入**：管理员数据看板、商品管理、订单管理、用户管理全量并入电商平台；页面沿用电商平台京东红主题，业务逻辑以管理员后台完整实现为准；废弃独立的管理员/商家登录页，三端统一走 `/auth/login` 按角色自动分流。

## 功能模块

| 端 | 功能 |
| ---- | ---- |
| 顾客端 | 首页、商品浏览/搜索/详情、购物车、下单结算、个人中心 |
| 商家端 | 数据看板、店铺管理、商品管理（增删改/上下架/营销标记）、订单管理（发货/取消）、营销活动（优惠券）、财务数据 |
| 管理员端 | 数据看板、商品管理（增删改/上下架）、订单管理（发货/取消）、用户管理（角色变更/封禁） |

## 技术栈

| 端 | 技术 |
|------|------|
| 前端 | Vue 3 + Vite + Element Plus + Pinia + Vue Router |
| 后端 | Spring Boot 3.x + Spring Security + JWT + Spring Data JPA + H2 |
| 数据 | `data/*.json` 共享数据文件（同步到 backend 与 frontend/public 副本） |

## 项目结构

```
shopper-main/
├── data/                    # 共享数据文件（可移植到小程序/App）
├── backend/                 # Spring Boot 后端（单一后端，端口 8080）
│   └── src/main/java/com/shopper/
│       ├── config/          # Security 配置、JWT 过滤器、数据初始化
│       ├── controller/      # 顾客端 API
│       ├── controller/admin/# 管理员 API
│       ├── controller/seller/# 商家 API
│       ├── service/         # 业务逻辑（顾客 / 商家 / 管理员）
│       ├── entity/          # JPA 实体
│       ├── repository/      # 数据访问
│       ├── dto/             # 传输对象
│       └── utils/           # JWT 工具、安全上下文
├── frontend/                # Vue 3 前端
│   ├── src/
│   │   ├── api/             # 三端 API 接口封装
│   │   ├── mock/            # Mock 适配器（读 data/*.json，仅开发模式）
│   │   ├── views/           # 顾客端页面（Home/Product/Cart/Order/User/Auth）
│   │   ├── views/seller/    # 商家端页面（看板/店铺/商品/订单/营销/财务/登录）
│   │   ├── views/admin/     # 管理员页面
│   │   ├── layout/          # 布局组件（Main/Admin/Seller）
│   │   ├── components/      # 公共组件
│   │   ├── stores/          # Pinia 状态仓库
│   │   ├── router/          # 路由 + 角色守卫
│   │   └── styles/          # 全局样式
│   └── ...
└── README.md
```

## 启动方式

### 后端 API 服务（端口 8080）

要求：JDK 17 + Maven

```bash
cd backend
mvn spring-boot:run
# → http://localhost:8080
# H2 控制台: http://localhost:8080/h2-console
# API 文档（Knife4j）: http://localhost:8080/doc.html
```

首次启动自动初始化测试数据（BCrypt 加密账号、店铺、商品、优惠券等）。

### 前端（端口 5173）

要求：Node.js 18+

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

开发服务器已配置 `/api` 代理到后端 `8080` 端口。

### 前端连接后端 API

```bash
cd frontend
VITE_USE_MOCK=false npm run dev
```

> 开发模式默认启用 Mock（读 `data/*.json`），三端接口（含管理员四个页面）均有完整 Mock 实现，
> 无需后端即可演示全部功能；如需联调真实后端请设置 `VITE_USE_MOCK=false`。

## 三端入口

| 端 | 地址 |
| ---- | ---- |
| 统一登录页 | `http://localhost:5173/auth/login`（登录后按角色自动分流） |
| 顾客端 | `http://localhost:5173/` |
| 商家端 | `http://localhost:5173/seller/dashboard`（登录后） |
| 管理员端 | `http://localhost:5173/admin/dashboard`（登录后） |

> 独立登录页 `/admin/login`、`/seller/login` 已废弃，访问会直接重定向到统一登录页 `/auth/login`。

## 测试账号

| 角色 | 用户名 | 密码 | 说明 |
|------|--------|------|------|
| 普通用户 | zhangsan | 123456 | 可购物、下单 |
| 普通用户 | lisi | 123456 | 可购物、下单 |
| 商家 | seller01 | seller123 | 可访问商家中心全部功能 |
| 商家 | seller02 | seller123 | 可访问商家中心全部功能 |
| 管理员 | admin | admin123 | 可访问后台全部功能（看板/商品/订单/用户）|

## 认证与安全

- **无状态 JWT**：`JwtAuthenticationFilter` 每次请求解析 Token 写入 `SecurityContextHolder`。
- **统一登录**：前端唯一登录入口为 `/api/user/login`（`UserService.login` 不限制角色，按角色签发 JWT）；`/api/auth/login`、`/api/admin/login` 后端接口保留以向后兼容，前端不再使用。
- **放行接口**（免 Token）：`/api/auth/**`、`/api/user/login`、`/api/admin/login`、`/api/product/**`、`/api/category/**`、`/api/promotion/**`、`/api/payment/**`、Swagger/H2。
- **需认证**：购物车/订单/地址/个人中心、`/api/seller/**`、`/api/admin/**`（除登录）。
- **越权防护**：商家接口 `@PreAuthorize("hasRole('SELLER')")`，身份统一取自 `SecurityUtils`，控制器不接收裸 token/sellerId；管理员接口受 JWT 认证保护，且用户管理接口禁止修改管理员账号与操作自己。
- **前端 Token 分发**：`request.ts` 依据路径读取（`/seller`→sellerToken、`/admin`→adminToken、其它→user.token），401/403 自动跳回统一登录页 `/auth/login`。

## 数据结构

所有数据定义在 `data/*.json` 中，统一契约要点：

| 文件 | 关键字段 |
| ---- | -------- |
| users.json | `id, username, password(BCrypt), nickname, phone, avatar, role(user/admin/seller), shopName, createTime` |
| products.json | `id, name, brand, categoryId, sellerId, mainImage, images[], tags[], status(0下架/1上架), isHot, isNew, isSeckill, createTime`；瞬态字段 `price/originalPrice/skus/minPrice/totalStock` 由 Service 聚合填充 |
| product-skus.json | `id, productId, spec, price, originalPrice, stock, sold, image, skuCode` |
| coupons.json | `id, name, type(1满减/2折扣), value, minAmount, sellerId(空=平台券), status(0/1/2), startTime, endTime` |
| orders.json | `id, orderNo, userId, sellerId, items(JSON 字符串), payAmount, status(5 种枚举), consignee, phone, createTime` |
| shops.json | `id, sellerId, shopName, logo, description, status(0/1/2), createTime` |
| categories.json / addresses.json / cart-items.json / reviews.json | 对应业务数据 |

## 已知说明与遗留事项

- 顾客端购物车 / 结算未完整接入 store（原项目已知问题），本次合并仅统一数据契约。
- 管理员分类管理（`/api/admin/category/**`）仍为 501 占位（非本次合并范围，可后续补齐）。
- 独立目录 `shopper-seller/`（旧商家端）与 `shopper_admin_backend-main/`（旧管理员后台）计划删除，以本目录为唯一真源。