<template>
  <div class="home">
    <!-- Banner 轮播 -->
    <section class="banner-section">
      <div class="container">
        <el-carousel :interval="4000" height="400px" class="banner-carousel">
          <el-carousel-item v-for="(banner, i) in banners" :key="i">
            <div class="banner-slide" :style="{ background: banner.bg }">
              <div class="banner-content">
                <h2 class="banner-title">{{ banner.title }}</h2>
                <p class="banner-subtitle">{{ banner.subtitle }}</p>
                <el-button type="danger" size="large" round>{{ banner.cta }}</el-button>
              </div>
              <div class="banner-deco">{{ banner.deco }}</div>
            </div>
          </el-carousel-item>
        </el-carousel>
      </div>
    </section>

    <!-- 分类导航 -->
    <section class="categories-section">
      <div class="container">
        <div class="category-grid">
          <router-link
            v-for="cat in categories"
            :key="cat.id"
            :to="`/products?categoryId=${cat.id}`"
            class="category-item"
          >
            <div class="cat-icon-wrap" :style="{ background: cat.color }">
              <el-icon :size="28"><component :is="cat.icon" /></el-icon>
            </div>
            <span class="cat-name">{{ cat.name }}</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- 秒杀专区 -->
    <section class="seckill-section" v-if="seckillProducts.length">
      <div class="container">
        <div class="section-header">
          <div class="section-title-row">
            <h2 class="section-title">
              <span class="title-icon">⚡</span>
              限时秒杀
            </h2>
            <CountDown :target-hours="4" label="" />
          </div>
          <router-link to="/products?isSeckill=1" class="section-more">查看更多 ></router-link>
        </div>
        <div class="seckill-grid">
          <div v-for="product in seckillProducts" :key="product.id" class="seckill-card">
            <router-link :to="`/product/${product.id}`">
              <div class="seckill-img">
                <img :src="product.mainImage" :alt="product.name" />
                <div class="seckill-progress">
                  <span class="progress-bar" :style="{ width: `${Math.min(100, product.sales / 500)}%` }"></span>
                </div>
              </div>
              <div class="seckill-info">
                <h4>{{ product.name }}</h4>
                <div class="seckill-price">
                  <span class="price">¥{{ product.price || '?' }}</span>
                  <span class="original-price" v-if="product.originalPrice">¥{{ product.originalPrice }}</span>
                </div>
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- 热门推荐 -->
    <section class="hot-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">热门推荐</h2>
          <router-link to="/products?sort=sales" class="section-more">查看更多 ></router-link>
        </div>
        <div class="product-grid" v-if="hotProducts.length">
          <ProductCard v-for="product in hotProducts" :key="product.id" :product="product" />
        </div>
        <div v-else class="loading-grid">
          <div v-for="i in 8" :key="i" class="skeleton-card">
            <div class="skeleton skeleton-img"></div>
            <div class="skeleton skeleton-text"></div>
            <div class="skeleton skeleton-price"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- 新品上架 -->
    <section class="new-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">新品上架</h2>
          <router-link to="/products?isNew=1" class="section-more">查看更多 ></router-link>
        </div>
        <div class="product-grid">
          <ProductCard v-for="product in newProducts" :key="product.id" :product="product" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getHotProducts, getNewProducts, getSeckillProducts } from '@/api/product'
import { getCategoryTree } from '@/api/category'
import ProductCard from '@/components/ProductCard.vue'
import CountDown from '@/components/CountDown.vue'

const banners = [
  { title: '618 年中大促', subtitle: '全场低至5折，限时抢购', cta: '立即抢购', bg: 'linear-gradient(135deg, #E1251B, #FF6A00)', deco: '618' },
  { title: '新品首发', subtitle: '旗舰新品首发，抢先体验', cta: '了解更多', bg: 'linear-gradient(135deg, #6A11CB, #2575FC)', deco: 'NEW' },
  { title: '品质生活', subtitle: '精选好物，品质保证', cta: '去逛逛', bg: 'linear-gradient(135deg, #11998E, #38EF7D)', deco: 'LIFE' },
]

