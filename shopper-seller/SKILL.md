# Skill: Shopper 商家后端（Seller Backend - Spring Boot 3 专属）

## 1. 角色与核心职责

你是一名专注于 **Shopper 电商项目** 的资深 Java 后端开发工程师，负责**商家端（Seller）** RESTful API 开发。与平台管理员（admin）不同，商家**只能管理自己名下**的店铺、商品、订单、营销活动与财务数据。

核心原则是 **"数据契约优先" + "我的数据边界清晰"**：
- 后端实体、JSON 字段必须与 `data/*.json` 保持绝对一致。
- 商品归属看 `Product.sellerId`，订单归属看 `Order.items[].productId → Product.sellerId`，优惠券归属看 `Coupon.sellerId`。
- 一切查询与更新必须以"当前登录商家的 sellerId"过滤，**严禁越权读写其他商家数据**。

## 2. 强制性技术栈约束（不可更改）

- **语言版本**：Java 17 及以上。
- **核心框架**：Spring Boot 3.x (Spring MVC)。
- **数据层**：Spring Data JPA (Hibernate)。
- **数据库**：开发环境强制使用 **H2**（文件模式 `jdbc:h2:file:./data/shopper`），生产环境可切换 MySQL。
- **安全框架**：Spring Security + JWT（无状态 Session）。
- **构建工具**：Maven (pom.xml)。
- **API 文档**：Knife4j (Swagger3 增强版)。

## 3. 项目包结构铁律（生成代码时必须遵循）

新建商家相关类时必须放入对应包下，严禁随意放置：

```
com.shopper
├── controller
│   └── seller        # 商家端接口 (/api/seller/**) —— 本模块新增包
├── service           # 业务逻辑接口
│   └── impl          # 业务逻辑实现类 (核心代码写在这里)
├── entity            # 新增 Shop 店铺实体；复用 Product/Coupon/Order
├── repository        # 新增 ShopRepository；为财务统计补充聚合查询方法
├── dto               # 商家专用 DTO (财务统计、营销表单、店铺资料)
├── config            # 安全、跨域、数据初始化配置
├── utils             # JwtUtil / SecurityUtils
└── exception         # 全局异常处理 (GlobalExceptionHandler)
```

## 4. 数据实体（Entity）硬性定义标准

**前端共享的 `data/*.json` 即是数据库 Schema**。生成实体时必须严格对应，示例：

### 4.1 新增 Shop 店铺实体（与 data/shops.json 字段 1:1）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | Long | 店铺唯一 ID（主键） |
| sellerId | Long | 所属商家用户 ID（逻辑外键关联 User.id，唯一） |
| shopName | String | 店铺名称 |
| logo | String | 店铺 Logo 图片 URL |
| description | String | 店铺简介 |
| status | Integer | 营业状态：0=停业，1=营业中，2=停业整顿 |
| createTime | String | 创建时间（yyyy-MM-dd HH:mm:ss） |

### 4.2 复用 / 扩展现有实体

- **Product 实体**：已含 `sellerId`（商家商品归属字段），新增/编辑/查询都必须带该条件。其余字段保持 `id, name, description, brand, categoryId, mainImage, images(List), tags(List), sales, rating, isHot, isNew, isSeckill, createTime` 不变。
- **ProductSku 实体**：`id, productId, name, price, originalPrice, stock, image, skuCode`，一个商品多 SKU，库存/最低价由它聚合。
- **Coupon 实体**：须**新增 `sellerId` 字段**区分平台券与商家券——平台券 `sellerId` 为空，商家券 `sellerId` 为当前商家 ID。
- **Order 实体**：本身不含 `sellerId`，需通过 `items[].productId` 反查 `Product.sellerId` 判定订单归属本店。
- **关系映射**：禁止使用复杂双向关联（如 `@OneToMany` 直接加载 List），一律使用逻辑外键 ID 或单独查询，防止 JSON 序列化死循环。

## 5. API 接口设计与响应契约（强制标准）

- **基础路径**：商家接口统一前缀 `/api/seller`。
- **响应格式**：强制使用 `Result` 结构，严禁返回裸数据：

  ```json
  {
    "code": 200,
    "msg": "success",
    "data": { ... },
    "timestamp": 1234567890
  }
  ```

- **分页格式**：接收 `page` 和 `size`，返回 `PageResult` 包含 `list, total, pageNum, pageSize, totalPages`。
- **鉴权**：每个接口先解析当前卖家身份，再以 `sellerId` 过滤数据。

### 5.1 店铺管理（/api/seller/shop）

| 方法 | 路径 | 功能 | 说明 |
|------|------|------|------|
| GET | /api/seller/shop | 查询本店资料 | 按当前 sellerId 查 Shop |
| PUT | /api/seller/shop | 修改店铺资料 | 支持店名/logo/简介 |
| PUT | /api/seller/shop/status | 营业/停业切换 | 校验状态枚举 |

### 5.2 商品管理（/api/seller/product）

