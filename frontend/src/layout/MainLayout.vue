<template>
  <div class="main-layout">
    <HeaderNav />
    <main class="page-main">
      <router-view />
    </main>
    <FooterBar />
  </div>
</template>

<script setup lang="ts">
import HeaderNav from './HeaderNav.vue'
import FooterBar from './FooterBar.vue'
</script>

<style scoped lang="scss">
.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page-main {
  flex: 1;
  padding-top: 104px;
}
</style>
