<template>
  <view class="seller-promotions-page">
    <!-- 导航栏 -->
    <MyNavBar title="营销活动">
      <template #right>
        <view class="nav-add-btn" @tap="showAddForm = true">
          <text class="add-icon">+</text>
        </view>
      </template>
    </MyNavBar>

    <!-- 优惠券列表 -->
    <scroll-view scroll-y class="coupon-scroll">
      <!-- 加载中 -->
      <view v-if="loading && couponList.length === 0" class="state-box">
        <MyLoading text="加载优惠券中..." />
      </view>

      <!-- 空状态 -->
      <view v-else-if="couponList.length === 0 && !loading" class="state-box">
        <MyEmpty
          text="暂无优惠券活动"
          show-action
          action-text="立即创建"
          @action="showAddForm = true"
        />
      </view>

      <!-- 优惠券列表 -->
      <view v-else class="coupon-list">
        <view v-for="coupon in couponList" :key="coupon.id" class="coupon-wrapper">
          <!-- 复用 CouponCard 展示优惠券信息 -->
          <CouponCard :coupon="coupon" />

          <!-- 卖家操作栏：启用/停用 + 删除 -->
          <view class="coupon-actions">
            <view class="coupon-action-left">
              <text class="action-label">状态：</text>
              <!-- 启停开关 -->
              <view
                class="toggle-switch"
                :class="{ on: coupon.status === 1 }"
                @tap.stop="handleToggleStatus(coupon)"
              >
                <view class="toggle-thumb" />
              </view>
              <text class="toggle-text">{{ coupon.status === 1 ? '已启用' : '已停用' }}</text>
            </view>
            <view class="action-btns">
              <view
                class="action-btn delete-btn"
                @tap.stop="handleDelete(coupon)"
              >
                <text>删除</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- 新增优惠券弹窗 -->
    <view v-if="showAddForm" class="modal-mask" @tap.self="closeForm">
      <view class="modal-content" @tap.stop>
        <view class="modal-header">
          <text class="modal-title">新增优惠券</text>
          <view class="modal-close" @tap="closeForm">
            <text>×</text>
          </view>
        </view>

        <scroll-view scroll-y class="modal-body">
          <!-- 优惠券名称 -->
          <view class="form-group">
            <text class="form-label">优惠券名称</text>
            <input
              v-model="formData.name"
              class="form-input"
              placeholder="例：新人专享满减券"
              maxlength="30"
            />
          </view>

          <!-- 优惠券类型 -->
          <view class="form-group">
            <text class="form-label">类型</text>
            <view class="type-selector">
              <view
                class="type-option"
                :class="{ active: formData.type === 1 }"
                @tap="formData.type = 1"
              >
                <text>满减</text>
              </view>
              <view
                class="type-option"
                :class="{ active: formData.type === 2 }"
                @tap="formData.type = 2"
              >
                <text>折扣</text>
              </view>
            </view>
          </view>

          <!-- 优惠金额 / 折扣值 -->
          <view class="form-group">
            <text class="form-label">{{ formData.type === 1 ? '减免金额（元）' : '折扣值（如 8.5 折）' }}</text>
            <input
              v-model="formData.value"
              class="form-input"
              type="digit"
              :placeholder="formData.type === 1 ? '例：10' : '例：8.5'"
            />
          </view>

          <!-- 最低消费 -->
          <view class="form-group">
            <text class="form-label">最低消费金额（元）</text>
            <input
              v-model="formData.minAmount"
              class="form-input"
              type="digit"
              placeholder="例：100（0 表示无门槛）"
            />
          </view>

          <!-- 开始时间 -->
          <view class="form-group">
            <text class="form-label">开始时间</text>
            <picker mode="date" :value="formData.startTime" @change="onStartTimeChange">
              <view class="form-input picker-input">
                <text :class="{ placeholder: !formData.startTime }">
                  {{ formData.startTime || '请选择开始日期' }}
                </text>
              </view>
            </picker>
          </view>

          <!-- 结束时间 -->
          <view class="form-group">
            <text class="form-label">结束时间</text>
            <picker mode="date" :value="formData.endTime" @change="onEndTimeChange">
              <view class="form-input picker-input">
                <text :class="{ placeholder: !formData.endTime }">
                  {{ formData.endTime || '请选择结束日期' }}
                </text>
              </view>
            </picker>
          </view>
        </scroll-view>

        <!-- 提交按钮 -->
        <view class="modal-footer">
          <view
            class="submit-btn"
            :class="{ disabled: submitting }"
            @tap="handleSubmit"
          >
            <MyLoading v-if="submitting" />
            <text v-else>确认创建</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { onPullDownRefresh } from '@dcloudio/uni-app'
