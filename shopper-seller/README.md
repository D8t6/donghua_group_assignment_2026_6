# Shopper 商家端（shopper-seller）

Shopper 电商平台的商家后台管理系统，采用前后端分离架构。

- **前端**：Vue 3 + TypeScript + Vite + Element Plus + Pinia
- **后端**：Spring Boot 3.2 + Spring Security + JWT + Spring Data JPA + H2

## 功能模块

| 模块 | 说明 |
| ---- | ---- |
| 数据看板 | 今日/本月销售额、订单量、客单价、销售趋势、商品销量排行 |
| 店铺管理 | 查看 / 修改店铺信息，管理营业状态 |
| 商品管理 | 商品增删改查、上下架、热销 / 新品 / 秒杀标记 |
| 订单管理 | 订单列表查询、发货、取消 |
| 营销活动 | 优惠券的创建、删除与启停 |
| 财务数据 | 财务概览、销售趋势、订单流水、热销商品 TOP |

## 项目结构

```
shopper-seller/
├── seller-backend/      # Spring Boot 后端（端口 9190）
│   └── src/main/java/com/shopper/
│       ├── config/      # Security 配置、JWT 过滤器、数据初始化
│       ├── controller/  # 认证 + 商家业务接口
│       ├── service/     # 业务逻辑
│       ├── repository/  # JPA 数据访问
│       ├── entity/      # 实体（用户 / 店铺 / 商品 / 订单 / 优惠券）
│       ├── dto/         # 传输对象
│       └── utils/       # JWT 工具、安全上下文工具
└── seller-frontend/     # Vue3 前端（端口 5174）
    └── src/
        ├── api/         # axios 封装 + 接口定义
        ├── views/seller/# 业务页面（看板 / 店铺 / 商品 / 订单 / 营销 / 财务）
        ├── stores/      # Pinia 登录状态
        ├── router/      # 路由守卫
        └── layout/      # 商家端布局
```

## 快速启动

### 1. 启动后端

要求：JDK 17 + Maven

```bash
cd seller-backend
mvn spring-boot:run
```

- 服务地址：`http://localhost:9190`
- 数据持久化到 H2 文件数据库（`./data`），首次启动自动初始化测试数据
- API 文档（Knife4j）：`http://localhost:9190/doc.html`

### 2. 启动前端

要求：Node.js 18+

```bash
cd seller-frontend
npm install
npm run dev
```

- 访问地址：`http://localhost:5174`
- 开发服务器已配置 `/api` 代理到后端 `9190` 端口

### 3. 测试账号

| 用户名   | 密码        | 角色   |
| -------- | ----------- | ------ |
| seller01 | seller123   | 商家   |

## 主要配置

后端配置见 `seller-backend/src/main/resources/application.yml`：

- 服务端口：`9190`
- 数据库：H2 文件库（`jdbc:h2:file:./data/shopper-seller`）
- JWT 密钥 / 有效期：`jwt.secret` / `jwt.expiration`（默认 24 小时）
- CORS：允许任意本地端口（`http://localhost:*`）

## 技术要点

- **无状态 JWT 鉴权**：登录签发 Token，`JwtAuthenticationFilter` 每次请求校验并写入安全上下文
- **安全设计**：Controller 不接收裸 token / sellerId，统一通过 `SecurityUtils` 获取当前商家身份，防止越权
- **统一响应体**：所有接口返回 `Result{code, msg, data}`，前端拦截器统一处理 401 / 403 / 业务错误
- **跨域支持**：CORS 已放开本地任意端口，方便开发调试