/**
 * 商品 Mock 模块
 * 拦截所有 /api/product/* 接口：列表、热门、新品、秒杀、搜索、详情
 */
import type { Product, ProductSku, ProductListParams } from '@/types'

// ==================== 分类常量 ====================
const CAT_PHONE = 1
const CAT_COMPUTER = 2
const CAT_CLOTHING = 3
const CAT_SHOES = 4
const CAT_HOME = 5
const CAT_FOOD = 6
const CAT_BEAUTY = 7
const CAT_SPORTS = 8

/** 图片占位 */
const IMG = (id: number) => `https://picsum.photos/seed/prod${id}/200/200`

// ==================== SKU 数据 ====================
function makeSkus(productId: number, basePrice: number, baseStock: number, specs: string[]): ProductSku[] {
  return specs.map((spec, i) => ({
    id: productId * 100 + i + 1,
    productId,
    spec,
    price: basePrice + i * 200,
    originalPrice: basePrice + i * 200 + 300,
    stock: baseStock - i * 10,
    sold: Math.floor(Math.random() * 500) + 50,
    image: IMG(productId),
    skuCode: `SKU-${productId}-${String(i + 1).padStart(3, '0')}`,
  }))
}

// ==================== 商品数据 ====================
export const mockProducts: Product[] = [
  {
    id: 1001, name: 'iPhone 15 Pro Max 256GB', brand: 'Apple', categoryId: CAT_PHONE, sellerId: 3,
    mainImage: IMG(1001), images: [IMG(1001), IMG(1002)], tags: ['新品', '热卖'],
    sales: 12860, rating: 4.9, isHot: true, isNew: true, status: 1, price: 9999, originalPrice: 10999, totalStock: 200,
    description: '钛金属设计，A17 Pro 芯片，4800 万像素主摄',
    createTime: '2025-06-01 10:00:00',
  },
  {
    id: 1002, name: '华为 Mate 60 Pro 512GB', brand: '华为', categoryId: CAT_PHONE, sellerId: 3,
    mainImage: IMG(1002), images: [IMG(1002)], tags: ['热卖', '国产'],
    sales: 9520, rating: 4.8, isHot: true, status: 1, price: 7999, originalPrice: 8499, totalStock: 150,
    description: '麒麟 9000S 芯片，卫星通信功能',
    createTime: '2025-05-15 10:00:00',
  },
  {
    id: 1003, name: '小米 14 Ultra 16GB+512GB', brand: '小米', categoryId: CAT_PHONE, sellerId: 3,
    mainImage: IMG(1003), images: [IMG(1003)], tags: ['新品', '影像旗舰'],
    sales: 6340, rating: 4.7, isNew: true, status: 1, price: 5999, originalPrice: 6499, totalStock: 300,
    description: '徕卡光学镜头，骁龙 8 Gen3',
    createTime: '2025-07-01 10:00:00',
  },
  {
    id: 1004, name: 'OPPO Find X7 Ultra', brand: 'OPPO', categoryId: CAT_PHONE, sellerId: 3,
    mainImage: IMG(1004), images: [IMG(1004)], tags: ['影像'],
    sales: 3200, rating: 4.6, status: 1, price: 5299, originalPrice: 5999, totalStock: 180,
    description: '双潜望长焦，哈苏影像系统',
    createTime: '2025-04-20 10:00:00',
  },
  {
    id: 2001, name: 'MacBook Pro 14 英寸 M3 Pro', brand: 'Apple', categoryId: CAT_COMPUTER, sellerId: 3,
    mainImage: IMG(2001), images: [IMG(2001)], tags: ['办公', '高性能'],
    sales: 5600, rating: 4.9, isHot: true, status: 1, price: 16999, originalPrice: 17999, totalStock: 100,
    description: 'M3 Pro 芯片，18GB 内存，512GB 存储',
    createTime: '2025-03-10 10:00:00',
  },
  {
    id: 2002, name: '联想拯救者 Y9000P 2025', brand: '联想', categoryId: CAT_COMPUTER, sellerId: 3,
    mainImage: IMG(2002), images: [IMG(2002)], tags: ['游戏本', '热卖'],
    sales: 8900, rating: 4.7, isHot: true, status: 1, price: 8999, originalPrice: 9999, totalStock: 250,
    description: 'i9-14900HX，RTX 4070，16GB DDR5',
    createTime: '2025-04-05 10:00:00',
  },
  {
    id: 2003, name: '华为 MateBook X Pro 2025', brand: '华为', categoryId: CAT_COMPUTER, sellerId: 3,
    mainImage: IMG(2003), images: [IMG(2003)], tags: ['轻薄本', '办公'],
    sales: 4200, rating: 4.8, status: 1, price: 11999, originalPrice: 12999, totalStock: 120,
    description: '酷睿 Ultra 9，32GB，1TB，3.1K OLED 触控屏',
    createTime: '2025-05-20 10:00:00',
  },
  {
    id: 3001, name: '经典商务休闲夹克', brand: '优衣库', categoryId: CAT_CLOTHING, sellerId: 4,
    mainImage: IMG(3001), images: [IMG(3001), IMG(3002)], tags: ['新品', '春装'],
    sales: 2300, rating: 4.5, isNew: true, status: 1, price: 299, originalPrice: 499, totalStock: 500,
    description: '轻薄透气，商务休闲两相宜',
    createTime: '2025-07-10 10:00:00',
  },
  {
    id: 3002, name: '纯棉圆领T恤（3件装）', brand: '优衣库', categoryId: CAT_CLOTHING, sellerId: 4,
    mainImage: IMG(3002), images: [IMG(3002)], tags: ['基础款', '热卖'],
    sales: 15600, rating: 4.6, isHot: true, status: 1, price: 129, originalPrice: 199, totalStock: 2000,
    description: '100% 纯棉面料，亲肤舒适',
    createTime: '2025-02-01 10:00:00',
  },
  {
    id: 3003, name: '修身牛仔裤 深蓝色', brand: '海澜之家', categoryId: CAT_CLOTHING, sellerId: 4,
    mainImage: IMG(3003), images: [IMG(3003)], tags: ['经典款'],
    sales: 8700, rating: 4.4, status: 1, price: 199, originalPrice: 359, totalStock: 800,
    description: '弹力面料，修身不紧绷',
    createTime: '2025-03-15 10:00:00',
  },
  {
    id: 4001, name: 'Air Jordan 1 复古高帮运动鞋', brand: 'Nike', categoryId: CAT_SHOES, sellerId: 4,
    mainImage: IMG(4001), images: [IMG(4001)], tags: ['经典', '潮流'],
    sales: 7800, rating: 4.8, isHot: true, status: 1, price: 1299, originalPrice: 1599, totalStock: 300,
    description: '经典配色，皮质鞋面',
    createTime: '2025-01-20 10:00:00',
  },
  {
    id: 4002, name: 'Ultra Boost 跑步鞋', brand: 'Adidas', categoryId: CAT_SHOES, sellerId: 4,
    mainImage: IMG(4002), images: [IMG(4002)], tags: ['跑步', '运动'],
    sales: 5400, rating: 4.7, status: 1, price: 899, originalPrice: 1199, totalStock: 400,
    description: 'Boost 缓震科技，Primeknit 鞋面',
    createTime: '2025-03-01 10:00:00',
  },
  {
    id: 5001, name: '智能扫地机器人 S10 Pro', brand: '石头科技', categoryId: CAT_HOME, sellerId: 3,
    mainImage: IMG(5001), images: [IMG(5001)], tags: ['智能家居', '新品'],
    sales: 4100, rating: 4.6, isNew: true, status: 1, price: 3299, originalPrice: 3999, totalStock: 200,
    description: 'LDS 激光导航，自动集尘，5000Pa 大吸力',
    createTime: '2025-06-15 10:00:00',
  },
  {
    id: 5002, name: '北欧风实木餐桌（1.6m）', brand: '源氏木语', categoryId: CAT_HOME, sellerId: 3,
    mainImage: IMG(5002), images: [IMG(5002)], tags: ['实木', '北欧'],
    sales: 1200, rating: 4.5, status: 1, price: 2599, originalPrice: 3299, totalStock: 60,
    description: '北美白橡木，环保水性漆',
    createTime: '2025-04-10 10:00:00',
  },
  {
    id: 5003, name: '乳胶枕头（一对装）', brand: '邓禄普', categoryId: CAT_HOME, sellerId: 3,
    mainImage: IMG(5003), images: [IMG(5003)], tags: ['睡眠', '热卖'],
    sales: 9800, rating: 4.7, isHot: true, status: 1, price: 299, originalPrice: 499, totalStock: 1000,
    description: '天然乳胶，抗菌防螨',
    createTime: '2025-02-15 10:00:00',
  },
  {
    id: 6001, name: '三只松鼠坚果礼盒 1580g', brand: '三只松鼠', categoryId: CAT_FOOD, sellerId: 3,
    mainImage: IMG(6001), images: [IMG(6001)], tags: ['零食', '礼盒'],
    sales: 21000, rating: 4.5, isHot: true, status: 1, price: 99, originalPrice: 168, totalStock: 5000,
    description: '混合坚果，6 袋装，送礼佳选',
    createTime: '2025-01-05 10:00:00',
  },
  {
    id: 6002, name: '有机绿茶 250g 特级', brand: '卢正浩', categoryId: CAT_FOOD, sellerId: 3,
    mainImage: IMG(6002), images: [IMG(6002)], tags: ['茶叶', '有机'],
    sales: 3400, rating: 4.8, status: 1, price: 128, originalPrice: 198, totalStock: 600,
    description: '明前春茶，杭州产区',
    createTime: '2025-04-01 10:00:00',
  },
  {
    id: 7001, name: '兰蔻小黑瓶精华液 50ml', brand: '兰蔻', categoryId: CAT_BEAUTY, sellerId: 3,
    mainImage: IMG(7001), images: [IMG(7001)], tags: ['精华', '大牌'],
    sales: 11200, rating: 4.8, isHot: true, status: 1, price: 780, originalPrice: 950, totalStock: 350,
    description: '第二代小黑瓶，修护肌底',
    createTime: '2025-05-10 10:00:00',
  },
  {
    id: 7002, name: '迪奥烈艳蓝金唇膏 #999', brand: '迪奥', categoryId: CAT_BEAUTY, sellerId: 3,
    mainImage: IMG(7002), images: [IMG(7002)], tags: ['口红', '经典色号'],
    sales: 18500, rating: 4.9, isHot: true, isNew: true, status: 1, price: 350, originalPrice: 390, totalStock: 800,
    description: '正红经典色，丝绒质地',
    createTime: '2025-06-20 10:00:00',
  },
  {
    id: 8001, name: '智能运动手表 GT 5 Pro', brand: '华为', categoryId: CAT_SPORTS, sellerId: 3,
    mainImage: IMG(8001), images: [IMG(8001)], tags: ['智能手表', '运动'],
    sales: 7600, rating: 4.7, isHot: true, status: 1, price: 1488, originalPrice: 1788, totalStock: 400,
    description: '双频五星定位，100+ 运动模式',
    createTime: '2025-03-20 10:00:00',
  },
  {
    id: 8002, name: '专业瑜伽垫 6mm TPE', brand: '迪卡侬', categoryId: CAT_SPORTS, sellerId: 4,
    mainImage: IMG(8002), images: [IMG(8002)], tags: ['瑜伽', '环保'],
    sales: 6300, rating: 4.5, status: 1, price: 129, originalPrice: 199, totalStock: 1200,
    description: 'TPE 环保材质，双面防滑',
    createTime: '2025-04-15 10:00:00',
  },
]

