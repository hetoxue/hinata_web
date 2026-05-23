<script setup lang="ts">
import { ref, watch } from 'vue'
import { NButton, NForm, NFormItem, NInput, NModal, NSpace } from 'naive-ui'
import { DEFAULT_PRESET_ID } from '../constants/cardPresets'
import GradientPresetPicker from './GradientPresetPicker.vue'
import type { Card } from '../types'

const props = defineProps<{
  show: boolean
  mode: 'add' | 'edit'
  card?: Card | null
}>()

const emit = defineEmits<{
  'update:show': [boolean]
  submit: [payload: { value: string; note: string; presetId: string }]
  delete: []
}>()

const value = ref('')
const note = ref('')
const presetId = ref(DEFAULT_PRESET_ID)

watch(
  () => props.show,
  (open) => {
    if (!open) return
    if (props.mode === 'edit' && props.card) {
      value.value = props.card.value
      note.value = props.card.note
      presetId.value = props.card.presetId
    } else {
      value.value = ''
      note.value = ''
      presetId.value = DEFAULT_PRESET_ID
    }
  },
)

function close() {
  emit('update:show', false)
}

function onSubmit() {
  emit('submit', {
    value: value.value,
    note: note.value,
    presetId: presetId.value,
  })
}
</script>

<template>
  <NModal
    :show="show"
    preset="card"
    :title="mode === 'add' ? '添加卡片' : '编辑卡片'"
    style="width: min(440px, 92vw)"
    :mask-closable="false"
    @update:show="emit('update:show', $event)"
  >
    <NForm label-placement="top">
      <NFormItem label="卡号（20 位数字）">
        <NInput
          v-model:value="value"
          placeholder="11111111111111111111"
          maxlength="20"
          show-count
        />
      </NFormItem>
      <NFormItem label="备注">
        <NInput v-model:value="note" placeholder="例如：主力卡" />
      </NFormItem>
      <NFormItem label="卡面配色">
        <GradientPresetPicker v-model="presetId" />
      </NFormItem>
    </NForm>
    <template #footer>
      <NSpace justify="space-between" style="width: 100%">
        <NButton v-if="mode === 'edit'" type="error" tertiary @click="emit('delete')">
          删除
        </NButton>
        <span v-else />
        <NSpace>
          <NButton @click="close">取消</NButton>
          <NButton type="primary" @click="onSubmit">保存</NButton>
        </NSpace>
      </NSpace>
    </template>
  </NModal>
</template>
