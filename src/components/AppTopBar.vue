<script setup lang="ts">
import { computed } from 'vue'
import { NButton, NSpace } from 'naive-ui'
import IconBack from './icons/IconBack.vue'
import IconSettings from './icons/IconSettings.vue'
import IconThemeAuto from './icons/IconThemeAuto.vue'
import IconThemeDark from './icons/IconThemeDark.vue'
import IconThemeLight from './icons/IconThemeLight.vue'
import { useTheme } from '../composables/useTheme'
import type { ColorMode } from '../types/theme'

defineProps<{
  showBack?: boolean
}>()

defineEmits<{
  back: []
  settings: []
}>()

const colorMode = defineModel<ColorMode>('colorMode', { required: true })
const { cycleColorMode, colorModeLabel } = useTheme()

const themeIcon = computed(() => {
  if (colorMode.value === 'light') return IconThemeLight
  if (colorMode.value === 'dark') return IconThemeDark
  return IconThemeAuto
})

const themeTitle = computed(() => {
  const next =
    colorMode.value === 'auto' ? 'light' : colorMode.value === 'light' ? 'dark' : 'auto'
  return `${colorModeLabel()}，点击切换为${colorModeLabel(next)}`
})

function onCycleTheme() {
  cycleColorMode()
}
</script>

<template>
  <header class="topbar">
    <div class="topbar__inner">
      <NSpace align="center" :size="4" :wrap="false">
        <NButton
          v-if="showBack"
          circle
          quaternary
          class="icon-btn"
          title="返回"
          @click="$emit('back')"
        >
          <IconBack class="icon-svg" />
        </NButton>
        <h1 class="topbar__title">Aime在线刷卡</h1>
      </NSpace>
      <NSpace align="center" :size="4" :wrap="false">
        <NButton
          circle
          quaternary
          class="icon-btn"
          :title="themeTitle"
          @click="onCycleTheme"
        >
          <component :is="themeIcon" class="icon-svg" />
        </NButton>
        <NButton
          v-if="!showBack"
          circle
          quaternary
          class="icon-btn"
          title="设置"
          @click="$emit('settings')"
        >
          <IconSettings class="icon-svg" />
        </NButton>
      </NSpace>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 300;
  background: color-mix(in srgb, var(--app-bg) 88%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--app-border);
}

.topbar__inner {
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: var(--topbar-height, 48px);
  padding: 6px var(--page-padding-x, 20px);
}

.topbar__title {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.icon-btn {
  width: 40px;
  height: 40px;
}

.icon-btn :deep(.n-button__content) {
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-svg {
  width: 22px;
  height: 22px;
  display: block;
}
</style>
