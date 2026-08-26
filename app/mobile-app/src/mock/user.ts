/**
 * 用户 Mock 模块
 * 拦截 uni.request 中的登录相关接口，返回本地 mock 数据
 */
import type { User, LoginResponse } from '@/types'

/** Mock 用户数据（密码明文仅用于前端模拟） */
const mockUsers: (User & { password: string })[] = [
  {
    id: 1,
    username: 'zhangsan',
    password: '123456',
    nickname: '张三',
    phone: '13800138000',
    role: 'user',
    avatar: '/static/images/avatar-default.png',
    balance: 100000,
    createTime: '2025-01-15 10:00:00',
  },
  {
    id: 2,
    username: 'lisi',
    password: '123456',
    nickname: '李四',
    phone: '13800138001',
    role: 'user',
    avatar: '/static/images/avatar-default.png',
    balance: 50000,
    createTime: '2025-02-20 14:30:00',
  },
  {
    id: 3,
    username: 'seller01',
    password: 'seller123',
    nickname: '商家一号',
    phone: '13800138002',
    role: 'seller',
    avatar: '/static/images/avatar-default.png',
    shopName: '优品数码旗舰店',
    createTime: '2024-12-01 09:00:00',
  },
  {
    id: 4,
    username: 'seller02',
    password: 'seller123',
    nickname: '商家二号',
    phone: '13800138003',
    role: 'seller',
    avatar: '/static/images/avatar-default.png',
    shopName: '潮流服饰专营店',
    createTime: '2025-01-10 11:00:00',
  },
  {
    id: 5,
    username: 'admin',
    password: 'admin123',
    nickname: '管理员',
    phone: '13800138004',
    role: 'admin',
    avatar: '/static/images/avatar-default.png',
    createTime: '2024-11-01 08:00:00',
  },
]

/** 根据用户名查找用户 */
function findUser(username: string) {
  return mockUsers.find((u) => u.username === username)
}

/** 生成简单 token（仅用于前端模拟） */
function generateToken(userId: number): string {
  return `mock_token_${userId}_${Date.now()}`
}

/** 构建登录成功响应 */
function buildLoginResponse(user: User & { password: string }): {
  code: number
  msg: string
  data: LoginResponse
} {
  const { password: _pwd, ...userInfo } = user
  return {
    code: 200,
    msg: '登录成功',
    data: {
      token: generateToken(user.id),
      user: userInfo,
    },
  }
}

/** 拦截 uni.request，处理登录接口 */
export function mockUser() {
  const originalRequest = uni.request

  // @ts-ignore — 运行时劫持 uni.request
  uni.request = function (options: any) {
    const url = options.url || ''

    // 登录接口拦截（匹配 /api/user/login、/api/auth/login 等）
    if (
      url.includes('/user/login') ||
      url.includes('/auth/login') ||
      url.includes('/seller/login') ||
      url.includes('/admin/login')
    ) {
      const body = options.data || {}
      const username = body.username
      const password = body.password
      const requestedRole = body.role as string | undefined

      const user = findUser(username)
      if (!user || user.password !== password) {
        return options.success?.({
          statusCode: 200,
          data: { code: 401, msg: '用户名或密码错误', data: null },
        })
      }

      // 三端统一登录：根据请求的角色参数覆盖返回角色
      const loginRole = (requestedRole && ['user', 'seller', 'admin'].includes(requestedRole))
        ? requestedRole as UserRole
        : user.role

      const loginUser = loginRole !== user.role
        ? { ...user, role: loginRole }
        : user

      console.log(`[Mock] 用户登录: ${loginUser.nickname} (${loginUser.role})`)
      return options.success?.({
        statusCode: 200,
        data: buildLoginResponse(loginUser),
      })
    }

    // 注册接口
    if (url.includes('/user/register')) {
      const body = options.data || {}
      const { username, password, nickname } = body

      if (!username || !password) {
        return options.success?.({
          statusCode: 200,
          data: { code: 400, msg: '用户名和密码不能为空', data: null },
        })
      }

      if (findUser(username)) {
        return options.success?.({
          statusCode: 200,
          data: { code: 400, msg: '用户名已存在', data: null },
        })
      }

      const newUser: User & { password: string } = {
        id: mockUsers.length + 1,
        username,
        password,
        nickname: nickname || username,
        phone: '',
        role: 'user',
        avatar: '/static/images/avatar-default.png',
        createTime: new Date().toISOString().replace('T', ' ').slice(0, 19),
      }
      mockUsers.push(newUser)

      console.log(`[Mock] 用户注册: ${newUser.nickname}`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: '注册成功', data: null },
      })
    }

    // 用户信息接口（GET /user/profile、/user/info、/user/current）
    const isGetProfile = url.includes('/user/info') || url.includes('/user/current') ||
      (url.includes('/user/profile') && (options.method || 'GET').toUpperCase() !== 'POST')
    if (isGetProfile) {
      // 从 header 中取 token 提取 userId
      const token = options.header?.Authorization || options.header?.authorization || ''
      const match = token.match(/mock_token_(\d+)/)
      if (match) {
        const user = mockUsers.find((u) => u.id === Number(match[1]))
        if (user) {
          const { password: _pwd, ...userInfo } = user
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: userInfo },
          })
        }
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 401, msg: '未登录', data: null },
      })
    }

    // 用户资料更新接口（POST /user/profile）
    if (url.includes('/user/profile') && (options.method || 'GET').toUpperCase() === 'POST') {
      const token = options.header?.Authorization || options.header?.authorization || ''
      const match = token.match(/mock_token_(\d+)/)
      if (match) {
        const user = mockUsers.find((u) => u.id === Number(match[1]))
        if (user) {
          const body = options.data || {}
          if (body.nickname !== undefined) user.nickname = body.nickname
          if (body.phone !== undefined) user.phone = body.phone
          if (body.avatar !== undefined) user.avatar = body.avatar
          const { password: _pwd, ...userInfo } = user
          console.log(`[Mock] 更新用户资料: ${user.nickname}`)
          return options.success?.({
            statusCode: 200,
            data: { code: 200, msg: 'ok', data: userInfo },
          })
        }
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 401, msg: '未登录', data: null },
      })
    }

    // 非 mock 路由，透传原始请求
    return originalRequest.call(uni, options) as any
  }
}
