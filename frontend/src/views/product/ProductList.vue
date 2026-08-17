<template>
  <div class="product-list">
    <div class="container">
      <!-- 路径导航 -->
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span class="sep">></span>
        <span v-if="currentCategory">{{ currentCategory.name }}</span>
        <span v-else-if="route.query.keyword">搜索"{{ route.query.keyword }}"</span>
        <span v-else>全部商品</span>
      </div>

      <!-- 筛选栏 -->
      <div class="filter-bar">
        <div class="filter-item" v-for="group in filterGroups" :key="group.name">
          <span class="filter-label">{{ group.name }}：</span>
          <div class="filter-options">
            <span
              v-for="opt in group.options"
              :key="opt.value"
              :class="['filter-option', { active: activeFilters[group.key] === opt.value }]"
              @click="setFilter(group.key, opt.value)"
            >
              {{ opt.label }}
            </span>
          </div>
        </div>
      </div>

      <!-- 排序 & 视图切换 -->
      <div class="toolbar">
        <div class="sort-options">
          <span
            v-for="opt in sortOptions"
            :key="opt.value"
            :class="['sort-btn', { active: currentSort === opt.value }]"
            @click="setSort(opt.value)"
          >
            {{ opt.label }}
          </span>
        </div>
        <div class="view-options">
          <el-button :type="viewMode === 'grid' ? 'danger' : 'default'" size="small" @click="viewMode = 'grid'">
            <el-icon><Grid /></el-icon>
          </el-button>
          <el-button :type="viewMode === 'list' ? 'danger' : 'default'" size="small" @click="viewMode = 'list'">
            <el-icon><List /></el-icon>
          </el-button>
        </div>
      </div>

      <!-- 商品列表 -->
      <div :class="['product-content', viewMode === 'list' ? 'list-view' : 'grid-view']">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>

      <!-- 空状态 -->
      <div v-if="!products.length" class="empty-state">
        <el-icon :size="48" color="#ccc"><Goods /></el-icon>
        <p>暂无商品</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProductList } from '@/api/product'
import { getCategoryTree } from '@/api/category'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()

const products = ref<any[]>([])
const categories = ref<any[]>([])
const viewMode = ref<'grid' | 'list'>('grid')
const currentSort = ref('default')

const filterGroups = ref([
  { name: '分类', key: 'categoryId', options: [] as any[] }
])

const activeFilters = ref<Record<string, string>>({})

const currentCategory = computed(() => {
  const catId = activeFilters.value['categoryId']
  if (catId) {
    return findCategory(parseInt(catId), categories.value)
  }
  return null
})

function findCategory(id: number, list: any[]): any {
  for (const c of list) {
    if (c.id === id) return c
    if (c.children) {
      const found = findCategory(id, c.children)
      if (found) return found
    }
  }
  return null
}

const sortOptions = [
  { label: '默认', value: 'default' },
  { label: '销量优先', value: 'sales' },
  { label: '价格从低到高', value: 'price_asc' },
  { label: '价格从高到低', value: 'price_desc' },
  { label: '最新上架', value: 'newest' },
]

function setFilter(key: string, value: string) {
  activeFilters.value[key] = value
  loadProducts()
}

function setSort(value: string) {
  currentSort.value = value
  loadProducts()
}

async function loadProducts() {
  const params: any = {}
  if (activeFilters.value['categoryId']) {
    params.categoryId = parseInt(activeFilters.value['categoryId'])
  }
  if (route.query.keyword) {
    params.keyword = route.query.keyword as string
  }
  const res = await getProductList(params)
  if (res.code === 200) {
    let list = [...(res.data || [])]
    if (currentSort.value === 'sales') list.sort((a, b) => (b.sales || 0) - (a.sales || 0))
    else if (currentSort.value === 'price_asc') list.sort((a, b) => (a.price || 0) - (b.price || 0))
    else if (currentSort.value === 'price_desc') list.sort((a, b) => (b.price || 0) - (a.price || 0))
    else if (currentSort.value === 'newest') list.sort((a, b) => (b.createTime || '').localeCompare(a.createTime || ''))
    products.value = list
  }
}

onMounted(async () => {
  if (route.query.categoryId) {
    activeFilters.value['categoryId'] = route.query.categoryId as string
  }

  const catRes = await getCategoryTree()
  if (catRes.code === 200) {
    categories.value = catRes.data || []
    const flatOptions: any[] = [{ label: '全部分类', value: '' }]
    function flatten(list: any[]) {
      for (const c of list) {
        flatOptions.push({ label: c.name, value: String(c.id) })
        if (c.children) flatten(c.children)
      }
    }
    flatten(catRes.data || [])
    filterGroups.value[0].options = flatOptions
  }

  await loadProducts()
})

watch(() => route.query, () => {
  if (route.query.categoryId) {
    activeFilters.value['categoryId'] = route.query.categoryId as string
    loadProducts()
  }
})
</script>

<style scoped lang="scss">
.product-list {
  padding: 20px 0;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  margin-bottom: 16px;

  a { color: var(--color-text-secondary); &:hover { color: var(--color-price); } }

  .sep { color: #ccc; }
}

.filter-bar {
  background: white;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
}

.filter-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 8px;

  &:last-child { margin-bottom: 0; }
}

.filter-label {
  min-width: 60px;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  line-height: 28px;
}

.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-option {
  padding: 4px 12px;
  font-size: 0.85rem;
  cursor: pointer;
  border-radius: 4px;
  border: 1px solid var(--color-border);
  transition: all 0.2s;

  &:hover { color: var(--color-price); border-color: var(--color-price); }
  &.active { background: var(--color-price); color: white; border-color: var(--color-price); }
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  border-radius: 8px;
  padding: 12px 16px;
  margin-bottom: 16px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
}

.sort-options {
  display: flex;
  gap: 4px;
}

.sort-btn {
  padding: 6px 16px;
  font-size: 0.85rem;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s;

  &:hover { color: var(--color-price); }
  &.active { background: var(--color-price); color: white; }
}

.grid-view {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.list-view {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.empty-state {
  text-align: center;
  padding: 80px 0;
  color: #999;

  p { margin-top: 12px; font-size: 1rem; }
}
</style>
