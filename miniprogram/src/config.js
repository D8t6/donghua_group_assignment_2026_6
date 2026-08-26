/**
 * 全局配置
 *
 * 后端 API 与图片资源地址统一在此维护。
 * 开发时后端（8080）与前端 Vite（5173）需同时启动：
 * - 后端 8080 提供业务 API
 * - 前端 5173 目前托管商品图片（data 里的图片路径 /images/... 由前端 public 目录提供）
 *
 * 真机调试时，把 localhost 换成电脑的局域网 IP，例如 http://192.168.1.100:8080
 */
export const BASE_URL = 'http://localhost:8080/api'
export const IMAGE_BASE = 'http://localhost:5173'

/**
 * 图片路径兜底：相对路径补全为完整 URL。
 * 已是 http 开头则原样返回。
 */
export function resolveImage(path) {
  if (!path) return ''
  if (path.startsWith('http')) return path
  return IMAGE_BASE + path
}
