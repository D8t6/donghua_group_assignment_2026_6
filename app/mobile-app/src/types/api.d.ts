/** 统一响应体 */
export interface Result<T = any> {
  code: number
  msg: string
  data: T
  timestamp?: number
}

/** 分页结果 */
export interface PageResult<T = any> {
  list: T[]
  total: number
  pageNum: number
  pageSize: number
  totalPages: number
}
