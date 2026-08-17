<template>
  <div class="seller-page">
    <h2 class="admin-page-title">订单管理</h2>

    <!-- 状态筛选 -->
    <div class="page-card toolbar">
      <el-radio-group v-model="query.status" @change="query.page = 1; load()">
        <el-radio-button :value="''">全部</el-radio-button>
        <el-radio-button value="pending_ship">待发货</el-radio-button>
        <el-radio-button value="pending_receipt">待收货</el-radio-button>
        <el-radio-button value="completed">已完成</el-radio-button>
        <el-radio-button value="cancelled">已取消</el-radio-button>
      </el-radio-group>
    </div>

    <!-- 订单表格 -->
    <div class="page-card">
      <el-table :data="list" v-loading="loading" :header-cell-style="headerStyle">
        <el-table-column label="订单号" width="200">
          <template #default="{ row }">
            <span class="order-no">{{ row.orderNo }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品" min-width="260">
          <template #default="{ row }">
            <div v-for="item in row.items" :key="item.skuId" class="order-item">
              <span class="item-name">{{ item.productName }}</span>
              <span class="item-sku">{{ item.skuName }} ×{{ item.quantity }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="收货人" width="140">
          <template #default="{ row }">
            <div>{{ row.consignee }}</div>
            <div class="sub-text">{{ row.phone }}</div>
          </template>
        </el-table-column>
        <el-table-column label="实付金额" width="120">
          <template #default="{ row }">
            <span style="color: var(--color-primary); font-weight: 600">¥{{ (row.payAmount ?? 0).toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusTag(row.status)" size="small">{{ statusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="下单时间" width="170" />
        <el-table-column label="操作" width="160" fixed="right">
          <template #default="{ row }">
            <div class="table-actions">
              <el-button
                v-if="row.status === 'pending_ship'"
                link
                type="primary"
                size="small"
                @click="handleShip(row)"
              >发货</el-button>
              <el-button
                v-if="['pending_payment', 'pending_ship', 'pending_receipt'].includes(row.status)"
                link
                type="danger"
                size="small"
                @click="handleCancel(row)"
              >取消</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="query.page"
        :page-size="query.size"
        :total="total"
        layout="total, prev, pager, next"
        style="margin-top: 16px; justify-content: flex-end"
        @current-change="load"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getOrderList, shipOrder, cancelOrder } from '@/api/seller'

const loading = ref(false)
const list = ref<any[]>([])
const total = ref(0)
const query = reactive({ page: 1, size: 10, status: '' })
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

async function load() {
  loading.value = true
  try {
    const res = await getOrderList({
      page: query.page,
      size: query.size,
      status: query.status || undefined
    })
    list.value = res.data.list || []
    total.value = res.data.total || 0
  } finally {
    loading.value = false
  }
}

async function handleShip(row: any) {
  try {
    await ElMessageBox.confirm(`确认发货订单 ${row.orderNo}？`, '发货确认', { type: 'warning' })
  } catch (_) {
    return
  }
  await shipOrder(row.id)
  ElMessage.success('已发货')
  load()
}

async function handleCancel(row: any) {
  try {
    await ElMessageBox.confirm(`确定取消订单 ${row.orderNo} 吗？`, '取消确认', { type: 'warning' })
  } catch (_) {
    return
  }
  await cancelOrder(row.id)
  ElMessage.success('已取消')
  load()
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

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.order-no {
  font-family: Consolas, monospace;
}

.order-item {
  display: flex;
  flex-direction: column;
  margin-bottom: 4px;

  .item-name {
    font-weight: 500;
  }

  .item-sku {
    font-size: 0.8rem;
    color: var(--color-text-secondary);
  }
}

.sub-text {
  font-size: 0.8rem;
  color: var(--color-text-secondary);
}
</style>