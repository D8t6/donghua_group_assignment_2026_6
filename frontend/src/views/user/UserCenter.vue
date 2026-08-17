<template>
  <div class="user-center" v-if="user">
    <div class="container">
      <div class="user-header">
        <div class="user-avatar">
          <img :src="user.avatar || ''" :alt="user.nickname" />
        </div>
        <div class="user-info">
          <h2>{{ user.nickname }}</h2>
          <p class="user-meta">手机号：{{ user.phone }}</p>
          <p class="user-meta">会员等级：普通会员</p>
        </div>
        <div class="user-stats">
          <div class="stat-item">
            <span class="stat-num">0</span>
            <span class="stat-label">收藏</span>
          </div>
          <div class="stat-item">
            <span class="stat-num">{{ orders.length }}</span>
            <span class="stat-label">订单</span>
          </div>
          <div class="stat-item">
            <span class="stat-num">0</span>
            <span class="stat-label">优惠券</span>
          </div>
        </div>
      </div>

      <div class="user-grid">
        <div class="user-section">
          <h3>快捷入口</h3>
          <div class="quick-links">
            <router-link to="/orders" class="quick-link">
              <el-icon :size="24"><List /></el-icon>
              <span>我的订单</span>
            </router-link>
            <router-link to="/cart" class="quick-link">
              <el-icon :size="24"><ShoppingCart /></el-icon>
              <span>购物车</span>
            </router-link>
            <a href="javascript:;" class="quick-link">
              <el-icon :size="24"><Star /></el-icon>
              <span>我的收藏</span>
            </a>
            <a href="javascript:;" class="quick-link">
              <el-icon :size="24"><Ticket /></el-icon>
              <span>优惠券</span>
            </a>
          </div>
        </div>

        <div class="user-section">
          <h3>收货地址</h3>
          <div v-for="addr in addresses" :key="addr.id" class="address-card-mini">
            <p>
              <strong>{{ addr.name }}</strong>
              {{ addr.phone }}
              <span v-if="addr.isDefault" class="default-tag">默认</span>
            </p>
            <p class="addr-detail">{{ addr.province }}{{ addr.city }}{{ addr.district }}{{ addr.detail }}</p>
          </div>
          <div v-if="!addresses.length" class="no-data">暂无地址</div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="not-logged">
    <div class="container">
      <p>请先登录</p>
      <router-link to="/auth/login">
        <el-button type="danger" round>去登录</el-button>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { getOrderList } from '@/api/order'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()
const user = userStore.user

const orders = ref<any[]>([])
const addresses = ref<any[]>([])

onMounted(async () => {
  if (!user) return
  try {
    const res = await fetch('/data/addresses.json')
    const all = await res.json()
    addresses.value = all.filter((a: any) => a.userId === user.id)
  } catch (e) {}

  const orderRes = await getOrderList()
  if (orderRes.code === 200) orders.value = orderRes.data || []
})
</script>

<style scoped lang="scss">
.user-center {
  padding: 20px 0;
}

.user-header {
  display: flex;
  align-items: center;
  gap: 24px;
  background: white;
  border-radius: 16px;
  padding: 30px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.user-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid var(--color-price);

  img { width: 100%; height: 100%; object-fit: cover; }
}

.user-info {
  flex: 1;

  h2 { font-size: 1.4rem; font-weight: 700; margin-bottom: 4px; }
}

.user-meta {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  margin-top: 2px;
}

.user-stats {
  display: flex;
  gap: 30px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;

  .stat-num {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-price);
  }

  .stat-label {
    font-size: 0.8rem;
    color: var(--color-text-secondary);
  }
}

.user-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.user-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);

  h3 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 16px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--color-border);
  }
}

.quick-links {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.quick-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-radius: 8px;
  text-decoration: none;
  color: var(--color-text-primary);
  transition: background 0.2s;

  &:hover {
    background: var(--el-color-primary-light-9);
  }
}

.address-card-mini {
  padding: 8px 0;
  border-bottom: 1px solid var(--color-border);

  &:last-child { border-bottom: none; }

  strong { margin-right: 8px; }
}

.default-tag {
  font-size: 0.7rem;
  background: var(--color-price);
  color: white;
  padding: 1px 6px;
  border-radius: 4px;
  margin-left: 8px;
}

.addr-detail {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  margin-top: 4px;
}

.no-data {
  text-align: center;
  padding: 20px;
  color: #999;
}

.not-logged {
  text-align: center;
  padding: 80px 0;

  p { margin-bottom: 16px; color: #999; }
}
</style>
