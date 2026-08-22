<template>
  <view class="edit-page">
    <view class="form card">
      <view class="form-row">
        <text class="form-label">收货人</text>
        <input class="form-input" v-model="form.name" placeholder="请输入收货人姓名" />
      </view>
      <view class="form-row">
        <text class="form-label">手机号</text>
        <input class="form-input" v-model="form.phone" type="number" maxlength="11" placeholder="请输入手机号" />
      </view>
      <view class="form-row">
        <text class="form-label">所在地区</text>
        <picker mode="region" @change="onRegionChange">
          <view class="form-picker" :class="{ placeholder: !regionText }">
            {{ regionText || '请选择省 / 市 / 区' }}
          </view>
        </picker>
      </view>
      <view class="form-row">
        <text class="form-label">详细地址</text>
        <input class="form-input" v-model="form.detail" placeholder="街道、楼牌号等" />
      </view>
      <view class="form-row">
        <text class="form-label">设为默认</text>
        <switch :checked="form.isDefault" color="#e1251b" @change="onDefaultChange" />
      </view>
    </view>

    <button class="save-btn" :disabled="saving" @click="save">{{ saving ? '保存中...' : '保存' }}</button>
  </view>
</template>

<script>
import { getAddressList, addAddress, updateAddress } from '../../api/address'

export default {
  data() {
    return {
      id: null,
      saving: false,
      regionText: '',
      form: {
        name: '',
        phone: '',
        province: '',
        city: '',
        district: '',
        detail: '',
        isDefault: false
      }
    }
  },
  onLoad(options) {
    if (options.id) {
      this.id = Number(options.id)
      uni.setNavigationBarTitle({ title: '编辑地址' })
      this.loadDetail(this.id)
    } else {
      uni.setNavigationBarTitle({ title: '新增地址' })
    }
  },
  methods: {
    async loadDetail(id) {
      try {
        const list = (await getAddressList()) || []
        const a = list.find(x => Number(x.id) === id)
        if (a) {
          this.form = {
            name: a.name,
            phone: a.phone,
            province: a.province,
            city: a.city,
            district: a.district,
            detail: a.detail,
            isDefault: !!a.isDefault
          }
          this.regionText = [a.province, a.city, a.district].filter(Boolean).join(' ')
        }
      } catch (e) {}
    },
    onRegionChange(e) {
      const [province, city, district] = e.detail.value
      this.form.province = province
      this.form.city = city
      this.form.district = district
      this.regionText = province + ' ' + city + ' ' + district
    },
    onDefaultChange(e) {
      this.form.isDefault = e.detail.value
    },
    async save() {
      if (!this.form.name) {
        uni.showToast({ title: '请填写收货人', icon: 'none' })
        return
      }
      if (!this.form.phone || !/^1\d{10}$/.test(this.form.phone)) {
        uni.showToast({ title: '请填写正确的手机号', icon: 'none' })
        return
      }
      if (!this.form.province) {
        uni.showToast({ title: '请选择所在地区', icon: 'none' })
        return
      }
      if (!this.form.detail) {
        uni.showToast({ title: '请填写详细地址', icon: 'none' })
        return
      }
      this.saving = true
      try {
        if (this.id) {
          await updateAddress(this.id, this.form)
        } else {
          await addAddress(this.form)
        }
        uni.showToast({ title: '保存成功', icon: 'success' })
        setTimeout(() => uni.navigateBack(), 500)
      } catch (e) {
        // 错误已在 request 层提示
      } finally {
        this.saving = false
      }
    }
  }
}
</script>

<style>
.edit-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20rpx;
}
.card {
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 8rpx 24rpx;
}
.form-row {
  display: flex;
  align-items: center;
  min-height: 96rpx;
  border-bottom: 1rpx solid #f5f5f5;
}
.form-row:last-child {
  border-bottom: none;
}
.form-label {
  width: 160rpx;
  font-size: 28rpx;
  color: #333333;
  flex-shrink: 0;
}
.form-input {
  flex: 1;
  font-size: 28rpx;
  color: #333333;
}
.form-picker {
  flex: 1;
  font-size: 28rpx;
  color: #333333;
}
.form-picker.placeholder {
  color: #999999;
}
.save-btn {
  margin-top: 40rpx;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 44rpx;
  background-color: #e1251b;
  color: #ffffff;
  font-size: 30rpx;
}
.save-btn::after {
  border: none;
}
.save-btn[disabled] {
  background-color: #f0a09a;
  color: #ffffff;
}
</style>
