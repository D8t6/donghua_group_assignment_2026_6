<template>
  <image 
    class="image"
    :src="finalSrc"
    :mode="mode"
    :style="imageStyle"
    @error="handleError"
  />
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps({
  src: { type: String, default: '' },
  mode: { type: String, default: 'aspectFill' },
  width: { type: String, default: '100%' },
  height: { type: String, default: '100%' },
  bgColor: { type: String, default: '#f8f8f8' },
})

const hasError = ref(false)

const defaultSrc = '/static/images/placeholder.png'

const finalSrc = computed(() => {
  if (hasError.value || !props.src) {
    return defaultSrc
  }
  return props.src
})

const imageStyle = computed(() => ({
  width: props.width,
  height: props.height,
  backgroundColor: props.bgColor,
}))

const handleError = () => {
  hasError.value = true
}
</script>

<style lang="scss" scoped>
.image {
  display: block;
}
</style>
