<template>
  <view class="admin-page">
    <!-- 导航栏（透明背景覆盖在渐变之上） -->
    <view class="navbar-wrapper">
      <MyNavBar title="管理后台" :showBack="true" />
    </view>

    <!-- 渐变头部 -->
    <view class="admin-header">
      <view class="admin-avatar-row" v-if="adminStore.isLoggedIn">
        <view class="admin-avatar">
          <text class="avatar-text">{{ adminInitial }}</text>
        </view>
        <view class="admin-info">
          <text class="admin-name">{{ adminStore.userInfo?.nickname || adminStore.userInfo?.username || '管理员' }}</text>
          <text class="admin-role">系统管理员</text>
        </view>
      </view>
    </view>

    <!-- 数据统计卡片 -->
    <view class="stats-card">
      <view class="stats-grid">
        <view class="stat-item" v-for="(stat, idx) in statsList" :key="idx">
          <view class="stat-icon-wrap" :style="{ background: stat.bgColor }">
            <text class="stat-icon">{{ stat.icon }}</text>
          </view>
          <text class="stat-value">{{ stat.value }}</text>
          <text class="stat-label">{{ stat.label }}</text>
        </view>
      </view>
    </view>

    <!-- 快捷导航 -->
    <view class="nav-section">
      <view class="section-header">
        <text class="section-title">快捷操作</text>
      </view>
      <view class="nav-grid">
        <view
          class="nav-item"
          v-for="(item, idx) in navItems"
          :key="idx"
          @tap="goPage(item.url)"
        >
          <view class="nav-icon-wrap" :style="{ background: item.bgColor }">
            <text class="nav-icon">{{ item.icon }}</text>
          </view>
          <text class="nav-text">{{ item.label }}</text>
          <text class="nav-arrow">›</text>
        </view>
      </view>
    </view>

    <!-- 退出登录 -->
    <view class="logout-section">
      <view class="logout-btn" @tap="handleLogout">
        <text class="logout-text">退出登录</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAdminStore } from '@/stores/admin'
import { getDashboard } from '@/services/admin'
import MyNavBar from '@/components/base/MyNavBar.vue'

const adminStore = useAdminStore()

// 初始化存储中的管理员信息
adminStore.initFromStorage()

/** 管理员首字母 */
const adminInitial = computed(() => {
  const name = adminStore.userInfo?.nickname || adminStore.userInfo?.username || 'A'
  return name.charAt(0).toUpperCase()
})

/** 仪表盘原始数据 */
const dashboardData = ref({
  productCount: 0,
  userCount: 0,
  todayOrders: 0,
  todayRevenue: 0,
})

/** 统计卡片配置 */
const statsList = computed(() => [
  {
    icon: '📦',
    label: '商品数量',
    value: dashboardData.value.productCount,
    bgColor: 'rgba(225, 37, 27, 0.1)',
  },
  {
    icon: '👥',
    label: '用户数量',
    value: dashboardData.value.userCount,
    bgColor: 'rgba(255, 106, 0, 0.1)',
  },
  {
    icon: '📋',
    label: '今日订单',
    value: dashboardData.value.todayOrders,
    bgColor: 'rgba(0, 181, 120, 0.1)',
  },
  {
    icon: '💰',
    label: '今日收入',
    value: `¥${dashboardData.value.todayRevenue.toFixed(2)}`,
    bgColor: 'rgba(64, 158, 255, 0.1)',
  },
])

/** 快捷导航配置 */
const navItems = [
  {
    icon: '🛒',
    label: '商品管理',
    url: '/pagesE/admin/products',
    bgColor: 'linear-gradient(135deg, #E1251B, #FF6A00)',
  },
  {
    icon: '📝',
    label: '订单管理',
    url: '/pagesE/admin/orders',
    bgColor: 'linear-gradient(135deg, #409EFF, #36D1DC)',
  },
  {
    icon: '👤',
    label: '用户管理',
    url: '/pagesE/admin/users',
    bgColor: 'linear-gradient(135deg, #00B578, #36D1DC)',
  },
]

