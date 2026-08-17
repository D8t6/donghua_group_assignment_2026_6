<template>
  <div class="admin-login-page">
    <div class="admin-login-card">
      <div class="admin-login-logo">
        <span class="logo-icon">S</span>
        <span class="logo-text">Shopper 管理后台</span>
      </div>
      <p class="admin-login-desc">管理员 / 商家入口</p>

      <el-form :model="form" class="admin-login-form" @submit.prevent="handleLogin">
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

      <div class="admin-login-test">
        <p>测试账号：</p>
        <p>管理员 admin / admin123</p>
        <p>商家 seller01 / seller123</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { adminLogin } from '@/api/admin'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()
const form = ref({ username: 'admin', password: 'admin123' })
const loading = ref(false)

async function handleLogin() {
  loading.value = true
  try {
    const res = await adminLogin(form.value)
    if (res.code === 200) {
      const user = res.data.user
      const token = res.data.token
      // 同步到 user store 以便路由守卫识别
      userStore.$patch({ user, token })
      ElMessage.success('登录成功')
      if (user.role === 'seller') {
        // 商家：写入商家端专用 storage，供 /seller/* 路径的请求携带 sellerToken
        localStorage.setItem('sellerUser', JSON.stringify(user))
        localStorage.setItem('sellerToken', token)
        router.push('/seller/dashboard')
      } else {
        // 管理员：写入管理员端 storage
        localStorage.setItem('adminUser', JSON.stringify(user))
        localStorage.setItem('adminToken', token)
        router.push('/admin/dashboard')
      }
    } else {
      ElMessage.error(res.msg || '登录失败')
    }
  } catch (e) {
    ElMessage.error('登录失败，请稍后重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.admin-login-page {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%);
}

.admin-login-card {
  width: 400px;
  background: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  text-align: center;
}

.admin-login-logo {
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

.admin-login-desc {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  margin-bottom: 30px;
}

.admin-login-form {
  .login-btn {
    width: 100%;
    height: 48px;
    border-radius: 24px;
    font-size: 1rem;
  }
}

.admin-login-test {
  margin-top: 20px;
  padding: 12px;
  background: #f5f5f5;
  border-radius: 8px;
  font-size: 0.8rem;
  color: var(--color-text-secondary);

  p { margin: 2px 0; }
}
</style>
