<script setup lang="ts">
import { computed } from 'vue'
import { NButton } from 'naive-ui'
import { getPresetById } from '../constants/cardPresets'
import type { Card } from '../types'
import { formatCardGroups } from '../utils/cardFormat'
import IconEdit from './icons/IconEdit.vue'

const props = defineProps<{
  card: Card
  selected?: boolean
}>()

defineEmits<{
  select: []
  edit: []
}>()

const preset = computed(() => getPresetById(props.card.presetId))
const groups = computed(() => formatCardGroups(props.card.value, true))
</script>

<template>
  <article
    class="simple-card"
    :class="{ 'simple-card--selected': selected }"
    :style="{
      background: preset.gradient,
      color: preset.textColor,
    }"
    role="button"
    tabindex="0"
    @click="$emit('select')"
    @keydown.enter="$emit('select')"
  >
    <div class="simple-card__top">
      <span class="simple-card__brand">AIME</span>
      <NButton
        circle
        quaternary
        size="tiny"
        class="simple-card__edit"
        title="编辑"
        @click.stop="$emit('edit')"
      >
        <IconEdit class="simple-card__edit-icon" />
      </NButton>
    </div>

    <div class="simple-card__main">
      <p class="simple-card__note">{{ card.note || '未命名' }}</p>
      <p class="simple-card__number">
        <span v-for="(g, i) in groups" :key="i" class="simple-card__group">{{ g }}</span>
      </p>
    </div>

    <footer class="simple-card__foot">
      <span v-if="selected" class="simple-card__tag">已选</span>
    </footer>
  </article>
</template>

<style scoped>
.simple-card {
  position: relative;
  width: 100%;
  aspect-ratio: var(--card-ratio, 85.6 / 54);
  border-radius: 10px;
  padding: 10px 12px 8px;
  cursor: pointer;
  border: 1.5px solid transparent;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;
  display: flex;
  flex-direction: column;
}

.simple-card:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
}

.simple-card--selected {
  border-color: currentColor;
  box-shadow: 0 0 0 2px color-mix(in srgb, currentColor 30%, transparent);
}

.simple-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.simple-card__brand {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  opacity: 0.88;
}

.simple-card__edit {
  width: 26px;
  height: 26px;
}

.simple-card__edit-icon {
  width: 14px;
  height: 14px;
  display: block;
}

.simple-card__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  padding: 2px 0;
  min-height: 0;
}

.simple-card__note {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.2;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.simple-card__number {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 6px;
  font-family: ui-monospace, 'Consolas', monospace;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  line-height: 1.3;
  opacity: 0.92;
}

.simple-card__group {
  white-space: nowrap;
}

.simple-card__foot {
  flex-shrink: 0;
  display: flex;
  justify-content: flex-end;
  min-height: 0.9rem;
}

.simple-card__tag {
  font-size: 0.6rem;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.25);
}
</style>
