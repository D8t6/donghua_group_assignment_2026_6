<template>
  <view class="admin-users-page">
    <!-- 导航栏 -->
    <MyNavBar title="用户管理" />

    <!-- 搜索 + 角色筛选 -->
    <view class="filter-section">
      <view class="search-row">
        <SearchBar v-model="keyword" placeholder="搜索用户昵称/手机" @search="handleSearch" />
      </view>
      <scroll-view scroll-x class="role-scroll">
        <view class="role-list">
          <view
            v-for="tab in roleTabs"
            :key="tab.value"
            class="role-tag"
            :class="{ active: currentRole === tab.value }"
            @tap="switchRole(tab.value)"
          >
            <text class="role-tag-text">{{ tab.label }}</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 用户列表 -->
    <scroll-view scroll-y class="user-scroll" @scrolltolower="loadMore">
      <!-- 加载中 -->
      <view v-if="loading && list.length === 0" class="state-box">
        <MyLoading text="加载用户中..." />
      </view>
      <!-- 空状态 -->
      <view v-else-if="!loading && list.length === 0" class="state-box">
        <MyEmpty text="暂无用户数据" />
      </view>
      <!-- 列表内容 -->
      <view v-else class="user-list">
        <view v-for="user in list" :key="user.id" class="user-card">
          <!-- 头像 -->
          <view class="card-avatar">
            <image
              class="avatar-img"
              :src="user.avatar || '/static/images/default-avatar.png'"
              mode="aspectFill"
            />
          </view>
          <!-- 用户信息 -->
          <view class="card-info">
            <view class="info-top">
              <text class="nickname ellipsis">{{ user.nickname || user.username }}</text>
              <view class="role-badge" :class="'role-' + user.role">
                <text class="role-badge-text">{{ roleMap[user.role] || user.role }}</text>
              </view>
            </view>
            <view class="info-mid">
              <text class="phone-text">{{ user.phone || '未绑定手机' }}</text>
            </view>
            <view class="info-bottom">
              <text class="time-text">注册时间: {{ formatTime(user.createTime) }}</text>
            </view>
          </view>
          <!-- 操作：角色切换 -->
          <view class="card-action" @tap="handleToggleRole(user)">
            <view class="toggle-btn">
              <text class="toggle-text">变更角色</text>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onPullDownRefresh } from '@dcloudio/uni-app'
import MyNavBar from '@/components/base/MyNavBar.vue'
import MyLoading from '@/components/base/MyLoading.vue'
import MyEmpty from '@/components/base/MyEmpty.vue'
import SearchBar from '@/components/base/SearchBar.vue'
import { getAdminUsers, updateUserStatus } from '@/services/admin'
import type { User, PageResult } from '@/types'

/** 搜索关键词 */
const keyword = ref('')
/** 当前选中的角色筛选 */
const currentRole = ref('')
/** 用户列表 */
const list = ref<User[]>([])
/** 加载状态 */
const loading = ref(false)
/** 当前页码 */
const page = ref(1)
/** 总页数 */
const totalPages = ref(1)

/** 角色筛选选项卡 */
const roleTabs = [
  { label: '全部', value: '' },
  { label: '顾客', value: 'user' },
  { label: '商家', value: 'seller' },
  { label: '管理员', value: 'admin' },
]

/** 角色中文映射 */
const roleMap: Record<string, string> = {
  user: '顾客',
  seller: '商家',
  admin: '管理员',
}

/** 页面挂载时加载数据 */
onMounted(() => {
  loadUsers()
})

// 下拉刷新：重置分页并重新加载用户列表
onPullDownRefresh(async () => {
  try {
    await loadUsers(true)
  } catch (e) {
    console.error('刷新失败', e)
  } finally {
    uni.stopPullDownRefresh()
  }
})

/**
 * 加载用户列表
 * @param reset 是否重置列表（切换筛选/搜索时）
 */
async function loadUsers(reset = false) {
  if (reset) {
    page.value = 1
    list.value = []
  }
  loading.value = true
  try {
    const params: Record<string, any> = {
      page: page.value,
      size: 10,
    }
    if (keyword.value) {
      params.keyword = keyword.value
    }
    if (currentRole.value) {
      params.role = currentRole.value
    }
    const res: PageResult<User> = await getAdminUsers(params as any)
    if (reset || page.value === 1) {
      list.value = res.list || []
    } else {
      list.value = [...list.value, ...(res.list || [])]
    }
    totalPages.value = res.totalPages || 1
  } catch (e) {
    console.error('获取用户列表失败', e)
  } finally {
    loading.value = false
  }
}

/** 触发搜索 */
function handleSearch() {
  loadUsers(true)
}

/** 切换角色筛选 */
function switchRole(role: string) {
  currentRole.value = role
  loadUsers(true)
}

