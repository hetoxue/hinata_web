<script setup lang="ts">
import { CARD_PRESETS } from '../constants/cardPresets'

const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="preset-grid" role="listbox" aria-label="卡面配色">
    <button
      v-for="p in CARD_PRESETS"
      :key="p.id"
      type="button"
      class="preset-item"
      :class="{ 'preset-item--active': model === p.id }"
      :style="{ background: p.gradient, color: p.textColor }"
      :aria-selected="model === p.id"
      @click="model = p.id"
    >
      <span class="preset-item__name">{{ p.name }}</span>
    </button>
  </div>
</template>

<style scoped>
.preset-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

@media (max-width: 400px) {
  .preset-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.preset-item {
  aspect-ratio: 1.6 / 1;
  border: 2px solid transparent;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: flex-end;
  padding: 8px 10px;
  transition: transform 0.15s, border-color 0.15s;
}

.preset-item:hover {
  transform: scale(1.02);
}

.preset-item--active {
  border-color: var(--n-primary-color, #18a058);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--n-primary-color, #18a058) 30%, transparent);
}

.preset-item__name {
  font-size: 0.8rem;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
}
</style>
