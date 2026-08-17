<template>
  <div class="checkout-page">
    <div class="container">
      <h2 class="page-title">确认订单</h2>

      <!-- 收货地址 -->
      <section class="checkout-section">
        <div class="section-header">
          <h3>收货地址</h3>
        </div>
        <div class="address-list" v-if="addresses.length">
          <div
            v-for="addr in addresses"
            :key="addr.id"
            :class="['address-card', { active: selectedAddressId === addr.id }]"
            @click="selectedAddressId = addr.id"
          >
            <div class="address-top">
              <span class="address-name">{{ addr.name }}</span>
              <span class="address-phone">{{ addr.phone }}</span>
              <span v-if="addr.isDefault" class="default-tag">默认</span>
            </div>
            <p class="address-detail">{{ addr.province }}{{ addr.city }}{{ addr.district }}{{ addr.detail }}</p>
          </div>
        </div>
        <div v-else class="no-address">
          <p>暂无收货地址，请先在个人中心添加</p>
          <router-link to="/user">
            <el-button type="danger" plain size="small">去添加</el-button>
          </router-link>
        </div>
      </section>

      <!-- 商品清单 -->
      <section class="checkout-section">
        <div class="section-header">
          <h3>商品清单</h3>
        </div>
        <div class="checkout-items">
          <div v-for="item in cartItems" :key="item.id" class="checkout-item">
            <img :src="item.image" :alt="item.productName" class="checkout-item-img" />
            <div class="checkout-item-info">
              <p class="checkout-item-name">{{ item.productName }}</p>
              <span class="checkout-item-spec">{{ item.spec }}</span>
            </div>
            <span class="checkout-item-price">¥{{ item.price }}</span>
            <span class="checkout-item-qty">×{{ item.quantity }}</span>
            <span class="checkout-item-total">¥{{ (item.price * item.quantity).toFixed(2) }}</span>
          </div>
        </div>
      </section>

      <!-- 支付方式 -->
      <section class="checkout-section">
        <div class="section-header">
          <h3>支付方式</h3>
        </div>
        <div class="payment-methods">
          <div
            :class="['payment-method', { active: paymentMethod === 'wechat' }]"
            @click="paymentMethod = 'wechat'"
          >
            <el-icon color="#07C160" size="24"><ChatDotSquare /></el-icon>
            <span>微信支付</span>
          </div>
          <div
            :class="['payment-method', { active: paymentMethod === 'alipay' }]"
            @click="paymentMethod = 'alipay'"
          >
            <el-icon color="#1677FF" size="24"><Coin /></el-icon>
            <span>支付宝</span>
          </div>
        </div>
      </section>

      <!-- 备注 -->
      <section class="checkout-section">
        <div class="section-header">
          <h3>订单备注</h3>
        </div>
        <el-input v-model="remark" type="textarea" :rows="2" placeholder="选填：给卖家的留言" maxlength="200" show-word-limit />
      </section>

      <!-- 结算栏 -->
      <div class="checkout-footer">
        <div class="checkout-total">
          <span>商品总额：</span>
          <span class="price total-price">¥{{ subtotal }}</span>
        </div>
        <el-button type="danger" size="large" class="submit-btn" :loading="submitting" @click="submitOrder">
          提交订单
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { createOrder, pay } from '@/api/order'
import { getAddressList } from '@/api/address'
import { ElMessage } from 'element-plus'

const router = useRouter()
const cartStore = useCartStore()

const addresses = ref<any[]>([])
const selectedAddressId = ref(0)
const paymentMethod = ref('wechat')
const remark = ref('')
const submitting = ref(false)
const cartItems = ref<any[]>([])

const subtotal = computed(() =>
  cartItems.value.reduce((s, i) => s + i.price * i.quantity, 0).toFixed(2)
)

