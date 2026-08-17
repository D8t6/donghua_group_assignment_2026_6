# 管理员后台并入电商平台 — 合并计划与 TODO

> 目标：把 `shopper_admin_backend-main`（管理员后台）的完整管理员功能并入 `shopper-seller-master`（电商平台）。
> **页面风格以电商平台为主**：沿用电商平台的京东红主题、AdminLayout 布局、样式变量与三端 Token 分发机制。
> **管理员内容以管理员后台为主**：数据看板、商品管理、订单管理、用户管理全部按管理员后台的完整实现移植，替换电商平台现有 501 骨架。
> **统一登录**：合并后不再使用独立的"管理员登录页 / 商家登录页"，顾客 / 商家 / 管理员统一走 `/auth/login`，登录后按角色自动分流到对应端。

---

## 一、背景与现状对比

### 1.1 电商平台（shopper-seller-master，目标宿主）

| 维度 | 现状 |
|------|------|
| 前端 | Vue3 + Element Plus，京东红主题 `#E1251B`，深灰侧边栏 `#2c2c2c`，三端统一 |
| 后端 | Spring Boot 8080，JWT + BCrypt，`/api/admin/**` 除登录外需认证 |
| 管理员页面 | Login 完整；Dashboard 仅静态卡片；Products/Orders 纯占位（`el-empty`）；**无 Users 页面** |
| 管理员接口 | `/api/admin/login` 完整；看板/商品/订单/用户/分类 全部 501 占位 |
| 数据 | `data/*.json`（users 含 admin/seller01/seller02），开发默认启用 Mock |

### 1.2 管理员后台（shopper_admin_backend-main，内容来源）

| 维度 | 现状 |
|------|------|
| 前端 | AdminLayout + Login + **Dashboard/Products/Orders/Users 全部完整实现** |
| 后端 | dashboard / product(list,save,delete) / order(list,ship,cancel) / user(list,status) 全部完整 |
| 风格 | 京东红 `#E1251B`、深灰侧边栏 `#2c2c2c` —— **与电商平台一致**，移植成本低 |
| 端口 | 9090（独立运行） |

### 1.3 结论

两个项目前端主题一致、实体字段基本兼容，属于"内容补齐"式合并：
电商平台已搭好骨架与安全链路，只需把管理员后台的**页面**与**后端逻辑**移植过来并适配电商平台的数据契约与 Mock 机制。

---

## 二、合并原则

1. **不改电商平台的风格**：AdminLayout、`variables.scss`、`global.scss`、request.ts 三端分发全部保留。
2. **管理员页面以后台为准**：Dashboard/Products/Orders/Users 四个页面按管理员后台实现全量移植，但复用电商平台的 `admin-page` / `admin-page-title` / `page-card` 样式类，使观感与电商平台一致。
3. **后端逻辑以后台为准**：四个 admin Controller 从 501 占位改为完整实现，逻辑与管理员后台保持一致。
4. **数据契约以电商平台为准**：角色小写（`admin/seller/user`）、订单状态枚举、商品 `status` 字段等以电商平台为准，后端实现需做兼容适配。
5. **保留电商平台的 Mock 机制**：开发模式默认启用 Mock，管理员接口需在 Mock 中提供完整实现（基于 `data/*.json`），保证无后端也能演示。
6. **统一登录**：以电商平台 `/auth/login`（统一登录页，调用 `/api/user/login`）为唯一登录入口，废弃并重定向独立的 `/admin/login`、`/seller/login` 登录页；登录后按角色自动分流（admin→`/admin/dashboard`、seller→`/seller/dashboard`、user→`/`）。

---

## 三、TODO 清单

### A. 前端（`shopper-seller-master/frontend/`）

- [ ] **A1. 补全 `src/api/admin.ts`**
      - 原因：当前只有 `adminLogin`，管理员后台其余 9 个接口封装缺失。
      - 动作：按管理员后台 `admin.ts` 增加
        `getDashboard` / `getProductList` / `saveProduct` / `deleteProduct` /
        `getOrderList` / `shipOrder` / `cancelOrder` / `getUserList` / `updateUserStatus`。

- [ ] **A2. 重写 `src/views/admin/Dashboard.vue`（数据看板）**
      - 原因：当前仅静态卡片 + `el-empty`，无接口调用。
      - 动作：按管理员后台实现 —— 4 张可点击统计卡（商品/今日订单/用户/今日收入）、订单状态概览、最近 5 条订单表格。
      - 注意：删除底部 `Spring Boot 3 管理后台 端口9090` 提示，改为电商平台语境。

