<template>
  <view class="product-edit-page">
    <!-- 顶部导航栏 -->
    <MyNavBar :title="isEdit ? '编辑商品' : '发布商品'" :showBack="true" />

    <!-- 加载商品数据 -->
    <view v-if="pageLoading" class="loading-wrap">
      <MyLoading text="加载商品数据..." />
    </view>

    <!-- 表单内容 -->
    <view v-else class="form-content">
      <!-- 基本信息 -->
      <view class="form-section">
        <view class="section-title">
          <text class="section-title-text">基本信息</text>
        </view>

        <!-- 商品名称 -->
        <view class="form-item">
          <text class="form-label">商品名称</text>
          <input
            class="form-input"
            v-model="form.name"
            placeholder="请输入商品名称"
            placeholder-class="form-placeholder"
            maxlength="60"
          />
          <text class="form-counter">{{ (form.name || '').length }}/60</text>
        </view>

        <!-- 商品描述 -->
        <view class="form-item column">
          <text class="form-label">商品描述</text>
          <textarea
            class="form-textarea"
            v-model="form.description"
            placeholder="请输入商品描述信息"
            placeholder-class="form-placeholder"
            maxlength="500"
            :auto-height="false"
          />
          <text class="form-counter">{{ (form.description || '').length }}/500</text>
        </view>
      </view>

      <!-- 价格与库存 -->
      <view class="form-section">
        <view class="section-title">
          <text class="section-title-text">价格与库存</text>
        </view>

        <view class="form-row">
          <view class="form-item half">
            <text class="form-label">售价（元）</text>
            <view class="price-input-wrap">
              <text class="price-symbol">¥</text>
              <input
                class="form-input price-input"
                v-model="form.price"
                type="digit"
                placeholder="0.00"
                placeholder-class="form-placeholder"
              />
            </view>
          </view>
          <view class="form-item half">
            <text class="form-label">原价（元）</text>
            <view class="price-input-wrap">
              <text class="price-symbol">¥</text>
              <input
                class="form-input price-input"
                v-model="form.originalPrice"
                type="digit"
                placeholder="0.00"
                placeholder-class="form-placeholder"
              />
            </view>
          </view>
        </view>

        <view class="form-item">
          <text class="form-label">库存数量</text>
          <input
            class="form-input"
            v-model="form.stock"
            type="number"
            placeholder="请输入库存数量"
            placeholder-class="form-placeholder"
          />
        </view>
      </view>

      <!-- 分类选择 -->
      <view class="form-section">
        <view class="section-title">
          <text class="section-title-text">商品分类</text>
        </view>

        <view class="form-item" @tap="showCategoryPicker = true">
          <text class="form-label">选择分类</text>
          <view class="picker-display">
            <text
              class="picker-text"
              :class="{ placeholder: !selectedCategoryName }"
            >
              {{ selectedCategoryName || '请选择商品分类' }}
            </text>
            <text class="picker-arrow">›</text>
          </view>
        </view>
      </view>

      <!-- 商品图片 -->
      <view class="form-section">
        <view class="section-title">
          <text class="section-title-text">商品图片</text>
        </view>

        <!-- 主图 -->
        <view class="form-item column">
          <text class="form-label">主图（必填）</text>
          <view class="image-grid">
            <view class="image-item main" v-if="form.mainImage">
              <image
                class="upload-image"
                :src="form.mainImage"
                mode="aspectFill"
              />
              <view class="image-remove" @tap="removeMainImage">
                <text class="remove-icon">×</text>
              </view>
            </view>
            <view class="image-item add" v-else @tap="chooseMainImage">
              <text class="add-icon">+</text>
              <text class="add-text">上传主图</text>
            </view>
          </view>
        </view>

        <!-- 详情图 -->
        <view class="form-item column">
          <text class="form-label">详情图片（可多选）</text>
          <view class="image-grid">
            <view
              v-for="(img, idx) in form.images"
              :key="idx"
              class="image-item"
            >
              <image class="upload-image" :src="img" mode="aspectFill" />
              <view class="image-remove" @tap="removeDetailImage(idx)">
                <text class="remove-icon">×</text>
              </view>
            </view>
            <view
              v-if="form.images.length < 9"
              class="image-item add"
              @tap="chooseDetailImages"
            >
              <text class="add-icon">+</text>
              <text class="add-text">{{ form.images.length }}/9</text>
            </view>
          </view>
        </view>
      </view>

      <!-- SKU 管理 -->
      <view class="form-section">
        <view class="section-title">
          <text class="section-title-text">SKU 规格</text>
          <view class="section-action" @tap="addSku">
            <text class="section-action-text">+ 添加规格</text>
          </view>
        </view>

        <!-- 空状态 -->
        <view v-if="skuList.length === 0" class="sku-empty">
          <text class="sku-empty-text">暂无规格，点击上方"添加规格"</text>
        </view>

        <!-- SKU 列表 -->
        <view
          v-for="(sku, idx) in skuList"
          :key="idx"
          class="sku-card"
        >
          <view class="sku-card-header">
            <text class="sku-card-title">规格 {{ idx + 1 }}</text>
            <view class="sku-card-remove" @tap="removeSku(idx)">
              <text class="sku-remove-text">删除</text>
            </view>
          </view>

          <view class="sku-form-row">
            <view class="sku-field">
              <text class="sku-field-label">规格名称</text>
              <input
                class="sku-input"
                v-model="sku.spec"
                placeholder="如：红色 / XL"
                placeholder-class="form-placeholder"
              />
            </view>
            <view class="sku-field">
              <text class="sku-field-label">SKU 编码</text>
              <input
                class="sku-input"
                v-model="sku.skuCode"
                placeholder="可选"
                placeholder-class="form-placeholder"
              />
            </view>
          </view>

          <view class="sku-form-row">
            <view class="sku-field">
              <text class="sku-field-label">价格（元）</text>
              <input
                class="sku-input"
                v-model="sku.price"
                type="digit"
                placeholder="0.00"
                placeholder-class="form-placeholder"
              />
            </view>
            <view class="sku-field">
              <text class="sku-field-label">库存</text>
              <input
                class="sku-input"
                v-model="sku.stock"
                type="number"
                placeholder="0"
                placeholder-class="form-placeholder"
              />
            </view>
          </view>

          <view class="sku-form-row">
            <view class="sku-field">
              <text class="sku-field-label">原价（元）</text>
              <input
                class="sku-input"
                v-model="sku.originalPrice"
                type="digit"
                placeholder="可选"
                placeholder-class="form-placeholder"
              />
            </view>
            <view class="sku-field">
              <text class="sku-field-label">SKU 图片</text>
              <view class="sku-image-upload" @tap="chooseSkuImage(idx)">
                <image
                  v-if="sku.image"
                  class="sku-thumb"
                  :src="sku.image"
                  mode="aspectFill"
                />
                <text v-else class="sku-image-add">+</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 底部间距 -->
      <view class="bottom-placeholder" />
    </view>

    <!-- 底部保存按钮 -->
    <view class="bottom-bar" v-if="!pageLoading">
      <view
        class="save-btn"
        :class="{ disabled: saving }"
        @tap="handleSave"
      >
        <MyLoading v-if="saving" text="" />
        <text class="save-btn-text">{{ saving ? '保存中...' : (isEdit ? '保存修改' : '发布商品') }}</text>
      </view>
    </view>

    <!-- 分类选择器 -->
    <picker
      v-if="categoryOptions.length > 0"
      :value="categoryIndex"
      :range="categoryNames"
      @change="onCategoryChange"
      :hidden="true"
      ref="categoryPickerRef"
    />
    <!-- 自定义分类弹窗 -->
    <view v-if="showCategoryPicker" class="category-mask" @tap="showCategoryPicker = false">
      <view class="category-popup" @tap.stop>
        <view class="category-header">
          <text class="category-header-title">选择分类</text>
          <view class="category-close" @tap="showCategoryPicker = false">
            <text class="close-icon">×</text>
          </view>
        </view>
        <scroll-view scroll-y class="category-list">
          <view
            v-for="(cat, idx) in flatCategories"
            :key="cat.id"
            class="category-option"
            :class="{ active: form.categoryId === cat.id }"
            @tap="selectCategory(cat)"
          >
            <text class="category-option-text">{{ cat.name }}</text>
            <text v-if="form.categoryId === cat.id" class="category-check">✓</text>
          </view>
        </scroll-view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import MyNavBar from '@/components/base/MyNavBar.vue'
