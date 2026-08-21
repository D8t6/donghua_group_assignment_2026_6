/** 商品实体 */
export interface Product {
  id: number
  name: string
  description?: string
  brand?: string
  categoryId?: number
  sellerId?: number
  mainImage?: string
  images?: string[]
  tags?: string[]
  sales?: number
  rating?: number
  isHot?: boolean
  isNew?: boolean
  isSeckill?: boolean
  status?: 0 | 1
  createTime?: string
  // @Transient 聚合字段
  price?: number
  originalPrice?: number
  minPrice?: number
  totalStock?: number
  skus?: ProductSku[]
}

/** 商品 SKU */
export interface ProductSku {
  id: number
  productId: number
  spec?: string
  price: number
  originalPrice?: number
  stock: number
  sold?: number
  image?: string
  skuCode?: string
}

/** 商品列表查询参数 */
export interface ProductListParams {
  categoryId?: number
  keyword?: string
  sort?: string
  page?: number
  size?: number
  status?: 0 | 1
}
