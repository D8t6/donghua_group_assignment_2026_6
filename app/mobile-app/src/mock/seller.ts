/**
 * 卖家 Mock 模块
 * 拦截所有 /api/seller/* 接口：店铺管理、商品管理、订单管理、营销活动、财务数据
 */
import { mockProducts } from './product'
import { mockOrders } from './order'
import type { Shop, Product, Coupon, PageResult, FinanceOverview, FinanceTrendItem, TopProduct, Order } from '@/types'

// ==================== Mock 数据 ====================

/** 卖家 ID -> 店铺 */
const mockShops: Record<number, Shop> = {
  3: { id: 1, sellerId: 3, shopName: '优品数码旗舰店', logo: 'https://picsum.photos/seed/shop3/100/100', description: '主营数码产品、智能家居', status: 1, createTime: '2025-01-01 00:00:00' },
  4: { id: 2, sellerId: 4, shopName: '潮流服饰专营店', logo: 'https://picsum.photos/seed/shop4/100/100', description: '潮流服饰、运动鞋', status: 1, createTime: '2025-01-01 00:00:00' },
  // zhangsan (ID=1) logged in as seller: create a default shop
  1: { id: 99, sellerId: 1, shopName: '张三的店铺', logo: 'https://picsum.photos/seed/shop1/100/100', description: '我的店铺', status: 1, createTime: '2025-08-01 00:00:00' },
}

/** 卖家优惠券 */
const mockCoupons: Coupon[] = [
  { id: 101, name: '满1000减100', type: 1, value: 100, minAmount: 1000, sellerId: 3, status: 1, startTime: '2025-01-01', endTime: '2025-12-31' },
  { id: 102, name: '满500减50', type: 1, value: 50, minAmount: 500, sellerId: 3, status: 1, startTime: '2025-01-01', endTime: '2025-12-31' },
  { id: 103, name: '满200减30', type: 1, value: 30, minAmount: 200, sellerId: 4, status: 1, startTime: '2025-01-01', endTime: '2025-12-31' },
  { id: 104, name: '9折券', type: 2, value: 0.9, minAmount: 0, sellerId: 4, status: 1, startTime: '2025-01-01', endTime: '2025-12-31' },
]

// ==================== 辅助函数 ====================

/** 从请求 header 中提取 sellerId（mock token 格式: mock_token_{userId}_{random}） */
function extractSellerId(header: any): number {
  const token = header?.Authorization || header?.authorization || ''
  const match = token.match(/mock_token_(\d+)/)
  return match ? Number(match[1]) : 0
}

/** 通用分页函数 */
function paginate<T>(list: T[], page: number = 1, size: number = 10): PageResult<T> {
  const total = list.length
  const totalPages = Math.ceil(total / size)
  const start = (page - 1) * size
  const pagedList = list.slice(start, start + size)
  return { list: pagedList, total, pageNum: page, pageSize: size, totalPages }
}

/** 解析请求参数（GET 请求 data 可能是 query string 或对象） */
function parseParams(data: any): Record<string, any> {
  if (!data) return {}
  if (typeof data === 'string') {
    const params: Record<string, any> = {}
    data.split('&').forEach((pair: string) => {
      const [key, val] = pair.split('=')
      if (key) params[decodeURIComponent(key)] = val ? decodeURIComponent(val) : ''
    })
    return params
  }
  return data
}

/** 从 URL 路径中提取 ID 数字 */
function extractId(url: string, pattern: RegExp): number | null {
  const match = url.match(pattern)
  return match ? Number(match[1]) : null
}

