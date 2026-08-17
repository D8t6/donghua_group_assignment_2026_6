<template>
  <div class="product-card" @mouseenter="hover = true" @mouseleave="hover = false">
    <router-link :to="`/product/${product.id}`" class="card-link">
      <div class="card-image">
        <img
          v-if="!imgBroken"
          :src="product.mainImage"
          :alt="product.name"
          loading="lazy"
          @error="imgBroken = true"
        />
        <div v-else class="card-image-fallback">{{ product.brand?.[0] || '?' }}</div>
        <div v-if="product.isSeckill" class="card-tag seckill">秒杀</div>
        <div v-if="product.isNew" class="card-tag new">新品</div>
        <transition name="fade">
          <div v-if="hover" class="card-overlay">
            <span class="quick-view">快速查看</span>
          </div>
        </transition>
      </div>
      <div class="card-info">
        <h3 class="card-title">{{ product.name }}</h3>
        <div class="card-tags" v-if="product.tags">
          <span v-for="tag in (typeof product.tags === 'string' ? JSON.parse(product.tags) : product.tags)" :key="tag" class="tag-item">{{ tag }}</span>
        </div>
        <div class="card-price-row">
          <span class="price">¥{{ minPrice }}</span>
          <span class="original-price" v-if="minOriginalPrice > minPrice">¥{{ minOriginalPrice }}</span>
          <span class="discount-tag" v-if="discount > 0 && discount < 100">{{ discount }}折</span>
        </div>
        <div class="card-meta">
          <span class="sales">已售 {{ product.sales }}</span>
          <span class="rating">
            <el-icon v-for="i in 5" :key="i" :size="12" :color="i <= Math.round(product.rating) ? '#FF6A00' : '#ddd'">
              <StarFilled v-if="i <= Math.round(product.rating)" />
              <Star v-else />
            </el-icon>
          </span>
        </div>
      </div>
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  product: any
}>()

const hover = ref(false)
const imgBroken = ref(false)

const skus = computed(() => props.product.skus || [])

const minPrice = computed(() => {
  const price = props.product.price
  return price ? price.toFixed?.(2) || price : '??'
})

const minOriginalPrice = computed(() => {
  return props.product.originalPrice || 0
})

const discount = computed(() => {
  if (minOriginalPrice.value > 0 && minPrice.value) {
    return Math.round((parseFloat(minPrice.value) / minOriginalPrice.value) * 10)
  }
  return 100
})
</script>

<style scoped lang="scss">
.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.12);
  }
}

.card-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.card-image {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background: #f8f8f8;

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
  }

  &:hover img {
    transform: scale(1.05);
  }
}

.card-image-fallback {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: white;
  font-size: 2rem;
  font-weight: 700;
}

.card-tag {
  position: absolute;
  top: 8px;
  padding: 2px 10px;
  font-size: 0.75rem;
  font-weight: 700;
  color: white;
  border-radius: 4px;
  z-index: 1;

  &.seckill {
    left: 8px;
    background: var(--color-price);
  }

  &.new {
    right: 8px;
    background: #FF6A00;
  }
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;

  .quick-view {
    color: white;
    padding: 8px 20px;
    border: 1px solid white;
    border-radius: 20px;
    font-size: 0.85rem;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: rgba(255,255,255,0.2);
    }
  }
}

.card-info {
  padding: 12px;
}

.card-title {
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 8px;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 8px;

  .tag-item {
    font-size: 0.7rem;
    color: var(--color-tag-text);
    background: var(--color-tag-bg);
    padding: 1px 6px;
    border-radius: 4px;
  }
}

.card-price-row {
  display: flex;
  align-items: baseline;
  margin-bottom: 8px;

  .price {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--color-price);
  }

  .original-price {
    font-size: 0.8rem;
    color: #999;
    text-decoration: line-through;
    margin-left: 8px;
  }

  .discount-tag {
    margin-left: 8px;
  }
}

.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .sales {
    font-size: 0.8rem;
    color: #999;
  }

  .rating {
    display: flex;
    gap: 2px;
  }
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