- [ ] **A3. 重写 `src/views/admin/Products.vue`（商品管理）**
      - 原因：当前纯占位。
      - 动作：按管理员后台实现 —— 关键词搜索、分页表格（ID/名称/品牌/最低价/总库存/销量/评分）、新增/编辑弹窗、删除（连带 SKU 提示）。

- [ ] **A4. 重写 `src/views/admin/Orders.vue`（订单管理）**
      - 原因：当前纯占位。
      - 动作：按管理员后台实现 —— 状态筛选下拉、分页表格（订单号/收货人/金额/状态/商品明细/时间）、发货、取消操作。

- [ ] **A5. 新增 `src/views/admin/Users.vue`（用户管理）**
      - 原因：电商平台无此页面，管理员后台有完整实现。
      - 动作：按管理员后台移植 —— 关键词搜索、角色筛选、分页表格、设为商家/解封/设为用户/封禁（管理员不可操作、不可操作自己）。
      - 注意：`localStorage.adminUser` 读取逻辑需适配电商平台（登录写入的结构一致，可直接用）。

- [ ] **A6. `src/layout/AdminLayout.vue` 侧边栏增加"用户管理"菜单项**
      - 原因：管理员后台有 4 个菜单，电商平台当前只有 3 个。
      - 动作：在"订单管理"后追加 `index="/admin/users"` 菜单项（图标 User）。

- [ ] **A7. `src/router/index.ts` 增加 `/admin/users` 路由**
      - 原因：新页面需注册，否则 404。
      - 动作：在 `/admin/orders` 下追加 `{ path: 'users', name: 'AdminUsers', component: () => import('@/views/admin/Users.vue') }`。
      - 路由守卫无需改动（`/admin*` 已由 `role === 'admin'` 统一保护）。

- [ ] **A8. `src/mock/index.ts` 管理员接口从 501 占位改为完整 Mock 实现**
      - 原因：电商平台开发模式默认启用 Mock（`VITE_USE_MOCK` 未设为 false），若不做实现则前端看不到数据。
      - 动作：为以下接口实现基于 `data/*.json` 的完整 Mock：
        - `GET /api/admin/dashboard`：统计商品/用户/今日订单/今日收入
        - `GET /api/admin/product/list`：分页 + 关键词 + 分类，填充 minPrice/totalStock
        - `POST /api/admin/product/save`：新增/编辑
        - `DELETE /api/admin/product/{id}`：删除（连带 SKU）
        - `GET /api/admin/order/list`：分页 + 状态筛选，items 反序列化
        - `PUT /api/admin/order/{id}/ship` / `/cancel`
        - `GET /api/admin/user/list`：分页 + 关键词 + 角色筛选
        - `PUT /api/admin/user/{id}/status`：角色变更/封禁
      - 参考：商家端 Mock 的 `nextProductId` / `nextSkuId` / `nowStr` / `r2` 等辅助函数可直接复用。

### B. 后端（`shopper-seller-master/backend/`）

- [ ] **B1. `controller/admin/AdminDashboardController.java` 补全**
      - 原因：当前 501。
      - 动作：按管理员后台实现 —— 商品总数、用户总数、今日订单数（createTime 前缀当天）、今日收入（排除待支付/已取消）。
      - 注意：电商平台已注入 `ProductRepository/UserRepository/OrderRepository`，直接复用。

- [ ] **B2. `controller/admin/AdminProductController.java` 补全**
      - 原因：当前 501。
      - 动作：按管理员后台实现 —— list（分页+关键词+分类，填充 minPrice/totalStock）、save（有 id 编辑 / 无 id 新增，ID 取 max+1）、delete（连带删 SKU）。
      - 兼容适配：
        - 电商平台 `ProductRepository` 缺少"无 sellerId 的全量查询"，需新增查询方法或使用 `findAll(pageable)` + 内存过滤（推荐加 Repository 方法，见 B6）。
        - 电商平台 `Product` 有 `status` 字段（管理员后台无），管理员新增商品默认 `status=1` 上架；编辑时若 body 含 status 则同步更新。

- [ ] **B3. `controller/admin/AdminOrderController.java` 补全**
      - 原因：当前 501。
      - 动作：按管理员后台实现 —— list（分页+状态筛选，items 字符串反序列化为数组）、ship（仅 pending_ship 可发货）、cancel（completed/cancelled 不可取消）。
      - 兼容适配：电商平台 `OrderRepository` 的 `findByStatus` 无分页版，需新增（见 B6）。

