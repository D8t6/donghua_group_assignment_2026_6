<template>
  <view class="profile-page">
    <MyNavBar title="个人信息" :showBack="true" />

    <!-- 头像区域 -->
    <view class="avatar-section">
      <view class="avatar-wrapper" @tap="handleChangeAvatar">
        <ImageWithFallback
          :src="form.avatar || userStore.avatar"
          mode="aspectFill"
          width="140rpx"
          height="140rpx"
        />
        <view class="avatar-overlay">
          <text class="avatar-edit-icon">编辑</text>
        </view>
      </view>
    </view>

    <!-- 表单区域 -->
    <view class="form-section">
      <view class="form-item">
        <text class="form-label">昵称</text>
        <input
          class="form-input"
          v-model="form.nickname"
          placeholder="请输入昵称"
          maxlength="20"
        />
      </view>
      <view class="form-item">
        <text class="form-label">手机号</text>
        <input
          class="form-input"
          v-model="form.phone"
          placeholder="请输入手机号"
          type="number"
          maxlength="11"
        />
      </view>
    </view>

    <!-- 保存按钮 -->
    <view class="save-btn" @tap="handleSave">
      <text class="save-text">保存</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import MyNavBar from '@/components/base/MyNavBar.vue'
import ImageWithFallback from '@/components/base/ImageWithFallback.vue'

const userStore = useUserStore()

const form = reactive({
  nickname: '',
  phone: '',
  avatar: '',
})

onMounted(() => {
  if (userStore.userInfo) {
    form.nickname = userStore.userInfo.nickname || ''
    form.phone = userStore.userInfo.phone || ''
    form.avatar = userStore.userInfo.avatar || ''
  }
})

/** 更换头像（模拟选择） */
function handleChangeAvatar() {
  // 暂不支持实际上传，提示用户
  uni.showToast({ title: '头像上传功能开发中', icon: 'none' })
}

/** 保存资料 */
async function handleSave() {
  if (!form.nickname.trim()) {
    uni.showToast({ title: '昵称不能为空', icon: 'none' })
    return
  }
  if (form.phone && !/^1\d{10}$/.test(form.phone)) {
    uni.showToast({ title: '手机号格式不正确', icon: 'none' })
    return
  }

  try {
    await userStore.updateProfile({
      nickname: form.nickname.trim(),
      phone: form.phone,
      avatar: form.avatar,
    })
    uni.showToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  } catch (e) {
    console.error('更新资料失败', e)
  }
}
</script>

<style lang="scss" scoped>
.profile-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.avatar-section {
  display: flex;
  justify-content: center;
  padding: 48rpx 0 32rpx;
}

.avatar-wrapper {
  position: relative;
  width: 140rpx;
  height: 140rpx;
  border-radius: 50%;
  overflow: hidden;
}

.avatar-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40rpx;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-edit-icon {
  font-size: 20rpx;
  color: #FFFFFF;
}

.form-section {
  background: #FFFFFF;
  margin: 0 32rpx;
  border-radius: 16rpx;
}

.form-item {
  display: flex;
  align-items: center;
  padding: 32rpx;
  border-bottom: 1rpx solid #F5F5F5;

  &:last-child {
    border-bottom: none;
  }
}

.form-label {
  font-size: 28rpx;
  color: #222222;
  width: 140rpx;
  flex-shrink: 0;
}

.form-input {
  flex: 1;
  font-size: 28rpx;
  color: #333333;
  text-align: right;
}

.save-btn {
  margin: 64rpx 32rpx 0;
  height: 96rpx;
  background: linear-gradient(135deg, #E1251B, #FF6A00);
  border-radius: 999rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.save-text {
  font-size: 32rpx;
  color: #FFFFFF;
  font-weight: 600;
}
</style>
