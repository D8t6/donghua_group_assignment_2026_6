import { ref } from 'vue'
import { getHotProducts, getNewProducts, getSeckillProducts, getProductList, searchProducts } from '@/services/product'
import type { Product } from '@/types'

export function useProduct() {
  const hotProducts = ref<Product[]>([])
  const newProducts = ref<Product[]>([])
  const seckillProducts = ref<Product[]>([])
  const productList = ref<Product[]>([])
  const searchResult = ref<Product[]>([])
  const loading = ref(false)
  
  async function fetchHotProducts() {
    loading.value = true
    try {
      hotProducts.value = await getHotProducts()
    } catch (e) {
      console.error('获取热门商品失败', e)
    } finally {
      loading.value = false
    }
  }
  
  async function fetchNewProducts() {
    loading.value = true
    try {
      newProducts.value = await getNewProducts()
    } catch (e) {
      console.error('获取新品失败', e)
    } finally {
      loading.value = false
    }
  }
  
  async function fetchSeckillProducts() {
    loading.value = true
    try {
      seckillProducts.value = await getSeckillProducts()
    } catch (e) {
      console.error('获取秒杀商品失败', e)
    } finally {
      loading.value = false
    }
  }
  
  async function fetchProductList(params?: { categoryId?: number; keyword?: string }) {
    loading.value = true
    try {
      productList.value = await getProductList(params)
    } catch (e) {
      console.error('获取商品列表失败', e)
    } finally {
      loading.value = false
    }
  }
  
  async function search(keyword: string) {
    loading.value = true
    try {
      searchResult.value = await searchProducts(keyword)
    } catch (e) {
      console.error('搜索失败', e)
    } finally {
      loading.value = false
    }
  }
  
  return {
    hotProducts,
    newProducts,
    seckillProducts,
    productList,
    searchResult,
    loading,
    fetchHotProducts,
    fetchNewProducts,
    fetchSeckillProducts,
    fetchProductList,
    search,
  }
}