async function submitOrder() {
  if (!selectedAddressId.value) {
    ElMessage.warning('请选择收货地址')
    return
  }
  if (!cartItems.value.length) {
    ElMessage.warning('购物车为空')
    return
  }

  submitting.value = true
  try {
    // 1. 创建订单
    const orderRes = await createOrder({
      addressId: selectedAddressId.value,
      paymentMethod: paymentMethod.value,
      remark: remark.value
    })

    if (orderRes.code !== 200) {
      ElMessage.error(orderRes.msg || '创建订单失败')
      return
    }

    // 2. 模拟支付
    const payRes = await pay({ orderId: orderRes.data.id })
    if (payRes.code === 200) {
      ElMessage.success('订单提交成功！模拟支付已完成')
      await cartStore.fetchCart()
      router.push('/orders')
    } else {
      ElMessage.warning('订单已创建，支付未完成，请在订单列表中继续支付')
      await cartStore.fetchCart()
      router.push('/orders')
    }
  } catch (e) {
    // 错误已在 request.ts 拦截器处理
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  // 加载收货地址
  const addrRes = await getAddressList()
  if (addrRes.code === 200) {
    addresses.value = addrRes.data || []
    // 自动选中默认地址
    const defaultAddr = addresses.value.find((a: any) => a.isDefault)
    if (defaultAddr) {
      selectedAddressId.value = defaultAddr.id
    } else if (addresses.value.length) {
      selectedAddressId.value = addresses.value[0].id
    }
  }

  // 从购物车 store 获取已选商品
  await cartStore.fetchCart()
  cartItems.value = cartStore.selectedItems
  if (!cartItems.value.length) {
    ElMessage.warning('没有已选商品，请返回购物车选择')
    router.push('/cart')
  }
})
</script>

<style scoped lang="scss">
.checkout-page {
  padding: 20px 0;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 20px;
}

.checkout-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  h3 { font-size: 1rem; font-weight: 600; }
}

/* 地址 */
.address-list {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.address-card {
  flex: 1;
  min-width: 200px;
  border: 2px solid var(--color-border);
  border-radius: 8px;
  padding: 12px;
  cursor: pointer;
  transition: border-color 0.2s;
  max-width: 300px;

  &:hover, &.active {
    border-color: var(--color-price);
  }

  &.active {
    background: var(--el-color-primary-light-9);
  }
}

.address-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.address-name {
  font-weight: 600;
}

.address-phone {
  color: var(--color-text-secondary);
  font-size: 0.85rem;
}

.default-tag {
  font-size: 0.7rem;
  background: var(--color-price);
  color: white;
  padding: 1px 6px;
  border-radius: 4px;
}

.address-detail {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.no-address {
  text-align: center;
  padding: 20px;
  color: var(--color-text-secondary);
}

/* 商品清单 */
.checkout-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border);

  &:last-child { border-bottom: none; }
}

.checkout-item-img {
  width: 64px;
  height: 64px;
  border-radius: 8px;
  object-fit: cover;
}

.checkout-item-info {
  flex: 1;
}

.checkout-item-name {
  font-weight: 500;
  margin-bottom: 4px;
}

.checkout-item-spec {
  font-size: 0.8rem;
  color: var(--color-text-light);
}

.checkout-item-price {
  color: var(--color-price);
  min-width: 80px;
  text-align: right;
}

.checkout-item-qty {
  color: var(--color-text-secondary);
  min-width: 40px;
}

.checkout-item-total {
  font-weight: 600;
  color: var(--color-price);
  min-width: 100px;
  text-align: right;
}

/* 支付方式 */
.payment-methods {
  display: flex;
  gap: 12px;
}

.payment-method {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: 2px solid var(--color-border);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover, &.active {
    border-color: var(--color-price);
  }

  &.active {
    background: var(--el-color-primary-light-9);
  }
}

/* 结算栏 */
.checkout-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 20px;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.checkout-total {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 0.9rem;

  .total-price {
    font-size: 1.5rem;
  }
}

.submit-btn {
  height: 48px;
  padding: 0 48px;
  border-radius: 24px;
  font-size: 1rem;
  font-weight: 600;
}
</style>
