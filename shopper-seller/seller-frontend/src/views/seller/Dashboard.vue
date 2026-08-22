<template>
  <div class="seller-dashboard">
    <h2 class="admin-page-title">数据看板</h2>

    <!-- 统计卡片 -->
    <div class="stat-cards">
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
          <el-icon :size="28"><List /></el-icon>
        </div>
        <div class="stat-card-info">
          <span class="stat-card-value">{{ overview?.todayOrders ?? '-' }}</span>
          <span class="stat-card-label">今日订单</span>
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
          <el-icon :size="28"><Coin /></el-icon>
        </div>
        <div class="stat-card-info">
          <span class="stat-card-value">¥{{ fmt(overview?.avgOrderAmount) }}</span>
          <span class="stat-card-label">客单价</span>
        </div>
      </div>
    </div>

    <div class="dashboard-grid">
      <!-- 销售趋势 -->
      <div class="page-card">
        <h3 class="card-title">近 {{ trendDays }} 天销售趋势</h3>
        <el-table :data="trend" v-loading="loading" size="default" :header-cell-style="headerStyle">
          <el-table-column prop="date" label="日期" width="160" />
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
        <el-table :data="topProducts" v-loading="loading" size="default" :header-cell-style="headerStyle">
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
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getFinanceOverview, getFinanceTrend, getTopProducts } from '@/api/seller'

const loading = ref(false)
const overview = ref<any>(null)
const trend = ref<any[]>([])
const topProducts = ref<any[]>([])
const trendDays = 7

const headerStyle = { background: '#fafafa', color: '#333', fontWeight: 600 }

function fmt(v: any): string {
  if (v === null || v === undefined) return '-'
  return Number(v).toFixed(2)
}

async function load() {
  loading.value = true
  try {
    const [o, t, p] = await Promise.all([
      getFinanceOverview(),
      getFinanceTrend(trendDays),
      getTopProducts()
    ])
    overview.value = o.data
    trend.value = t.data || []
    topProducts.value = p.data || []
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<style scoped lang="scss">
.seller-dashboard {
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
  color: var(--color-text-primary);
}

.stat-card-label {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  .card-title {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 16px;
  }
}
</style>