import MyNavBar from '@/components/base/MyNavBar.vue'
import MyLoading from '@/components/base/MyLoading.vue'
import MyEmpty from '@/components/base/MyEmpty.vue'
import CouponCard from '@/components/business/CouponCard.vue'
import {
  getSellerCoupons,
  saveCoupon,
  deleteCoupon,
  updateCouponStatus,
} from '@/services/seller'
import type { Coupon } from '@/types'

/* ---------- 列表状态 ---------- */
const couponList = ref<Coupon[]>([])
const loading = ref(false)

/* ---------- 新增弹窗状态 ---------- */
const showAddForm = ref(false)
const submitting = ref(false)

const formData = reactive({
  name: '',
  type: 1 as 1 | 2,
  value: '',
  minAmount: '',
  startTime: '',
  endTime: '',
})

/* ---------- 加载优惠券列表 ---------- */
async function fetchCoupons() {
  loading.value = true
  try {
    const res = await getSellerCoupons()
    couponList.value = res ?? []
  } catch (e) {
    console.error('获取优惠券列表失败', e)
    uni.showToast({ title: '加载失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}

/* ---------- 日期选择回调 ---------- */
function onStartTimeChange(e: any) {
  formData.startTime = e.detail.value
}

function onEndTimeChange(e: any) {
  formData.endTime = e.detail.value
}

/* ---------- 校验表单 ---------- */
function validateForm(): boolean {
  if (!formData.name.trim()) {
    uni.showToast({ title: '请输入优惠券名称', icon: 'none' })
    return false
  }
  const val = parseFloat(formData.value)
  if (isNaN(val) || val <= 0) {
    uni.showToast({ title: '请输入有效的优惠值', icon: 'none' })
    return false
  }
  if (formData.type === 2 && val >= 10) {
    uni.showToast({ title: '折扣值应小于10', icon: 'none' })
    return false
  }
  const min = parseFloat(formData.minAmount)
  if (isNaN(min) || min < 0) {
    uni.showToast({ title: '请输入有效的最低消费金额', icon: 'none' })
    return false
  }
  if (!formData.startTime) {
    uni.showToast({ title: '请选择开始时间', icon: 'none' })
    return false
  }
  if (!formData.endTime) {
    uni.showToast({ title: '请选择结束时间', icon: 'none' })
    return false
  }
  if (formData.startTime > formData.endTime) {
    uni.showToast({ title: '结束时间不能早于开始时间', icon: 'none' })
    return false
  }
  return true
}

/* ---------- 提交新增 ---------- */
async function handleSubmit() {
  if (submitting.value || !validateForm()) return

  submitting.value = true
  try {
    await saveCoupon({
      name: formData.name.trim(),
      type: formData.type,
      value: parseFloat(formData.value),
      minAmount: parseFloat(formData.minAmount) || 0,
      startTime: formData.startTime,
      endTime: formData.endTime,
      status: 0, // 默认未开始
    })
    uni.showToast({ title: '创建成功', icon: 'success' })
    closeForm()
    fetchCoupons() // 刷新列表
  } catch (e) {
    console.error('创建优惠券失败', e)
    uni.showToast({ title: '创建失败，请重试', icon: 'none' })
  } finally {
    submitting.value = false
  }
}

/* ---------- 关闭弹窗并重置 ---------- */
function closeForm() {
  showAddForm.value = false
  submitting.value = false
  Object.assign(formData, {
    name: '',
    type: 1,
    value: '',
    minAmount: '',
    startTime: '',
    endTime: '',
  })
}

/* ---------- 切换启用/停用 ---------- */
async function handleToggleStatus(coupon: Coupon) {
  const newStatus = coupon.status === 1 ? 0 : 1
  const actionText = newStatus === 1 ? '启用' : '停用'

  const confirmed = await new Promise<boolean>((resolve) => {
    uni.showModal({
      title: `确认${actionText}`,
      content: `确定${actionText}优惠券「${coupon.name || ''}」？`,
      confirmColor: '#E1251B',
      success: (res) => resolve(res.confirm),
    })
  })
  if (!confirmed) return

  try {
    await updateCouponStatus(coupon.id, newStatus)
    // 本地更新状态，避免重新请求
    coupon.status = newStatus as 0 | 1 | 2
    uni.showToast({ title: newStatus === 1 ? '已启用' : '已停用', icon: 'success' })
  } catch (e) {
    console.error('更新状态失败', e)
    uni.showToast({ title: '操作失败，请重试', icon: 'none' })
  }
}

/* ---------- 删除优惠券 ---------- */
async function handleDelete(coupon: Coupon) {
  const confirmed = await new Promise<boolean>((resolve) => {
    uni.showModal({
      title: '删除优惠券',
      content: `确定删除优惠券「${coupon.name || ''}」？删除后不可恢复。`,
      confirmColor: '#E1251B',
      success: (res) => resolve(res.confirm),
    })
  })
  if (!confirmed) return

  try {
    await deleteCoupon(coupon.id)
    // 从列表中移除
    couponList.value = couponList.value.filter((c) => c.id !== coupon.id)
    uni.showToast({ title: '已删除', icon: 'success' })
  } catch (e) {
    console.error('删除优惠券失败', e)
    uni.showToast({ title: '删除失败，请重试', icon: 'none' })
  }
}

/* ---------- 生命周期 ---------- */
onMounted(() => {
  fetchCoupons()
})

// 下拉刷新：重新加载优惠券列表
onPullDownRefresh(async () => {
  try {
    await fetchCoupons()
  } catch (e) {
    console.error('刷新失败', e)
  } finally {
    uni.stopPullDownRefresh()
  }
})
</script>

<style lang="scss" scoped>
/* ---- 页面容器 ---- */
.seller-promotions-page {
  min-height: 100vh;
  background: #F5F5F5;
}

/* ---- 导航栏右侧添加按钮 ---- */
.nav-add-btn {
  width: 56rpx;
  height: 56rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-icon {
  font-size: 44rpx;
  color: #E1251B;
  font-weight: 300;
  line-height: 1;
}

/* ---- 优惠券滚动区 ---- */
.coupon-scroll {
  height: calc(100vh - 100rpx);
}

.state-box {
  padding: 160rpx 0;
  display: flex;
  justify-content: center;
}

/* ---- 优惠券列表 ---- */
.coupon-list {
  padding: 16rpx 24rpx;
}

.coupon-wrapper {
  margin-bottom: 20rpx;
  border-radius: 12rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

/* ---- 优惠券操作栏 ---- */
.coupon-actions {
  background: #FFFFFF;
  padding: 16rpx 24rpx;
  border-top: 1rpx solid #F5F5F5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.coupon-action-left {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.action-label {
  font-size: 24rpx;
  color: #999999;
}

/* ---- 开关按钮 ---- */
.toggle-switch {
  width: 76rpx;
  height: 40rpx;
  border-radius: 20rpx;
  background: #DDDDDD;
  position: relative;
  transition: background 0.3s ease;
  padding: 4rpx;

  &.on {
    background: #E1251B;
  }
}

.toggle-thumb {
  width: 32rpx;
  height: 32rpx;
  border-radius: 50%;
  background: #FFFFFF;
  box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.toggle-switch.on .toggle-thumb {
  transform: translateX(36rpx);
}

.toggle-text {
  font-size: 22rpx;
  color: #666666;
}

/* ---- 操作按钮 ---- */
.action-btns {
  display: flex;
  gap: 16rpx;
}

.action-btn {
  padding: 10rpx 28rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
  text {
    font-size: 24rpx;
  }
}

.delete-btn {
  border: 1rpx solid #FFCCCC;
  background: #FFF5F5;
  text {
    color: #E1251B;
  }
}

/* ================================================================
   新增优惠券弹窗
   ================================================================ */
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.modal-content {
  width: 100%;
  max-height: 85vh;
  background: #FFFFFF;
  border-radius: 24rpx 24rpx 0 0;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.25s ease-out;
}

@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

/* ---- 弹窗头部 ---- */
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32rpx 32rpx 24rpx;
  border-bottom: 1rpx solid #F0F0F0;
}

.modal-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #222222;
}

.modal-close {
  width: 56rpx;
  height: 56rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  text {
    font-size: 40rpx;
    color: #999999;
  }
}

/* ---- 弹窗表单区域 ---- */
.modal-body {
  flex: 1;
  padding: 24rpx 32rpx;
  overflow-y: auto;
}

.form-group {
  margin-bottom: 28rpx;
}

.form-label {
  font-size: 26rpx;
  color: #333333;
  font-weight: 500;
  margin-bottom: 12rpx;
  display: block;
}

.form-input {
  width: 100%;
  height: 80rpx;
  background: #F7F7F7;
  border-radius: 12rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
  color: #222222;
  box-sizing: border-box;
}

.picker-input {
  display: flex;
  align-items: center;
  .placeholder {
    color: #CCCCCC;
  }
}

/* ---- 类型选择 ---- */
.type-selector {
  display: flex;
  gap: 20rpx;
}

.type-option {
  flex: 1;
  height: 72rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12rpx;
  border: 2rpx solid #E0E0E0;
  background: #FFFFFF;
  transition: all 0.2s;

  text {
    font-size: 28rpx;
    color: #666666;
  }

  &.active {
    border-color: #E1251B;
    background: #FFF0E6;
    text {
      color: #E1251B;
      font-weight: 600;
    }
  }
}

/* ---- 弹窗底部提交 ---- */
.modal-footer {
  padding: 20rpx 32rpx 48rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
}

.submit-btn {
  width: 100%;
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #E1251B, #FF4D4D);
  border-radius: 999rpx;
  text {
    font-size: 30rpx;
    color: #FFFFFF;
    font-weight: 600;
  }

  &.disabled {
    opacity: 0.6;
  }
}
</style>
