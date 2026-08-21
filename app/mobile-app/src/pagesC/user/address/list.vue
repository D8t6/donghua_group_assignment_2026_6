<template>
  <view class="address-list-page">
    <scroll-view scroll-y class="address-scroll">
      <view v-if="addresses.length === 0" class="empty">
        <MyEmpty text="暂无收货地址" />
      </view>
      <view v-else class="address-list">
        <AddressCard 
          v-for="addr in addresses" 
          :key="addr.id" 
          :address="addr"
          :show-edit="true"
          @select="selectAddress(addr)"
          @edit="editAddress(addr)"
        />
      </view>
    </scroll-view>
    
    <view class="add-btn" @tap="addAddress">
      <text>+ 新增收货地址</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import MyEmpty from '@/components/base/MyEmpty.vue'
import AddressCard from '@/components/business/AddressCard.vue'
import { getAddressList } from '@/services/address'
import type { Address } from '@/types'

const addresses = ref<Address[]>([])

onMounted(async () => {
  try {
    addresses.value = await getAddressList()
  } catch (e) {
    console.error('获取地址列表失败', e)
  }
})

function selectAddress(addr: Address) {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  const options = currentPage.$page?.options || currentPage.options || {}
  
  if (options.select === '1') {
    uni.$emit('selectAddress', addr)
    uni.navigateBack()
  }
}

function editAddress(addr: Address) {
  // 暂不支持编辑，提示用户
  uni.showToast({ title: '编辑功能开发中', icon: 'none' })
}

function addAddress() {
  // 暂不支持新增，提示用户
  uni.showToast({ title: '新增功能开发中', icon: 'none' })
}
</script>

<style lang="scss" scoped>
.address-list-page {
  min-height: 100vh;
  background: #F5F5F5;
  padding-bottom: 120rpx;
}

.address-scroll {
  height: calc(100vh - 120rpx);
  padding: 16rpx;
}

.empty {
  padding: 120rpx 0;
}

.add-btn {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100rpx;
  background: #E1251B;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30rpx;
  color: #FFFFFF;
}
</style>