import MyLoading from '@/components/base/MyLoading.vue'
import { saveProduct } from '@/services/seller'
import { getProductDetail } from '@/services/product'
import { getCategoryTree } from '@/services/category'
import type { Product, ProductSku, Category } from '@/types'

/** 是否编辑模式 */
const isEdit = ref(false)
/** 商品 ID（编辑模式） */
const productId = ref(0)
/** 页面加载状态 */
const pageLoading = ref(false)
/** 保存中状态 */
const saving = ref(false)

/** 表单数据 */
const form = ref({
  name: '',
  description: '',
  price: '',
  originalPrice: '',
  stock: '',
  categoryId: null as number | null,
  mainImage: '',
  images: [] as string[],
})

/** SKU 列表 */
const skuList = ref<(Partial<ProductSku> & { spec?: string; skuCode?: string })[]>([])

/** 分类数据 */
const categoryOptions = ref<Category[]>([])
/** 分类扁平列表（用于选择） */
const flatCategories = ref<Category[]>([])
/** 分类弹窗可见性 */
const showCategoryPicker = ref(false)

/** 选中的分类名称 */
const selectedCategoryName = computed(() => {
  if (!form.value.categoryId) return ''
  const cat = flatCategories.value.find((c) => c.id === form.value.categoryId)
  return cat?.name || ''
})

