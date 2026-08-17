/*
 * Mock 适配器
 * 在 VITE_USE_MOCK=true 时，拦截 axios 请求并返回本地 JSON 数据
 * 在 VITE_USE_MOCK=false 时，请求真实后端 API
 */

import axios from 'axios'
import type { AxiosInstance } from 'axios'

interface MockHandler {
  method: string
  path: string
  handler: (params?: any) => any
}

class MockAdapter {
  private handlers: MockHandler[] = []
  dataCache: Record<string, any> = {}
  private loaded = false

  async loadData() {
    if (this.loaded) return
    try {
      const files = [
        'users', 'categories', 'products', 'product-skus',
        'cart-items', 'orders', 'addresses', 'coupons', 'reviews', 'shops'
      ]
      for (const file of files) {
        const resp = await fetch(`/data/${file}.json`)
        this.dataCache[file] = await resp.json()
        console.log('[Mock] Loaded', file, 'count:', this.dataCache[file]?.length ?? 'N/A')
      }
      this.loaded = true
      console.log('[Mock] All data loaded, products:', this.dataCache['products']?.length)
    } catch (e) {
      console.warn('[Mock] Data load failed, using fallback', e)
    }
  }

  private logHandler(method: string, url: string, handler: any) {
    console.log('[Mock] Handler found:', handler?.path || 'unknown', 'for', method, url)
  }

  on(method: string, path: string, handler: (params?: any) => any) {
    this.handlers.push({ method: method.toLowerCase(), path, handler })
  }

  async handle(method: string, url: string, params?: any): Promise<any> {
    await this.loadData()
    console.log('[Mock] handle() looking for', method, url, 'cache loaded:', this.loaded)
    const handler = this.handlers.find(h => {
      const match = h.method === method.toLowerCase() && url.startsWith(h.path)
      if (!match) console.log('[Mock]  skip:', h.method, h.path)
      return match
    })
    if (handler) {
      console.log('[Mock]  matched:', handler.method, handler.path)
      return handler.handler(params)
    }
    console.warn('[Mock]  no handler for', method, url)
    return null
  }
}

export const mockAdapter = new MockAdapter()