// 为每个商品生成 SKU
mockProducts.forEach((p) => {
  const basePrice = p.price || 0
  const stock = p.totalStock || 100
  let specs: string[] = []
  if (p.categoryId === CAT_PHONE || p.categoryId === CAT_COMPUTER) {
    specs = ['标准版', '高配版', '顶配版']
  } else if (p.categoryId === CAT_CLOTHING || p.categoryId === CAT_SHOES) {
    specs = ['S', 'M', 'L', 'XL']
  } else {
    specs = ['默认规格']
  }
  // @ts-ignore — 注入 mock SKU
  p.skus = makeSkus(p.id, basePrice, stock, specs)
})

// ==================== 辅助函数 ====================

/** 从 URL 中提取商品路径部分（去掉 /api 前缀） */
function getProductPath(url: string): string {
  // URL 格式: /api/product/hot, /api/product/1001, /api/product/list 等
  const match = url.match(/\/api\/product(.*)/)
  return match ? match[1] : ''
}

/** 从 request data 中解析 query 参数（GET 请求时 data 可能是 query string 或对象） */
function parseParams(data: any): ProductListParams {
  if (!data) return {}
  if (typeof data === 'string') {
    // query string 格式: "keyword=xxx&categoryId=1"
    const params: any = {}
    data.split('&').forEach((pair: string) => {
      const [key, val] = pair.split('=')
      if (key) params[decodeURIComponent(key)] = val ? decodeURIComponent(val) : ''
    })
    return params
  }
  return data
}

