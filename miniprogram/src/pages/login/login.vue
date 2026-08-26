<template>
  <view class="login-page">
    <view class="brand">
      <view class="logo">🛒</view>
      <text class="title">商城小程序</text>
      <text class="sub">顾客端登录</text>
    </view>

    <view class="form card">
      <view class="field">
        <text class="label">账号</text>
        <input class="input" v-model="username" placeholder="请输入用户名" />
      </view>
      <view class="field">
        <text class="label">密码</text>
        <input class="input" v-model="password" password placeholder="请输入密码" />
      </view>
      <button class="btn" :disabled="loading" @click="doLogin">{{ loading ? '登录中...' : '登录' }}</button>
    </view>

    <text class="tip">测试账号：zhangsan / 123456</text>
  </view>
</template>

<script>
import { login } from '../../api/user'

export default {
  data() {
    return {
      username: '',
      password: '',
      loading: false
    }
  },
  methods: {
    async doLogin() {
      if (!this.username.trim() || !this.password) {
        uni.showToast({ title: '请输入账号和密码', icon: 'none' })
        return
      }
      this.loading = true
      try {
        // 后端返回 { token, user }，user 里不含密码（WRITE_ONLY）
        const data = await login({ username: this.username.trim(), password: this.password })
        // 合并 user 与 token 存入本地：request 层读 .token，个人中心读 .nickname/.username
        uni.setStorageSync('user', { ...data.user, token: data.token })
        uni.showToast({ title: '登录成功', icon: 'success' })
        setTimeout(() => {
          const pages = getCurrentPages()
          if (pages.length > 1) {
            uni.navigateBack()
          } else {
            uni.switchTab({ url: '/pages/index/index' })
          }
        }, 500)
      } catch (e) {
        // 错误提示已在 request 层处理
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style>
.login-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 0 40rpx;
  display: flex;
  flex-direction: column;
}
.brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120rpx 0 60rpx;
}
.logo {
  width: 140rpx;
  height: 140rpx;
  border-radius: 32rpx;
  background: linear-gradient(135deg, #e1251b, #ff6a00);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 70rpx;
}
.title {
  font-size: 40rpx;
  font-weight: 700;
  color: #333333;
  margin-top: 24rpx;
}
.sub {
  font-size: 26rpx;
  color: #999999;
  margin-top: 8rpx;
}
.form {
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 20rpx 32rpx;
}
.field {
  display: flex;
  align-items: center;
  padding: 28rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}
.label {
  width: 100rpx;
  font-size: 28rpx;
  color: #333333;
}
.input {
  flex: 1;
  font-size: 28rpx;
}
.btn {
  margin-top: 40rpx;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 44rpx;
  background-color: #e1251b;
  color: #ffffff;
  font-size: 30rpx;
}
.btn::after {
  border: none;
}
.btn[disabled] {
  background-color: #f0a09a;
  color: #ffffff;
}
.tip {
  text-align: center;
  color: #cccccc;
  font-size: 24rpx;
  margin-top: 40rpx;
}
</style>
