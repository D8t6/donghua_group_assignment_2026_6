/**
 * 分类 Mock 模块
 * 拦截 /api/category/* 接口，返回分类树数据
 */
import type { Category } from '@/types'

// ==================== 分类数据 ====================
export const mockCategories: Category[] = [
  {
    id: 1, name: '手机', icon: '📱', parentId: 0, sortOrder: 1,
    children: [],
  },
  {
    id: 2, name: '电脑', icon: '💻', parentId: 0, sortOrder: 2,
    children: [],
  },
  {
    id: 3, name: '服饰', icon: '👔', parentId: 0, sortOrder: 3,
    children: [],
  },
  {
    id: 4, name: '鞋靴', icon: '👟', parentId: 0, sortOrder: 4,
    children: [],
  },
  {
    id: 5, name: '家居', icon: '🏠', parentId: 0, sortOrder: 5,
    children: [],
  },
  {
    id: 6, name: '食品', icon: '🍎', parentId: 0, sortOrder: 6,
    children: [],
  },
  {
    id: 7, name: '美妆', icon: '💄', parentId: 0, sortOrder: 7,
    children: [],
  },
  {
    id: 8, name: '运动', icon: '⚽', parentId: 0, sortOrder: 8,
    children: [],
  },
]

// ==================== Mock 拦截 ====================
export function mockCategory() {
  const originalRequest = uni.request

  // @ts-ignore
  uni.request = function (options: any) {
    const url = options.url || ''

    // 仅拦截 /api/category/* 路径
    if (!url.includes('/api/category')) {
      return originalRequest.call(uni, options) as any
    }

    // 分类树
    if (url.includes('/category/tree') || url.includes('/category/list')) {
      console.log(`[Mock] 分类树: ${mockCategories.length} 个分类`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: mockCategories },
      })
    }

    // 分类详情
    const detailMatch = url.match(/\/api\/category\/(\d+)/)
    if (detailMatch) {
      const id = Number(detailMatch[1])
      const cat = mockCategories.find((c) => c.id === id)
      if (cat) {
        return options.success?.({
          statusCode: 200,
          data: { code: 200, msg: 'ok', data: cat },
        })
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 404, msg: '分类不存在', data: null },
      })
    }

    // 未匹配的分类接口，透传
    console.log(`[Mock] 分类接口未拦截: ${url}`)
    return originalRequest.call(uni, options) as any
  }
}
