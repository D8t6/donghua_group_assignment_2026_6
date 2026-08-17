import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layout/MainLayout.vue'
import AdminLayout from '@/layout/AdminLayout.vue'
import SellerLayout from '@/views/seller/SellerLayout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        { path: '', name: 'Home', component: () => import('@/views/home/Home.vue') },
        { path: 'products', name: 'ProductList', component: () => import('@/views/product/ProductList.vue') },
        { path: 'product/:id(\\d+)', name: 'ProductDetail', component: () => import('@/views/product/ProductDetail.vue') },
        { path: 'cart', name: 'Cart', component: () => import('@/views/cart/Cart.vue') },
        { path: 'checkout', name: 'Checkout', component: () => import('@/views/checkout/Checkout.vue') },
        { path: 'orders', name: 'OrderList', component: () => import('@/views/order/OrderList.vue') },
        { path: 'order/:id(\\d+)', name: 'OrderDetail', component: () => import('@/views/order/OrderDetail.vue') },
        { path: 'user', name: 'UserCenter', component: () => import('@/views/user/UserCenter.vue') },
        { path: 'auth/login', name: 'Login', component: () => import('@/views/auth/Login.vue') },
        { path: 'auth/register', name: 'Register', component: () => import('@/views/auth/Register.vue') },
      ]
    },
    {
      path: '/admin',
      component: AdminLayout,
      children: [
        { path: '', redirect: '/admin/dashboard' },
        // 统一登录后独立管理员登录页废弃：访问 /admin/login 直接跳统一登录页
        { path: 'login', redirect: '/auth/login' },
        { path: 'dashboard', name: 'AdminDashboard', component: () => import('@/views/admin/Dashboard.vue') },
        { path: 'products', name: 'AdminProducts', component: () => import('@/views/admin/Products.vue') },
        { path: 'orders', name: 'AdminOrders', component: () => import('@/views/admin/Orders.vue') },
        { path: 'users', name: 'AdminUsers', component: () => import('@/views/admin/Users.vue') },
      ]
    },
    // 统一登录后独立商家登录页废弃：访问 /seller/login 直接跳统一登录页
    {
      path: '/seller/login',
      redirect: '/auth/login'
    },
    {
      path: '/seller',
      component: SellerLayout,
      children: [
        { path: '', redirect: '/seller/dashboard' },
        { path: 'dashboard', name: 'SellerDashboard', component: () => import('@/views/seller/Dashboard.vue') },
        { path: 'shop', name: 'SellerShop', component: () => import('@/views/seller/Shop.vue') },
        { path: 'products', name: 'SellerProducts', component: () => import('@/views/seller/Products.vue') },
        { path: 'orders', name: 'SellerOrders', component: () => import('@/views/seller/Orders.vue') },
        { path: 'promotions', name: 'SellerPromotions', component: () => import('@/views/seller/Promotions.vue') },
        { path: 'finance', name: 'SellerFinance', component: () => import('@/views/seller/Finance.vue') },
      ]
    }
  ]
})

// 路由守卫：按目标路径识别角色，未登录/无权限时跳转到对应登录页
router.beforeEach(async (to, _from, next) => {
  // 收集当前登录角色：优先取 user store，其次 adminUser / sellerUser 存储
  let role: string | null = null
  try {
    const { useUserStore } = await import('@/stores/user')
    const store = useUserStore()
    if (store.user) role = store.user.role || null
  } catch (_) {}
  if (!role) {
    try {
      const stored = localStorage.getItem('adminUser')
      if (stored) role = JSON.parse(stored).role || null
    } catch (_) {}
  }
  if (!role) {
    try {
      const stored = localStorage.getItem('sellerUser')
      if (stored) role = JSON.parse(stored).role || null
    } catch (_) {}
  }

  // 统一登录页（/auth/login）本身不被 admin* / seller* 前缀匹配，天然放行，
  // 因此无需再为独立登录页提供放行分支。

  // 管理员端：仅 admin 角色可访问，否则跳统一登录页
  if (to.path.startsWith('/admin')) {
    if (role === 'admin') return next()
    return next({ name: 'Login' })
  }

  // 商家端：仅 seller 角色可访问，否则跳统一登录页
  if (to.path.startsWith('/seller')) {
    if (role === 'seller') return next()
    return next({ name: 'Login' })
  }

  next()
})

export default router