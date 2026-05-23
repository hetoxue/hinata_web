<script setup lang="ts">
import { watch } from 'vue'
import {
  NConfigProvider,
  NDialogProvider,
  NMessageProvider,
  darkTheme,
  dateZhCN,
  zhCN,
} from 'naive-ui'
import MainView from './MainView.vue'
import { useTheme } from './composables/useTheme'
import './style.css'

const { isDark } = useTheme()

watch(
  isDark,
  (dark) => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  },
  { immediate: true },
)
</script>

<template>
  <NConfigProvider :locale="zhCN" :date-locale="dateZhCN" :theme="isDark ? darkTheme : null">
    <NMessageProvider>
      <NDialogProvider>
        <MainView />
      </NDialogProvider>
    </NMessageProvider>
  </NConfigProvider>
</template>