/** 分类名称数组（用于 picker） */
const categoryNames = computed(() => flatCategories.value.map((c) => c.name))
/** 分类索引 */
const categoryIndex = computed(() => {
  const idx = flatCategories.value.findIndex((c) => c.id === form.value.categoryId)
  return idx >= 0 ? idx : 0
})

/** 页面挂载：读取路由参数 */
onMounted(() => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  const options = currentPage.$page?.options || currentPage.options || {}

  if (options.id) {
    isEdit.value = true
    productId.value = Number(options.id)
    loadProductData()
  }

  loadCategories()
})

/** 加载商品数据（编辑模式） */
async function loadProductData() {
  pageLoading.value = true
  try {
    const data = await getProductDetail(productId.value)
    const product = data.product
    // 填充表单
    form.value = {
      name: product.name || '',
      description: product.description || '',
      price: product.price != null ? String(product.price) : '',
      originalPrice: product.originalPrice != null ? String(product.originalPrice) : '',
      stock: product.totalStock != null ? String(product.totalStock) : '',
      categoryId: product.categoryId || null,
      mainImage: product.mainImage || '',
      images: product.images || [],
    }
    // 填充 SKU
    if (data.skus && data.skus.length > 0) {
      skuList.value = data.skus.map((sku: ProductSku) => ({
        id: sku.id,
        spec: sku.spec || '',
        skuCode: sku.skuCode || '',
        price: sku.price,
        originalPrice: sku.originalPrice,
        stock: sku.stock,
        image: sku.image || '',
      }))
    }
  } catch (e) {
    console.error('获取商品数据失败', e)
    uni.showToast({ title: '加载失败', icon: 'none' })
  } finally {
    pageLoading.value = false
  }
}

/** 加载分类树 */
async function loadCategories() {
  try {
    const tree = await getCategoryTree()
    categoryOptions.value = tree || []
    // 扁平化分类树（含父子层级）
    flatCategories.value = flattenTree(tree || [])
  } catch (e) {
    console.error('获取分类失败', e)
  }
}

