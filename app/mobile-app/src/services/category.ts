import { http } from './request'
import type { Category } from '@/types'

export function getCategoryTree() {
  return http.get<Category[]>('/category/tree')
}
