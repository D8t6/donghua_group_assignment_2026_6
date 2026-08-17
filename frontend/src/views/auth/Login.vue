<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-header">
        <router-link to="/" class="auth-logo">
          <span class="logo-icon">S</span>
          <span class="logo-text">Shopper</span>
        </router-link>
        <h2>欢迎回来</h2>
        <p class="auth-subtitle">登录您的账户</p>
      </div>

      <el-form :model="form" class="auth-form" @submit.prevent="handleLogin">
        <el-form-item>
          <el-input v-model="form.username" placeholder="用户名" size="large" :prefix-icon="User" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="form.password" type="password" placeholder="密码" size="large" :prefix-icon="Lock" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="danger" size="large" class="auth-btn" :loading="loading" native-type="submit">
            登录
          </el-button>
        </el-form-item>
      </el-form>

      <div class="auth-footer">
        <span>还没有账户？</span>
        <router-link to="/auth/register" class="auth-link">立即注册</router-link>
      </div>

      <div class="auth-test">
        <p class="test-hint">测试账号：zhangsan / 123456</p>
        <p class="test-hint">管理员：admin / admin123</p>
        <p class="test-hint">商家：seller01 / seller123</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useSellerStore } from '@/stores/seller'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()
const sellerStore = useSellerStore()

const form = ref({ username: 'zhangsan', password: '123456' })
const loading = ref(false)

async function handleLogin() {
  if (!form.value.username || !form.value.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }
  loading.value = true
  try {
    const success = await userStore.login(form.value.username, form.value.password)
    if (success) {
      ElMessage.success('登录成功')
      if (userStore.isAdmin) {
        router.push('/admin/dashboard')
      } else if (userStore.isSeller) {
        // 商家：同步商家登录态（seller store + localStorage），直接进入商家后台
        sellerStore.setAuth(userStore.user, userStore.token)
        router.push('/seller/dashboard')
      } else {
        router.push('/')
      }
    } else {
      ElMessage.error('用户名或密码错误')
    }
  } catch (e) {
    ElMessage.error('登录失败，请稍后重试')
    console.error('[Login] error:', e)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f5f5 0%, #fff0e6 100%);
  padding: 20px;
}

.auth-card {
  width: 420px;
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.1);
}

.auth-header {
  text-align: center;
  margin-bottom: 30px;
}

.auth-logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  margin-bottom: 20px;

  .logo-icon {
    width: 40px;
    height: 40px;
    background: var(--color-promotion-gradient);
    color: white;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 1.5rem;
  }

  .logo-text {
    font-size: 1.5rem;
    font-weight: 900;
    background: var(--color-promotion-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

h2 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.auth-subtitle {
  color: var(--color-text-secondary);
  font-size: 0.9rem;
}

.auth-form {
  .auth-btn {
    width: 100%;
    height: 48px;
    border-radius: 24px;
    font-size: 1rem;
  }
}

.auth-footer {
  text-align: center;
  font-size: 0.9rem;
  color: var(--color-text-secondary);

  .auth-link {
    color: var(--color-price);
    margin-left: 4px;
  }
}

.auth-test {
  margin-top: 24px;
  padding: 16px;
  background: #FFF0E6;
  border-radius: 8px;
  text-align: center;
}

.test-hint {
  font-size: 0.8rem;
  color: var(--color-text-secondary);
  margin: 2px 0;
}
</style>