/** 递归扁平化分类树 */
function flattenTree(tree: Category[], depth = 0): Category[] {
  const result: Category[] = []
  for (const node of tree) {
    // 缩进展示层级
    const prefix = '　'.repeat(depth)
    result.push({ ...node, name: prefix + node.name })
    if (node.children && node.children.length > 0) {
      result.push(...flattenTree(node.children, depth + 1))
    }
  }
  return result
}

/** 选择分类 */
function selectCategory(cat: Category) {
  form.value.categoryId = cat.id
  showCategoryPicker.value = false
}

/** Picker 分类切换（备用） */
function onCategoryChange(e: any) {
  const idx = e.detail.value
  form.value.categoryId = flatCategories.value[idx]?.id || null
}

/** 选择主图 */
function chooseMainImage() {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      form.value.mainImage = res.tempFilePaths[0]
    },
  })
}

/** 移除主图 */
function removeMainImage() {
  form.value.mainImage = ''
}

/** 选择详情图（多选） */
function chooseDetailImages() {
  const remaining = 9 - form.value.images.length
  if (remaining <= 0) return

  uni.chooseImage({
    count: remaining,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      form.value.images = [...form.value.images, ...res.tempFilePaths]
    },
  })
}

/** 移除详情图 */
function removeDetailImage(index: number) {
  form.value.images.splice(index, 1)
}

/** 选择 SKU 图片 */
function chooseSkuImage(index: number) {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      skuList.value[index].image = res.tempFilePaths[0]
    },
  })
}

/** 添加 SKU 规格 */
function addSku() {
  skuList.value.push({
    spec: '',
    skuCode: '',
    price: 0,
    originalPrice: undefined,
    stock: 0,
    image: '',
  })
}

/** 移除 SKU 规格 */
function removeSku(index: number) {
  uni.showModal({
    title: '确认',
    content: '确定删除该规格吗？',
    confirmColor: '#E1251B',
    success: (res) => {
      if (res.confirm) {
        skuList.value.splice(index, 1)
      }
    },
  })
}

/** 表单校验 */
function validate(): boolean {
  if (!form.value.name.trim()) {
    uni.showToast({ title: '请输入商品名称', icon: 'none' })
    return false
  }
  if (!form.value.price || Number(form.value.price) <= 0) {
    uni.showToast({ title: '请输入正确的售价', icon: 'none' })
    return false
  }
  if (!form.value.stock || Number(form.value.stock) < 0) {
    uni.showToast({ title: '请输入正确的库存', icon: 'none' })
    return false
  }
  if (!form.value.mainImage) {
    uni.showToast({ title: '请上传商品主图', icon: 'none' })
    return false
  }
  return true
}

/** 保存商品 */
async function handleSave() {
  if (saving.value) return
  if (!validate()) return

  saving.value = true
  try {
    const payload: Partial<Product> = {
      name: form.value.name.trim(),
      description: form.value.description.trim(),
      price: Number(form.value.price),
      originalPrice: form.value.originalPrice ? Number(form.value.originalPrice) : undefined,
      totalStock: Number(form.value.stock),
      categoryId: form.value.categoryId || undefined,
      mainImage: form.value.mainImage,
      images: form.value.images.length > 0 ? form.value.images : undefined,
      skus: skuList.value.length > 0
        ? skuList.value.map((sku) => ({
            id: sku.id || 0,
            productId: productId.value,
            spec: sku.spec || '',
            skuCode: sku.skuCode || '',
            price: Number(sku.price) || 0,
            originalPrice: sku.originalPrice ? Number(sku.originalPrice) : undefined,
            stock: Number(sku.stock) || 0,
            image: sku.image || '',
          }))
        : undefined,
    }

    // 编辑模式下附加 ID
    if (isEdit.value) {
      payload.id = productId.value
    }

    await saveProduct(payload)
    uni.showToast({ title: isEdit.value ? '修改成功' : '发布成功', icon: 'success' })

    // 返回上一页
    setTimeout(() => {
      uni.navigateBack({ delta: 1 })
    }, 1500)
  } catch (e) {
    console.error('保存商品失败', e)
    uni.showToast({ title: '保存失败，请重试', icon: 'none' })
  } finally {
    saving.value = false
  }
}
</script>

