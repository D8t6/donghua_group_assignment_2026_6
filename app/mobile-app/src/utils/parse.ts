/**
 * 安全解析 JSON
 */
export function parseJSON<T = any>(str: string | null | undefined, fallback: T): T {
  if (str === null || str === undefined) return fallback
  if (typeof str !== 'string') return str as any
  try {
    return JSON.parse(str) as T
  } catch {
    return fallback
  }
}

/**
 * 解析商品图片列表
 * images 可能是 JSON 字符串或数组
 */
export function parseProductImages(images: string | string[] | undefined): string[] {
  if (!images) return []
  if (Array.isArray(images)) return images
  if (typeof images === 'string') {
    try {
      const parsed = JSON.parse(images)
      return Array.isArray(parsed) ? parsed : [images]
    } catch {
      return [images]
    }
  }
  return []
}

/**
 * 解析商品标签列表
 * tags 可能是 JSON 字符串或数组
 */
export function parseProductTags(tags: string | string[] | undefined): string[] {
  if (!tags) return []
  if (Array.isArray(tags)) return tags
  if (typeof tags === 'string') {
    try {
      const parsed = JSON.parse(tags)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }
  return []
}

/**
 * 拼接完整图片 URL
 */
export function getImageUrl(url: string | undefined, baseUrl?: string): string {
  if (!url) return '/static/images/placeholder.png'
  if (url.startsWith('http')) return url
  if (baseUrl) return `${baseUrl}${url}`
  return url
}
