<template>
  <div class="order-list-page">
    <div class="container">
      <h2 class="page-title">我的订单</h2>

      <div class="order-tabs">
        <span
          v-for="tab in tabs"
          :key="tab.value"
          :class="['order-tab', { active: activeTab === tab.value }]"
          @click="activeTab = tab.value"
        >
          {{ tab.label }}
        </span>
      </div>

      <div class="order-list" v-if="filteredOrders.length">
        <div v-for="order in filteredOrders" :key="order.id" class="order-card">
          <div class="order-header">
            <span class="order-no">订单号：{{ order.orderNo }}</span>
            <span :class="['order-status', order.status]">{{ statusMap[order.status] || order.status }}</span>
          </div>
          <div class="order-items">
            <div v-for="item in parsedItems(order)" :key="item.skuId" class="order-item">
              <img :src="item.image" :alt="item.productName" class="order-item-img" />
              <div class="order-item-info">
                <p class="order-item-name">{{ item.productName }}</p>
                <span class="order-item-spec">{{ item.spec }}</span>
              </div>
              <span class="order-item-price">¥{{ item.price }}</span>
              <span class="order-item-qty">×{{ item.quantity }}</span>
            </div>
          </div>
          <div class="order-footer">
            <div class="order-total">
              <span>共 {{ totalCount(order) }} 件 &nbsp;</span>
              <span>合计：</span>
              <span class="price">¥{{ order.payAmount }}</span>
            </div>
            <div class="order-actions">
              <el-button v-if="order.status === 'pending_payment'" type="danger" round @click="goPay(order)">
                去支付
              </el-button>
              <el-button v-if="order.status === 'pending_receipt'" type="warning" round @click="confirmReceive(order)">
                确认收货
              </el-button>
              <el-button round @click="viewDetail(order.id)">查看详情</el-button>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty-orders">
        <el-icon :size="48" color="#ddd"><List /></el-icon>
        <p>暂无订单</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getOrderList } from '@/api/order'
import { ElMessage } from 'element-plus'

const router = useRouter()
const orders = ref<any[]>([])
const activeTab = ref('all')

const tabs = [
  { label: '全部', value: 'all' },
  { label: '待支付', value: 'pending_payment' },
  { label: '待发货', value: 'pending_ship' },
  { label: '待收货', value: 'pending_receipt' },
  { label: '已完成', value: 'completed' },
]

const statusMap: Record<string, string> = {
  pending_payment: '待支付',
  pending_ship: '待发货',
  pending_receipt: '待收货',
  completed: '已完成',
  cancelled: '已取消',
}

const filteredOrders = computed(() => {
  if (activeTab.value === 'all') return orders.value
  return orders.value.filter(o => o.status === activeTab.value)
})

function parsedItems(order: any) {
  if (!order.items) return []
  return typeof order.items === 'string' ? JSON.parse(order.items) : order.items
}

function totalCount(order: any) {
  return parsedItems(order).reduce((s: number, i: any) => s + i.quantity, 0)
}

function goPay(order: any) {
  ElMessage.success(`模拟支付成功：订单 ${order.orderNo}`)
}

function confirmReceive(order: any) {
  order.status = 'completed'
  ElMessage.success('已确认收货')
}

function viewDetail(id: number) {
  router.push(`/order/${id}`)
}

onMounted(async () => {
  const res = await getOrderList()
  if (res.code === 200) {
    orders.value = res.data || []
  }
})
</script>

<style scoped lang="scss">
.order-list-page {
  padding: 20px 0;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 20px;
}

.order-tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 20px;
  background: white;
  border-radius: 8px;
  padding: 4px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
}

.order-tab {
  padding: 8px 20px;
  font-size: 0.9rem;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.2s;

  &:hover { color: var(--color-price); }
  &.active { background: var(--color-price); color: white; }
}

.order-card {
  background: white;
  border-radius: 12px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  border-bottom: 1px solid var(--color-border);
}

.order-no {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.order-status {
  font-weight: 600;
  font-size: 0.9rem;

  &.pending_payment { color: var(--color-warning); }
  &.pending_ship { color: var(--el-color-primary); }
  &.pending_receipt { color: var(--color-price); }
  &.completed { color: var(--color-success); }
}

.order-items {
  padding: 12px 20px;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
}

.order-item-img {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
}

.order-item-info {
  flex: 1;
}

.order-item-name {
  font-size: 0.9rem;
  font-weight: 500;
}

.order-item-spec {
  font-size: 0.8rem;
  color: var(--color-text-light);
}

.order-item-price {
  color: var(--color-text-secondary);
  min-width: 60px;
  text-align: right;
}

.order-item-qty {
  color: var(--color-text-light);
  min-width: 40px;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  border-top: 1px solid var(--color-border);
}

.order-total {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.order-actions {
  display: flex;
  gap: 8px;
}

.empty-orders {
  text-align: center;
  padding: 80px 0;
  color: #999;

  p { margin-top: 12px; }
}
</style>
