<template>
  <div class="product-image-wrapper" :style="wrapperStyle">
    <img
      v-if="!broken"
      :src="src"
      :alt="alt"
      :style="imgStyle"
      @error="onError"
      @load="loaded = true"
      v-show="loaded"
    />
    <div v-if="!loaded || broken" class="placeholder" :style="placeholderStyle">
      <span class="placeholder-brand">{{ brand }}</span>
      <span class="placeholder-name">{{ shortName }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = withDefaults(defineProps<{
  src: string
  alt?: string
  brand?: string
  name?: string
  width?: number | string
  height?: number | string
}>(), {
  alt: '',
  brand: '',
  name: '',
})

const loaded = ref(false)
const broken = ref(false)

function onError() {
  broken.value = true
  loaded.value = false
}

const shortName = computed(() => {
  const n = props.name || props.alt || ''
  return n.length > 10 ? n.slice(0, 10) + '…' : n
})

const wrapperStyle = computed(() => ({
  width: props.width ? (typeof props.width === 'number' ? props.width + 'px' : props.width) : '100%',
  height: props.height ? (typeof props.height === 'number' ? props.height + 'px' : props.height) : '100%',
}))

const imgStyle = computed(() => ({
  width: '100%',
  height: '100%',
  objectFit: 'cover' as const,
}))

/* 根据品牌生成固定颜色 */
function hashColor(str: string): string {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  const colors = ['#E1251B', '#FF6A00', '#2196F3', '#4CAF50', '#9C27B0', '#FF9800', '#00BCD4', '#795548', '#607D8B', '#F44336']
  return colors[Math.abs(hash) % colors.length]
}

const placeholderStyle = computed(() => ({
  background: `linear-gradient(135deg, ${hashColor(props.brand || props.alt)}, ${hashColor((props.brand || props.alt) + '1')})`,
}))
</script>

<style scoped>
.product-image-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: inherit;
}

.product-image-wrapper img {
  display: block;
}

.placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  gap: 4px;
}

.placeholder-brand {
  font-size: 0.9rem;
  opacity: 0.9;
}

.placeholder-name {
  font-size: 0.75rem;
  opacity: 0.7;
}
</style>
