/**
 * 管理员 Mock 模块
 * 拦截所有 /api/admin/* 接口（不含 login，login 由 user mock 处理）
 * 管理员可见全部数据，无需 sellerId 过滤
 */
import { mockProducts } from './product'
import { mockOrders } from './order'
import type { Product, User, PageResult } from '@/types'

// ==================== 管理员用户数据 ====================

/** 所有用户数据（管理员视角） */
const mockUsers: User[] = [
  { id: 1, username: 'zhangsan', nickname: '张三', phone: '13800138000', avatar: 'https://picsum.photos/seed/user1/100/100', role: 'user', createTime: '2025-01-01 00:00:00' },
  { id: 2, username: 'lisi', nickname: '李四', phone: '13800138001', avatar: 'https://picsum.photos/seed/user2/100/100', role: 'user', createTime: '2025-01-05 00:00:00' },
  { id: 3, username: 'seller01', nickname: '优品数码旗舰店', phone: '13800138002', avatar: 'https://picsum.photos/seed/user3/100/100', role: 'seller', shopName: '优品数码旗舰店', createTime: '2025-01-10 00:00:00' },
  { id: 4, username: 'seller02', nickname: '潮流服饰专营店', phone: '13800138003', avatar: 'https://picsum.photos/seed/user4/100/100', role: 'seller', shopName: '潮流服饰专营店', createTime: '2025-01-10 00:00:00' },
  { id: 5, username: 'admin', nickname: '系统管理员', phone: '13800138004', avatar: 'https://picsum.photos/seed/user5/100/100', role: 'admin', createTime: '2025-01-01 00:00:00' },
]

// ==================== 工具函数 ====================

/** 通用分页函数 */
function paginate<T>(list: T[], page: number = 1, size: number = 10): PageResult<T> {
  const total = list.length
  const totalPages = Math.ceil(total / size)
  const start = (page - 1) * size
  const pagedList = list.slice(start, start + size)
  return { list: pagedList, total, pageNum: page, pageSize: size, totalPages }
}