<style lang="scss" scoped>
/* 页面容器 */
.product-edit-page {
  min-height: 100vh;
  background: $bg-page;
}

/* 加载状态 */
.loading-wrap {
  padding: 200rpx 0;
  display: flex;
  justify-content: center;
}

/* 表单内容 */
.form-content {
  padding-bottom: 0;
}

/* 表单区块 */
.form-section {
  background: $bg-card;
  margin-bottom: $spacing-sm;
}

/* 区块标题 */
.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-md $spacing-md $spacing-xs;
  border-bottom: 1rpx solid $border-color-light;
}

.section-title-text {
  font-size: $font-size-md;
  font-weight: $font-weight-bold;
  color: $text-primary;
  position: relative;
  padding-left: $spacing-md;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 6rpx;
    height: 28rpx;
    border-radius: 3rpx;
    background: $brand-primary;
  }
}

.section-action {
  padding: $spacing-xs $spacing-sm;
}

.section-action-text {
  font-size: $font-size-sm;
  color: $brand-primary;
  font-weight: $font-weight-medium;
}

/* 表单项 */
.form-item {
  display: flex;
  align-items: center;
  padding: $spacing-md;
  position: relative;

  &.column {
    flex-direction: column;
    align-items: flex-start;
  }

  &.half {
    flex: 1;
  }
}

.form-row {
  display: flex;
  gap: 0;
}

.form-label {
  font-size: $font-size-base;
  color: $text-primary;
  font-weight: $font-weight-medium;
  margin-bottom: 8rpx;
  min-width: 140rpx;
}

.form-input {
  flex: 1;
  font-size: $font-size-base;
  color: $text-primary;
  text-align: right;
  height: 48rpx;
}

.form-textarea {
  width: 100%;
  min-height: 160rpx;
  font-size: $font-size-base;
  color: $text-primary;
  padding: $spacing-sm;
  background: $bg-page;
  border-radius: $radius-base;
  margin-top: $spacing-xs;
  line-height: 1.6;
}

.form-placeholder {
  color: $text-light;
  font-size: $font-size-base;
}

.form-counter {
  position: absolute;
  right: $spacing-md;
  bottom: $spacing-sm;
  font-size: $font-size-xs;
  color: $text-light;
}

/* 价格输入 */
.price-input-wrap {
  display: flex;
  align-items: center;
  flex: 1;
  justify-content: flex-end;
}

.price-symbol {
  font-size: $font-size-md;
  color: $text-price;
  font-weight: $font-weight-bold;
  margin-right: $spacing-xs;
}

.price-input {
  text-align: right;
}

/* 分类选择器显示 */
.picker-display {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.picker-text {
  font-size: $font-size-base;
  color: $text-primary;
  text-align: right;

  &.placeholder {
    color: $text-light;
  }
}

.picker-arrow {
  font-size: 32rpx;
  color: $text-light;
  margin-left: $spacing-xs;
}

/* 图片上传区域 */
.image-grid {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-sm;
  padding: $spacing-sm 0;
}

.image-item {
  position: relative;
  width: 200rpx;
  height: 200rpx;
  border-radius: $radius-base;
  overflow: hidden;

  &.main {
    width: 300rpx;
    height: 300rpx;
  }

  &.add {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: $bg-page;
    border: 2rpx dashed $border-color;
    border-radius: $radius-base;
  }
}

.upload-image {
  width: 100%;
  height: 100%;
}

.add-icon {
  font-size: 60rpx;
  color: $text-light;
  font-weight: $font-weight-normal;
  line-height: 1;
}

.add-text {
  font-size: $font-size-xs;
  color: $text-light;
  margin-top: $spacing-xs;
}

.image-remove {
  position: absolute;
  top: 0;
  right: 0;
  width: 44rpx;
  height: 44rpx;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 0 0 0 $radius-round;
  display: flex;
  align-items: center;
  justify-content: center;
}

.remove-icon {
  font-size: 28rpx;
  color: $text-white;
  line-height: 1;
}

/* SKU 管理 */
.sku-empty {
  padding: $spacing-xl $spacing-md;
  display: flex;
  justify-content: center;
}

.sku-empty-text {
  font-size: $font-size-sm;
  color: $text-light;
}

.sku-card {
  margin: $spacing-sm $spacing-md;
  background: $bg-page;
  border-radius: $radius-base;
  padding: $spacing-md;
}

.sku-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: $spacing-sm;
}

