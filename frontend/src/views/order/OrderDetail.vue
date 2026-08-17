<template>
  <div class="order-detail-page">
    <div class="container" v-if="order">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span class="sep">></span>
        <router-link to="/orders">我的订单</router-link>
        <span class="sep">></span>
        <span>订单详情</span>
      </div>

      <!-- 订单状态 -->
      <div class="order-status-bar" :class="order.status">
        <div class="status-icon">
          <el-icon :size="40">
            <CircleCheck v-if="order.status === 'completed'" />
            <Clock v-else-if="order.status === 'pending_payment'" />
            <Van v-else-if="order.status === 'pending_ship'" />
            <Goods v-else-if="order.status === 'pending_receipt'" />
          </el-icon>
        </div>
        <div class="status-info">
          <h3>{{ statusMap[order.status] }}</h3>
          <p v-if="order.status === 'pending_payment'">等待您付款，请在24小时内完成支付</p>
          <p v-else-if="order.status === 'pending_ship'">商家正在准备发货</p>
          <p v-else-if="order.status === 'pending_receipt'">商品配送中，请耐心等待</p>
          <p v-else-if="order.status === 'completed'">感谢您的购买，欢迎再次光临</p>
        </div>
      </div>

      <!-- 订单信息 -->
      <div class="order-detail-section">
        <h3>收货信息</h3>
        <p><strong>{{ order.consignee }}</strong> {{ order.phone }}</p>
        <p>{{ order.address }}</p>
      </div>

      <div class="order-detail-section">
        <h3>商品信息</h3>
        <div v-for="item in items" :key="item.skuId" class="order-detail-item">
          <img :src="item.image" :alt="item.productName" class="detail-item-img" />
          <div class="detail-item-info">
            <p>{{ item.productName }}</p>
            <span class="detail-item-spec">{{ item.spec }}</span>
          </div>
          <span class="detail-item-price">¥{{ item.price }} × {{ item.quantity }}</span>
        </div>
      </div>

      <div class="order-detail-section">
        <h3>订单信息</h3>
        <div class="order-info-grid">
          <div><span>订单编号：</span>{{ order.orderNo }}</div>
          <div><span>下单时间：</span>{{ order.createTime }}</div>
          <div v-if="order.paymentTime"><span>付款时间：</span>{{ order.paymentTime }}</div>
          <div v-if="order.deliveryTime"><span>发货时间：</span>{{ order.deliveryTime }}</div>
          <div v-if="order.paymentMethod"><span>支付方式：</span>{{ order.paymentMethod === 'wechat' ? '微信支付' : '支付宝' }}</div>
        </div>
      </div>

      <div class="order-amount">
        <div class="amount-row">
          <span>商品总额</span>
          <span>¥{{ order.totalAmount }}</span>
        </div>
        <div class="amount-row" v-if="order.discountAmount">
          <span>优惠</span>
          <span class="price">-¥{{ order.discountAmount }}</span>
        </div>
        <div class="amount-row total">
          <span>实付金额</span>
          <span class="price">¥{{ order.payAmount }}</span>
        </div>
      </div>
    </div>

    <div v-else class="loading-section">
      <div class="container">
        <div class="skeleton" style="height:200px"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getOrderDetail } from '@/api/order'

const route = useRoute()

const order = ref<any>(null)
const items = ref<any[]>([])

const statusMap: Record<string, string> = {
  pending_payment: '待支付',
  pending_ship: '待发货',
  pending_receipt: '待收货',
  completed: '已完成',
}

onMounted(async () => {
  const id = parseInt(route.params.id as string)
  const res = await getOrderDetail(id)
  if (res.code === 200) {
    order.value = res.data
    if (order.value.items) {
      items.value = typeof order.value.items === 'string'
        ? JSON.parse(order.value.items)
        : order.value.items
    }
  }
})
</script>

<style scoped lang="scss">
.order-detail-page {
  padding: 20px 0;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  margin-bottom: 20px;

  a { color: var(--color-text-secondary); &:hover { color: var(--color-price); } }
  .sep { color: #ccc; }
}

.order-status-bar {
  display: flex;
  align-items: center;
  gap: 20px;
  background: white;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);

  .status-icon { color: var(--color-price); }

  h3 { font-size: 1.3rem; font-weight: 700; margin-bottom: 4px; }
  p { font-size: 0.9rem; color: var(--color-text-secondary); }

  &.completed .status-icon { color: var(--color-success); }
}

.order-detail-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);

  h3 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--color-border);
  }

  p {
    line-height: 1.8;
    color: var(--color-text-secondary);
    strong { color: var(--color-text-primary); margin-right: 8px; }
  }
}

.order-detail-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
}

.detail-item-img {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
}

.detail-item-info {
  flex: 1;

  p { font-weight: 500; color: var(--color-text-primary); }
}

.detail-item-spec {
  font-size: 0.8rem;
  color: var(--color-text-light);
}

.detail-item-price {
  color: var(--color-text-secondary);
  min-width: 120px;
  text-align: right;
}

.order-info-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;

  div {
    font-size: 0.9rem;
    color: var(--color-text-secondary);

    span { color: var(--color-text-light); }
  }
}

.order-amount {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.amount-row {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  font-size: 0.9rem;
  color: var(--color-text-secondary);

  &.total {
    border-top: 1px solid var(--color-border);
    margin-top: 8px;
    padding-top: 12px;
    font-size: 1rem;
    font-weight: 600;

    .price { font-size: 1.3rem; }
  }
}

.loading-section {
  padding: 40px;
}
</style>