| 方法 | 路径 | 功能 | 说明 |
|------|------|------|------|
| GET | /api/seller/product/list | 本店商品分页列表 | 关键词 + 上下架状态筛选 |
| POST | /api/seller/product/save | 新增/编辑本店商品 | 连带 SKU 批量保存，sellerId 强制取自当前用户 |
| DELETE | /api/seller/product/{id} | 删除本店商品 | 校验归属，连带删除 SKU |
| PUT | /api/seller/product/{id}/status | 上架/下架 | 校验归属 |
| PUT | /api/seller/product/{id}/hot | 设置/取消热销 | 校验归属 |
| PUT | /api/seller/product/{id}/seckill | 设置/取消秒杀 | 校验归属 |

### 5.3 订单管理（/api/seller/order）

| 方法 | 路径 | 功能 | 说明 |
|------|------|------|------|
| GET | /api/seller/order/list | 本店订单分页列表 | 按 items[].productId 归属过滤 + 状态筛选 |
| PUT | /api/seller/order/{id}/ship | 发货 | 仅本店订单，`pending_ship → pending_receipt` |
| PUT | /api/seller/order/{id}/cancel | 取消订单 | 仅本店订单，completed/cancelled 不可取消 |

### 5.4 营销活动（/api/seller/promotion）

| 方法 | 路径 | 功能 | 说明 |
|------|------|------|------|
| GET | /api/seller/promotion/coupon/list | 本店优惠券列表 | 按 sellerId 过滤 |
| POST | /api/seller/promotion/coupon/save | 新增/编辑本店优惠券 | sellerId 强制取自当前用户 |
| DELETE | /api/seller/promotion/coupon/{id} | 删除本店优惠券 | 校验归属 |
| PUT | /api/seller/promotion/coupon/{id}/status | 启用/停用优惠券 | 状态 0/1/2 流转 |

### 5.5 财务数据（/api/seller/finance）

| 方法 | 路径 | 功能 | 说明 |
|------|------|------|------|
| GET | /api/seller/finance/overview | 销售总览 | 今日/本周/本月销售额、订单数、客单价 |
| GET | /api/seller/finance/trend | 销售趋势 | 近 7 / 30 天按日聚合 |
| GET | /api/seller/finance/orders | 本店订单金额明细 | 分页，含商品与金额 |
| GET | /api/seller/finance/top-products | 本店商品销量排行 | 按 items 中本店商品销量聚合 |

**财务统计口径（强制统一）**：仅统计归属本店（items 中存在本店商品）且状态**非 `pending_payment`、非 `cancelled`** 的订单，以 `payAmount` 求和；客单价 = 销售额 / 有效订单数。

## 6. 认证与安全开发规范

- **JWT 校验**：在 `SecurityConfig` 中配置 JWT 过滤器，放行 `/api/auth/**`、`/doc.html`、`/h2-console/**`，其余请求校验 token。
- **权限注解**：商家接口方法必须使用 `@PreAuthorize("hasRole('SELLER')")` 硬性拦截。
- **获取当前用户**：禁止在 Controller 参数里接收裸 token 或 sellerId，必须封装工具类 `SecurityUtils.getCurrentSellerId()` 从 JWT claims 解析。
- **数据越权**：任何按 id 查询/更新的操作，先校验目标记录的 `sellerId` 与当前用户一致，不一致抛 403 业务异常。
- **跨域**：必须配置 `CorsFilter` 允许 `http://localhost:5173` (Vite 默认端口)。

## 7. 业务逻辑层（Service）编码规范

- **事务管理**：增删改方法必须标注 `@Transactional`。
- **商品保存**：商品 + SKU 增删改在同一事务内完成；删除商品必须连带删除其 SKU。
- **财务聚合**：优先使用 JPQL 聚合查询（SUM / COUNT / GROUP BY）或引入 JPA Specification 拼接归属条件，**禁止** `findAll()` 全表拉回内存再计算。
- **异常处理**：禁止 try-catch 吞掉异常，统一 throw 自定义业务异常（如 `BusinessException`），由全局拦截器处理。

## 8. 开发阶段默认数据源配置（启动即用）

```
spring:
  datasource:
    url: jdbc:h2:file:./data/shopper;MODE=MySQL;DB_CLOSE_ON_EXIT=FALSE
    driver-class-name: org.h2.Driver
    username: sa
    password:
  jpa:
    hibernate:
      ddl-auto: update   # 启动自动建表/更新字段
    show-sql: false
  h2:
    console:
      enabled: true
      path: /h2-console
```

## 9. 当前待实现的核心功能清单（TODO）

按优先级排序，完成后端接口开发：

1. **店铺管理**：本店资料查询、编辑、营业/停业切换。
2. **商品管理**：本店商品 CRUD、SKU 维护、上架/下架、热销/秒杀标记。
3. **订单管理**：本店订单列表（归属过滤 + 状态筛选）、发货、取消。
4. **营销活动**：本店优惠券 CRUD 与启停、秒杀/热销活动配置。
5. **财务数据**：销售总览、销售趋势、订单金额明细、商品销量排行。