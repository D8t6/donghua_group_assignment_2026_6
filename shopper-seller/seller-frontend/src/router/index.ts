import { createRouter, createWebHistory } from 'vue-router'
import SellerLayout from '@/layout/SellerLayout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/seller/login',
      name: 'SellerLogin',
      component: () => import('@/views/seller/Login.vue')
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
        { path: 'finance', name: 'SellerFinance', component: () => import('@/views/seller/Finance.vue') }
      ]
    },
    { path: '/', redirect: '/seller/dashboard' }
  ]
})

// 路由守卫：未登录跳登录页
router.beforeEach((to, _from, next) => {
  const stored = localStorage.getItem('sellerUser')
  let role: string | null = null
  if (stored) {
    try { role = JSON.parse(stored).role || null } catch (_) { /* 忽略 */ }
  }

  if (to.name === 'SellerLogin') {
    return next()
  }
  if (role !== 'seller') {
    return next({ name: 'SellerLogin' })
  }
  next()
})

export default router