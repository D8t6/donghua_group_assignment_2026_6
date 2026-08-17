<template>
  <div class="seller-login-page">
    <div class="seller-login-card">
      <div class="seller-login-logo">
        <span class="logo-icon">S</span>
        <span class="logo-text">Shopper 商家中心</span>
      </div>
      <p class="seller-login-desc">商家登录 · 管理你的店铺</p>

      <el-form :model="form" class="seller-login-form" @submit.prevent="handleLogin">
        <el-form-item>
          <el-input v-model="form.username" placeholder="用户名" size="large" :prefix-icon="User" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="form.password" type="password" placeholder="密码" size="large" :prefix-icon="Lock" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="danger" size="large" class="login-btn" :loading="loading" native-type="submit">
            登录
          </el-button>
        </el-form-item>
      </el-form>

      <div class="seller-login-test">
        <p>测试账号：</p>
        <p>商家 seller01 / seller123</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSellerStore } from '@/stores/seller'
import { sellerLogin } from '@/api/seller'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'

const router = useRouter()
const store = useSellerStore()
const form = ref({ username: 'seller01', password: 'seller123' })
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  try {
    const res = await sellerLogin(form.value)
    if (res.code === 200) {
      const user = res.data.user
      store.setAuth(user, res.data.token)
      ElMessage.success('登录成功')
      router.push('/seller/dashboard')
    } else {
      ElMessage.error(res.msg || '登录失败')
    }
  } catch (_) {
    ElMessage.error('登录失败，请稍后重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.seller-login-page {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%);
}

.seller-login-card {
  width: 400px;
  background: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  text-align: center;
}

.seller-login-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 8px;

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
    font-size: 1.3rem;
    font-weight: 700;
  }
}

.seller-login-desc {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  margin-bottom: 30px;
}

.seller-login-form {
  .login-btn {
    width: 100%;
    height: 48px;
    border-radius: 24px;
    font-size: 1rem;
  }
}

.seller-login-test {
  margin-top: 20px;
  padding: 12px;
  background: #f5f5f5;
  border-radius: 8px;
  font-size: 0.8rem;
  color: var(--color-text-secondary);

  p { margin: 2px 0; }
}
</style>