/** 获取今日日期字符串 (YYYY-MM-DD) */
function getToday(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// ==================== Mock 拦截 ====================

export function mockAdmin() {
  const originalRequest = uni.request

  // @ts-ignore
  uni.request = function (options: any) {
    const url = options.url || ''

    // 非管理员接口，透传给下一个拦截器
    if (!url.includes('/api/admin/')) {
      return originalRequest.call(uni, options) as any
    }

    // ---------- GET /admin/dashboard — 管理员看板数据 ----------
    if (url.includes('/admin/dashboard')) {
      const today = getToday()
      const todayOrders = mockOrders.filter(o => o.createTime?.startsWith(today)).length
      const todayRevenue = mockOrders
        .filter(o => o.status === 'completed')
        .reduce((sum, o) => sum + (o.payAmount || 0), 0)

      console.log('[Mock] 管理员看板: 返回聚合统计数据')
      return options.success?.({
        statusCode: 200,
        data: {
          code: 200,
          msg: 'ok',
          data: {
            productCount: mockProducts.length,
            userCount: mockUsers.length,
            todayOrders,
            todayRevenue,
          },
        },
      })
    }

    // ---------- POST /admin/product/save — 新增或更新商品 ----------
    if (url.includes('/admin/product/save')) {
      const body = options.data || {}
      if (body.id) {
        // 更新已有商品
        const idx = mockProducts.findIndex(p => p.id === body.id)
        if (idx !== -1) {
          Object.assign(mockProducts[idx], body)
          console.log(`[Mock] 管理员商品管理: 更新商品 id=${body.id}`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: mockProducts[idx] },
          })
        }
        return options.success?.({
          statusCode: 200,
          data: { code: 404, msg: '商品不存在', data: null },
        })
      }
      // 新增商品
      const newId = Math.max(...mockProducts.map(p => p.id)) + 1
      const newProduct: Product = {
        ...body,
        id: newId,
        createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
      } as Product
      mockProducts.push(newProduct)
      console.log(`[Mock] 管理员商品管理: 新增商品 id=${newId}`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: newProduct },
      })
    }

    // ---------- DELETE /admin/product/{id} — 删除商品 ----------
    if (url.includes('/admin/product/') && options.method === 'DELETE') {
      const idMatch = url.match(/\/admin\/product\/(\d+)/)
      if (idMatch) {
        const id = Number(idMatch[1])
        const idx = mockProducts.findIndex(p => p.id === id)
        if (idx !== -1) {
          mockProducts.splice(idx, 1)
          console.log(`[Mock] 管理员商品管理: 删除商品 id=${id}`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: true },
          })
        }
        return options.success?.({
          statusCode: 200,
          data: { code: 404, msg: '商品不存在', data: null },
        })
      }
    }

    // ---------- GET /admin/product/list — 商品列表（分页） ----------
    if (url.includes('/admin/product/list')) {
      const params = options.data || {}
      let filtered = [...mockProducts]

      // 关键词搜索
      if (params.keyword) {
        const kw = String(params.keyword).toLowerCase()
        filtered = filtered.filter(p => p.name.toLowerCase().includes(kw))
      }
      // 分类过滤
      if (params.categoryId) {
        filtered = filtered.filter(p => p.categoryId === Number(params.categoryId))
      }

      const page = Number(params.page) || 1
      const size = Number(params.size) || 10
      const result = paginate(filtered, page, size)

      console.log(`[Mock] 管理员商品管理: 商品列表, 共 ${filtered.length} 条`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: result },
      })
    }

    // ---------- PUT /admin/order/{id}/ship — 订单发货 ----------
    if (url.includes('/admin/order/') && url.includes('/ship')) {
      const idMatch = url.match(/\/admin\/order\/(\d+)\/ship/)
      if (idMatch) {
        const id = Number(idMatch[1])
        const order = mockOrders.find(o => o.id === id)
        if (order) {
          order.status = 'pending_receipt'
          order.deliveryTime = new Date().toISOString().replace('T', ' ').slice(0, 19)
          console.log(`[Mock] 管理员订单管理: 订单 ${order.orderNo} 已发货`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: order },
          })
        }
        return options.success?.({
          statusCode: 200,
          data: { code: 404, msg: '订单不存在', data: null },
        })
      }
    }

    // ---------- PUT /admin/order/{id}/cancel — 取消订单 ----------
    if (url.includes('/admin/order/') && url.includes('/cancel')) {
      const idMatch = url.match(/\/admin\/order\/(\d+)\/cancel/)
      if (idMatch) {
        const id = Number(idMatch[1])
        const order = mockOrders.find(o => o.id === id)
        if (order && (order.status === 'pending_ship' || order.status === 'pending_payment')) {
          order.status = 'cancelled'
          console.log(`[Mock] 管理员订单管理: 订单 ${order.orderNo} 已取消`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: order },
          })
        }
        return options.success?.({
          statusCode: 200,
          data: { code: 400, msg: '订单状态不允许取消', data: null },
        })
      }
    }

    // ---------- GET /admin/order/list — 订单列表（分页） ----------
    if (url.includes('/admin/order/list')) {
      const params = options.data || {}
      let filtered = [...mockOrders]

      // 按状态过滤
      if (params.status) {
        filtered = filtered.filter(o => o.status === params.status)
      }

      const page = Number(params.page) || 1
      const size = Number(params.size) || 10
      const result = paginate(filtered, page, size)

      console.log(`[Mock] 管理员订单管理: 订单列表, 共 ${filtered.length} 条`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: result },
      })
    }

    // ---------- PUT /admin/user/{id}/status — 更新用户角色 ----------
    if (url.includes('/admin/user/') && url.includes('/status')) {
      const idMatch = url.match(/\/admin\/user\/(\d+)\/status/)
      if (idMatch) {
        const id = Number(idMatch[1])
        // 禁止修改管理员用户
        if (id === 5) {
          return options.success?.({
            statusCode: 200,
            data: { code: 400, msg: '不允许修改管理员账户', data: null },
          })
        }
        const user = mockUsers.find(u => u.id === id)
        if (user) {
          const body = options.data || {}
          if (body.role) {
            user.role = body.role
          }
          console.log(`[Mock] 管理员用户管理: 用户 ${user.username} 角色更新为 ${user.role}`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: user },
          })
        }
        return options.success?.({
          statusCode: 200,
          data: { code: 404, msg: '用户不存在', data: null },
        })
      }
    }

    // ---------- GET /admin/user/list — 用户列表（分页） ----------
    if (url.includes('/admin/user/list')) {
      const params = options.data || {}
      let filtered = [...mockUsers]

      // 关键词搜索
      if (params.keyword) {
        const kw = String(params.keyword).toLowerCase()
        filtered = filtered.filter(u =>
          u.username.toLowerCase().includes(kw) ||
          (u.nickname && u.nickname.toLowerCase().includes(kw))
        )
      }
      // 角色过滤
      if (params.role) {
        filtered = filtered.filter(u => u.role === params.role)
      }

      const page = Number(params.page) || 1
      const size = Number(params.size) || 10
      const result = paginate(filtered, page, size)

      console.log(`[Mock] 管理员用户管理: 用户列表, 共 ${filtered.length} 条`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: result },
      })
    }

    // 未匹配的管理员接口，透传
    return originalRequest.call(uni, options) as any
  }
}
