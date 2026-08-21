/**
 * 订单 Mock 模块
 * 提供各种状态的订单数据，拦截订单相关接口
 * 状态持久化到 localStorage，防止 H5 页面重载丢失数据
 */
import type { Order, OrderItem, OrderStatus, PageResult, Result } from '@/types'

/** 商品图片占位 URL（picsum.photos 免费图床） */
const IMG = (id: number) => `https://picsum.photos/seed/prod${id}/200/200`

/** localStorage 持久化 key */
const STORAGE_KEY = 'mockOrders'

// ==================== 订单数据 ====================

/** 订单项 JSON 序列化后的字符串（模拟后端存储格式） */
function makeOrderItems(items: OrderItem[]): string {
  return JSON.stringify(items)
}

/** 初始订单数据（仅在 localStorage 无数据时使用） */
const initialOrders: Order[] = [
  // 待付款订单（商品 sellerId=3 → sellerId: 3）
  {
    id: 1,
    orderNo: 'ORD202508010001',
    userId: 1,
    sellerId: 3,
    status: 'pending_payment',
    totalAmount: 9999,
    payAmount: 9799,
    discountAmount: 200,
    paymentMethod: undefined,
    addressId: 1,
    consignee: '张三',
    phone: '13800138000',
    address: '广东省深圳市南山区科技园路 1 号',
    remark: '请尽快发货',
    items: makeOrderItems([
      {
        productId: 1001,
        productName: 'iPhone 15 Pro Max 256GB',
        skuId: 1001001,
        spec: '标准版',
        price: 9999,
        quantity: 1,
        image: IMG(1001),
      },
    ]),
    createTime: '2025-08-01 10:30:00',
  },
  // 待发货订单（商品 sellerId=4 → sellerId: 4）
  {
    id: 2,
    orderNo: 'ORD202507280002',
    userId: 1,
    sellerId: 4,
    status: 'pending_ship',
    totalAmount: 1199,
    payAmount: 1099,
    discountAmount: 100,
    paymentMethod: '微信支付',
    addressId: 1,
    consignee: '张三',
    phone: '13800138000',
    address: '广东省深圳市南山区科技园路 1 号',
    items: makeOrderItems([
      {
        productId: 4001,
        productName: 'Air Jordan 1 复古高帮运动鞋',
        skuId: 4001001,
        spec: 'M',
        price: 899,
        quantity: 1,
        image: IMG(4001),
      },
      {
        productId: 3002,
        productName: '纯棉圆领T恤（3件装）',
        skuId: 3002001,
        spec: 'L',
        price: 129,
        quantity: 2,
        image: IMG(3002),
      },
    ]),
    createTime: '2025-07-28 15:20:00',
    paymentTime: '2025-07-28 15:21:00',
  },
  // 待收货订单（商品 sellerId=3 → sellerId: 3）
  {
    id: 3,
    orderNo: 'ORD202507200003',
    userId: 1,
    sellerId: 3,
    status: 'pending_receipt',
    totalAmount: 3299,
    payAmount: 3299,
    paymentMethod: '支付宝',
    addressId: 2,
    consignee: '张三',
    phone: '13800138000',
    address: '广东省广州市天河区体育西路 88 号',
    items: makeOrderItems([
      {
        productId: 5001,
        productName: '智能扫地机器人 S10 Pro',
        skuId: 5001001,
        spec: '标准版',
        price: 3299,
        quantity: 1,
        image: IMG(5001),
      },
    ]),
    createTime: '2025-07-20 09:00:00',
    paymentTime: '2025-07-20 09:01:00',
    deliveryTime: '2025-07-21 14:00:00',
  },
  // 已完成订单（商品 sellerId=3 → sellerId: 3）
  {
    id: 4,
    orderNo: 'ORD202507100004',
    userId: 1,
    sellerId: 3,
    status: 'completed',
    totalAmount: 449,
    payAmount: 429,
    discountAmount: 20,
    paymentMethod: '微信支付',
    addressId: 1,
    consignee: '张三',
    phone: '13800138000',
    address: '广东省深圳市南山区科技园路 1 号',
    items: makeOrderItems([
      {
        productId: 7001,
        productName: '兰蔻小黑瓶精华液 50ml',
        skuId: 7001001,
        spec: '默认规格',
        price: 780,
        quantity: 1,
        image: IMG(7001),
      },
      {
        productId: 7002,
        productName: '迪奥烈艳蓝金唇膏 #999',
        skuId: 7002001,
        spec: '默认规格',
        price: 350,
        quantity: 1,
        image: IMG(7002),
      },
    ]),
    createTime: '2025-07-10 20:15:00',
    paymentTime: '2025-07-10 20:16:00',
    deliveryTime: '2025-07-11 10:00:00',
    confirmTime: '2025-07-15 18:00:00',
  },
  // 已取消订单（商品 sellerId=3 → sellerId: 3）
  {
    id: 5,
    orderNo: 'ORD202507050005',
    userId: 1,
    sellerId: 3,
    status: 'cancelled',
    totalAmount: 8999,
    payAmount: 8799,
    discountAmount: 200,
    paymentMethod: undefined,
    addressId: 1,
    consignee: '张三',
    phone: '13800138000',
    address: '广东省深圳市南山区科技园路 1 号',
    remark: '不想要了',
    items: makeOrderItems([
      {
        productId: 2002,
        productName: '联想拯救者 Y9000P 2025',
        skuId: 2002001,
        spec: '高配版',
        price: 9199,
        quantity: 1,
        image: IMG(2002),
      },
    ]),
    createTime: '2025-07-05 08:00:00',
  },
  // 用户 2 的订单（测试多用户场景）
  {
    id: 6,
    orderNo: 'ORD202507300006',
    userId: 2,
    sellerId: 3,
    status: 'pending_receipt',
    totalAmount: 2398,
    payAmount: 2398,
    paymentMethod: '微信支付',
    addressId: 3,
    consignee: '李四',
    phone: '13800138001',
    address: '北京市朝阳区三里屯路 10 号',
    items: makeOrderItems([
      {
        productId: 1002,
        productName: '华为 Mate 60 Pro 512GB',
        skuId: 1002001,
        spec: '标准版',
        price: 7999,
        quantity: 1,
        image: IMG(1002),
      },
    ]),
    createTime: '2025-07-30 11:00:00',
    paymentTime: '2025-07-30 11:01:00',
    deliveryTime: '2025-07-31 09:00:00',
  },
  // 更多待付款订单（商品 sellerId=3 → sellerId: 3）
  {
    id: 7,
    orderNo: 'ORD202508020007',
    userId: 1,
    sellerId: 3,
    status: 'pending_payment',
    totalAmount: 1580,
    payAmount: 1580,
    paymentMethod: undefined,
    addressId: 1,
    consignee: '张三',
    phone: '13800138000',
    address: '广东省深圳市南山区科技园路 1 号',
    items: makeOrderItems([
      {
        productId: 8001,
        productName: '智能运动手表 GT 5 Pro',
        skuId: 8001001,
        spec: '标准版',
        price: 1488,
        quantity: 1,
        image: IMG(8001),
      },
      {
        productId: 8002,
        productName: '专业瑜伽垫 6mm TPE',
        skuId: 8002001,
        spec: '默认规格',
        price: 129,
        quantity: 1,
        image: IMG(8002),
      },
    ]),
    createTime: '2025-08-02 16:45:00',
  },
]