// ==================== Mock 拦截 ====================
export function mockProduct() {
  const originalRequest = uni.request

  // @ts-ignore
  uni.request = function (options: any) {
    const url = options.url || ''

    // 仅拦截 /api/product/* 路径
    if (!url.includes('/api/product')) {
      return originalRequest.call(uni, options) as any
    }

    const productPath = getProductPath(url)
    const params = parseParams(options.data)

    // ---------- /api/product/list — 商品列表 ----------
    if (productPath === '/list' || productPath === '') {
      // 空路径 = /api/product，也当列表处理
      let filtered = [...mockProducts].filter((p) => p.status === 1)

      if (params.categoryId) {
        filtered = filtered.filter((p) => p.categoryId === Number(params.categoryId))
      }
      if (params.keyword) {
        const kw = params.keyword.toLowerCase()
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(kw) ||
            (p.brand && p.brand.toLowerCase().includes(kw)) ||
            (p.tags && p.tags.some((t) => t.toLowerCase().includes(kw))),
        )
      }
      // 排序逻辑：匹配 UI 发送的 sort 值（default/sales/price_asc/price_desc）
      if (params.sort === 'sales') {
        // 按销量降序
        filtered.sort((a, b) => (b.sales || 0) - (a.sales || 0))
      } else if (params.sort === 'price_asc') {
        // 按价格升序
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0))
      } else if (params.sort === 'price_desc') {
        // 按价格降序
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0))
      }
      // 'default' 或其他值不排序，保持原始顺序

      // 分页
      const pageNum = params.page || 1
      const pageSize = params.size || 10
      const start = (pageNum - 1) * pageSize
      const list = filtered.slice(start, start + pageSize)

      console.log(`[Mock] 商品列表: 路径=${productPath}, 第${pageNum}页, 共${filtered.length}条`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: list },
      })
    }

    // ---------- /api/product/hot — 热门商品 ----------
    if (productPath === '/hot') {
      const hot = mockProducts.filter((p) => p.isHot && p.status === 1)
      console.log(`[Mock] 热门商品: ${hot.length} 条`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: hot },
      })
    }

    // ---------- /api/product/new — 新品 ----------
    if (productPath === '/new') {
      const newItems = mockProducts.filter((p) => p.isNew && p.status === 1)
      console.log(`[Mock] 新品推荐: ${newItems.length} 条`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: newItems },
      })
    }

    // ---------- /api/product/seckill — 秒杀 ----------
    if (productPath === '/seckill') {
      const seckill = mockProducts.filter((p) => p.isSeckill && p.status === 1)
      console.log(`[Mock] 秒杀商品: ${seckill.length} 条`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: seckill },
      })
    }

    // ---------- /api/product/search — 搜索 ----------
    if (productPath === '/search') {
      const kw = (params.keyword || '').toLowerCase()
      const results = mockProducts.filter(
        (p) =>
          p.status === 1 &&
          (p.name.toLowerCase().includes(kw) ||
            (p.brand && p.brand.toLowerCase().includes(kw)) ||
            (p.tags && p.tags.some((t) => t.toLowerCase().includes(kw)))),
      )
      console.log(`[Mock] 搜索 "${params.keyword}": ${results.length} 条`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: results },
      })
    }

    // ---------- /api/product/{id} — 商品详情 ----------
    // 匹配 /api/product/1001 这种纯数字 ID 路径
    // 返回 { product, skus, reviews } 匹配 getProductDetail 期望
    const detailMatch = productPath.match(/^\/(\d+)$/)
    if (detailMatch) {
      const id = Number(detailMatch[1])
      const product = mockProducts.find((p) => p.id === id)
      if (product) {
        // @ts-ignore — mock SKU 数据已在初始化时注入
        const skus = product.skus || []
        console.log(`[Mock] 商品详情: ${product.name}, ${skus.length} 个 SKU`)
        return options.success?.({
          statusCode: 200,
          data: { code: 200, msg: 'ok', data: { product, skus, reviews: [] } },
        })
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 404, msg: '商品已下架', data: null },
      })
    }

    // ---------- /api/product/detail/{id} 或 /api/product/info/{id} ----------
    const altDetailMatch = productPath.match(/^\/(?:detail|info)\/(\d+)$/)
    if (altDetailMatch) {
      const id = Number(altDetailMatch[1])
      const product = mockProducts.find((p) => p.id === id)
      if (product) {
        // @ts-ignore
        const skus = product.skus || []
        return options.success?.({
          statusCode: 200,
          data: { code: 200, msg: 'ok', data: { product, skus, reviews: [] } },
        })
      }
      return options.success?.({
        statusCode: 200,
        data: { code: 404, msg: '商品已下架', data: null },
      })
    }

    // 未匹配的商品接口，透传
    console.log(`[Mock] 商品接口未拦截: ${url}`)
    return originalRequest.call(uni, options) as any
  }
}

