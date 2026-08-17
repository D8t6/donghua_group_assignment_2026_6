<template>
  <div class="seller-page">
    <h2 class="admin-page-title">商品管理</h2>

    <!-- 工具栏 -->
    <div class="page-card toolbar">
      <div class="toolbar-left">
        <el-input
          v-model="query.keyword"
          placeholder="搜索商品名称"
          clearable
          style="width: 240px"
          @keyup.enter="load"
          @clear="load"
        >
          <template #prefix><el-icon><Search /></el-icon></template>
        </el-input>
        <el-select v-model="query.status" placeholder="上下架状态" clearable style="width: 150px" @change="load">
          <el-option label="已上架" :value="1" />
          <el-option label="已下架" :value="0" />
        </el-select>
        <el-button type="danger" plain @click="load">查询</el-button>
      </div>
      <el-button type="danger" @click="openEdit()">新增商品</el-button>
    </div>

    <!-- 商品表格 -->
    <div class="page-card">
      <el-table :data="list" v-loading="loading" :header-cell-style="headerStyle">
        <el-table-column label="商品" min-width="260">
          <template #default="{ row }">
            <div class="product-cell">
              <el-image :src="row.mainImage" fit="cover" class="product-thumb" />
              <div>
                <div class="product-name">{{ row.name }}</div>
                <div class="product-meta">
                  <el-tag size="small" v-if="row.isHot" type="danger">热销</el-tag>
                  <el-tag size="small" v-if="row.isNew" type="success">新品</el-tag>
                  <el-tag size="small" v-if="row.isSeckill" type="warning">秒杀</el-tag>
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="价格" width="110">
          <template #default="{ row }">
            <span style="color: var(--color-primary); font-weight: 600">¥{{ row.minPrice?.toFixed(2) ?? '-' }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="totalStock" label="库存" width="90" />
        <el-table-column prop="sales" label="销量" width="90" />
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
              {{ row.status === 1 ? '已上架' : '已下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="300" fixed="right">
          <template #default="{ row }">
            <div class="table-actions">
              <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
              <el-button link :type="row.status === 1 ? 'warning' : 'success'" size="small" @click="toggleStatus(row)">
                {{ row.status === 1 ? '下架' : '上架' }}
              </el-button>
              <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="query.page"
        :page-size="query.size"
        :total="total"
        layout="total, prev, pager, next"
        style="margin-top: 16px; justify-content: flex-end"
        @current-change="load"
      />
    </div>

    <!-- 新增/编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="form.id ? '编辑商品' : '新增商品'" width="720px" destroy-on-close>
      <el-form :model="form" label-width="80px">
        <el-form-item label="商品名称">
          <el-input v-model="form.name" placeholder="请输入商品名称" />
        </el-form-item>
        <el-form-item label="品牌">
          <el-input v-model="form.brand" placeholder="请输入品牌" style="width: 240px" />
        </el-form-item>
        <el-form-item label="所属分类">
          <el-select v-model="form.categoryId" placeholder="选择分类" style="width: 240px">
            <el-option v-for="c in categories" :key="c.id" :label="c.name" :value="c.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="主图 URL">
          <el-input v-model="form.mainImage" placeholder="https://..." />
        </el-form-item>
        <el-form-item label="标签">
          <el-select v-model="form.tags" multiple allow-create filterable default-first-option placeholder="输入标签后回车" style="width: 100%">
            <el-option v-for="t in form.tags" :key="t" :label="t" :value="t" />
          </el-select>
        </el-form-item>
        <el-form-item label="商品描述">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="商品卖点 / 参数说明" />
        </el-form-item>
        <el-form-item label="上架状态">
          <el-radio-group v-model="form.status">
            <el-radio :value="1">上架</el-radio>
            <el-radio :value="0">下架</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="营销标记">
          <el-checkbox v-model="form.isHot">热销</el-checkbox>
          <el-checkbox v-model="form.isNew">新品</el-checkbox>
          <el-checkbox v-model="form.isSeckill">秒杀</el-checkbox>
        </el-form-item>

        <!-- SKU 编辑：规格字段统一为 spec（与后端 ProductSku 契约一致） -->
        <el-divider content-position="left">SKU 规格</el-divider>
        <el-table :data="form.skus" size="small" :header-cell-style="headerStyle">
          <el-table-column label="规格名称" min-width="140">
            <template #default="{ row }">
              <el-input v-model="row.spec" placeholder="如：曜石黑 128G" size="small" />
            </template>
          </el-table-column>
          <el-table-column label="售价" width="120">
            <template #default="{ row }">
              <el-input-number v-model="row.price" :min="0" :controls="false" size="small" style="width: 100%" />
            </template>
          </el-table-column>
          <el-table-column label="原价" width="120">
            <template #default="{ row }">
              <el-input-number v-model="row.originalPrice" :min="0" :controls="false" size="small" style="width: 100%" />
            </template>
          </el-table-column>
          <el-table-column label="库存" width="110">
            <template #default="{ row }">
              <el-input-number v-model="row.stock" :min="0" :controls="false" size="small" style="width: 100%" />
            </template>
          </el-table-column>
          <el-table-column label="" width="60">
            <template #default="{ $index }">
              <el-button link type="danger" size="small" @click="form.skus.splice($index, 1)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-button size="small" style="margin-top: 12px" @click="addSku">+ 添加规格</el-button>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="danger" :loading="saving" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getProductList, saveProduct, deleteProduct, updateProductStatus } from '@/api/seller'

const loading = ref(false)
const saving = ref(false)
const list = ref<any[]>([])
const total = ref(0)
const dialogVisible = ref(false)

const query = reactive({ page: 1, size: 10, keyword: '', status: undefined as number | undefined })
const headerStyle = { background: '#fafafa', color: '#333', fontWeight: 600 }

// 分类选项（与后端 data/categories.json 保持一致；正式项目应由后端接口提供）
const categories = [
  { id: 111, name: '手机数码' },
  { id: 112, name: '电脑办公' },
  { id: 113, name: '家用电器' },
  { id: 1111, name: '智能手机' },
  { id: 1112, name: '耳机音箱' },
  { id: 1121, name: '笔记本电脑' }
]

const form = reactive<any>({
  id: null,
  name: '',
  brand: '',
  categoryId: null,
  mainImage: '',
  tags: [] as string[],
  description: '',
  status: 1,
  isHot: false,
  isNew: false,
  isSeckill: false,
  skus: [] as any[]
})

async function load() {
  loading.value = true
  try {
    const res = await getProductList({
      page: query.page,
      size: query.size,
      keyword: query.keyword || undefined,
      status: query.status
    })
    list.value = res.data.list || []
    total.value = res.data.total || 0
  } finally {
    loading.value = false
  }
}

function openEdit(row?: any) {
  if (row) {
    Object.assign(form, {
      id: row.id,
      name: row.name,
      brand: row.brand,
      categoryId: row.categoryId,
      mainImage: row.mainImage,
      tags: [...(row.tags || [])],
      description: row.description,
      status: row.status ?? 1,
      isHot: !!row.isHot,
      isNew: !!row.isNew,
      isSeckill: !!row.isSeckill,
      skus: (row.skus || []).map((s: any) => ({ spec: s.spec ?? s.name ?? '', price: s.price, originalPrice: s.originalPrice, stock: s.stock }))
    })
  } else {
    Object.assign(form, {
      id: null, name: '', brand: '', categoryId: null, mainImage: '',
      tags: [], description: '', status: 1, isHot: false, isNew: false, isSeckill: false, skus: []
    })
    addSku()
  }
  dialogVisible.value = true
}

function addSku() {
  form.skus.push({ spec: '', price: 0, originalPrice: 0, stock: 0 })
}

async function handleSave() {
  if (!form.name) {
    ElMessage.warning('请填写商品名称')
    return
  }
  saving.value = true
  try {
    await saveProduct({ ...form })
    ElMessage.success('保存成功')
    dialogVisible.value = false
    load()
  } finally {
    saving.value = false
  }
}

async function toggleStatus(row: any) {
  const next = row.status === 1 ? 0 : 1
  await updateProductStatus(row.id, next)
  ElMessage.success(next === 1 ? '已上架' : '已下架')
  load()
}

async function handleDelete(row: any) {
  try {
    await ElMessageBox.confirm(`确定删除商品「${row.name}」吗？`, '删除确认', { type: 'warning' })
  } catch (_) {
    return
  }
  await deleteProduct(row.id)
  ElMessage.success('已删除')
  load()
}

onMounted(load)
</script>

<style scoped lang="scss">
.seller-page {
  padding: 20px;
}

.admin-page-title {
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 24px;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .toolbar-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }
}

.product-cell {
  display: flex;
  align-items: center;
  gap: 12px;

  .product-thumb {
    width: 56px;
    height: 56px;
    border-radius: 8px;
    flex-shrink: 0;
  }

  .product-name {
    font-weight: 500;
    margin-bottom: 4px;
  }

  .product-meta {
    display: flex;
    gap: 4px;
  }
}
</style>