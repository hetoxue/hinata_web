<script setup lang="ts">
import { ref } from 'vue'
import AppTopBar from './components/AppTopBar.vue'
import { useTheme } from './composables/useTheme'
import HomeView from './views/HomeView.vue'
import SettingsView from './views/SettingsView.vue'

type Page = 'home' | 'settings'

const page = ref<Page>('home')
const { colorMode } = useTheme()

function goSettings() {
  page.value = 'settings'
}

function goHome() {
  page.value = 'home'
}
</script>

<template>
  <div class="app-shell">
    <AppTopBar
      v-model:color-mode="colorMode"
      :show-back="page === 'settings'"
      @back="goHome"
      @settings="goSettings"
    />
    <main>
      <HomeView v-if="page === 'home'" />
      <SettingsView v-else />
    </main>
  </div>
</template>
