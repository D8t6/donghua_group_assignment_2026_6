<template>
  <div class="seller-page">
    <h2 class="admin-page-title">营销活动</h2>

    <div class="page-card toolbar">
      <span class="toolbar-desc">管理本店优惠券，吸引用户下单转化。</span>
      <el-button type="danger" @click="openEdit()">新增优惠券</el-button>
    </div>

    <div class="page-card">
      <el-table :data="list" v-loading="loading" :header-cell-style="headerStyle">
        <el-table-column prop="name" label="优惠券名称" min-width="200" />
        <el-table-column label="类型" width="90">
          <template #default="{ row }">
            <el-tag size="small" :type="row.type === 1 ? 'danger' : 'warning'">
              {{ row.type === 1 ? '满减' : '折扣' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="优惠" width="130">
          <template #default="{ row }">
            <span style="font-weight: 600">
              {{ row.type === 1 ? `减 ¥${row.value}` : `${(row.value * 10).toFixed(1)} 折` }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="使用门槛" width="110">
          <template #default="{ row }">
            满 ¥{{ row.minAmount }}
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag size="small" :type="statusTag(row.status)">{{ statusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="startTime" label="开始时间" width="170" />
        <el-table-column prop="endTime" label="结束时间" width="170" />
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <div class="table-actions">
              <el-button link type="primary" size="small" @click="openEdit(row)">编辑</el-button>
              <el-button
                link
                :type="row.status === 1 ? 'warning' : 'success'"
                size="small"
                @click="toggleStatus(row)"
              >
                {{ row.status === 1 ? '停用' : '启用' }}
              </el-button>
              <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 新增/编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="form.id ? '编辑优惠券' : '新增优惠券'" width="520px" destroy-on-close>
      <el-form :model="form" label-width="90px">
        <el-form-item label="优惠券名称">
          <el-input v-model="form.name" placeholder="如：满 3000 减 300" />
        </el-form-item>
        <el-form-item label="优惠类型">
          <el-radio-group v-model="form.type">
            <el-radio :value="1">满减</el-radio>
            <el-radio :value="2">折扣</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="优惠值">
          <el-input-number
            v-model="form.value"
            :min="0"
            :precision="form.type === 2 ? 2 : 0"
            :step="form.type === 2 ? 0.05 : 10"
            style="width: 200px"
          />
          <span class="value-tip">
            {{ form.type === 1 ? '减免金额（元）' : '折扣率（如 0.95 = 95折）' }}
          </span>
        </el-form-item>
        <el-form-item label="使用门槛">
          <el-input-number v-model="form.minAmount" :min="0" :step="50" style="width: 200px" />
          <span class="value-tip">满多少元可用</span>
        </el-form-item>
        <el-form-item label="生效时间">
          <el-date-picker
            v-model="form.startTime"
            type="datetime"
            placeholder="开始时间"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 200px"
          />
        </el-form-item>
        <el-form-item label="失效时间">
          <el-date-picker
            v-model="form.endTime"
            type="datetime"
            placeholder="结束时间"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 200px"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio :value="0">未开始</el-radio>
            <el-radio :value="1">进行中</el-radio>
            <el-radio :value="2">已结束</el-radio>
          </el-radio-group>
        </el-form-item>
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
import { getCouponList, saveCoupon, deleteCoupon, updateCouponStatus } from '@/api/seller'

const loading = ref(false)
const saving = ref(false)
const list = ref<any[]>([])
const dialogVisible = ref(false)
const headerStyle = { background: '#fafafa', color: '#333', fontWeight: 600 }

const STATUS_MAP: Record<number, { text: string; tag: string }> = {
  0: { text: '未开始', tag: 'info' },
  1: { text: '进行中', tag: 'success' },
  2: { text: '已结束', tag: 'danger' }
}

function statusText(status: number): string {
  return STATUS_MAP[status]?.text || '未知'
}

function statusTag(status: number): any {
  return STATUS_MAP[status]?.tag || 'info'
}

const form = reactive<any>({
  id: null,
  name: '',
  type: 1,
  value: 10,
  minAmount: 0,
  status: 1,
  startTime: '',
  endTime: ''
})

async function load() {
  loading.value = true
  try {
    const res = await getCouponList()
    list.value = res.data || []
  } finally {
    loading.value = false
  }
}

function openEdit(row?: any) {
  if (row) {
    Object.assign(form, row)
  } else {
    Object.assign(form, {
      id: null, name: '', type: 1, value: 10, minAmount: 0, status: 1, startTime: '', endTime: ''
    })
  }
  dialogVisible.value = true
}

async function handleSave() {
  if (!form.name) {
    ElMessage.warning('请填写优惠券名称')
    return
  }
  saving.value = true
  try {
    await saveCoupon({ ...form })
    ElMessage.success('保存成功')
    dialogVisible.value = false
    load()
  } finally {
    saving.value = false
  }
}

async function toggleStatus(row: any) {
  const next = row.status === 1 ? 0 : 1
  await updateCouponStatus(row.id, next)
  ElMessage.success(next === 1 ? '已启用' : '已停用')
  load()
}

async function handleDelete(row: any) {
  try {
    await ElMessageBox.confirm(`确定删除优惠券「${row.name}」吗？`, '删除确认', { type: 'warning' })
  } catch (_) {
    return
  }
  await deleteCoupon(row.id)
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

  .toolbar-desc {
    color: var(--color-text-secondary);
    font-size: 0.9rem;
  }
}

.value-tip {
  margin-left: 12px;
  font-size: 0.8rem;
  color: var(--color-text-secondary);
}
</style>