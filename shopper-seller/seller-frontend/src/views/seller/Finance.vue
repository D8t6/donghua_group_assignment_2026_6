<template>
  <div class="seller-page">
    <h2 class="admin-page-title">财务数据</h2>

    <!-- 统计卡片 -->
    <div class="stat-cards" v-loading="loading">
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#FFF0E6;color:#E1251B">
          <el-icon :size="28"><Money /></el-icon>
        </div>
        <div class="stat-card-info">
          <span class="stat-card-value">¥{{ fmt(overview?.todaySales) }}</span>
          <span class="stat-card-label">今日销售额</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#FFF0E6;color:#FF6A00">
          <el-icon :size="28"><Calendar /></el-icon>
        </div>
        <div class="stat-card-info">
          <span class="stat-card-value">¥{{ fmt(overview?.weekSales) }}</span>
          <span class="stat-card-label">本周销售额</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#FFF0E6;color:#00B578">
          <el-icon :size="28"><TrendCharts /></el-icon>
        </div>
        <div class="stat-card-info">
          <span class="stat-card-value">¥{{ fmt(overview?.monthSales) }}</span>
          <span class="stat-card-label">本月销售额</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#FFF0E6;color:#2575FC">
          <el-icon :size="28"><List /></el-icon>
        </div>
        <div class="stat-card-info">
          <span class="stat-card-value">{{ overview?.validOrders ?? '-' }}</span>
          <span class="stat-card-label">有效订单数</span>
        </div>
      </div>
    </div>

    <!-- 销售趋势 -->
    <div class="page-card">
      <div class="card-head">
        <h3 class="card-title">销售趋势</h3>
        <el-radio-group v-model="trendDays" size="small" @change="loadTrend">
          <el-radio-button :value="7">近 7 天</el-radio-button>
          <el-radio-button :value="30">近 30 天</el-radio-button>
        </el-radio-group>
      </div>
      <el-table :data="trend" size="small" :header-cell-style="headerStyle">
        <el-table-column prop="date" label="日期" width="140" />
        <el-table-column label="销售额">
          <template #default="{ row }">
            <span style="color: var(--color-primary); font-weight: 600">¥{{ fmt(row.amount) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 商品销量排行 -->
    <div class="page-card">
      <h3 class="card-title">商品销量排行</h3>
      <el-table :data="topProducts" size="small" :header-cell-style="headerStyle">
        <el-table-column type="index" label="#" width="50" />
        <el-table-column prop="productName" label="商品" show-overflow-tooltip />
        <el-table-column prop="quantity" label="销量" width="90" />
        <el-table-column label="销售额" width="130">
          <template #default="{ row }">
            ¥{{ fmt(row.amount) }}
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 订单明细 -->
    <div class="page-card">
      <h3 class="card-title">订单明细</h3>
      <el-table :data="orderList" size="small" :header-cell-style="headerStyle">
        <el-table-column prop="orderNo" label="订单号" width="200" />
        <el-table-column label="商品" min-width="220">
          <template #default="{ row }">
            <div v-for="item in row.items" :key="item.skuId" class="order-item">
              <span>{{ item.productName }}</span>
              <span class="sub-text">×{{ item.quantity }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="实付金额" width="120">
          <template #default="{ row }">
            <span style="color: var(--color-primary); font-weight: 600">¥{{ fmt(row.payAmount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag size="small" :type="statusTag(row.status)">{{ statusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="下单时间" width="170" />
      </el-table>
      <el-pagination
        v-model:current-page="query.page"
        :page-size="query.size"
        :total="orderTotal"
        layout="total, prev, pager, next"
        style="margin-top: 16px; justify-content: flex-end"
        @current-change="loadOrders"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { getFinanceOverview, getFinanceTrend, getFinanceOrders, getTopProducts } from '@/api/seller'

const loading = ref(false)
const overview = ref<any>(null)
const trend = ref<any[]>([])
const trendDays = ref(7)
const topProducts = ref<any[]>([])
const orderList = ref<any[]>([])
const orderTotal = ref(0)
const query = reactive({ page: 1, size: 10 })
const headerStyle = { background: '#fafafa', color: '#333', fontWeight: 600 }

const STATUS_MAP: Record<string, { text: string; tag: string }> = {
  pending_payment: { text: '待支付', tag: 'warning' },
  pending_ship: { text: '待发货', tag: 'primary' },
  pending_receipt: { text: '待收货', tag: 'success' },
  completed: { text: '已完成', tag: 'info' },
  cancelled: { text: '已取消', tag: 'danger' }
}

function statusText(status: string): string {
  return STATUS_MAP[status]?.text || status
}

function statusTag(status: string): any {
  return STATUS_MAP[status]?.tag || 'info'
}

function fmt(v: any): string {
  if (v === null || v === undefined) return '-'
  return Number(v).toFixed(2)
}

async function loadOverview() {
  const res = await getFinanceOverview()
  overview.value = res.data
}

async function loadTrend() {
  const res = await getFinanceTrend(trendDays.value)
  trend.value = res.data || []
}

async function loadTop() {
  const res = await getTopProducts()
  topProducts.value = res.data || []
}

async function loadOrders() {
  const res = await getFinanceOrders({ page: query.page, size: query.size })
  orderList.value = res.data.list || []
  orderTotal.value = res.data.total || 0
}

async function load() {
  loading.value = true
  try {
    await Promise.all([loadOverview(), loadTrend(), loadTop(), loadOrders()])
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<style scoped lang="scss">
.seller-page {
  padding: 20px;
}

.admin-page-title {
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 24px;
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}

.stat-card-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-card-info {
  display: flex;
  flex-direction: column;
}

.stat-card-value {
  font-size: 1.4rem;
  font-weight: 700;
}

.stat-card-label {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.card-title {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 16px;
}

.order-item {
  .sub-text {
    color: var(--color-text-secondary);
    margin-left: 4px;
  }
}
</style>