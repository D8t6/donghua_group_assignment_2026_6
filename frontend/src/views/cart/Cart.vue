<template>
  <div class="cart-page">
    <div class="container">
      <h2 class="page-title">购物车</h2>

      <!-- 购物车列表 -->
      <div class="cart-content" v-if="items.length">
        <div class="cart-list">
          <div v-for="item in items" :key="item.id" class="cart-item">
            <el-checkbox :model-value="item.selected" @change="cartStore.toggleSelect(item.id)" />
            <router-link :to="`/product/${item.productId}`" class="cart-item-img">
              <img :src="item.image" :alt="item.productName" />
            </router-link>
            <div class="cart-item-info">
              <router-link :to="`/product/${item.productId}`" class="cart-item-name">{{ item.productName }}</router-link>
              <span class="cart-item-spec">{{ item.spec }}</span>
            </div>
            <div class="cart-item-price">
              <span class="price">¥{{ item.price }}</span>
            </div>
            <div class="cart-item-qty">
              <el-input-number v-model="item.quantity" :min="1" :max="99" size="small" @change="onQuantityChange(item)" />
            </div>
            <div class="cart-item-total">
              <span class="price">¥{{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
            <div class="cart-item-action">
              <el-button type="danger" link @click="removeItem(item.id)">删除</el-button>
            </div>
          </div>
        </div>

        <!-- 底部结算栏 -->
        <div class="cart-footer">
          <div class="cart-footer-left">
            <el-checkbox v-model="allSelected" />
            <span>全选</span>
            <span class="cart-summary">
              已选 <strong>{{ selectedCount }}</strong> 件
            </span>
          </div>
          <div class="cart-footer-right">
            <div class="cart-total">
              <span>合计：</span>
              <span class="price total-price">¥{{ totalAmount }}</span>
            </div>
            <el-button type="danger" size="large" class="checkout-btn" @click="goCheckout">
              去结算
            </el-button>
          </div>
        </div>
      </div>

      <!-- 空购物车 -->
      <div v-else class="empty-cart">
        <el-icon :size="64" color="#ddd"><ShoppingCart /></el-icon>
        <p>购物车是空的</p>
        <router-link to="/">
          <el-button type="danger" round>去逛逛</el-button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()

const items = computed(() => cartStore.items)

const allSelected = computed({
  get: () => cartStore.items.length > 0 && cartStore.items.every(i => i.selected),
  set: (val) => { cartStore.toggleAll(val) }
})

const selectedCount = computed(() => cartStore.selectedCount)
const totalAmount = computed(() => cartStore.totalPrice.toFixed(2))

async function onQuantityChange(item: any) {
  await cartStore.updateQuantity(item.id, item.quantity)
}

async function removeItem(id: number) {
  await cartStore.removeItem(id)
  ElMessage.success('已删除')
}

function goCheckout() {
  if (!cartStore.selectedItems.length) {
    ElMessage.warning('请选择商品')
    return
  }
  if (!userStore.isLoggedIn) {
    router.push('/auth/login')
    return
  }
  router.push('/checkout')
}

onMounted(async () => {
  if (userStore.isLoggedIn) {
    await cartStore.fetchCart()
  }
})
</script>

<style scoped lang="scss">
.cart-page {
  padding: 20px 0;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 20px;
}

.cart-list {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--color-border);

  &:last-child { border-bottom: none; }
}

.cart-item-img {
  width: 80px;
  height: 80px;
  flex-shrink: 0;
  border-radius: 8px;
  overflow: hidden;

  img { width: 100%; height: 100%; object-fit: cover; }
}

.cart-item-info {
  flex: 1;
  min-width: 0;
}

.cart-item-name {
  display: block;
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 4px;
}

.cart-item-spec {
  font-size: 0.8rem;
  color: var(--color-text-light);
}

.cart-item-price, .cart-item-total {
  min-width: 80px;
  text-align: right;
}

.cart-item-qty {
  width: 120px;
}

.cart-item-action {
  width: 60px;
  text-align: center;
}

.cart-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  border-radius: 12px;
  padding: 16px 20px;
  margin-top: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.cart-footer-left {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.9rem;
}

.cart-summary {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.cart-footer-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.cart-total {
  font-size: 0.9rem;

  .total-price {
    font-size: 1.5rem;
  }
}

.checkout-btn {
  height: 48px;
  padding: 0 40px;
  border-radius: 24px;
  font-size: 1rem;
}

.empty-cart {
  text-align: center;
  padding: 80px 0;

  p { margin: 16px 0; color: #999; font-size: 1rem; }
}
</style>
