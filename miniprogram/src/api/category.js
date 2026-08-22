import { get } from './request'

// 分类树（与 Web 前端 src/api/category.ts 一致）
export const getCategoryTree = () => get('/category/tree')
