<template>
  <div class="seller-layout">
    <el-container>
      <el-aside width="220px" class="seller-sidebar">
        <div class="seller-logo">
          <span class="logo-icon">S</span>
          <span class="logo-text">Shopper 商家中心</span>
        </div>
        <el-menu
          :default-active="route.path"
          router
          class="seller-menu"
          background-color="#2c2c2c"
          text-color="#ccc"
          active-text-color="#E1251B"
        >
          <el-menu-item index="/seller/dashboard">
            <el-icon><DataAnalysis /></el-icon>
            <span>数据看板</span>
          </el-menu-item>
          <el-menu-item index="/seller/shop">
            <el-icon><Shop /></el-icon>
            <span>店铺管理</span>
          </el-menu-item>
          <el-menu-item index="/seller/products">
            <el-icon><Goods /></el-icon>
            <span>商品管理</span>
          </el-menu-item>
          <el-menu-item index="/seller/orders">
            <el-icon><List /></el-icon>
            <span>订单管理</span>
          </el-menu-item>
          <el-menu-item index="/seller/promotions">
            <el-icon><Promotion /></el-icon>
            <span>营销活动</span>
          </el-menu-item>
          <el-menu-item index="/seller/finance">
            <el-icon><Coin /></el-icon>
            <span>财务数据</span>
          </el-menu-item>
        </el-menu>
        <div class="seller-logout">
          <el-button type="danger" plain size="small" @click="handleLogout">退出登录</el-button>
        </div>
      </el-aside>
      <el-container>
        <el-header class="seller-header">
          <span class="seller-title">商家管理系统</span>
          <div class="seller-user">
            <el-icon><User /></el-icon>
            <span>{{ sellerUser?.shopName || sellerUser?.nickname || '商家' }}</span>
          </div>
        </el-header>
        <el-main class="seller-main">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSellerStore } from '@/stores/seller'

const route = useRoute()
const router = useRouter()
const store = useSellerStore()
const sellerUser = ref<any>(null)

const stored = localStorage.getItem('sellerUser')
if (stored) {
  try { sellerUser.value = JSON.parse(stored) } catch (_) { /* 忽略 */ }
}

function handleLogout() {
  store.logout()
  // 退出统一回商城登录页，由登录页按用户名识别角色
  router.push('/auth/login')
}
</script>

<style scoped lang="scss">
.seller-layout {
  height: 100vh;

  .seller-sidebar {
    background: #2c2c2c;
    display: flex;
    flex-direction: column;
  }

  .seller-logo {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 20px;
    border-bottom: 1px solid #444;

    .logo-icon {
      width: 32px;
      height: 32px;
      background: var(--color-promotion-gradient);
      color: white;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
    }

    .logo-text {
      color: white;
      font-weight: 700;
      font-size: 1.05rem;
    }
  }

  .seller-menu {
    border-right: none;
    flex: 1;
  }

  .seller-logout {
    padding: 16px;
    text-align: center;
    border-top: 1px solid #444;
  }

  .seller-header {
    background: white;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);

    .seller-title {
      font-weight: 700;
      font-size: 1.1rem;
    }

    .seller-user {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--color-text-secondary);
    }
  }

  .seller-main {
    background: #f5f5f5;
    min-height: calc(100vh - 60px);
  }
}
</style>