<template>
  <view class="login-page">
    <!-- Logo -->
    <view class="logo-section">
      <view class="logo">
        <text class="logo-text">🛒</text>
      </view>
      <text class="app-name">小滴课堂商城</text>
      <text class="app-slogan">正品特卖 限时抢购</text>
    </view>

    <!-- 角色选择 Tabs -->
    <view class="role-tabs">
      <view class="role-tab" :class="{ active: selectedRole === 'user' }" @tap="selectedRole = 'user'">
        <text class="role-icon">👤</text>
        <text class="role-text">普通用户</text>
      </view>
      <view class="role-tab" :class="{ active: selectedRole === 'seller' }" @tap="selectedRole = 'seller'">
        <text class="role-icon">🏪</text>
        <text class="role-text">商家</text>
      </view>
      <view class="role-tab" :class="{ active: selectedRole === 'admin' }" @tap="selectedRole = 'admin'">
        <text class="role-icon">⚙️</text>
        <text class="role-text">管理员</text>
      </view>
    </view>

    <!-- 登录表单 -->
    <view class="login-form">
      <!-- 用户名 -->
      <view class="input-group">
        <text class="input-icon">👤</text>
        <input class="input-field" v-model="formData.username" placeholder="请输入用户名" />
      </view>
      
      <!-- 密码 -->
      <view class="input-group">
        <text class="input-icon">🔒</text>
        <input class="input-field" v-model="formData.password" type="password" placeholder="请输入密码" />
      </view>

      <!-- 登录按钮 -->
      <view class="login-btn" :class="{ disabled: !isFormValid }" @tap="handleLogin">
        <text class="btn-text">{{ loading ? '登录中...' : '登 录' }}</text>
      </view>

      <!-- 注册入口 -->
      <view class="register-link">
        <text class="link-text" @tap="goRegister">还没有账号？</text>
        <text class="link-btn" @tap="goRegister">立即注册</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

const formData = ref({
  username: '',
  password: '',
})

const loading = ref(false)
/** 当前选择的登录角色 */
const selectedRole = ref<'user' | 'seller' | 'admin'>('user')

const isFormValid = computed(() => {
  return formData.value.username.trim() && formData.value.password.trim()
})

async function handleLogin() {
  if (!isFormValid.value || loading.value) return
  
  loading.value = true
  try {
    const user = await userStore.login(
      formData.value.username,
      formData.value.password,
      selectedRole.value,
    )
    uni.showToast({ title: '登录成功', icon: 'success' })
    
    setTimeout(() => {
      if (user.role === 'seller') {
        uni.reLaunch({ url: '/pagesD/seller/index' })
      } else if (user.role === 'admin') {
        uni.reLaunch({ url: '/pagesE/admin/index' })
      } else {
        uni.switchTab({ url: '/pages/home/home' })
      }
    }, 1000)
  } catch (e) {
    console.error('登录失败', e)
  } finally {
    loading.value = false
  }
}

function goRegister() {
  uni.navigateTo({ url: '/pages/register/register' })
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: #FFFFFF;
  padding: 120rpx 48rpx 0;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 80rpx;
}

.logo {
  width: 160rpx;
  height: 160rpx;
  border-radius: 32rpx;
  background: linear-gradient(135deg, #E1251B, #FF6A00);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24rpx;
}
.logo-text {
  font-size: 80rpx;
}

.app-name {
  font-size: 40rpx;
  font-weight: 700;
  color: #222222;
  margin-bottom: 12rpx;
}

.app-slogan {
  font-size: 26rpx;
  color: #999999;
}

.login-form {
  padding: 0 24rpx;
}

.input-group {
  display: flex;
  align-items: center;
  border-bottom: 1rpx solid #F0F0F0;
  padding: 32rpx 0;
  margin-bottom: 16rpx;
}

.input-icon {
  font-size: 36rpx;
  margin-right: 24rpx;
}

.input-field {
  flex: 1;
  font-size: 30rpx;
  color: #222222;
}

.login-btn {
  margin-top: 48rpx;
  height: 96rpx;
  background: linear-gradient(135deg, #E1251B, #FF6A00);
  border-radius: 999rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &.disabled {
    opacity: 0.6;
  }
}

.btn-text {
  font-size: 32rpx;
  color: #FFFFFF;
  font-weight: 600;
}

.role-tabs {
  display: flex;
  justify-content: center;
  gap: 24rpx;
  margin-bottom: 56rpx;
}

.role-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24rpx 36rpx;
  border-radius: 16rpx;
  background: #F7F8FA;
  border: 2rpx solid transparent;
  transition: all 0.2s;

  &.active {
    background: #FFF0ED;
    border-color: #E1251B;
  }
}

.role-icon {
  font-size: 48rpx;
  margin-bottom: 8rpx;
}

.role-text {
  font-size: 24rpx;
  color: #666666;

  .active & {
    color: #E1251B;
    font-weight: 600;
  }
}

.register-link {
  display: flex;
  justify-content: center;
  margin-top: 48rpx;
}

.link-text {
  font-size: 26rpx;
  color: #999999;
}

.link-btn {
  font-size: 26rpx;
  color: #E1251B;
  margin-left: 8rpx;
}
</style>
