/**
 * Mock 系统入口
 * 在开发环境启用本地 Mock 数据，无需后端即可演示全部功能
 * 在 main.js 中调用 setupMock() 即可激活
 *
 * 拦截链顺序：cart → order → product → category → user → seller → admin → address → 原始 uni.request
 * 每个模块仅拦截匹配的 URL，其余透传给链中下一个模块
 */
import { mockUser } from './user'
import { mockProduct, mockPromotion } from './product'
import { mockOrder } from './order'
import { mockCart } from './cart'
import { mockCategory } from './category'
import { mockAddress } from './address'
import { mockSeller } from './seller'
import { mockAdmin } from './admin'

export function setupMock() {
  console.log('[Mock] Mock 系统已启用')
  mockCart()       // 拦截 /api/cart/*
  mockOrder()      // 拦截 /api/order/*
  mockProduct()    // 拦截 /api/product/*
  mockPromotion()  // 拦截 /api/promotion/*
  mockCategory()   // 拦截 /api/category/*
  mockUser()       // 拦截 /api/user/login, /api/user/info, /api/auth/login 等
  mockSeller()     // 拦截 /api/seller/*
  mockAdmin()      // 拦截 /api/admin/*
  mockAddress()    // 拦截 /api/address/*
}
