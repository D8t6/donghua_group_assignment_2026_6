<template>
  <view class="addr-page">
    <!-- 加载中 -->
    <view v-if="loading" class="state">加载中...</view>

    <!-- 空状态 -->
    <view v-else-if="!list.length" class="state">
      <text class="empty-icon">📍</text>
      <text class="empty-text">还没有收货地址</text>
    </view>

    <!-- 地址列表 -->
    <view v-else class="addr-list">
      <view class="addr-card" v-for="a in list" :key="a.id">
        <view class="addr-main">
          <view class="addr-top">
            <text class="addr-name">{{ a.name }}</text>
            <text class="addr-phone">{{ a.phone }}</text>
            <text v-if="a.isDefault" class="default-tag">默认</text>
          </view>
          <text class="addr-detail">{{ a.province }}{{ a.city }}{{ a.district }}{{ a.detail }}</text>
        </view>
        <view class="addr-ops">
          <view class="addr-op" v-if="!a.isDefault" @click="setDefault(a)">设为默认</view>
          <view class="addr-op" @click="edit(a)">编辑</view>
          <view class="addr-op danger" @click="remove(a)">删除</view>
        </view>
      </view>
    </view>

    <!-- 底部新增按钮 -->
    <view class="bottom-bar">
      <button class="add-btn" @click="goAdd">+ 新增收货地址</button>
    </view>
  </view>
</template>

<script>
import { getAddressList, setDefaultAddress, deleteAddress } from '../../api/address'

export default {
  data() {
    return {
      list: [],
      loading: false
    }
  },
  onShow() {
    this.load()
  },
  methods: {
    async load() {
      this.loading = true
      try {
        this.list = (await getAddressList()) || []
      } catch (e) {
        this.list = []
      } finally {
        this.loading = false
      }
    },
    goAdd() {
      uni.navigateTo({ url: '/pages/address/edit' })
    },
    edit(a) {
      uni.navigateTo({ url: '/pages/address/edit?id=' + a.id })
    },
    async setDefault(a) {
      try {
        await setDefaultAddress(a.id)
        uni.showToast({ title: '已设为默认', icon: 'none' })
        this.load()
      } catch (e) {}
    },
    remove(a) {
      uni.showModal({
        title: '提示',
        content: '确定删除该地址吗？',
        success: async (res) => {
          if (res.confirm) {
            try {
              await deleteAddress(a.id)
              uni.showToast({ title: '已删除', icon: 'none' })
              this.load()
            } catch (e) {}
          }
        }
      })
    }
  }
}
</script>

<style>
.addr-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 140rpx;
}
.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 200rpx;
}
.empty-icon {
  font-size: 100rpx;
}
.empty-text {
  font-size: 26rpx;
  color: #999999;
  margin-top: 20rpx;
}
.addr-list {
  padding: 20rpx;
}
.addr-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}
.addr-top {
  display: flex;
  align-items: center;
}
.addr-name {
  font-size: 30rpx;
  color: #333333;
  font-weight: 700;
}
.addr-phone {
  font-size: 26rpx;
  color: #666666;
  margin-left: 16rpx;
}
.default-tag {
  font-size: 20rpx;
  color: #e1251b;
  border: 1rpx solid #e1251b;
  border-radius: 6rpx;
  padding: 2rpx 10rpx;
  margin-left: 16rpx;
}
.addr-detail {
  font-size: 26rpx;
  color: #333333;
  margin-top: 12rpx;
  line-height: 1.5;
}
.addr-ops {
  display: flex;
  justify-content: flex-end;
  margin-top: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f5f5f5;
}
.addr-op {
  font-size: 24rpx;
  color: #666666;
  border: 1rpx solid #dddddd;
  border-radius: 28rpx;
  padding: 8rpx 28rpx;
  margin-left: 16rpx;
}
.addr-op.danger {
  color: #e1251b;
  border-color: #e1251b;
}
.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ffffff;
  padding: 16rpx 24rpx;
  box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.06);
}
.add-btn {
  height: 84rpx;
  line-height: 84rpx;
  border-radius: 42rpx;
  background-color: #e1251b;
  color: #ffffff;
  font-size: 30rpx;
  margin: 0;
}
.add-btn::after {
  border: none;
}
</style>
