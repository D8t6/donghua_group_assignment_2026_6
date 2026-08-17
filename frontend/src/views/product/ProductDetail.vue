<template>
  <div class="product-detail" v-if="product">
    <div class="container">
      <!-- 路径导航 -->
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span class="sep">></span>
        <router-link to="/products">商品</router-link>
        <span class="sep">></span>
        <span>{{ product.name }}</span>
      </div>

      <div class="detail-main">
        <!-- 左侧商品图区 -->
        <div class="detail-gallery">
          <div class="gallery-main">
            <img
              v-if="!mainImageBroken && currentImage"
              :src="currentImage"
              :alt="product.name"
              @error="onMainImageError"
            />
            <div v-else class="gallery-main-placeholder">
              <span>{{ product.brand }}</span>
            </div>
          </div>
          <div class="gallery-thumbs" v-if="images.length > 1">
            <img
              v-for="(img, i) in images"
              :key="i"
              :src="img"
              :class="['thumb', { active: currentImage === img }]"
              @click="currentImage = img; mainImageBroken = false"
              @error="onThumbError($event, i)"
            />
          </div>
        </div>

        <!-- 右侧商品信息区 -->
        <div class="detail-info">
          <h1 class="product-name">{{ product.name }}</h1>

          <div class="product-tags" v-if="tags.length">
            <span v-for="tag in tags" :key="tag" class="tag">{{ tag }}</span>
          </div>

          <!-- 价格体系 -->
          <div class="price-section">
            <div class="price-row">
              <span class="price-label">价格</span>
              <span class="current-price">¥{{ currentSku?.price || skus[0]?.price || '?' }}</span>
              <span class="original-price">¥{{ currentSku?.originalPrice || skus[0]?.originalPrice || '?' }}</span>
              <span class="discount-tag" v-if="discount > 0 && discount < 100">{{ discount }}折</span>
            </div>
            <div class="sales-row">
              <span>已售 {{ product.sales || 0 }}件</span>
              <span>评分 {{ product.rating || 0 }}</span>
            </div>
          </div>

          <!-- 规格选择 -->
          <div class="sku-section" v-if="skus.length">
            <div class="sku-label">规格</div>
            <div class="sku-options">
              <span
                v-for="sku in skus"
                :key="sku.id"
                :class="['sku-option', { active: currentSku?.id === sku.id, disabled: sku.stock <= 0 }]"
                @click="selectSku(sku)"
              >
                {{ sku.spec }}
              </span>
            </div>
          </div>

          <!-- 数量 -->
          <div class="quantity-section">
            <span class="qty-label">数量</span>
            <el-input-number v-model="quantity" :min="1" :max="currentSku?.stock || 99" size="large" />
            <span class="stock-text" v-if="currentSku">
              库存 {{ currentSku.stock }}件
            </span>
          </div>

          <!-- 信任标识 -->
          <div class="trust-badges">
            <span class="badge">正品保障</span>
            <span class="badge">极速发货</span>
            <span class="badge">7天无理由</span>
            <span class="badge">运费险</span>
          </div>

          <!-- 行动按钮 -->
          <div class="action-buttons">
            <el-button type="danger" size="large" class="btn-cart" @click="addToCart">
              <el-icon><ShoppingCart /></el-icon>
              加入购物车
            </el-button>
            <el-button type="warning" size="large" class="btn-buy" @click="buyNow">
              立即购买
            </el-button>
          </div>
        </div>
      </div>

      <!-- 商品详情 & 评价 -->
      <div class="detail-bottom">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="商品详情" name="detail">
            <div class="product-desc">
              <p>{{ product.description }}</p>
            </div>
          </el-tab-pane>
          <el-tab-pane :label="`商品评价(${reviews.length})`" name="reviews">
            <div class="reviews-section">
              <div v-for="review in reviews" :key="review.id" class="review-item">
                <div class="review-header">
                  <span class="review-user">{{ review.userName }}</span>
                  <span class="review-stars">
                    <el-icon v-for="i in 5" :key="i" :color="i <= review.rating ? '#FF6A00' : '#ddd'">
                      <StarFilled v-if="i <= review.rating" />
                      <Star v-else />
                    </el-icon>
                  </span>
                  <span class="review-time">{{ review.createTime }}</span>
                </div>
                <p class="review-content">{{ review.content }}</p>
              </div>
              <div v-if="!reviews.length" class="no-review">暂无评价</div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>

  <div v-else class="loading-detail">
    <div class="container">
      <div class="skeleton skeleton-gallery"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProductDetail } from '@/api/product'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()

const product = ref<any>(null)
const skus = ref<any[]>([])
const reviews = ref<any[]>([])
const currentSku = ref<any>(null)
const currentImage = ref('')
const mainImageBroken = ref(false)
const quantity = ref(1)

function onMainImageError() {
  mainImageBroken.value = true
}

function onThumbError(_e: Event, i: number) {
  const el = _e.target as HTMLImageElement
  el.style.display = 'none'
}
const activeTab = ref('detail')

const images = computed(() => {
  if (!product.value) return []
  const imgs = [product.value.mainImage]
  if (product.value.images) {
    const extra = typeof product.value.images === 'string'
      ? JSON.parse(product.value.images)
      : product.value.images
    imgs.push(...extra)
  }
  return imgs.filter(Boolean)
})

const tags = computed(() => {
  if (!product.value?.tags) return []
  return typeof product.value.tags === 'string'
    ? JSON.parse(product.value.tags)
    : product.value.tags
})

