<template>
  <view class="shop-page">
    <!-- 导航栏 -->
    <MyNavBar title="店铺管理" />

    <!-- 店铺信息表单 -->
    <view class="form-section">
      <view class="section-title">
        <text class="title-text">基本信息</text>
      </view>

      <!-- 店铺名称 -->
      <view class="form-item">
        <text class="form-label">店铺名称</text>
        <input
          class="form-input"
          v-model="formData.shopName"
          placeholder="请输入店铺名称"
          :maxlength="30"
        />
      </view>

      <!-- 店铺描述 -->
      <view class="form-item">
        <text class="form-label">店铺描述</text>
        <textarea
          class="form-textarea"
          v-model="formData.description"
          placeholder="请输入店铺描述"
          :maxlength="200"
        />
      </view>

      <!-- 联系电话 -->
      <view class="form-item">
        <text class="form-label">联系电话</text>
        <input
          class="form-input"
          v-model="formData.phone"
          type="number"
          placeholder="请输入联系电话"
          :maxlength="11"
        />
      </view>
    </view>

    <!-- 店铺状态 -->
    <view class="form-section">
      <view class="section-title">
        <text class="title-text">店铺状态</text>
      </view>
      <view class="status-item">
        <view class="status-info">
          <text class="status-label">营业状态</text>
          <text class="status-desc">{{ shopStatus ? '店铺营业中' : '店铺已关闭' }}</text>
        </view>
        <switch
          :checked="shopStatus"
          color="#E1251B"
          @change="handleStatusChange"
        />
      </view>
    </view>

    <!-- 保存按钮 -->
    <view class="save-section">
      <view
        class="save-btn"
        :class="{ disabled: saving }"
        @tap="handleSave"
      >
        <text class="save-text">{{ saving ? '保存中...' : '保存' }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import MyNavBar from '@/components/base/MyNavBar.vue'
import { getShop, updateShop, updateShopStatus } from '@/services/seller'
import type { Shop } from '@/types'

/** 表单数据 */
const formData = ref({
  shopName: '',
  description: '',
  phone: '',
})

/** 原始店铺数据（用于比较变更） */
const shopData = ref<Shop | null>(null)

/** 店铺营业状态 */
const shopStatus = computed(() => (shopData.value?.status === 1))

/** 保存中状态 */
const saving = ref(false)

/** 页面加载时获取店铺信息 */
onLoad(async () => {
  await loadShopInfo()
})

/** 加载店铺信息 */
async function loadShopInfo() {
  try {
    const data = await getShop()
    shopData.value = data
    // 回填表单数据
    formData.value.shopName = data.shopName || ''
    formData.value.description = data.description || ''
    // 联系电话不存储在 Shop 类型中，保持默认空值
  } catch (e) {
    console.error('获取店铺信息失败', e)
    uni.showToast({ title: '加载失败', icon: 'none' })
  }
}

/** 店铺状态切换 */
async function handleStatusChange(e: any) {
  const newStatus = e.detail.value ? 1 : 0
  try {
    await updateShopStatus(newStatus)
    // 更新本地状态
    if (shopData.value) {
      shopData.value.status = newStatus as 0 | 1
    }
    uni.showToast({
      title: newStatus === 1 ? '已开启营业' : '已关闭营业',
      icon: 'success',
    })
  } catch (e) {
    console.error('更新店铺状态失败', e)
    uni.showToast({ title: '状态更新失败', icon: 'none' })
  }
}

/** 保存店铺信息 */
async function handleSave() {
  if (saving.value) return

  // 表单校验
  if (!formData.value.shopName.trim()) {
    uni.showToast({ title: '请输入店铺名称', icon: 'none' })
    return
  }

  saving.value = true
  try {
    await updateShop({
      shopName: formData.value.shopName.trim(),
      description: formData.value.description.trim(),
      phone: formData.value.phone.trim(),
    } as Partial<Shop>)
    uni.showToast({ title: '保存成功', icon: 'success' })
    // 重新加载数据确保同步
    await loadShopInfo()
  } catch (e) {
    console.error('保存店铺信息失败', e)
    uni.showToast({ title: '保存失败', icon: 'none' })
  } finally {
    saving.value = false
  }
}
</script>

<style lang="scss" scoped>
/* 页面容器 */
.shop-page {
  min-height: 100vh;
  background: #F5F5F5;
}

/* 表单区块 */
.form-section {
  background: #FFFFFF;
  margin: 24rpx 32rpx;
  border-radius: 16rpx;
}

.section-title {
  padding: 28rpx 32rpx 0;
}

.title-text {
  font-size: 30rpx;
  font-weight: 700;
  color: #222222;
}

/* 表单项 */
.form-item {
  display: flex;
  flex-direction: column;
  padding: 24rpx 32rpx;
  border-bottom: 1rpx solid #F5F5F5;

  &:last-child {
    border-bottom: none;
  }
}

.form-label {
  font-size: 26rpx;
  color: #666666;
  margin-bottom: 12rpx;
}

.form-input {
  font-size: 30rpx;
  color: #222222;
  height: 64rpx;
}

.form-textarea {
  font-size: 30rpx;
  color: #222222;
  height: 160rpx;
  width: 100%;
}

/* 店铺状态 */
.status-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28rpx 32rpx;
}

.status-info {
  display: flex;
  flex-direction: column;
}

.status-label {
  font-size: 28rpx;
  font-weight: 600;
  color: #222222;
}

.status-desc {
  font-size: 22rpx;
  color: #999999;
  margin-top: 6rpx;
}

/* 保存按钮 */
.save-section {
  padding: 48rpx 32rpx;
}

.save-btn {
  height: 96rpx;
  background: linear-gradient(135deg, #E1251B, #FF6A00);
  border-radius: 999rpx;
  display: flex;
  align-items: center;
  justify-content: center;

  &.disabled {
    opacity: 0.6;
  }
}

.save-text {
  font-size: 32rpx;
  color: #FFFFFF;
  font-weight: 600;
}
</style>