- [ ] **B4. `controller/admin/AdminUserController.java` 补全**
      - 原因：当前 501。
      - 动作：按管理员后台实现 —— list（分页+关键词用户名/昵称+角色筛选）、updateStatus（封禁 role='' / 解封 role='user' / 设为商家 role='seller'）。
      - 兼容适配：电商平台 `UserRepository` 缺少关键词/角色查询，需新增（见 B6）。

- [ ] **B5. `controller/admin/AdminCategoryController.java`（可选，保持 501 或补全）**
      - 说明：管理员后台无分类管理，电商平台有此 Controller。若暂不开发可保持 501；若需要可在后续补齐（非本次合并硬性范围）。

- [ ] **B6. Repository 补充查询方法**
      - 原因：管理员后台所需的查询在电商平台 Repository 中缺失。
      - 动作：
        - `ProductRepository`：新增 `@Query` 支持无 sellerId 的分页+关键词+分类查询（参考商家端 `search` 写法）。
        - `OrderRepository`：新增 `Page<Order> findByStatus(String status, Pageable pageable)`。
        - `UserRepository`：新增 `findByUsernameContainingOrNicknameContaining`、`findByRole`（分页版）。
      - 注意：改完后需确保顾客端/商家端既有调用不受影响（均为新增方法，向后兼容）。

### C. 数据与验证

- [ ] **C1. 数据校验**
      - 确认 `data/users.json` 的 role 小写（已确认：admin/seller/user）与管理员后台兼容；
      - 确认订单状态枚举、`items` JSON 结构一致（`productId/productName/quantity/price`）；
      - 管理员新增商品默认 `status=1`，保证顾客端能正常展示。

- [ ] **C2. 后端编译验证**
      - `cd backend && mvn -q compile` 通过，无编译错误。

- [ ] **C3. 前端构建/类型验证**
      - `cd frontend && npm run build`（vue-tsc 类型检查 + vite build）通过。

- [ ] **C4. 功能联调（后端 8080 + 前端 5173，`VITE_USE_MOCK=false`）**
      - 管理员 `admin/admin123` 登录 → 看板统计正确；
      - 商品列表/新增/编辑/删除可用；
      - 订单状态筛选、发货、取消符合状态机；
      - 用户搜索/角色筛选/封禁/解封生效，管理员不可被封禁。

- [ ] **C5. Mock 联调（开发模式默认，`VITE_USE_MOCK` 不设）**
      - 无后端时管理员四个页面均能正常展示与操作。

### D. 统一登录（不再跳管理员/商家独立登录页）

> 背景：电商平台已存在统一登录页 `/auth/login`，调用 `/api/user/login`，后端 `UserService.login` **不限制角色**（任意角色校验用户名密码后即签发 JWT），前端登录成功后按角色分流。但仍保留了独立的 `/admin/login`（AdminLogin）与 `/seller/login`（SellerLogin）两个登录页路由，本次合并将其废弃。

- [ ] **D1. `src/router/index.ts`：独立登录页路由改为重定向到统一登录页**
      - 原因：合并后只保留一个登录入口 `/auth/login`，不再跳转管理员/商家独立登录页。
      - 动作：
        - `/admin/login` 改为 `redirect: '/auth/login'`（或直接移除 AdminLogin 子路由，`/admin` 未登录访问由守卫跳统一登录页）。
        - `/seller/login` 顶层路由改为 `redirect: '/auth/login'`（或移除 SellerLogin 路由）。
      - 效果：无论访问 `/admin/login` 还是 `/seller/login`，都会进入 `/auth/login` 统一登录页，杜绝"各端各登录页"。

- [ ] **D2. `src/router/index.ts`：路由守卫不再放行 AdminLogin / SellerLogin**
      - 原因：守卫中 `if (to.name === 'AdminLogin' || to.name === 'SellerLogin') return next()` 是防死循环的旧逻辑；移除独立登录页后该判断不再需要（统一登录页 `Login` 本身不被 `admin*`/`seller*` 前缀匹配，天然放行）。
      - 动作：删除该判断，保留其余按角色分流逻辑（`/admin*` 要求 role=admin、`/seller*` 要求 role=seller，否则跳 `Login`）。