.sku-card-title {
  font-size: $font-size-base;
  font-weight: $font-weight-bold;
  color: $text-primary;
}

.sku-card-remove {
  padding: $spacing-xs $spacing-sm;
}

.sku-remove-text {
  font-size: $font-size-sm;
  color: $color-danger;
}

.sku-form-row {
  display: flex;
  gap: $spacing-sm;
  margin-bottom: $spacing-sm;

  &:last-child {
    margin-bottom: 0;
  }
}

.sku-field {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.sku-field-label {
  font-size: $font-size-sm;
  color: $text-secondary;
  margin-bottom: $spacing-xs;
}

.sku-input {
  font-size: $font-size-base;
  color: $text-primary;
  background: $bg-card;
  border-radius: $radius-sm;
  padding: $spacing-sm;
  height: 72rpx;
}

/* SKU 图片上传 */
.sku-image-upload {
  width: 72rpx;
  height: 72rpx;
  background: $bg-card;
  border: 2rpx dashed $border-color;
  border-radius: $radius-sm;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sku-thumb {
  width: 100%;
  height: 100%;
  border-radius: $radius-sm;
}

.sku-image-add {
  font-size: 36rpx;
  color: $text-light;
  line-height: 1;
}

/* 底部间距 */
.bottom-placeholder {
  height: 160rpx;
}

/* 底部保存栏 */
.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background: $bg-card;
  padding: $spacing-md;
  padding-bottom: calc(#{$spacing-md} + env(safe-area-inset-bottom));
  box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.06);
  z-index: 100;
}

.save-btn {
  height: 96rpx;
  border-radius: $radius-round;
  background: $gradient-primary;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s;

  &:active {
    opacity: 0.85;
  }

  &.disabled {
    opacity: 0.5;
  }
}

.save-btn-text {
  font-size: $font-size-lg;
  color: $text-white;
  font-weight: $font-weight-bold;
}

/* 分类弹窗 */
.category-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: flex;
  align-items: flex-end;
}

.category-popup {
  width: 100%;
  max-height: 70vh;
  background: $bg-card;
  border-radius: $radius-xl $radius-xl 0 0;
  display: flex;
  flex-direction: column;
}

.category-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-md $spacing-lg;
  border-bottom: 1rpx solid $border-color;
}

.category-header-title {
  font-size: $font-size-lg;
  font-weight: $font-weight-bold;
  color: $text-primary;
}

.category-close {
  width: 56rpx;
  height: 56rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-icon {
  font-size: 40rpx;
  color: $text-light;
  line-height: 1;
}

.category-list {
  max-height: 60vh;
  padding: $spacing-sm 0;
}

.category-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-md $spacing-lg;
  transition: background 0.15s;

  &:active {
    background: $bg-page;
  }

  &.active {
    background: rgba($brand-primary, 0.05);
  }
}

.category-option-text {
  font-size: $font-size-base;
  color: $text-primary;
}

.category-option.active .category-option-text {
  color: $brand-primary;
  font-weight: $font-weight-medium;
}

.category-check {
  font-size: $font-size-lg;
  color: $brand-primary;
  font-weight: $font-weight-bold;
}
</style>
