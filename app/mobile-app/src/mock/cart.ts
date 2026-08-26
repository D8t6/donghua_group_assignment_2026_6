/**
 * 购物车 Mock 模块
 * 提供购物车数据，拦截购物车增删改查接口
 */
import type { CartItem, Result } from '@/types'

/** 商品图片占位 URL（picsum.photos 免费图床） */
const IMG = (id: number) => `https://picsum.photos/seed/prod${id}/200/200`

// ==================== 购物车数据 ====================

/** 内存中的购物车数据（可被修改） */
const cartItems: CartItem[] = [
  // 用户 1 的购物车
  {
    id: 1,
    userId: 1,
    productId: 1001,
    skuId: 1001001,
    productName: 'iPhone 15 Pro Max 256GB',
    spec: '标准版',
    price: 9999,
    quantity: 1,
    image: IMG(1001),
    selected: true,
  },
  {
    id: 2,
    userId: 1,
    productId: 3002,
    skuId: 3002001,
    productName: '纯棉圆领T恤（3件装）',
    spec: 'L',
    price: 129,
    quantity: 3,
    image: IMG(3002),
    selected: true,
  },
  {
    id: 3,
    userId: 1,
    productId: 6001,
    skuId: 6001001,
    productName: '三只松鼠坚果礼盒 1580g',
    spec: '默认规格',
    price: 99,
    quantity: 2,
    image: IMG(6001),
    selected: false,
  },
  {
    id: 4,
    userId: 1,
    productId: 5003,
    skuId: 5003001,
    productName: '乳胶枕头（一对装）',
    spec: '默认规格',
    price: 299,
    quantity: 1,
    image: IMG(5003),
    selected: true,
  },
  // 用户 2 的购物车
  {
    id: 5,
    userId: 2,
    productId: 2001,
    skuId: 2001001,
    productName: 'MacBook Pro 14 英寸 M3 Pro',
    spec: '高配版',
    price: 17199,
    quantity: 1,
    image: IMG(2001),
    selected: true,
  },
  {
    id: 6,
    userId: 2,
    productId: 8001,
    skuId: 8001001,
    productName: '智能运动手表 GT 5 Pro',
    spec: '标准版',
    price: 1488,
    quantity: 1,
    image: IMG(8001),
    selected: false,
  },
]

// ==================== Mock 拦截 ====================
export function mockCart() {
  const originalRequest = uni.request

  // @ts-ignore
  uni.request = function (options: any) {
    const url = options.url || ''

    // 获取购物车列表
    if (url.includes('/cart/list') || (url.includes('/cart') && options.method === 'GET' && !url.includes('/cart/count'))) {
      const params = options.data || {}
      const userId = params.userId || extractUserId(options.header)
      const items = cartItems.filter((item) => item.userId === Number(userId))

      console.log(`[Mock] 购物车列表: userId=${userId}, 共 ${items.length} 项`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: items },
      })
    }

    // 购物车商品数量
    if (url.includes('/cart/count')) {
      const params = options.data || {}
      const userId = params.userId || extractUserId(options.header)
      const count = cartItems.filter((item) => item.userId === Number(userId)).length

      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: count },
      })
    }

    // 添加到购物车
    if (url.includes('/cart/add') || url.includes('/cart/add')) {
      const body = options.data || {}
      const userId = body.userId || extractUserId(options.header) || 1

      // 检查是否已存在同 SKU 商品
      const existing = cartItems.find(
        (item) => item.userId === Number(userId) && item.skuId === body.skuId,
      )
      if (existing) {
        existing.quantity += body.quantity || 1
        console.log(`[Mock] 更新购物车: ${existing.productName} x${existing.quantity}`)
      } else {
        const newItem: CartItem = {
          id: cartItems.length + 1,
          userId: Number(userId),
          productId: body.productId,
          skuId: body.skuId,
          productName: body.productName || '未知商品',
          spec: body.spec || '',
          price: body.price || 0,
          quantity: body.quantity || 1,
          image: body.image || '',
          selected: true,
        }
        cartItems.push(newItem)
        console.log(`[Mock] 添加到购物车: ${newItem.productName}`)
      }

      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: '已加入购物车', data: null },
      })
    }

    // 更新购物车（数量、选中状态）
    if (url.includes('/cart/update')) {
      const body = options.data || {}
      const item = cartItems.find((i) => i.id === body.id)
      if (item) {
        if (body.quantity !== undefined) item.quantity = body.quantity
        if (body.selected !== undefined) item.selected = body.selected
        console.log(`[Mock] 更新购物车项: id=${item.id}`)
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: null },
      })
    }

    // 删除购物车项
    if (url.includes('/cart/delete') || url.includes('/cart/remove')) {
      const body = options.data || {}
      const ids = Array.isArray(body.ids) ? body.ids : [body.id]
      const userId = body.userId || extractUserId(options.header) || 1
      let removed = 0
      ids.forEach((id: number) => {
        const idx = cartItems.findIndex((item) => item.id === id && item.userId === Number(userId))
        if (idx > -1) {
          cartItems.splice(idx, 1)
          removed++
        }
      })
      console.log(`[Mock] 删除购物车项: ${removed} 项`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: `已删除 ${removed} 项`, data: null },
      })
    }

    // 全选 / 取消全选
    if (url.includes('/cart/selectAll') || url.includes('/cart/check-all')) {
      const body = options.data || {}
      const userId = body.userId || extractUserId(options.header) || 1
      const selected = body.selected !== false
      cartItems
        .filter((item) => item.userId === Number(userId))
        .forEach((item) => {
          item.selected = selected
        })
      console.log(`[Mock] 全选购物车: ${selected ? '选中' : '取消'}`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: null },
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