/** 从 localStorage 加载或使用初始数据 */
function loadOrders(): Order[] {
  try {
    const stored = uni.getStorageSync(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (e) {
    // 解析失败，使用初始数据
  }
  return [...initialOrders]
}

/** 持久化到 localStorage */
function saveOrders(orders: Order[]) {
  try {
    uni.setStorageSync(STORAGE_KEY, JSON.stringify(orders))
  } catch (e) {
    console.error('[Mock] 保存订单数据失败', e)
  }
}

/** 重置为初始数据（清除 localStorage 缓存） */
export function resetMockOrders() {
  uni.removeStorageSync(STORAGE_KEY)
}

// 从 localStorage 加载订单数据（或使用初始数据）
export const mockOrders: Order[] = loadOrders()

// ==================== Mock 拦截 ====================
export function mockOrder() {
  const originalRequest = uni.request

  // @ts-ignore
  uni.request = function (options: any) {
    const url = options.url || ''

    // 订单列表接口
    if (url.includes('/order/list') || (url.includes('/order') && !url.includes('/order/') && options.method === 'GET')) {
      const params = options.data || {}
      // 从 token 或参数中提取 userId
      const userId = params.userId || extractUserId(options.header)

      let filtered = [...mockOrders]
      if (userId) {
        filtered = filtered.filter((o) => o.userId === Number(userId))
      }
      // 按状态过滤
      if (params.status) {
        filtered = filtered.filter((o) => o.status === params.status)
      }

      // 分页
      const pageNum = params.page || 1
      const pageSize = params.size || 10
      const start = (pageNum - 1) * pageSize
      const end = start + pageSize
      const list = filtered.slice(start, end)

      console.log(`[Mock] 订单列表: userId=${userId}, 共 ${filtered.length} 条`)
      return options.success?.({
        statusCode: 200,
        data: {
          code: 200,
          msg: 'ok',
          data: list,
        },
      })
    }

    // 订单详情接口
    if (url.includes('/order/detail/') || url.includes('/order/info/')) {
      const idMatch = url.match(/\/order\/(?:detail|info)\/(\d+)/)
      if (idMatch) {
        const id = Number(idMatch[1])
        const order = mockOrders.find((o) => o.id === id)
        if (order) {
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: order },
          })
        }
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 404, msg: '订单不存在', data: null },
      })
    }

    // 创建订单（POST /order/create）
    if (url.includes('/order/create') || url.includes('/order/add')) {
      const body = options.data || {}
      const newOrder: Order = {
        id: mockOrders.length + 1,
        orderNo: `ORD${Date.now()}`,
        userId: body.userId || 1,
        status: 'pending_payment',
        totalAmount: body.totalAmount || 0,
        payAmount: body.payAmount || body.totalAmount || 0,
        addressId: body.addressId,
        consignee: body.consignee || '张三',
        phone: body.phone || '13800138000',
        address: body.address || '广东省深圳市南山区科技园路 1 号',
        remark: body.remark || '',
        items: makeOrderItems(body.items || []),
        createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
      }
      mockOrders.push(newOrder)
      saveOrders(mockOrders)
      console.log(`[Mock] 创建订单: ${newOrder.orderNo}`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: '下单成功', data: newOrder },
      })
    }

    // 取消订单
    if (url.includes('/order/cancel/')) {
      const idMatch = url.match(/\/order\/cancel\/(\d+)/)
      if (idMatch) {
        const order = mockOrders.find((o) => o.id === Number(idMatch[1]))
        if (order && order.status === 'pending_payment') {
          order.status = 'cancelled'
          saveOrders(mockOrders)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: '订单已取消', data: order },
          })
        }
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 400, msg: '订单状态不允许取消', data: null },
      })
    }

    // ---------- /order/confirm — 确认收货 ----------
    if (url.includes('/order/confirm/')) {
      const idMatch = url.match(/\/order\/confirm\/(\d+)/)
      if (idMatch) {
        const order = mockOrders.find((o) => o.id === Number(idMatch[1]))
        if (order && order.status === 'pending_receipt') {
          order.status = 'completed'
          order.confirmTime = new Date().toISOString().replace('T', ' ').slice(0, 19)
          saveOrders(mockOrders)
          console.log(`[Mock] 订单 ${order.orderNo} 确认收货，状态更新为 completed`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: '确认收货成功', data: order },
          })
        }
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 400, msg: '订单状态不允许确认收货', data: null },
      })
    }

    // ---------- /payment/pay — 支付接口 ----------
    if (url.includes('/payment/pay')) {
      const body = options.data || {}
      const orderId = body.orderId
      console.log(`[Mock] 支付: orderId=${orderId}, 金额 ${body.amount}`)

      // 找到对应订单并更新状态为待发货
      if (orderId) {
        const order = mockOrders.find((o) => o.id === Number(orderId))
        if (order && order.status === 'pending_payment') {
          order.status = 'pending_ship'
          order.paymentTime = new Date().toISOString().replace('T', ' ').slice(0, 19)
          order.paymentMethod = '余额支付'
          saveOrders(mockOrders)
          console.log(`[Mock] 订单 ${order.orderNo} 状态更新为 pending_ship`)
        }
      }

      return options.success?.({
        statusCode: 200,
        data: {
          code: 200,
          msg: '支付成功',
          data: { success: true, tradeNo: `PAY${Date.now()}` },
        },
      })
    }

    // 非 mock 路由，透传
    return originalRequest.call(uni, options) as any
  }
}

/** 从请求 header 中提取 userId */
function extractUserId(header: any): number | null {
  const token = header?.Authorization || header?.authorization || ''
  const match = token.match(/mock_token_(\d+)/)
  return match ? Number(match[1]) : null
}
