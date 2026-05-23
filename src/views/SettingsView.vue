<script setup lang="ts">
import { computed } from 'vue'
import { NForm, NFormItem, NInput } from 'naive-ui'
import { buildPreviewUrl } from '../constants'
import { useStorage } from '../composables/useStorage'

const { state, updateSettings } = useStorage()

const endpoint = computed({
  get: () => state.value.settings.endpoint,
  set: (v: string) => updateSettings({ endpoint: v }),
})

const previewUrl = computed(() => buildPreviewUrl(endpoint.value))
</script>

<template>
  <section class="settings-page block--compact">
    <h2 class="section-heading">端点配置</h2>
    <NForm label-placement="top" size="small" :show-feedback="false">
      <NFormItem label="Path 后缀" :show-label="true">
        <NInput
          v-model:value="endpoint"
          placeholder="aime_test111"
          clearable
          size="small"
        />
      </NFormItem>
      <NFormItem label="URL 预览">
        <code class="url-preview">{{ previewUrl }}</code>
      </NFormItem>
    </NForm>
  </section>
</template>

<style scoped>
.settings-page {
  padding-bottom: 8px;
}

.settings-page :deep(.n-form-item) {
  margin-bottom: 10px;
}

.settings-page :deep(.n-form-item-label) {
  padding-bottom: 2px !important;
  font-size: 0.8125rem;
}

.url-preview {
  display: block;
  width: 100%;
  font-family: ui-monospace, monospace;
  font-size: 0.75rem;
  word-break: break-all;
  padding: 6px 8px;
  border-radius: 6px;
  background: var(--app-code-bg);
  line-height: 1.35;
}

</style>
