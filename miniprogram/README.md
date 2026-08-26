# 商城小程序端（miniprogram）

电商平台 **顾客端微信小程序**，基于 uni-app（Vue 3 + Vite 5）开发，编译为微信小程序运行。

## 一、技术栈

- **uni-app 3.0** + **Vue 3** + **Vite 5**
- 编译目标：微信小程序（`npm run build:mp-weixin` → `dist/build/mp-weixin`）
- 组件间无第三方 UI 库，纯手写样式，主题色 `#E1251B`（京东红）

## 二、已实现功能

### 1. 用户认证
- 登录 / 退出登录（JWT Token 存储于本地 `uni.setStorageSync('user')`）
- 未登录访问受限页面时自动提示并跳转登录

### 2. 首页与商品浏览
- 首页：轮播 Banner、秒杀 / 热门 / 新品推荐入口
- 分类页：分类侧边栏 + 对应商品
- 商品列表：关键词搜索、按分类筛选、按销量/价格排序
- 商品详情：多规格 SKU 选择、加购物车

### 3. 购物车
- 增删改数量、勾选商品、合计金额、全选/反选

### 4. 下单结算（订单管理）
- 确认订单：选择收货地址、商品清单、订单备注、模拟支付（简化支付）
- 订单列表：6 种状态 Tab（全部 / 待支付 / 待发货 / 待收货 / 已完成 / 退款售后）
- 订单详情：状态展示、收货地址、商品清单、金额明细、物流时间线
- 订单操作：取消、支付、确认收货、**申请退款**（含退款原因、进度、审核状态）

### 5. 收货地址管理
- 地址列表、新增、编辑、删除、设为默认
- 省市区三级联动选择（`picker mode="region"`）

## 三、目录结构

```
miniprogram/
├── src/
│   ├── pages/              # 页面（12 个）
│   │   ├── index/          # 首页
│   │   ├── category/       # 分类
│   │   ├── cart/           # 购物车
│   │   ├── user/           # 我的
│   │   ├── login/          # 登录
│   │   ├── product/        # 商品列表 / 详情
│   │   ├── order/          # 确认订单 / 订单列表 / 订单详情
│   │   └── address/        # 地址列表 / 编辑
│   ├── api/                # 后端接口封装（request/user/product/category/cart/order/address）
│   ├── utils/              # 格式化工具（价格、销量）
│   ├── config.js           # 后端 API 与图片地址配置
│   ├── pages.json          # 页面注册与 TabBar
│   ├── manifest.json       # 应用配置
│   └── App.vue / main.js
├── package.json
└── vite.config.js
```

## 四、本地运行

```bash
# 1. 安装依赖
npm install

# 2. 编译为微信小程序
npm run build:mp-weixin
```

编译产物在 `dist/build/mp-weixin`，用「微信开发者工具」导入该目录即可预览。

**依赖服务（需同时启动）：**

| 服务 | 地址 | 作用 |
|------|------|------|
| 后端（shopper-web） | `http://localhost:8080/api` | 业务接口 |
| 前端 Vite | `http://localhost:5173` | 托管商品图片 |

> 地址在 `src/config.js` 中统一配置，真机调试时把 `localhost` 换成电脑局域网 IP。

## 五、测试账号

| 账号 | 密码 | userId |
|------|------|--------|
| zhangsan | 123456 | 1001 |

## 六、后端依赖与协作说明

小程序端依赖后端「顾客端」服务（shopper-web），其中**有两处后端改动需要后端同学同步**，否则对应功能无法正常使用：

1. **`AddressController`**：补齐了收货地址的 CRUD 接口（`POST /address/add`、`PUT /address/{id}`、`DELETE /address/{id}`、`PUT /address/{id}/default`），对应小程序端「地址管理」功能。
2. **`ProductService.list`**：补全了 `sort` 参数的处理逻辑（seckill / hot / new 三个分支），修复「秒杀更多」入口显示全部商品的 Bug。

> 这两处改动已交与后端同学 wgy666 合并，详见其仓库提交记录。