// ==================== 优惠券 Mock ====================

/** 顾客端可用优惠券 mock 数据 */
const mockCoupons: any[] = [
  {
    id: 101, name: '新人专享满减券', type: 1, value: 30, minAmount: 100,
    sellerId: null, status: 1, startTime: '2025-01-01 00:00:00', endTime: '2026-12-31 23:59:59',
  },
  {
    id: 102, name: '数码品类折扣券', type: 2, value: 85, minAmount: 200,
    sellerId: null, status: 1, startTime: '2025-01-01 00:00:00', endTime: '2026-12-31 23:59:59',
  },
  {
    id: 103, name: '全品类满500减80', type: 1, value: 80, minAmount: 500,
    sellerId: null, status: 1, startTime: '2025-01-01 00:00:00', endTime: '2026-12-31 23:59:59',
  },
  {
    id: 104, name: '服饰专享满200减50', type: 1, value: 50, minAmount: 200,
    sellerId: 4, status: 1, startTime: '2025-01-01 00:00:00', endTime: '2026-12-31 23:59:59',
  },
]

/** 模拟已领取的优惠券 ID 列表 */
const claimedCouponIds: Set<number> = new Set()

/** 拦截促销/优惠券相关接口 */
export function mockPromotion() {
  const originalRequest = uni.request

  // @ts-ignore
  uni.request = function (options: any) {
    const url = options.url || ''

    // /api/promotion/coupons — 顾客端优惠券列表
    if (url.includes('/promotion/coupons') && !url.includes('/coupon/claim')) {
      console.log(`[Mock] 优惠券列表: ${mockCoupons.length} 张可用`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: mockCoupons },
      })
    }

    // /api/promotion/coupon/claim — 领取优惠券
    if (url.includes('/promotion/coupon/claim')) {
      const body = options.data || {}
      const couponId = body.couponId

      if (!couponId) {
        return options.success?.({
          statusCode: 200,
          data: { code: 400, msg: '缺少优惠券ID', data: null },
        })
      }

      if (claimedCouponIds.has(couponId)) {
        return options.success?.({
          statusCode: 200,
          data: { code: 400, msg: '已领取过该优惠券', data: null },
        })
      }

      claimedCouponIds.add(couponId)
      console.log(`[Mock] 领取优惠券: couponId=${couponId}`)
      return options.success?.({
        statusCode: 200,
        data: { code: 200, msg: 'ok', data: null },
      })
    }

    // 非 mock 路由，透传
    return originalRequest.call(uni, options) as any
  }
}