/** 触底加载更多 */
function loadMore() {
  if (page.value < totalPages.value && !loading.value) {
    page.value++
    loadUsers()
  }
}

/**
 * 格式化时间字符串
 * @param time 原始时间字符串
 * @returns 格式化后的日期部分
 */
function formatTime(time?: string): string {
  if (!time) return '-'
  return time.substring(0, 10)
}

/**
 * 切换用户角色
 * @param user 用户实体
 */
async function handleToggleRole(user: User) {
  // 构建角色切换选项（排除当前角色）
  const roleOptions = roleTabs
    .filter((t) => t.value && t.value !== user.role)
    .map((t) => t.label)

  const modalRes = await new Promise<any>((resolve) => {
    uni.showActionSheet({
      itemList: roleOptions,
      success: resolve,
      fail: resolve,
    })
  })

  if (modalRes.errMsg !== 'showActionSheet:ok') return

  // 根据选择的索引映射到角色值
  const selectedLabel = roleOptions[modalRes.tapIndex]
  const selectedRole = roleTabs.find((t) => t.label === selectedLabel)?.value
  if (!selectedRole) return

  // 二次确认
  const confirmRes = await new Promise<any>((resolve) => {
    uni.showModal({
      title: '变更角色',
      content: `确定将用户「${user.nickname || user.username}」的角色变更为「${selectedLabel}」吗？`,
      confirmColor: '#E1251B',
      success: resolve,
    })
  })
  if (!confirmRes.confirm) return

  try {
    await updateUserStatus(user.id, selectedRole)
    uni.showToast({ title: '角色已变更', icon: 'success' })
    loadUsers(true)
  } catch (e) {
    console.error('变更角色失败', e)
    uni.showToast({ title: '变更失败', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.admin-users-page {
  min-height: 100vh;
  background: $bg-page;
}

/* ========== 筛选区 ========== */
.filter-section {
  background: $bg-card;
  padding-bottom: $spacing-sm;
}

.search-row {
  padding: $spacing-sm $spacing-md;
}

.role-scroll {
  white-space: nowrap;
  padding: 0 $spacing-md;
}

.role-list {
  display: inline-flex;
  gap: $spacing-sm;
  padding: $spacing-xs 0;
}

.role-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-xs $spacing-base;
  border-radius: $radius-round;
  background: $bg-page;
  transition: all 0.2s ease;

  &.active {
    background: $brand-primary;

    .role-tag-text {
      color: $text-white;
    }
  }
}

.role-tag-text {
  font-size: $font-size-sm;
  color: $text-secondary;
  white-space: nowrap;
}

/* ========== 用户列表 ========== */
.user-scroll {
  height: calc(100vh - 320rpx);
  padding: $spacing-sm;
}

.state-box {
  padding: 120rpx 0;
}

.user-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
}

/* ========== 用户卡片 ========== */
.user-card {
  display: flex;
  align-items: center;
  background: $bg-card;
  border-radius: $radius-base;
  padding: $spacing-base;
  box-shadow: $shadow-sm;
}

.card-avatar {
  flex-shrink: 0;
  margin-right: $spacing-base;
}

.avatar-img {
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  background: $bg-page;
  border: 3rpx solid $border-color;
}

.card-info {
  flex: 1;
  min-width: 0;
}

/* 顶部：昵称 + 角色标签 */
.info-top {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.nickname {
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $text-primary;
  max-width: 240rpx;
}

.role-badge {
  flex-shrink: 0;
  padding: 2rpx $spacing-xs;
  border-radius: $radius-xs;

  &.role-user {
    background: rgba(#1890FF, 0.1);
    .role-badge-text { color: #1890FF; }
  }

  &.role-seller {
    background: rgba($color-warning, 0.1);
    .role-badge-text { color: $color-warning; }
  }

  &.role-admin {
    background: rgba($brand-primary, 0.1);
    .role-badge-text { color: $brand-primary; }
  }
}

.role-badge-text {
  font-size: $font-size-xs;
  font-weight: $font-weight-bold;
}

/* 中部：手机号 */
.info-mid {
  margin-top: $spacing-xs;
}

.phone-text {
  font-size: $font-size-sm;
  color: $text-secondary;
}

/* 底部：注册时间 */
.info-bottom {
  margin-top: 4rpx;
}

.time-text {
  font-size: $font-size-xs;
  color: $text-light;
}

/* 操作按钮 */
.card-action {
  flex-shrink: 0;
  margin-left: $spacing-sm;
}

.toggle-btn {
  padding: $spacing-xs $spacing-base;
  border-radius: $radius-sm;
  background: rgba($brand-primary, 0.08);
}

.toggle-text {
  font-size: $font-size-sm;
  color: $brand-primary;
  font-weight: $font-weight-medium;
  white-space: nowrap;
}
</style>