async function delay(ms: number = 200) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/* 注册所有 Mock 处理器 */
export function setupMock(axiosInstance: AxiosInstance) {
  const { dataCache } = mockAdapter

  /* ===== 用户模块 ===== */
  mockAdapter.on('post', '/api/user/login', (params) => {
    const users = dataCache['users'] || []
    const user = users.find((u: any) =>
      u.username === params.username && u.password === params.password
    )
    if (!user) return { code: 401, msg: '用户名或密码错误', data: null }
    return { code: 200, msg: 'success', data: { token: `mock-token-${user.id}`, user } }
  })

  mockAdapter.on('get', '/api/user/profile', (params) => {
    const token = params?.headers?.Authorization || ''
    const userId = parseInt(token.replace('mock-token-', '')) || 1001
    const users = dataCache['users'] || []
    return { code: 200, msg: 'success', data: users.find((u: any) => u.id === userId) }
  })

  /* ===== 分类模块 ===== */
  mockAdapter.on('get', '/api/category/tree', () => {
    const categories = dataCache['categories'] || []
    function buildTree(parentId: number): any[] {
      return categories
        .filter((c: any) => c.parentId === parentId)
        .map((c: any) => ({ ...c, children: buildTree(c.id) }))
    }
    return { code: 200, msg: 'success', data: buildTree(0) }
  })

  /* 在 URL 过长时提取末尾数字ID */
  function extractIdFromUrl(url: string): number {
    const match = url.match(/\/(\d+)$/)
    return match ? parseInt(match[1]) : 0
  }

  /* ===== 商品模块 ===== */
  function enrichProducts(products: any[]): any[] {
    const skus = dataCache['product-skus'] || []
    return products.map(p => {
      const productSkus = skus.filter((s: any) => s.productId === p.id)
      const minSku = productSkus.reduce((min: any, s: any) =>
        !min || s.price < min.price ? s : min, null)
      return {
        ...p,
        price: minSku?.price || 0,
        originalPrice: minSku?.originalPrice || 0,
        skus: productSkus
      }
    })
  }

  mockAdapter.on('get', '/api/product/hot', () => {
    const products = dataCache['products'] || []
    return { code: 200, msg: 'success', data: enrichProducts(products.filter((p: any) => p.isHot)) }
  })

  mockAdapter.on('get', '/api/product/new', () => {
    const products = dataCache['products'] || []
    return { code: 200, msg: 'success', data: enrichProducts(products.filter((p: any) => p.isNew)) }
  })

  mockAdapter.on('get', '/api/product/seckill', () => {
    const products = dataCache['products'] || []
    return { code: 200, msg: 'success', data: enrichProducts(products.filter((p: any) => p.isSeckill)) }
  })

  /* 将嵌套分类展平为一维数组（带 parentId）并获取所有后代ID */
  function getDescendantIds(categoryId: number): number[] {
    const cats = dataCache['categories'] || []
    const flat: any[] = []
    function flatten(list: any[], parentId: number) {
      for (const c of list) {
        flat.push({ id: c.id, parentId: parentId })
        if (c.children && c.children.length) flatten(c.children, c.id)
      }
    }
    flatten(cats, 0)
    const ids: number[] = [categoryId]
    function walk(id: number) {
      flat.filter((c: any) => c.parentId === id).forEach((c: any) => {
        ids.push(c.id)
        walk(c.id)
      })
    }
    walk(categoryId)
    return ids
  }

  mockAdapter.on('get', '/api/product/list', (params) => {
    let products = [...(dataCache['products'] || [])]
    if (params?.categoryId) {
      const ids = getDescendantIds(parseInt(params.categoryId))
      products = products.filter((p: any) => ids.includes(p.categoryId))
    }
    if (params?.keyword) {
      products = products.filter((p: any) => p.name.includes(params.keyword))
    }
    return { code: 200, msg: 'success', data: enrichProducts(products) }
  })

  mockAdapter.on('get', '/api/product/search', (params) => {
    const products = dataCache['products'] || []
    const keyword = params?.keyword || ''
    return {
      code: 200,
      msg: 'success',
      data: enrichProducts(products.filter((p: any) => p.name.includes(keyword)))
    }
  })

  /* 商品详情 — 匹配 /api/product/10004 等 */
  mockAdapter.on('get', '/api/product/', (params) => {
    const products = dataCache['products'] || []
    const allSkus = dataCache['product-skus'] || []
    const allReviews = dataCache['reviews'] || []
    const id = extractIdFromUrl(params?._url || '')
    const product = products.find((p: any) => p.id === id)
    if (!product) return { code: 404, msg: '商品不存在', data: null }
    const enriched = enrichProducts([product])[0]
    const productSkus = allSkus.filter((s: any) => s.productId === id)
    const productReviews = allReviews.filter((r: any) => r.productId === id)
    return {
      code: 200,
      msg: 'success',
      data: { product: enriched, skus: productSkus, reviews: productReviews }
    }
  })

  /* ===== 购物车模块 ===== */
  mockAdapter.on('get', '/api/cart/list', (params) => {
    const userId = currentUserId(params)
    const items = (dataCache['cart-items'] || []).filter((i: any) => !userId || i.userId === userId)
    return { code: 200, msg: 'success', data: items }
  })

  mockAdapter.on('post', '/api/cart/add', (params) => {
    const userId = currentUserId(params) || 1001
    const { productId, skuId, quantity = 1 } = params || {}
    const cart = dataCache['cart-items'] || []
    const existing = cart.find((i: any) => i.userId === userId && i.skuId === skuId)
    if (existing) {
      existing.quantity += quantity
    } else {
      const products = dataCache['products'] || []
      const skus = dataCache['product-skus'] || []
      const product = products.find((p: any) => p.id === productId)
      const sku = skus.find((s: any) => s.id === skuId)
      cart.push({
        id: cart.length ? Math.max(...cart.map((i: any) => i.id)) + 1 : 1,
        userId, productId, skuId,
        productName: product?.name || '未知商品',
        spec: sku?.spec || '',
        price: sku?.price || 0,
        quantity,
        image: product?.mainImage || '',
        selected: true
      })
    }
    return { code: 200, msg: 'success', data: null }
  })

  mockAdapter.on('put', '/api/cart/update/', (params) => {
    const id = extractIdFromActionUrl(params?._url || '')
    const { quantity } = params || {}
    const item = (dataCache['cart-items'] || []).find((i: any) => i.id === id)
    if (!item) return { code: 404, msg: '购物车商品不存在', data: null }
    item.quantity = quantity
    return { code: 200, msg: 'success', data: null }
  })

  mockAdapter.on('put', '/api/cart/select/', (params) => {
    const id = extractIdFromActionUrl(params?._url || '')
    const { selected } = params || {}
    const item = (dataCache['cart-items'] || []).find((i: any) => i.id === id)
    if (!item) return { code: 404, msg: '购物车商品不存在', data: null }
    item.selected = selected
    return { code: 200, msg: 'success', data: null }
  })

  mockAdapter.on('delete', '/api/cart/remove/', (params) => {
    const id = extractIdFromActionUrl(params?._url || '')
    dataCache['cart-items'] = (dataCache['cart-items'] || []).filter((i: any) => i.id !== id)
    return { code: 200, msg: 'success', data: null }
  })

  mockAdapter.on('delete', '/api/cart/clear', (params) => {
    const userId = currentUserId(params) || 1001
    dataCache['cart-items'] = (dataCache['cart-items'] || []).filter((i: any) => i.userId !== userId)
    return { code: 200, msg: 'success', data: null }
  })

  /* ===== 订单模块 ===== */
  mockAdapter.on('get', '/api/order/list', () => {
    return { code: 200, msg: 'success', data: dataCache['orders'] || [] }
  })

  mockAdapter.on('get', '/api/order/', (params) => {
    const id = parseInt(params?.id) || extractIdFromUrl(params?._url || '') || 0
    const orders = dataCache['orders'] || []
    return { code: 200, msg: 'success', data: orders.find((o: any) => o.id === id) }
  })

  /* ===== 地址模块 ===== */
  mockAdapter.on('get', '/api/address/list', () => {
    return { code: 200, msg: 'success', data: dataCache['addresses'] || [] }
  })

  /* ===== 优惠券模块 ===== */
  mockAdapter.on('get', '/api/promotion/coupons', () => {
    return { code: 200, msg: 'success', data: dataCache['coupons'] || [] }
  })

  /* ===== 订单创建 ===== */
  mockAdapter.on('post', '/api/order/create', (params) => {
    const userId = currentUserId(params) || 1001
    const { addressId, paymentMethod, remark } = params || {}
    const cart = dataCache['cart-items'] || []
    const selected = cart.filter((i: any) => i.userId === userId && i.selected)
    if (!selected.length) return { code: 400, msg: '请选择要结算的商品', data: null }
    const addresses = dataCache['addresses'] || []
    const addr = addresses.find((a: any) => a.id === addressId)
    const orders = dataCache['orders'] || []
    const maxId = orders.length ? Math.max(...orders.map((o: any) => o.id)) : 0
    const totalAmount = selected.reduce((s: number, i: any) => s + i.price * i.quantity, 0)
    const orderNo = `MOCK${Date.now()}${Math.floor(Math.random() * 1000)}`
    const order = {
      id: maxId + 1, orderNo, userId, status: 'pending_payment',
      totalAmount, discountAmount: 0, payAmount: totalAmount, paymentMethod,
      addressId, consignee: addr?.name || '', phone: addr?.phone || '',
      address: addr ? `${addr.province}${addr.city}${addr.district}${addr.detail}` : '',
      remark: remark || '',
      items: selected.map((i: any) => ({
        productId: i.productId, productName: i.productName, skuId: i.skuId,
        spec: i.spec, price: i.price, quantity: i.quantity, image: i.image
      })),
      createTime: nowStr(), paymentTime: null, deliveryTime: null, confirmTime: null
    }
    orders.push(order)
    // 清除已选中的购物车商品
    dataCache['cart-items'] = cart.filter((i: any) => !(i.userId === userId && i.selected))
    return { code: 200, msg: 'success', data: order }
  })

  /* ===== 支付模块 ===== */
  mockAdapter.on('post', '/api/payment/pay', (params) => {
    const orderId = params?.orderId
    if (orderId) {
      const orders = dataCache['orders'] || []
      const order = orders.find((o: any) => o.id === orderId)
      if (order && order.status === 'pending_payment') {
        order.status = 'pending_ship'
        order.paymentTime = nowStr()
      }
    }
    return { code: 200, msg: 'success', data: { success: true, message: '模拟支付成功', tradeNo: `MOCK${Date.now()}` } }
  })

  /* ===== 管理员登录 ===== */
  mockAdapter.on('post', '/api/admin/login', (params) => {
    const users = dataCache['users'] || []
    const user = users.find((u: any) =>
      u.username === params.username && u.password === params.password &&
      (u.role === 'admin' || u.role === 'seller')
    )
    if (!user) return { code: 401, msg: '用户名或密码错误或无权限', data: null }
    return { code: 200, msg: 'success', data: { token: `mock-admin-token-${user.id}`, user } }
  })

  /* ===== 商家端通用辅助 ===== */

  // 从 Authorization 头的 mock-token-{id} / mock-seller-token-{id} 解析当前登录用户 ID
  function currentUserId(params: any): number | null {
    const auth = params?.headers?.Authorization || ''
    const m = auth.match(/(\d+)$/)
    return m ? parseInt(m[1]) : null
  }

  // 提取形如 /xxx/{id}/action 的资源 ID（如 /seller/product/123/status）
  function extractIdFromActionUrl(url: string): number {
    const m = url.match(/\/(\d+)\/[a-z]+$/)
    return m ? parseInt(m[1]) : 0
  }

  // 某商家的全部商品 ID 集合（用于订单归属判断）
  function sellerProductIds(sellerId: number | null): Set<number> {
    const products = dataCache['products'] || []
    return new Set(products.filter((p: any) => p.sellerId === sellerId).map((p: any) => p.id))
  }

  // 订单 items 中是否存在属于该商家的商品
  function belongsToSeller(order: any, ids: Set<number>): boolean {
    return (order?.items || []).some((it: any) => ids.has(Number(it.productId)))
  }

  // 本地日期 yyyy-MM-dd（避免 toISOString 的 UTC 时区偏差）
  function localDateStr(d: Date): string {
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
  }

  function nowStr(): string {
    const d = new Date()
    const p = (n: number) => String(n).padStart(2, '0')
    return `${localDateStr(d)} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
  }

  function r2(v: number): number {
    return Math.round(v * 100) / 100
  }

  // 生成下一个自增 ID
  function nextProductId(products: any[]): number {
    return products.length ? Math.max(...products.map((x: any) => x.id)) + 1 : 10001
  }
  function nextSkuId(skus: any[]): number {
    return skus.length ? Math.max(...skus.map((x: any) => x.id)) + 1 : 20001
  }
  function nextCouponId(coupons: any[]): number {
    return coupons.length ? Math.max(...coupons.map((x: any) => x.id)) + 1 : 60001
  }

  /* ===== 商家认证 ===== */
  mockAdapter.on('post', '/api/auth/login', (params) => {
    const users = dataCache['users'] || []
    const user = users.find((u: any) =>
      u.username === params.username && u.password === params.password && u.role === 'seller'
    )
    if (!user) return { code: 401, msg: '用户名或密码错误或无权限', data: null }
    return { code: 200, msg: 'success', data: { token: `mock-seller-token-${user.id}`, user } }
  })

  /* ===== 店铺 ===== */
  mockAdapter.on('get', '/api/seller/shop', (params) => {
    const sellerId = currentUserId(params)
    const shops = dataCache['shops'] || []
    let shop = shops.find((s: any) => s.sellerId === sellerId)
    if (!shop) {
      // 首次访问自动创建默认店铺
      shop = {
        id: sellerId,
        sellerId,
        shopName: `店铺 ${sellerId}`,
        logo: '',
        description: '欢迎光临，正品保障。',
        status: 1,
        createTime: nowStr()
      }
      shops.push(shop)
    }
    return { code: 200, msg: 'success', data: shop }
  })

  // 注意：注册顺序在 /api/seller/shop 之前，避免 /shop/status 被 /shop 前缀匹配拦截
  mockAdapter.on('put', '/api/seller/shop/status', (params) => {
    const sellerId = currentUserId(params)
    const shop = (dataCache['shops'] || []).find((s: any) => s.sellerId === sellerId)
    if (!shop) return { code: 404, msg: '店铺不存在，请先完善店铺资料', data: null }
    shop.status = Number(params.status)
    return { code: 200, msg: 'success', data: shop }
  })

  mockAdapter.on('put', '/api/seller/shop', (params) => {
    const sellerId = currentUserId(params)
    const shops = dataCache['shops'] || []
    let shop = shops.find((s: any) => s.sellerId === sellerId)
    if (!shop) {
      shop = { id: sellerId, sellerId, shopName: '', logo: '', description: '', status: 1, createTime: nowStr() }
      shops.push(shop)
    }
    if (params.shopName !== undefined) shop.shopName = params.shopName
    if (params.logo !== undefined) shop.logo = params.logo
    if (params.description !== undefined) shop.description = params.description
    return { code: 200, msg: 'success', data: shop }
  })

  /* ===== 商品 ===== */
  mockAdapter.on('get', '/api/seller/product/list', (params) => {
    const sellerId = currentUserId(params)
    const skus = dataCache['product-skus'] || []
    let products = (dataCache['products'] || []).filter((p: any) => p.sellerId === sellerId)
    if (params?.keyword) {
      products = products.filter((p: any) => p.name.includes(params.keyword))
    }
    if (params?.status !== undefined && params?.status !== null && params?.status !== '') {
      products = products.filter((p: any) => p.status === Number(params.status))
    }
    const page = Number(params?.page || 1)
    const size = Number(params?.size || 10)
    const total = products.length
    const start = (page - 1) * size
    const list = products.slice(start, start + size).map((p: any) => {
      const pskus = skus.filter((s: any) => s.productId === p.id)
      const minPrice = pskus.length ? Math.min(...pskus.map((s: any) => s.price)) : 0
      return {
        ...p,
        minPrice,
        totalStock: pskus.reduce((sum: number, s: any) => sum + (s.stock || 0), 0)
      }
    })
    return {
      code: 200, msg: 'success',
      data: { list, total, pageNum: page, pageSize: size, totalPages: Math.ceil(total / size) }
    }
  })

  mockAdapter.on('post', '/api/seller/product/save', (params) => {
    const sellerId = currentUserId(params)
    const products = dataCache['products'] || []
    const skus = dataCache['product-skus'] || []
    let p = params.id ? products.find((x: any) => x.id === Number(params.id)) : null
    if (p) {
      Object.assign(p, params)
    } else {
      p = { ...params, id: nextProductId(products), sellerId, sales: 0, rating: 0, createTime: nowStr() }
      products.push(p)
    }
    // SKU 整批替换：先删旧再写新
    if (Array.isArray(params.skus)) {
      for (let i = skus.length - 1; i >= 0; i--) {
        if (skus[i].productId === p.id) skus.splice(i, 1)
      }
      params.skus.forEach((s: any) => {
        skus.push({
          id: nextSkuId(skus),
          productId: p.id,
          spec: s.spec || '',
          price: Number(s.price || 0),
          originalPrice: s.originalPrice != null ? Number(s.originalPrice) : null,
          stock: Number(s.stock || 0),
          sold: 0,
          image: s.image || '',
          skuCode: s.skuCode || ''
        })
      })
    }
    return { code: 200, msg: 'success', data: p }
  })

  mockAdapter.on('delete', '/api/seller/product/', (params) => {
    const sellerId = currentUserId(params)
    const id = extractIdFromUrl(params?._url || '')
    const products = dataCache['products'] || []
    const idx = products.findIndex((x: any) => x.id === id && x.sellerId === sellerId)
    if (idx < 0) return { code: 403, msg: '无权操作该商品', data: null }
    products.splice(idx, 1)
    const skus = dataCache['product-skus'] || []
    for (let i = skus.length - 1; i >= 0; i--) {
      if (skus[i].productId === id) skus.splice(i, 1)
    }
    return { code: 200, msg: 'success', data: null }
  })

  // 上架/下架、热销/新品/秒杀标记统一入口（按 URL 后缀区分操作）
  mockAdapter.on('put', '/api/seller/product/', (params) => {
    const sellerId = currentUserId(params)
    const url = params?._url || ''
    const id = extractIdFromActionUrl(url)
    const p = (dataCache['products'] || []).find((x: any) => x.id === id && x.sellerId === sellerId)
    if (!p) return { code: 403, msg: '无权操作该商品', data: null }
    if (url.endsWith('/status')) {
      p.status = Number(params.status)
    } else if (url.endsWith('/hot')) {
      p.isHot = !!params.value
    } else if (url.endsWith('/new')) {
      p.isNew = !!params.value
    } else if (url.endsWith('/seckill')) {
      p.isSeckill = !!params.value
    } else {
      return { code: 400, msg: '未知操作', data: null }
    }
    return { code: 200, msg: 'success', data: p }
  })

  /* ===== 订单 ===== */
  mockAdapter.on('get', '/api/seller/order/list', (params) => {
    const sellerId = currentUserId(params)
    const ids = sellerProductIds(sellerId)
    let orders = (dataCache['orders'] || []).filter((o: any) => belongsToSeller(o, ids))
    if (params?.status) {
      orders = orders.filter((o: any) => o.status === params.status)
    }
    orders = [...orders].sort((a: any, b: any) => b.id - a.id)
    const page = Number(params?.page || 1)
    const size = Number(params?.size || 10)
    const total = orders.length
    const start = (page - 1) * size
    return {
      code: 200, msg: 'success',
      data: { list: orders.slice(start, start + size), total, pageNum: page, pageSize: size, totalPages: Math.ceil(total / size) }
    }
  })

  mockAdapter.on('put', '/api/seller/order/', (params) => {
    const sellerId = currentUserId(params)
    const url = params?._url || ''
    const id = extractIdFromActionUrl(url)
    const ids = sellerProductIds(sellerId)
    const o = (dataCache['orders'] || []).find((x: any) => x.id === id && belongsToSeller(x, ids))
    if (!o) return { code: 403, msg: '无权操作该订单', data: null }
    if (url.endsWith('/ship')) {
      if (o.status !== 'pending_ship') return { code: 400, msg: '只有待发货状态的订单才能发货', data: null }
      o.status = 'pending_receipt'
      o.deliveryTime = nowStr()
    } else if (url.endsWith('/cancel')) {
      if (o.status === 'completed' || o.status === 'cancelled') return { code: 400, msg: '已完成/已取消的订单无法取消', data: null }
      o.status = 'cancelled'
    } else {
      return { code: 400, msg: '未知操作', data: null }
    }
    return { code: 200, msg: 'success', data: o }
  })

  /* ===== 营销活动（优惠券） ===== */
  mockAdapter.on('get', '/api/seller/promotion/coupon/list', (params) => {
    const sellerId = currentUserId(params)
    return {
      code: 200, msg: 'success',
      data: (dataCache['coupons'] || []).filter((c: any) => c.sellerId === sellerId)
    }
  })

  mockAdapter.on('post', '/api/seller/promotion/coupon/save', (params) => {
    const sellerId = currentUserId(params)
    const coupons = dataCache['coupons'] || []
    let c = params.id
      ? coupons.find((x: any) => x.id === Number(params.id) && x.sellerId === sellerId)
      : null
    if (c) {
      Object.assign(c, params)
    } else {
      c = { ...params, id: nextCouponId(coupons), sellerId }
      coupons.push(c)
    }
    return { code: 200, msg: 'success', data: c }
  })

  mockAdapter.on('delete', '/api/seller/promotion/coupon/', (params) => {
    const sellerId = currentUserId(params)
    const id = extractIdFromUrl(params?._url || '')
    const coupons = dataCache['coupons'] || []
    const idx = coupons.findIndex((x: any) => x.id === id && x.sellerId === sellerId)
    if (idx < 0) return { code: 403, msg: '无权操作该优惠券', data: null }
    coupons.splice(idx, 1)
    return { code: 200, msg: 'success', data: null }
  })

  mockAdapter.on('put', '/api/seller/promotion/coupon/', (params) => {
    const sellerId = currentUserId(params)
    const url = params?._url || ''
    const id = extractIdFromActionUrl(url)
    if (!url.endsWith('/status')) return { code: 400, msg: '未知操作', data: null }
    const c = (dataCache['coupons'] || []).find((x: any) => x.id === id && x.sellerId === sellerId)
    if (!c) return { code: 403, msg: '无权操作该优惠券', data: null }
    c.status = Number(params.status)
    return { code: 200, msg: 'success', data: c }
  })

  /* ===== 财务 ===== */
  mockAdapter.on('get', '/api/seller/finance/overview', (params) => {
    const sellerId = currentUserId(params)
    const ids = sellerProductIds(sellerId)
    const orders = (dataCache['orders'] || []).filter((o: any) =>
      belongsToSeller(o, ids) && o.status !== 'pending_payment' && o.status !== 'cancelled'
    )
    const today = localDateStr(new Date())
    let todaySales = 0
    let todayOrders = 0
    let totalSales = 0
    for (const o of orders) {
      const pay = Number(o.payAmount || 0)
      totalSales += pay
      if ((o.createTime || '').slice(0, 10) === today) {
        todaySales += pay
        todayOrders++
      }
    }
    const avg = orders.length ? totalSales / orders.length : 0
    return {
      code: 200, msg: 'success',
      data: {
        todaySales: r2(todaySales),
        todayOrders,
        weekSales: 0,
        monthSales: 0,
        validOrders: orders.length,
        avgOrderAmount: r2(avg)
      }
    }
  })

  mockAdapter.on('get', '/api/seller/finance/trend', (params) => {
    const sellerId = currentUserId(params)
    const days = Number(params?.days || 7)
    const ids = sellerProductIds(sellerId)
    const orders = (dataCache['orders'] || []).filter((o: any) =>
      belongsToSeller(o, ids) && o.status !== 'pending_payment' && o.status !== 'cancelled'
    )
    const byDay: Record<string, number> = {}
    for (const o of orders) {
      const d = (o.createTime || '').slice(0, 10)
      if (d) byDay[d] = (byDay[d] || 0) + Number(o.payAmount || 0)
    }
    const list = []
    const start = new Date()
    start.setDate(start.getDate() - (days - 1))
    for (let i = 0; i < days; i++) {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      const key = localDateStr(d)
      list.push({ date: key, amount: r2(byDay[key] || 0) })
    }
    return { code: 200, msg: 'success', data: list }
  })

  mockAdapter.on('get', '/api/seller/finance/top-products', (params) => {
    const sellerId = currentUserId(params)
    const ids = sellerProductIds(sellerId)
    const orders = (dataCache['orders'] || []).filter((o: any) =>
      belongsToSeller(o, ids) && o.status !== 'pending_payment' && o.status !== 'cancelled'
    )
    const agg: Record<number, any> = {}
    for (const o of orders) {
      for (const it of (o.items || [])) {
        const pid = Number(it.productId)
        if (!ids.has(pid)) continue
        const qty = Number(it.quantity || 1)
        const price = Number(it.price || 0)
        if (agg[pid]) {
          agg[pid].quantity += qty
          agg[pid].amount = r2(agg[pid].amount + price * qty)
        } else {
          agg[pid] = {
            productId: pid,
            productName: it.productName || `商品${pid}`,
            quantity: qty,
            amount: r2(price * qty)
          }
        }
      }
    }
    return {
      code: 200, msg: 'success',
      data: Object.values(agg).sort((a: any, b: any) => b.amount - a.amount)
    }
  })

  mockAdapter.on('get', '/api/seller/finance/orders', (params) => {
    const sellerId = currentUserId(params)
    const ids = sellerProductIds(sellerId)
    const orders = [...(dataCache['orders'] || []).filter((o: any) => belongsToSeller(o, ids))]
      .sort((a: any, b: any) => b.id - a.id)
    const page = Number(params?.page || 1)
    const size = Number(params?.size || 10)
    const total = orders.length
    const start = (page - 1) * size
    return {
      code: 200, msg: 'success',
      data: { list: orders.slice(start, start + size), total, pageNum: page, pageSize: size, totalPages: Math.ceil(total / size) }
    }
  })

  /* ===== 管理员 API（基于 data/*.json 的完整 Mock 实现） ===== */
  // 说明：置于商家端辅助函数之后，可复用 currentUserId / nowStr / r2 / nextProductId / nextSkuId 等工具

  // 数据看板：商品/用户总数、今日订单数、今日收入（排除待支付/已取消）
  mockAdapter.on('get', '/api/admin/dashboard', (params) => {
    const products = dataCache['products'] || []
    const users = dataCache['users'] || []
    const orders = dataCache['orders'] || []
    const today = localDateStr(new Date())
    const todayOrders = orders.filter((o: any) => (o.createTime || '').slice(0, 10) === today).length
    const todayRevenue = orders
      .filter((o: any) =>
        (o.createTime || '').slice(0, 10) === today &&
        o.status !== 'pending_payment' && o.status !== 'cancelled'
      )
      .reduce((sum: number, o: any) => sum + Number(o.payAmount || 0), 0)
    return {
      code: 200, msg: 'success',
      data: {
        productCount: products.length,
        todayOrders,
        userCount: users.length,
        todayRevenue: r2(todayRevenue)
      }
    }
  })

  // 商品列表：分页 + 关键词 + 分类，填充 minPrice / totalStock
  mockAdapter.on('get', '/api/admin/product/list', (params) => {
    const skus = dataCache['product-skus'] || []
    let products = [...(dataCache['products'] || [])]
    if (params?.keyword) products = products.filter((p: any) => p.name.includes(params.keyword))
    if (params?.categoryId) products = products.filter((p: any) => p.categoryId === Number(params.categoryId))
    const page = Number(params?.page || 1)
    const size = Number(params?.size || 10)
    const total = products.length
    const start = (page - 1) * size
    const list = products.slice(start, start + size).map((p: any) => {
      const pskus = skus.filter((s: any) => s.productId === p.id)
      return {
        ...p,
        minPrice: pskus.length ? Math.min(...pskus.map((s: any) => s.price)) : 0,
        totalStock: pskus.reduce((sum: number, s: any) => sum + (s.stock || 0), 0)
      }
    })
    return {
      code: 200, msg: 'success',
      data: { list, total, pageNum: page, pageSize: size, totalPages: Math.ceil(total / size) }
    }
  })

  // 商品保存：有 id 编辑 / 无 id 新增；新增默认 status=1 上架，SKU 整批替换
  mockAdapter.on('post', '/api/admin/product/save', (params) => {
    const products = dataCache['products'] || []
    const skus = dataCache['product-skus'] || []
    let p = params.id ? products.find((x: any) => x.id === Number(params.id)) : null
    if (p) {
      Object.assign(p, params)
    } else {
      p = {
        ...params,
        id: nextProductId(products),
        sales: 0,
        rating: params.rating != null ? Number(params.rating) : 0,
        status: params.status !== undefined ? Number(params.status) : 1,
        createTime: nowStr()
      }
      products.push(p)
    }
    // SKU 整批替换：先删旧再写新（与商家端保存逻辑一致）
    if (Array.isArray(params.skus)) {
      for (let i = skus.length - 1; i >= 0; i--) {
        if (skus[i].productId === p.id) skus.splice(i, 1)
      }
      params.skus.forEach((s: any) => {
        skus.push({
          id: nextSkuId(skus),
          productId: p.id,
          spec: s.spec || '',
          price: Number(s.price || 0),
          originalPrice: s.originalPrice != null ? Number(s.originalPrice) : null,
          stock: Number(s.stock || 0),
          sold: 0,
          image: s.image || '',
          skuCode: s.skuCode || ''
        })
      })
    }
    return { code: 200, msg: 'success', data: p }
  })

  // 商品删除：连带删除关联 SKU
  mockAdapter.on('delete', '/api/admin/product/', (params) => {
    const id = extractIdFromUrl(params?._url || '')
    const products = dataCache['products'] || []
    const idx = products.findIndex((x: any) => x.id === id)
    if (idx < 0) return { code: 404, msg: '商品不存在', data: null }
    products.splice(idx, 1)
    const skus = dataCache['product-skus'] || []
    for (let i = skus.length - 1; i >= 0; i--) {
      if (skus[i].productId === id) skus.splice(i, 1)
    }
    return { code: 200, msg: 'success', data: null }
  })

  // 订单列表：分页 + 状态筛选，按 ID 倒序
  mockAdapter.on('get', '/api/admin/order/list', (params) => {
    let orders = [...(dataCache['orders'] || [])]
    if (params?.status) orders = orders.filter((o: any) => o.status === params.status)
    orders = orders.sort((a: any, b: any) => b.id - a.id)
    const page = Number(params?.page || 1)
    const size = Number(params?.size || 10)
    const total = orders.length
    const start = (page - 1) * size
    return {
      code: 200, msg: 'success',
      data: { list: orders.slice(start, start + size), total, pageNum: page, pageSize: size, totalPages: Math.ceil(total / size) }
    }
  })

  // 订单发货/取消（按 URL 后缀区分）
  mockAdapter.on('put', '/api/admin/order/', (params) => {
    const url = params?._url || ''
    const id = extractIdFromActionUrl(url)
    const o = (dataCache['orders'] || []).find((x: any) => x.id === id)
    if (!o) return { code: 404, msg: '订单不存在', data: null }
    if (url.endsWith('/ship')) {
      if (o.status !== 'pending_ship') return { code: 400, msg: '只有待发货状态的订单才能发货', data: null }
      o.status = 'pending_receipt'
      o.deliveryTime = nowStr()
    } else if (url.endsWith('/cancel')) {
      if (o.status === 'completed' || o.status === 'cancelled') return { code: 400, msg: '已完成/已取消的订单无法取消', data: null }
      o.status = 'cancelled'
    } else {
      return { code: 400, msg: '未知操作', data: null }
    }
    return { code: 200, msg: 'success', data: o }
  })

  // 用户列表：分页 + 关键词（用户名/昵称）+ 角色筛选
  mockAdapter.on('get', '/api/admin/user/list', (params) => {
    let users = [...(dataCache['users'] || [])]
    if (params?.keyword) {
      const kw = params.keyword
      users = users.filter((u: any) =>
        (u.username || '').includes(kw) || (u.nickname || '').includes(kw)
      )
    }
    if (params?.role) users = users.filter((u: any) => u.role === params.role)
    const page = Number(params?.page || 1)
    const size = Number(params?.size || 10)
    const total = users.length
    const start = (page - 1) * size
    return {
      code: 200, msg: 'success',
      data: { list: users.slice(start, start + size), total, pageNum: page, pageSize: size, totalPages: Math.ceil(total / size) }
    }
  })

  // 用户角色/状态更新：封禁 role='' / 解封 role='user' / 设为商家 role='seller'
  mockAdapter.on('put', '/api/admin/user/', (params) => {
    const url = params?._url || ''
    const id = extractIdFromActionUrl(url)
    const users = dataCache['users'] || []
    const u = users.find((x: any) => x.id === id)
    if (!u) return { code: 404, msg: '用户不存在', data: null }
    if (u.role === 'admin') return { code: 403, msg: '管理员不可被修改', data: null }
    const me = currentUserId(params)
    if (me && me === Number(id)) return { code: 403, msg: '不能操作自己', data: null }
    u.role = params.role || ''
    return { code: 200, msg: 'success', data: u }
  })

  /* 请求拦截 — 使用 adapter 方式（比 override request 更可靠） */
  const defaultAdapter = axiosInstance.defaults.adapter

  axiosInstance.defaults.adapter = async function(config: any) {
    await delay()
    const url = (config.baseURL || '') + (config.url || '')
    const method = (config.method || 'get').toLowerCase()
    let params = config.params || config.data
    if (typeof params === 'string') {
      try { params = JSON.parse(params) } catch (_) { params = {} }
    }

    console.log('[Mock] Intercept:', method, url)

    const result = await mockAdapter.handle(method, url, { ...params, _url: url, headers: config.headers })
    console.log('[Mock] Result:', result?.code, result?.data?.length !== undefined ? `data[${result.data.length}]` : '')

    // 有 Mock 结果则直接返回（包括 200/401/501）
    if (result !== null && result !== undefined) {
      return {
        data: result,
        status: 200,
        statusText: 'OK',
        headers: config.headers || {},
        config
      }
    }

    // 无 Mock 处理器，退回真实 HTTP 请求
    console.log('[Mock] No handler, fallback to real adapter')
    if (typeof defaultAdapter === 'function') return defaultAdapter(config)
    // defaultAdapter 可能为内置适配器名称（string），通过 axios.getAdapter 解析
    return axios.getAdapter(defaultAdapter)(config)
  }
}
