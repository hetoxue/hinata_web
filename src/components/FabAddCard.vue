<script setup lang="ts">
import IconPlus from './icons/IconPlus.vue'

defineEmits<{
  click: []
}>()
</script>

<template>
  <button type="button" class="fab" title="添加卡片" aria-label="添加卡片" @click="$emit('click')">
    <IconPlus class="fab__icon" />
  </button>
</template>

<style scoped>
.fab {
  position: fixed;
  right: 14px;
  bottom: max(14px, env(safe-area-inset-bottom, 0px));
  z-index: 250;
  width: 50px;
  height: 50px;
  border: none;
  border-radius: 50%;
  background: var(--n-primary-color, #18a058);
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 4px 14px color-mix(in srgb, var(--n-primary-color, #18a058) 45%, transparent),
    0 2px 6px rgba(0, 0, 0, 0.2);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.fab:hover {
  transform: scale(1.06);
  box-shadow:
    0 6px 20px color-mix(in srgb, var(--n-primary-color, #18a058) 50%, transparent),
    0 4px 10px rgba(0, 0, 0, 0.22);
}

.fab:active {
  transform: scale(0.96);
}

.fab__icon {
  width: 26px;
  height: 26px;
}
</style>
