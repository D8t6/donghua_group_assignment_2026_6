<template>
  <view class="register-page">
    <view class="header">
      <text class="title">用户注册</text>
      <text class="subtitle">创建您的账号</text>
    </view>

    <view class="register-form">
      <view class="input-group">
        <text class="input-icon">👤</text>
        <input class="input-field" v-model="formData.username" placeholder="请输入用户名" />
      </view>

      <view class="input-group">
        <text class="input-icon">🔒</text>
        <input class="input-field" v-model="formData.password" type="password" placeholder="请输入密码" />
      </view>

      <view class="input-group">
        <text class="input-icon">🔒</text>
        <input class="input-field" v-model="formData.confirmPassword" type="password" placeholder="请确认密码" />
      </view>

      <view class="register-btn" :class="{ disabled: !isFormValid }" @tap="handleRegister">
        <text class="btn-text">注 册</text>
      </view>

      <view class="login-link">
        <text class="link-text" @tap="goLogin">已有账号？</text>
        <text class="link-btn" @tap="goLogin">立即登录</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { register } from '@/services/user'

const formData = ref({
  username: '',
  password: '',
  confirmPassword: '',
})

const isFormValid = computed(() => {
  return (
    formData.value.username.trim() &&
    formData.value.password.trim() &&
    formData.value.confirmPassword.trim() &&
    formData.value.password === formData.value.confirmPassword
  )
})

async function handleRegister() {
  if (!isFormValid.value) return
  
  try {
    await register({
      username: formData.value.username,
      password: formData.value.password,
    })
    uni.showToast({ title: '注册成功', icon: 'success' })
    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  } catch (e) {
    uni.showToast({ title: '注册失败，请重试', icon: 'none' })
  }
}

function goLogin() {
  uni.navigateBack()
}
</script>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  background: #FFFFFF;
  padding: 80rpx 48rpx 0;
}

.header {
  margin-bottom: 64rpx;
}

.title {
  font-size: 48rpx;
  font-weight: 700;
  color: #222222;
  display: block;
  margin-bottom: 16rpx;
}

.subtitle {
  font-size: 28rpx;
  color: #999999;
}

.register-form {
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

.register-btn {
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

.login-link {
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
