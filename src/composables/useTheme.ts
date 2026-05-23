import { computed, ref, watch } from 'vue'
import type { ColorMode } from '../types/theme'

const STORAGE_KEY = 'aime-color-mode'

const colorMode = ref<ColorMode>(
  (localStorage.getItem(STORAGE_KEY) as ColorMode) || 'auto',
)

const systemDark = ref(window.matchMedia('(prefers-color-scheme: dark)').matches)

const media = window.matchMedia('(prefers-color-scheme: dark)')
media.addEventListener('change', (e) => {
  systemDark.value = e.matches
})

const isDark = computed(() => {
  if (colorMode.value === 'auto') return systemDark.value
  return colorMode.value === 'dark'
})

watch(colorMode, (m) => localStorage.setItem(STORAGE_KEY, m))

const COLOR_MODE_ORDER: ColorMode[] = ['auto', 'light', 'dark']

const COLOR_MODE_LABEL: Record<ColorMode, string> = {
  auto: '跟随系统',
  light: '浅色模式',
  dark: '深色模式',
}

export function useTheme() {
  function setColorMode(mode: ColorMode) {
    colorMode.value = mode
  }

  function cycleColorMode() {
    const i = COLOR_MODE_ORDER.indexOf(colorMode.value)
    colorMode.value = COLOR_MODE_ORDER[(i + 1) % COLOR_MODE_ORDER.length]
  }

  function colorModeLabel(mode: ColorMode = colorMode.value) {
    return COLOR_MODE_LABEL[mode]
  }

  return { colorMode, isDark, setColorMode, cycleColorMode, colorModeLabel }
}