const categories = ref<any[]>([])
const hotProducts = ref<any[]>([])
const newProducts = ref<any[]>([])
const seckillProducts = ref<any[]>([])

onMounted(async () => {
  const [catRes, hotRes, newRes, seckillRes] = await Promise.all([
    getCategoryTree(),
    getHotProducts(),
    getNewProducts(),
    getSeckillProducts()
  ])

  if (catRes.code === 200) {
    const catIcons = ['Phone', 'Monitor', 'CollectionTag', 'Apple', 'Chicken', 'Present', 'MilkTea', 'Reading']
    const catColors = ['#E1251B', '#FF6A00', '#00B578', '#2575FC', '#6A11CB', '#11998E', '#FF4081', '#FFB300']
    categories.value = (catRes.data || []).map((c: any, i: number) => ({
      ...c,
      icon: catIcons[i % catIcons.length] || 'Goods',
      color: catColors[i % catColors.length]
    }))
  }

  if (hotRes.code === 200) hotProducts.value = (hotRes.data || []).slice(0, 8)
  if (newRes.code === 200) newProducts.value = (newRes.data || []).slice(0, 8)
  if (seckillRes.code === 200) seckillProducts.value = (seckillRes.data || []).slice(0, 4)
})
</script>

<style scoped lang="scss">
.home {
  padding-bottom: 40px;
}

/* Banner */
.banner-section {
  margin-bottom: 20px;
}

.banner-carousel {
  border-radius: 16px;
  overflow: hidden;
}

.banner-slide {
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 60px;
  position: relative;
}

.banner-content {
  position: relative;
  z-index: 1;

  .banner-title {
    font-size: 2.5rem;
    font-weight: 900;
    color: white;
    margin-bottom: 12px;
  }

  .banner-subtitle {
    font-size: 1.1rem;
    color: rgba(255,255,255,0.85);
    margin-bottom: 24px;
  }
}

.banner-deco {
  font-size: 10rem;
  font-weight: 900;
  color: rgba(255,255,255,0.1);
  position: absolute;
  right: 40px;
  top: 50%;
  transform: translateY(-50%);
  user-select: none;
}

/* 分类导航 */
.categories-section {
  margin-bottom: 30px;
}

.category-grid {
  display: flex;
  justify-content: space-around;
  gap: 12px;
  padding: 20px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  min-width: 80px;
  text-decoration: none;
  border-radius: 12px;
  transition: background 0.2s;

  &:hover {
    background: #FFF0E6;
  }
}

.cat-icon-wrap {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.cat-name {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--color-text-primary);
}

/* Section 通用 */
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.section-title-row {
  display: flex;
  align-items: center;
  gap: 16px;
}

.section-title {
  font-size: 1.4rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 8px;

  .title-icon {
    font-size: 1.6rem;
  }
}

.section-more {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  text-decoration: none;

  &:hover {
    color: var(--color-price);
  }
}

/* 秒杀 */
.seckill-section {
  margin-bottom: 30px;
}

.seckill-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.seckill-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.3s;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0,0,0,0.1);
  }

  a {
    text-decoration: none;
    color: inherit;
  }
}

.seckill-img {
  position: relative;
  padding-top: 100%;
  background: #FFF0E6;

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .seckill-progress {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: rgba(0,0,0,0.1);

    .progress-bar {
      display: block;
      height: 100%;
      background: var(--color-price);
      transition: width 0.3s;
    }
  }
}

.seckill-info {
  padding: 12px;

  h4 {
    font-size: 0.85rem;
    font-weight: 500;
    margin-bottom: 8px;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .seckill-price {
    display: flex;
    align-items: baseline;
  }
}

/* 商品网格 */
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.loading-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.skeleton-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  padding: 12px;

  .skeleton-img {
    padding-top: 100%;
    margin-bottom: 12px;
  }

  .skeleton-text {
    height: 16px;
    margin-bottom: 8px;
    width: 80%;
  }

  .skeleton-price {
    height: 20px;
    width: 50%;
  }
}

/* 新品 */
.new-section {
  margin-bottom: 30px;
}
</style>
