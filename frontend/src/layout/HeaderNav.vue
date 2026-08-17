<template>
  <header class="header">
    <div class="header-top">
      <div class="container header-inner">
        <div class="header-left">
          <router-link to="/" class="logo">
            <span class="logo-icon">S</span>
            <span class="logo-text">Shopper</span>
          </router-link>
          <div class="search-box">
            <el-input
              v-model="searchKeyword"
              placeholder="搜一下好物…"
              size="large"
              clearable
              @keyup.enter="doSearch"
            >
              <template #append>
                <el-button @click="doSearch" class="search-btn">
                  <el-icon><Search /></el-icon>
                </el-button>
              </template>
            </el-input>
          </div>
        </div>
        <div class="header-right">
          <router-link to="/cart" class="header-action cart-action">
            <el-badge :value="cartStore.totalCount" :max="99" class="cart-badge">
              <el-icon size="22"><ShoppingCart /></el-icon>
            </el-badge>
            <span>购物车</span>
          </router-link>
          <template v-if="userStore.isLoggedIn">
            <router-link to="/user" class="header-action">
              <el-icon><User /></el-icon>
              <span>{{ userStore.user?.nickname }}</span>
            </router-link>
            <a class="header-action" @click.prevent="handleLogout">
              <span>退出</span>
            </a>
          </template>
          <template v-else>
            <router-link to="/auth/login" class="header-action">
              <span>登录</span>
            </router-link>
            <router-link to="/auth/register" class="header-action">
              <span>注册</span>
            </router-link>
          </template>
        </div>
      </div>
    </div>
    <nav class="header-nav">
      <div class="container nav-inner">
        <div class="nav-categories" @mouseenter="showCategories = true" @mouseleave="showCategories = false">
          <span class="nav-cat-trigger">
            <el-icon><List /></el-icon>
            全部分类
          </span>
          <transition name="fade">
            <div v-if="showCategories && categories.length" class="category-dropdown">
              <div v-for="cat in categories" :key="cat.id" class="cat-group">
                <router-link :to="`/products?categoryId=${cat.id}`" class="cat-parent">{{ cat.name }}</router-link>
                <div class="cat-children">
                  <router-link
                    v-for="child in cat.children"
                    :key="child.id"
                    :to="`/products?categoryId=${child.id}`"
                    class="cat-child"
                  >
                    {{ child.name }}
                  </router-link>
                </div>
              </div>
            </div>
          </transition>
        </div>
        <div class="nav-links">
          <router-link to="/" class="nav-link">首页</router-link>
          <router-link to="/products?categoryId=1" class="nav-link">手机数码</router-link>
          <router-link to="/products?categoryId=2" class="nav-link">家用电器</router-link>
          <router-link to="/products?categoryId=3" class="nav-link">服饰美妆</router-link>
          <router-link to="/products?categoryId=4" class="nav-link">食品生鲜</router-link>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { getCategoryTree } from '@/api/category'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()

const searchKeyword = ref('')
const categories = ref<any[]>([])
const showCategories = ref(false)

onMounted(async () => {
  const res = await getCategoryTree()
  if (res.code === 200) {
    categories.value = res.data
  }
  // 登录状态下加载购物车数据，确保角标正确显示
  if (userStore.isLoggedIn) {
    await cartStore.fetchCart()
  }
})

function doSearch() {
  if (searchKeyword.value.trim()) {
    router.push({ path: '/products', query: { keyword: searchKeyword.value.trim() } })
  }
}

function handleLogout() {
  userStore.logout()
  router.push('/')
}
</script>

<style scoped lang="scss">
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.header-top {
  background: white;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-border);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 40px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;

  .logo-icon {
    width: 36px;
    height: 36px;
    background: var(--color-promotion-gradient);
    color: white;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 1.3rem;
  }

  .logo-text {
    font-size: 1.4rem;
    font-weight: 900;
    background: var(--color-promotion-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.search-box {
  width: 500px;

  :deep(.el-input__wrapper) {
    border-radius: 20px 0 0 20px;
    box-shadow: 0 0 0 1px var(--color-price) !important;
  }

  :deep(.el-input-group__append) {
    border-radius: 0 20px 20px 0;
    padding: 0;
  }

  .search-btn {
    border-radius: 0 20px 20px 0;
    background: var(--color-price);
    color: white;
    border: none;
    padding: 0 20px;
    height: 40px;

    &:hover {
      background: var(--el-color-primary-dark-2);
    }
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-action {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  transition: color 0.2s;

  &:hover {
    color: var(--color-price);
  }
}

.cart-action {
  position: relative;
}

.header-nav {
  background: white;
  border-bottom: 1px solid var(--color-border);
}

.nav-inner {
  display: flex;
  align-items: center;
  height: 44px;
}

.nav-categories {
  position: relative;
  width: 200px;
  height: 100%;
  background: var(--color-price);
  color: white;
  cursor: pointer;
  border-radius: 0 0 4px 4px;
}

.nav-cat-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 100%;
  padding: 0 16px;
  font-weight: 500;
}

.category-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  width: 200px;
  background: white;
  box-shadow: 0 4px 16px rgba(0,0,0,0.12);
  border-radius: 0 0 8px 8px;
  padding: 12px 0;
  z-index: 100;
}

.cat-group {
  padding: 4px 16px;

  &:hover {
    background: #FFF0E6;
  }
}

.cat-parent {
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--color-text-primary) !important;
  display: block;
  margin-bottom: 4px;
}

.cat-children {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 8px;
}

.cat-child {
  font-size: 0.8rem;
  color: var(--color-text-secondary) !important;
  padding: 2px 8px;
  border-radius: 4px;

  &:hover {
    color: var(--color-price) !important;
    background: var(--el-color-primary-light-9);
  }
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: 20px;
}

.nav-link {
  padding: 0 16px;
  height: 44px;
  display: flex;
  align-items: center;
  font-size: 0.95rem;
  color: var(--color-text-primary);
  transition: color 0.2s;

  &:hover {
    color: var(--color-price);
  }
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