/** 加载仪表盘数据 */
async function loadDashboard() {
  try {
    const data = await getDashboard()
    dashboardData.value = data
  } catch (e) {
    console.error('获取仪表盘数据失败', e)
  }
}

/** 页面跳转 */
function goPage(url: string) {
  uni.navigateTo({ url })
}

/** 退出登录 */
function handleLogout() {
  uni.showModal({
    title: '提示',
    content: '确定退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        adminStore.logout()
      }
    },
  })
}

onMounted(() => {
  loadDashboard()
})
</script>

<style lang="scss" scoped>
.admin-page {
  min-height: 100vh;
  background: $bg-page;
}

/* ==================== 导航栏透明覆盖 ==================== */
.navbar-wrapper {
  :deep(.navbar) {
    background: transparent;
  }

  :deep(.back-icon) {
    color: $text-white;
  }

  :deep(.title-text) {
    color: $text-white;
  }
}

/* ==================== 渐变头部 ==================== */
.admin-header {
  background: $gradient-primary;
  padding: $spacing-base $spacing-md $spacing-lg;
  margin-top: -44rpx; /* 紧贴导航栏底部 */
}

.admin-avatar-row {
  display: flex;
  align-items: center;
}

.admin-avatar {
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
  border: 3rpx solid rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-text {
  font-size: $font-size-xl;
  font-weight: $font-weight-bold;
  color: $text-white;
}

.admin-info {
  margin-left: $spacing-md;
  display: flex;
  flex-direction: column;
}

.admin-name {
  font-size: $font-size-lg;
  font-weight: $font-weight-bold;
  color: $text-white;
}

.admin-role {
  font-size: $font-size-sm;
  color: rgba(255, 255, 255, 0.8);
  margin-top: $spacing-xs;
}

/* ==================== 数据统计卡片 ==================== */
.stats-card {
  background: $bg-card;
  margin: $spacing-md $spacing-md 0;
  border-radius: $radius-md;
  padding: $spacing-base $spacing-sm;
  box-shadow: $shadow-base;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-base 0;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-sm 0;
}

.stat-icon-wrap {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: $spacing-sm;
}

.stat-icon {
  font-size: $font-size-xl;
}

.stat-value {
  font-size: $font-size-xl;
  font-weight: $font-weight-heavy;
  color: $text-primary;
  margin-bottom: $spacing-xs;
}

.stat-label {
  font-size: $font-size-sm;
  color: $text-light;
}

/* ==================== 快捷导航 ==================== */
.nav-section {
  background: $bg-card;
  margin: $spacing-md $spacing-md 0;
  border-radius: $radius-md;
  box-shadow: $shadow-sm;
}

.section-header {
  padding: $spacing-base $spacing-base $spacing-sm;
}

.section-title {
  font-size: $font-size-md;
  font-weight: $font-weight-bold;
  color: $text-primary;
}

.nav-grid {
  padding: 0 $spacing-sm;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: $spacing-base $spacing-sm;
  border-bottom: 1rpx solid $border-color-light;

  &:last-child {
    border-bottom: none;
  }
}

.nav-icon-wrap {
  width: 72rpx;
  height: 72rpx;
  border-radius: $radius-base;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: $spacing-md;
  flex-shrink: 0;
}

.nav-icon {
  font-size: $font-size-xl;
}

.nav-text {
  flex: 1;
  font-size: $font-size-base;
  color: $text-primary;
  font-weight: $font-weight-medium;
}

.nav-arrow {
  font-size: $font-size-xl;
  color: $text-light;
}

/* ==================== 退出登录 ==================== */
.logout-section {
  padding: $spacing-xl $spacing-md $spacing-xl;
}

.logout-btn {
  height: 96rpx;
  background: $bg-card;
  border-radius: $radius-round;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: $shadow-sm;
}

.logout-text {
  font-size: $font-size-md;
  color: $brand-primary;
  font-weight: $font-weight-medium;
}
</style>
