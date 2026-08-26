/** 财务概览 */
export interface FinanceOverview {
  todaySales: number
  weekSales: number
  monthSales: number
  todayOrders: number
  validOrders: number
  avgOrderAmount: number
}

/** 销售趋势 */
export interface FinanceTrendItem {
  date: string
  amount: number
}

/** 热销商品排行 */
export interface TopProduct {
  productId: number
  productName: string
  quantity: number
  amount: number
}

/** 财务订单明细 */
export interface FinanceOrderItem {
  orderId: number
  orderNo: string
  status: string
  payAmount: number
  createTime: string
  items: any[]
}
