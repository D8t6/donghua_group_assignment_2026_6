<template>
  <div class="seller-page">
    <h2 class="admin-page-title">店铺管理</h2>

    <div class="page-card" v-loading="loading">
      <div class="shop-status-bar">
        <el-tag :type="shop.status === 1 ? 'success' : 'danger'" size="large">
          {{ statusText(shop.status) }}
        </el-tag>
        <el-button
          :type="shop.status === 1 ? 'warning' : 'success'"
          plain
          @click="toggleStatus"
        >
          {{ shop.status === 1 ? '暂停营业' : '恢复营业' }}
        </el-button>
      </div>

      <el-form :model="shop" label-width="90px" style="max-width: 620px">
        <el-form-item label="店铺名称">
          <el-input v-model="shop.shopName" placeholder="请输入店铺名称" />
        </el-form-item>
        <el-form-item label="店铺 Logo">
          <el-input v-model="shop.logo" placeholder="请输入 Logo 图片 URL" />
        </el-form-item>
        <el-form-item label="店铺简介">
          <el-input v-model="shop.description" type="textarea" :rows="4" placeholder="介绍你的店铺" />
        </el-form-item>
        <el-form-item label="创建时间">
          <span class="shop-create-time">{{ shop.createTime || '-' }}</span>
        </el-form-item>
        <el-form-item>
          <el-button type="danger" :loading="saving" @click="handleSave">保存修改</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getShop, updateShop, updateShopStatus } from '@/api/seller'

const loading = ref(false)
const saving = ref(false)
const shop = reactive<any>({
  id: null,
  shopName: '',
  logo: '',
  description: '',
  status: 1,
  createTime: ''
})

function statusText(status: number): string {
  if (status === 0) return '已停业'
  if (status === 1) return '营业中'
  if (status === 2) return '停业整顿'
  return '未知'
}

async function load() {
  loading.value = true
  try {
    const res = await getShop()
    Object.assign(shop, res.data)
  } finally {
    loading.value = false
  }
}

async function handleSave() {
  saving.value = true
  try {
    const res = await updateShop({
      shopName: shop.shopName,
      logo: shop.logo,
      description: shop.description
    })
    Object.assign(shop, res.data)
    ElMessage.success('店铺资料已保存')
  } finally {
    saving.value = false
  }
}

async function toggleStatus() {
  const next = shop.status === 1 ? 0 : 1
  const res = await updateShopStatus(next)
  shop.status = res.data.status
  ElMessage.success(next === 1 ? '已恢复营业' : '已暂停营业')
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

.shop-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.shop-create-time {
  color: var(--color-text-secondary);
}
</style>