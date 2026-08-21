/**
 * 地址 Mock 模块
 * 拦截 /api/address/* 接口，返回收货地址数据
 */
import type { Address } from '@/types'

// ==================== 地址数据 ====================
/** 可变地址数组，支持运行时新增 */
const mockAddresses: Address[] = [
  {
    id: 1,
    userId: 1,
    name: '张三',
    phone: '13800138000',
    province: '广东省',
    city: '深圳市',
    district: '南山区',
    detail: '科技园路 1 号',
    isDefault: true,
  },
  {
    id: 2,
    userId: 1,
    name: '张三',
    phone: '13800138000',
    province: '北京市',
    city: '海淀区',
    district: '中关村',
    detail: '中关村大街 1 号',
    isDefault: false,
  },
  {
    id: 3,
    userId: 1,
    name: '张三（公司）',
    phone: '13800138000',
    province: '上海市',
    city: '浦东新区',
    district: '陆家嘴',
    detail: '世纪大道 100 号',
    isDefault: false,
  },
  {
    id: 10,
    userId: 2,
    name: '李四',
    phone: '13800138001',
    province: '北京市',
    city: '朝阳区',
    district: '三里屯',
    detail: '三里屯路 10 号',
    isDefault: true,
  },
]

// ==================== Mock 拦截 ====================
export function mockAddress() {
  const originalRequest = uni.request

  // @ts-ignore
  uni.request = function (options: any) {
    const url = options.url || ''

    // 仅拦截 /api/address/* 路径
    if (!url.includes('/api/address')) {
      return originalRequest.call(uni, options) as any
    }

    // 地址列表
    if (url.includes('/address/list')) {
      const params = options.data || {}
      const userId = params.userId || extractUserId(options.header) || 1 // 无token默认返回 userId=1
      const list = mockAddresses.filter((a) => a.userId === Number(userId))
      console.log(`[Mock] 地址列表: userId=${userId}, 共 ${list.length} 条`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: list },
      })
    }

    // 默认地址
    if (url.includes('/address/default')) {
      const params = options.data || {}
      const userId = params.userId || extractUserId(options.header) || 1
      const defaultAddr = mockAddresses.find(
        (a) => a.userId === Number(userId) && a.isDefault,
      )
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: defaultAddr || null },
      })
    }

    // 新增地址
    if (url.includes('/address/add') || url.includes('/address/save')) {
      const body = options.data || {}
      const userId = extractUserId(options.header) || 1
      const newAddr: Address = {
        id: Date.now(),
        userId: Number(userId),
        name: body.name || '未知',
        phone: body.phone || '',
        province: body.province || '',
        city: body.city || '',
        district: body.district || '',
        detail: body.detail || '',
        isDefault: body.isDefault || false,
      }
      mockAddresses.push(newAddr)
      console.log(`[Mock] 新增地址: ${newAddr.name} (${newAddr.city}${newAddr.district})`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: newAddr },
      })
    }

    // 修改地址
    if (url.includes('/address/update')) {
      const body = options.data || {}
      const idx = mockAddresses.findIndex((a) => a.id === body.id)
      if (idx !== -1) {
        mockAddresses[idx] = { ...mockAddresses[idx], ...body }
        // 持久化到 localStorage
        uni.setStorageSync('mock_addresses', JSON.stringify(mockAddresses))
        console.log(`[Mock] 修改地址: id=${body.id}`)
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: mockAddresses[idx] || null },
      })
    }

    // 删除地址
    if (url.includes('/address/delete')) {
      // 从 URL 中提取 id：/api/address/delete/:id
      const deleteMatch = url.match(/\/address\/delete\/(\d+)/)
      const deleteId = deleteMatch ? Number(deleteMatch[1]) : (options.data?.id || 0)
      const filtered = mockAddresses.filter((a) => a.id !== deleteId)
      // 替换数组内容并持久化
      mockAddresses.length = 0
      mockAddresses.push(...filtered)
      uni.setStorageSync('mock_addresses', JSON.stringify(mockAddresses))
      console.log(`[Mock] 删除地址: id=${deleteId}`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: null },
      })
    }

    // 设置默认地址
    if (url.includes('/address/setDefault')) {
      const body = options.data || {}
      const targetId = body.id
      const userId = extractUserId(options.header) || 1
      mockAddresses.forEach((a) => {
        if (a.userId === Number(userId)) {
          a.isDefault = a.id === targetId
        }
      })
      // 持久化到 localStorage
      uni.setStorageSync('mock_addresses', JSON.stringify(mockAddresses))
      console.log(`[Mock] 设置默认地址: id=${targetId}`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: null },
      })
    }

    // 未匹配的地址接口，透传
    console.log(`[Mock] 地址接口未拦截: ${url}`)
    return originalRequest.call(uni, options) as any
  }
}

/** 从请求 header 中提取 userId */
function extractUserId(header: any): number | null {
  const token = header?.Authorization || header?.authorization || ''
  const match = token.match(/mock_token_(\d+)/)
  return match ? Number(match[1]) : null
}