const discount = computed(() => {
  if (!currentSku.value) return 100
  const op = currentSku.value.originalPrice
  const p = currentSku.value.price
  if (op > 0 && p) return Math.round((p / op) * 10)
  return 100
})

function selectSku(sku: any) {
  if (sku.stock <= 0) return
  currentSku.value = sku
}

async function addToCart() {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/auth/login')
    return
  }
  if (!currentSku.value) {
    ElMessage.warning('请选择商品规格')
    return
  }
  const ok = await cartStore.addItem({
    productId: product.value.id,
    skuId: currentSku.value.id,
    quantity: quantity.value
  })
  if (ok) {
    ElMessage.success('已加入购物车')
  }
}

async function buyNow() {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/auth/login')
    return
  }
  if (!currentSku.value) {
    ElMessage.warning('请选择商品规格')
    return
  }
  // 先取消购物车中其他商品的选中状态，确保结算页只显示当前商品
  await cartStore.fetchCart()
  for (const item of cartStore.items) {
    if (item.selected) {
      await cartStore.toggleSelect(item.id)
    }
  }
  const ok = await cartStore.addItem({
    productId: product.value.id,
    skuId: currentSku.value.id,
    quantity: quantity.value
  })
  if (ok) {
    router.push('/checkout')
  }
}

onMounted(async () => {
  const id = parseInt(route.params.id as string)
  if (!id) return
  const res = await getProductDetail(id)
  if (res.code === 200) {
    product.value = res.data.product
    skus.value = res.data.skus || []
    reviews.value = res.data.reviews || []
    currentImage.value = product.value.mainImage
    if (skus.value.length) {
      currentSku.value = skus.value[0]
    }
  }
})
</script>

<style scoped lang="scss">
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  margin-bottom: 20px;
  padding-top: 20px;

  a { color: var(--color-text-secondary); &:hover { color: var(--color-price); } }
  .sep { color: #ccc; }
}

.detail-main {
  display: flex;
  gap: 40px;
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

/* 左侧图区 */
.detail-gallery {
  width: 500px;
  flex-shrink: 0;
}

.gallery-main {
  width: 100%;
  padding-top: 100%;
  position: relative;
  background: #f8f8f8;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 12px;

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: opacity 0.3s;
  }
}

.gallery-main-placeholder {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  color: #999;
  font-size: 1rem;
}

.gallery-thumbs {
  display: flex;
  gap: 8px;

  .thumb {
    width: 72px;
    height: 72px;
    object-fit: cover;
    border-radius: 8px;
    cursor: pointer;
    border: 2px solid transparent;
    transition: border-color 0.2s;

    &.active, &:hover {
      border-color: var(--color-price);
    }
  }
}

/* 右侧信息区 */
.detail-info {
  flex: 1;
  min-width: 0;
}

.product-name {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 12px;
}

.product-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;

  .tag {
    padding: 2px 10px;
    background: var(--el-color-primary-light-9);
    color: var(--color-price);
    border-radius: 4px;
    font-size: 0.8rem;
  }
}

.price-section {
  background: #FFF0E6;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 20px;
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 8px;

  .price-label {
    font-size: 0.85rem;
    color: var(--color-text-secondary);
  }

  .current-price {
    font-size: 1.8rem;
    font-weight: 900;
    color: var(--color-price);
  }
}

.sales-row {
  display: flex;
  gap: 24px;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.sku-section {
  margin-bottom: 20px;
}

.sku-label {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}

.sku-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.sku-option {
  padding: 6px 16px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(.disabled) {
    border-color: var(--color-price);
    color: var(--color-price);
  }

  &.active {
    border-color: var(--color-price);
    background: var(--color-price);
    color: white;
  }

  &.disabled {
    color: #ccc;
    cursor: not-allowed;
    text-decoration: line-through;
  }
}

.quantity-section {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;

  .qty-label {
    font-size: 0.85rem;
    color: var(--color-text-secondary);
  }

  .stock-text {
    font-size: 0.85rem;
    color: var(--color-text-light);
  }
}

.trust-badges {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;

  .badge {
    font-size: 0.8rem;
    color: var(--color-text-secondary);
    padding: 2px 10px;
    background: #f8f8f8;
    border-radius: 4px;
  }
}

.action-buttons {
  display: flex;
  gap: 12px;

  .btn-cart {
    flex: 1;
    height: 52px;
    font-size: 1rem;
    border-radius: 26px;
  }

  .btn-buy {
    flex: 1;
    height: 52px;
    font-size: 1rem;
    border-radius: 26px;
  }
}

/* 底部详情 & 评价 */
.detail-bottom {
  margin-top: 30px;
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.product-desc {
  p {
    line-height: 1.8;
    color: var(--color-text-secondary);
  }
}

.reviews-section {
  .review-item {
    padding: 16px 0;
    border-bottom: 1px solid var(--color-border);

    &:last-child { border-bottom: none; }
  }

  .review-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;

    .review-user {
      font-weight: 500;
    }

    .review-time {
      font-size: 0.8rem;
      color: var(--color-text-light);
      margin-left: auto;
    }
  }

  .review-content {
    color: var(--color-text-secondary);
    line-height: 1.6;
  }

  .no-review {
    text-align: center;
    padding: 40px;
    color: #999;
  }
}

/* Loading */
.loading-detail {
  padding: 40px 0;
}

.skeleton-gallery {
  width: 500px;
  height: 500px;
}
</style>