- [ ] **D3. 前端登录页确认（`src/views/auth/Login.vue` 已具备分流，无需改动）**
      - 确认：`userStore.login` → `POST /api/user/login` 成功 → 按 `isAdmin`/`isSeller` 分流（admin→`/admin/dashboard`、seller→`/seller/dashboard`、user→`/`），与管理员后台功能闭环。
      - 可选清理：删除不再被路由引用的 `src/views/admin/Login.vue`、`src/views/seller/Login.vue`（或保留为兼容占位，但不再被访问）。

- [ ] **D4. 后端登录接口确认（`/api/user/login` 已支持全角色，无需改动）**
      - 确认：`UserService.login`（`backend/.../service/UserService.java`）仅做用户名密码校验，不限制角色，admin/seller/user 均可通过 `/api/user/login` 登录 → 统一登录后端能力已具备。
      - 说明：`/api/admin/login`、`/api/auth/login` 后端接口**保留不动**（向后兼容，防止其它调用方失效），只是前端不再使用。

- [ ] **D5. Mock 确认（`/api/user/login` 已支持 admin/seller，无需改动）**
      - 确认：`src/mock/index.ts` 中 `POST /api/user/login` 按用户名密码匹配即可登录（不限制角色），admin/seller01 等账号在 Mock 下同样可登录并被分流。

- [ ] **D6. 统一登录联调验证**
      - 访问 `/auth/login`，分别用 `admin/admin123`、`seller01/seller123`、`zhangsan/123456` 登录，验证自动分流到 `/admin/dashboard`、`/seller/dashboard`、`/`；
      - 未登录直接访问 `/admin/dashboard`、`/seller/dashboard` → 被守卫重定向到 `/auth/login`（而非独立登录页）；
      - 访问 `/admin/login`、`/seller/login` → 直接重定向到 `/auth/login`。

---

## 四、改动文件汇总

### 前端（frontend/）
| 文件 | 操作 |
|------|------|
| `src/api/admin.ts` | 补全 9 个接口 |
| `src/views/admin/Dashboard.vue` | 重写 |
| `src/views/admin/Products.vue` | 重写 |
| `src/views/admin/Orders.vue` | 重写 |
| `src/views/admin/Users.vue` | 新增 |
| `src/layout/AdminLayout.vue` | 加菜单 |
| `src/router/index.ts` | 加 `/admin/users` 路由；独立登录页重定向 + 守卫去放行（统一登录） |
| `src/mock/index.ts` | 管理员接口实现 |
| `src/views/admin/Login.vue`、`src/views/seller/Login.vue` | 可选：删除（统一登录后不再被路由引用） |

### 后端（backend/src/main/java/com/shopper/）
| 文件 | 操作 |
|------|------|
| `controller/admin/AdminDashboardController.java` | 补全 |
| `controller/admin/AdminProductController.java` | 补全 |
| `controller/admin/AdminOrderController.java` | 补全 |
| `controller/admin/AdminUserController.java` | 补全 |
| `repository/ProductRepository.java` | 加查询 |
| `repository/OrderRepository.java` | 加分页 status 查询 |
| `repository/UserRepository.java` | 加关键词/角色查询 |

---

## 五、风险与注意事项

1. **权限**：电商平台后端 `/api/admin/**` 已受 JWT + Spring Security 保护（仅 login 放行），管理员后台后端无实际鉴权 —— 合并后**以后台逻辑为准补全实现，但保持电商平台的安全链路不变**（安全更完善）。
2. **角色**：电商平台角色小写 `admin/seller/user`；商家 `seller01` 登录后台时 AdminLayout 顶栏、登录分流逻辑已兼容。
3. **Mock 默认开启**：若忘记 A8，开发模式管理员页面会报"功能开发中"，务必同步实现 Mock。
4. **字段差异**：电商平台 `Product.status`（上下架）是管理员后台没有的字段，新增商品需默认置 1，避免顾客端看不到新商品。
5. **分类管理**：AdminCategoryController 非本次硬性范围，保留 501 即可。
6. **统一登录的登录态读取**：统一登录页登录 admin 时由 `userStore.syncRoleAuth` 写入 `adminUser/adminToken`，AdminLayout 顶栏读 `localStorage.adminUser` 正常；确认 `auth/Login.vue` 对 seller 角色同时调 `sellerStore.setAuth`，保证商家端可用。
7. **后端登录接口保留**：`/api/admin/login`、`/api/auth/login` 后端接口仅保留不删除，避免历史调用方/接口文档失效；前端唯一入口为 `/api/user/login`。