// ==================== Mock 拦截 ====================
export function mockSeller() {
  const originalRequest = uni.request

  // @ts-ignore
  uni.request = function (options: any) {
    const url = options.url || ''

    // 非 /api/seller/ 路由直接透传
    if (!url.includes('/api/seller/')) {
      return originalRequest.call(uni, options) as any
    }

    const sellerId = extractSellerId(options.header)
    const params = parseParams(options.data)
    const body = options.data || {}

    // ========================================================================
    // 1. GET /seller/shop — 获取店铺信息
    // ========================================================================
    if (url.includes('/seller/shop') && !url.includes('/seller/shop/status') && (options.method === 'GET' || !options.method)) {
      const shop = mockShops[sellerId]
      if (shop) {
        console.log(`[Mock] 卖家${sellerId}: 获取店铺信息 - ${shop.shopName}`)
        return options.success?.({
          statusCode: 200,
          data: { code: 200, msg: 'ok', data: shop },
        })
      }
      console.log(`[Mock] 卖家${sellerId}: 店铺不存在`)
      return options.success?.({
        statusCode: 200,
        data: { code: 404, msg: '店铺不存在', data: null },
      })
    }

    // ========================================================================
    // 2. PUT /seller/shop — 更新店铺信息
    // ========================================================================
    if (url.includes('/seller/shop') && !url.includes('/seller/shop/status') && options.method === 'PUT') {
      const shop = mockShops[sellerId]
      if (shop) {
        Object.assign(shop, body)
        console.log(`[Mock] 卖家${sellerId}: 更新店铺信息`)
        return options.success?.({
          statusCode: 200,
          data: { code: 200, msg: 'ok', data: shop },
        })
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 404, msg: '店铺不存在', data: null },
      })
    }

    // ========================================================================
    // 3. PUT /seller/shop/status — 更新店铺状态
    // ========================================================================
    if (url.includes('/seller/shop/status')) {
      const shop = mockShops[sellerId]
      if (shop) {
        shop.status = body.status
        console.log(`[Mock] 卖家${sellerId}: 更新店铺状态为 ${body.status}`)
        return options.success?.({
          statusCode: 200,
          data: { code: 200, msg: 'ok', data: shop },
        })
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 404, msg: '店铺不存在', data: null },
      })
    }

    // ========================================================================
    // 4. GET /seller/product/list — 商品列表（分页）
    // ========================================================================
    if (url.includes('/seller/product/list') || url.includes('/seller/product') && !url.includes('/seller/product/save') && !url.match(/\/seller\/product\/\d+/)) {
      let filtered = mockProducts.filter((p) => p.sellerId === sellerId)

      // 关键字搜索
      if (params.keyword) {
        const kw = String(params.keyword).toLowerCase()
        filtered = filtered.filter((p) => p.name.toLowerCase().includes(kw))
      }
      // 状态过滤
      if (params.status !== undefined && params.status !== '') {
        filtered = filtered.filter((p) => p.status === Number(params.status))
      }

      const pageNum = Number(params.page) || 1
      const pageSize = Number(params.size) || 10
      const result = paginate(filtered, pageNum, pageSize)

      console.log(`[Mock] 卖家${sellerId}: 商品列表, 共${filtered.length}条, 第${pageNum}页`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: result },
      })
    }

    // ========================================================================
    // 5. POST /seller/product/save — 创建或更新商品
    // ========================================================================
    if (url.includes('/seller/product/save')) {
      if (body.id) {
        // 更新已有商品
        const idx = mockProducts.findIndex((p) => p.id === body.id)
        if (idx !== -1) {
          Object.assign(mockProducts[idx], body)
          console.log(`[Mock] 卖家${sellerId}: 更新商品 ${body.id}`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: mockProducts[idx] },
          })
        }
      }
      // 创建新商品
      const newId = Math.max(...mockProducts.map((p) => p.id)) + 1
      const newProduct: Product = {
        name: body.name || '新商品',
        sellerId,
        mainImage: body.mainImage || `https://picsum.photos/seed/prod${newId}/200/200`,
        status: 1,
        price: body.price || 0,
        sales: 0,
        ...body,
        id: newId,
      }
      mockProducts.push(newProduct)
      console.log(`[Mock] 卖家${sellerId}: 创建商品 ${newId} - ${newProduct.name}`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: newProduct },
      })
    }

    // ========================================================================
    // 6. DELETE /seller/product/{id} — 删除商品
    // ========================================================================
    if (url.includes('/seller/product/') && options.method === 'DELETE') {
      const idMatch = url.match(/\/seller\/product\/(\d+)/)
      if (idMatch) {
        const id = Number(idMatch[1])
        const idx = mockProducts.findIndex((p) => p.id === id && p.sellerId === sellerId)
        if (idx !== -1) {
          mockProducts.splice(idx, 1)
          console.log(`[Mock] 卖家${sellerId}: 删除商品 ${id}`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: null },
          })
        }
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 404, msg: '商品不存在', data: null },
      })
    }

    // ========================================================================
    // 7. PUT /seller/product/{id}/status — 更新商品上下架状态
    // ========================================================================
    if (url.includes('/seller/product/') && url.includes('/status') && options.method === 'PUT') {
      const idMatch = url.match(/\/seller\/product\/(\d+)\/status/)
      if (idMatch) {
        const id = Number(idMatch[1])
        const product = mockProducts.find((p) => p.id === id && p.sellerId === sellerId)
        if (product) {
          product.status = body.status
          console.log(`[Mock] 卖家${sellerId}: 商品 ${id} 状态更新为 ${body.status}`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: product },
          })
        }
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 404, msg: '商品不存在', data: null },
      })
    }

    // ========================================================================
    // 8. PUT /seller/product/{id}/{flag} — 更新商品标记（isHot, isNew）
    // ========================================================================
    if (url.includes('/seller/product/') && options.method === 'PUT') {
      // 匹配 /seller/product/{id}/{flag} 格式
      const flagMatch = url.match(/\/seller\/product\/(\d+)\/(isHot|isNew|isSeckill)/)
      if (flagMatch) {
        const id = Number(flagMatch[1])
        const flag = flagMatch[2]
        const product = mockProducts.find((p) => p.id === id && p.sellerId === sellerId)
        if (product) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          ;(product as any)[flag] = body.value
          console.log(`[Mock] 卖家${sellerId}: 商品 ${id} ${flag} = ${body.value}`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: product },
          })
        }
        return options.success?.({
          statusCode: 200,
          data: { code: 404, msg: '商品不存在', data: null },
        })
      }
    }

    // ========================================================================
    // 9. GET /seller/order/list — 订单列表（分页）
    // ========================================================================
    if (url.includes('/seller/order/list') || (url.includes('/seller/order') && !url.match(/\/seller\/order\/\d+/))) {
      let filtered = mockOrders.filter((o) => o.sellerId === sellerId)

      // 状态过滤
      if (params.status) {
        filtered = filtered.filter((o) => o.status === params.status)
      }

      const pageNum = Number(params.page) || 1
      const pageSize = Number(params.size) || 10
      const result = paginate(filtered, pageNum, pageSize)

      console.log(`[Mock] 卖家${sellerId}: 订单列表, 共${filtered.length}条, 第${pageNum}页`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: result },
      })
    }

    // ========================================================================
    // 10. PUT /seller/order/{id}/ship — 订单发货
    // ========================================================================
    if (url.includes('/seller/order/') && url.includes('/ship') && options.method === 'PUT') {
      const idMatch = url.match(/\/seller\/order\/(\d+)\/ship/)
      if (idMatch) {
        const id = Number(idMatch[1])
        const order = mockOrders.find((o) => o.id === id && o.sellerId === sellerId)
        if (order && order.status === 'pending_ship') {
          order.status = 'pending_receipt'
          order.deliveryTime = new Date().toISOString().replace('T', ' ').slice(0, 19)
          console.log(`[Mock] 卖家${sellerId}: 订单 ${order.orderNo} 已发货`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: order },
          })
        }
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 400, msg: '订单状态不允许发货', data: null },
      })
    }

    // ========================================================================
    // 11. PUT /seller/order/{id}/cancel — 订单取消
    // ========================================================================
    if (url.includes('/seller/order/') && url.includes('/cancel') && options.method === 'PUT') {
      const idMatch = url.match(/\/seller\/order\/(\d+)\/cancel/)
      if (idMatch) {
        const id = Number(idMatch[1])
        const order = mockOrders.find((o) => o.id === id && o.sellerId === sellerId)
        if (order && order.status === 'pending_ship') {
          order.status = 'cancelled'
          console.log(`[Mock] 卖家${sellerId}: 订单 ${order.orderNo} 已取消`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: order },
          })
        }
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 400, msg: '订单状态不允许取消', data: null },
      })
    }

    // ========================================================================
    // 12. GET /seller/promotion/coupon/list — 优惠券列表
    // ========================================================================
    if (url.includes('/seller/promotion/coupon/list') || (url.includes('/seller/promotion/coupon') && !url.match(/\/seller\/promotion\/coupon\/\d+/))) {
      const filtered = mockCoupons.filter((c) => c.sellerId === sellerId)
      console.log(`[Mock] 卖家${sellerId}: 优惠券列表, 共${filtered.length}条`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: filtered },
      })
    }

    // ========================================================================
    // 13. POST /seller/promotion/coupon/save — 创建或更新优惠券
    // ========================================================================
    if (url.includes('/seller/promotion/coupon/save')) {
      if (body.id) {
        const idx = mockCoupons.findIndex((c) => c.id === body.id && c.sellerId === sellerId)
        if (idx !== -1) {
          Object.assign(mockCoupons[idx], body)
          console.log(`[Mock] 卖家${sellerId}: 更新优惠券 ${body.id}`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: mockCoupons[idx] },
          })
        }
      }
      // 创建新优惠券
      const newId = Math.max(...mockCoupons.map((c) => c.id)) + 1
      const newCoupon: Coupon = {
        name: body.name || '新优惠券',
        type: body.type || 1,
        value: body.value || 0,
        minAmount: body.minAmount || 0,
        sellerId,
        status: 1,
        startTime: body.startTime || '',
        endTime: body.endTime || '',
        ...body,
        id: newId,
      }
      mockCoupons.push(newCoupon)
      console.log(`[Mock] 卖家${sellerId}: 创建优惠券 ${newId} - ${newCoupon.name}`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: newCoupon },
      })
    }

    // ========================================================================
    // 14. DELETE /seller/promotion/coupon/{id} — 删除优惠券
    // ========================================================================
    if (url.includes('/seller/promotion/coupon/') && options.method === 'DELETE') {
      const idMatch = url.match(/\/seller\/promotion\/coupon\/(\d+)/)
      if (idMatch) {
        const id = Number(idMatch[1])
        const idx = mockCoupons.findIndex((c) => c.id === id && c.sellerId === sellerId)
        if (idx !== -1) {
          mockCoupons.splice(idx, 1)
          console.log(`[Mock] 卖家${sellerId}: 删除优惠券 ${id}`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: null },
          })
        }
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 404, msg: '优惠券不存在', data: null },
      })
    }

    // ========================================================================
    // 15. PUT /seller/promotion/coupon/{id}/status — 更新优惠券状态
    // ========================================================================
    if (url.includes('/seller/promotion/coupon/') && url.includes('/status') && options.method === 'PUT') {
      const idMatch = url.match(/\/seller\/promotion\/coupon\/(\d+)\/status/)
      if (idMatch) {
        const id = Number(idMatch[1])
        const coupon = mockCoupons.find((c) => c.id === id && c.sellerId === sellerId)
        if (coupon) {
          coupon.status = body.status
          console.log(`[Mock] 卖家${sellerId}: 优惠券 ${id} 状态更新为 ${body.status}`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: coupon },
          })
        }
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 404, msg: '优惠券不存在', data: null },
      })
    }

    // ========================================================================
    // 16. GET /seller/finance/overview — 财务概览
    // ========================================================================
    if (url.includes('/seller/finance/overview')) {
      const sellerOrders = mockOrders.filter((o) => o.sellerId === sellerId)
      const completedOrders = sellerOrders.filter((o) => o.status === 'completed')
      const today = new Date().toISOString().slice(0, 10)
      const todayOrders = sellerOrders.filter((o) => o.createTime?.startsWith(today))

      const overview: FinanceOverview = {
        todaySales: todayOrders.reduce((sum, o) => sum + (o.payAmount || 0), 0),
        weekSales: completedOrders.reduce((sum, o) => sum + (o.payAmount || 0), 0),
        monthSales: completedOrders.reduce((sum, o) => sum + (o.payAmount || 0), 0),
        todayOrders: todayOrders.length,
        validOrders: completedOrders.length,
        avgOrderAmount: completedOrders.length ? Math.round(completedOrders.reduce((sum, o) => sum + (o.payAmount || 0), 0) / completedOrders.length) : 0,
      }

      console.log(`[Mock] 卖家${sellerId}: 财务概览, 今日销售额 ${overview.todaySales}`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: overview },
      })
    }

    // ========================================================================
    // 17. GET /seller/finance/trend — 销售趋势（最近 7 天）
    // ========================================================================
    if (url.includes('/seller/finance/trend')) {
      const sellerOrders = mockOrders.filter((o) => o.sellerId === sellerId)
      const trend: FinanceTrendItem[] = []

      for (let i = 6; i >= 0; i--) {
        const d = new Date()
        d.setDate(d.getDate() - i)
        const dateStr = d.toISOString().slice(0, 10)
        const dayOrders = sellerOrders.filter((o) => o.status === 'completed' && o.createTime?.startsWith(dateStr))
        const amount = dayOrders.reduce((sum, o) => sum + (o.payAmount || 0), 0)
        trend.push({ date: dateStr, amount })
      }

      console.log(`[Mock] 卖家${sellerId}: 销售趋势, ${trend.length} 天数据`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: trend },
      })
    }

    // ========================================================================
    // 18. GET /seller/finance/orders — 财务订单明细（分页）
    // ========================================================================
    if (url.includes('/seller/finance/orders')) {
      const sellerOrders = mockOrders.filter((o) => o.sellerId === sellerId)

      const pageNum = Number(params.page) || 1
      const pageSize = Number(params.size) || 10
      const result = paginate(sellerOrders, pageNum, pageSize)

      console.log(`[Mock] 卖家${sellerId}: 财务订单明细, 共${sellerOrders.length}条`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: result },
      })
    }

    // ========================================================================
    // 19. GET /seller/finance/top-products — 热销商品排行
    // ========================================================================
    if (url.includes('/seller/finance/top-products')) {
      const sellerOrders = mockOrders.filter((o) => o.sellerId === sellerId)
      const productMap: Record<number, { productId: number; productName: string; quantity: number; amount: number }> = {}

      for (const order of sellerOrders) {
        if (order.status === 'completed' || order.status === 'pending_receipt') {
          let items: any[] = []
          try {
            items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items
          } catch {
            // 解析失败跳过
          }
          for (const item of items) {
            const pid = item.productId
            if (!productMap[pid]) {
              productMap[pid] = { productId: pid, productName: item.productName, quantity: 0, amount: 0 }
            }
            productMap[pid].quantity += item.quantity || 0
            productMap[pid].amount += (item.price || 0) * (item.quantity || 0)
          }
        }
      }

      const topProducts: TopProduct[] = Object.values(productMap).sort((a, b) => b.amount - a.amount)

      console.log(`[Mock] 卖家${sellerId}: 热销商品排行, 共${topProducts.length}个`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: topProducts },
      })
    }

    // ========================================================================
    // 未匹配的卖家接口，透传
    // ========================================================================
    console.log(`[Mock] 卖家接口未拦截: ${url}`)
    return originalRequest.call(uni, options) as any
  }
}
