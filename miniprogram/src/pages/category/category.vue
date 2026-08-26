<template>
  <view class="category-page">
    <!-- 左侧一级分类 -->
    <scroll-view scroll-y class="left">
      <view
        class="left-item"
        :class="{ active: activeIndex === i }"
        v-for="(c, i) in categories"
        :key="c.id"
        @click="selectCategory(c, i)"
      >
        <text>{{ c.name }}</text>
      </view>
    </scroll-view>

    <!-- 右侧二级/三级分类 -->
    <scroll-view scroll-y class="right">
      <view class="right-group" v-for="c in rightList" :key="c.id">
        <view class="right-title">{{ c.name }}</view>
        <view class="right-children">
          <!-- 有三级分类：展示三级 -->
          <template v-if="c.children && c.children.length">
            <view class="right-child" v-for="child in c.children" :key="child.id" @click="goList(child)">
              <text>{{ child.name }}</text>
            </view>
          </template>
          <!-- 无三级：二级自身可点 -->
          <view class="right-child" v-else @click="goList(c)">
            <text>全部</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { getCategoryTree } from '../../api/category'

export default {
  data() {
    return {
      categories: [],
      rightList: [],
      activeIndex: 0
    }
  },
  onLoad() {
    this.load()
  },
  methods: {
    async load() {
      try {
        const tree = await getCategoryTree()
        this.categories = (tree || []).filter(c => c.parentId === 0)
        if (this.categories.length) {
          this.rightList = this.categories[0].children || []
        }
      } catch (e) {
        console.error('分类加载失败', e)
      }
    },
    selectCategory(c, i) {
      this.activeIndex = i
      this.rightList = c.children || []
    },
    goList(c) {
      uni.navigateTo({ url: '/pages/product/list?categoryId=' + c.id + '&title=' + encodeURIComponent(c.name) })
    }
  }
}
</script>

<style>
.category-page {
  display: flex;
  height: 100vh;
}
.left {
  width: 180rpx;
  background-color: #f5f5f5;
  height: 100%;
}
.left-item {
  padding: 32rpx 0;
  text-align: center;
  font-size: 26rpx;
  color: #333333;
}
.left-item.active {
  background-color: #ffffff;
  color: #e1251b;
  font-weight: 700;
  border-left: 6rpx solid #e1251b;
}
.right {
  flex: 1;
  height: 100%;
  background-color: #ffffff;
  padding: 24rpx;
  box-sizing: border-box;
}
.right-title {
  font-size: 28rpx;
  font-weight: 700;
  color: #333333;
  margin: 20rpx 0;
}
.right-children {
  display: flex;
  flex-wrap: wrap;
}
.right-child {
  width: 33.33%;
  text-align: center;
  margin-bottom: 24rpx;
}
.right-child text {
  display: inline-block;
  font-size: 24rpx;
  color: #666666;
  padding: 12rpx 24rpx;
  background-color: #f5f5f5;
  border-radius: 8rpx;
}
</style>
