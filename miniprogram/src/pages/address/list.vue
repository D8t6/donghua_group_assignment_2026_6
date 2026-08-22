<template>
  <view class="addr-page">
    <!-- 加载中 -->
    <view v-if="loading" class="state">加载中...</view>

    <!-- 空 -->
    <view v-else-if="!list.length" class="state">
      <text class="state-icon">📍</text>
      <text class="state-text">暂无收货地址</text>
    </view>

    <!-- 地址列表（只读，仅展示已存在的地址） -->
    <view v-else class="addr-list">
      <view class="addr-card" v-for="a in list" :key="a.id">
        <view class="addr-top">
          <text class="addr-name">{{ a.name }} {{ a.phone }}</text>
          <text v-if="a.isDefault" class="default-tag">默认</text>
        </view>
        <text class="addr-detail">{{ a.province }}{{ a.city }}{{ a.district }}{{ a.detail }}</text>
      </view>
    </view>
  </view>
</template>

<script>
import { getAddressList } from '../../api/address'

export default {
  data() {
    return {
      list: [],
      loading: true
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
    }
  }
}
</script>

<style>
.addr-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20rpx;
}
.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 200rpx 0;
}
.state-icon {
  font-size: 80rpx;
}
.state-text {
  font-size: 26rpx;
  color: #999999;
  margin-top: 20rpx;
}
.addr-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 28rpx 24rpx;
  margin-bottom: 20rpx;
}
.addr-top {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}
.addr-name {
  font-size: 30rpx;
  color: #333333;
  font-weight: 700;
}
.default-tag {
  margin-left: 16rpx;
  font-size: 20rpx;
  color: #e1251b;
  background-color: #fff5f4;
  padding: 4rpx 12rpx;
  border-radius: 6rpx;
}
.addr-detail {
  font-size: 26rpx;
  color: #666666;
  line-height: 1.5;
}
</style>
