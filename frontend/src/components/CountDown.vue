<template>
  <div class="countdown">
    <span class="label">{{ label }}</span>
    <div class="time-blocks">
      <span class="time-block">{{ hh }}</span>
      <span class="time-sep">:</span>
      <span class="time-block">{{ mm }}</span>
      <span class="time-sep">:</span>
      <span class="time-block">{{ ss }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = withDefaults(defineProps<{
  targetHours?: number
  label?: string
}>(), {
  targetHours: 4,
  label: '距结束'
})

const hh = ref('00')
const mm = ref('00')
const ss = ref('00')

let timer: any = null

function calc() {
  const now = Date.now()
  const target = now + props.targetHours * 3600 * 1000
  const diff = Math.max(0, target - now)
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  hh.value = String(h).padStart(2, '0')
  mm.value = String(m).padStart(2, '0')
  ss.value = String(s).padStart(2, '0')
}

onMounted(() => {
  calc()
  timer = setInterval(calc, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped lang="scss">
.countdown {
  display: flex;
  align-items: center;
  gap: 8px;

  .label {
    font-size: 0.85rem;
    color: var(--color-text-secondary);
  }

  .time-blocks {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .time-block {
    background: #2c2c2c;
    color: white;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 1.1rem;
    min-width: 32px;
    text-align: center;
  }

  .time-sep {
    color: var(--color-price);
    font-weight: 700;
    font-size: 1.1rem;
  }
}
</style>
