<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { useUserStore } from './stores/user'
import { useCartStore } from './stores/cart'

onLaunch(() => {
  console.log('App Launch')
  // 初始化用户状态
  const userStore = useUserStore()
  userStore.initFromStorage()
  // 初始化购物车
  const cartStore = useCartStore()
  cartStore.initFromStorage()
})

onShow(() => {
  console.log('App Show')
})

onHide(() => {
  console.log('App Hide')
})
</script>

<style lang="scss">
@import './styles/global.scss';

page {
  background-color: #F5F5F5;
  font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif;
}
</style>
