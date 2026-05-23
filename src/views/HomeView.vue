<script setup lang="ts">
import { computed, ref } from 'vue'
import { NButton, useDialog, useMessage } from 'naive-ui'
import { sendAimeLogin } from '../api/login'
import AimeCardFace from '../components/AimeCardFace.vue'
import CardFormModal from '../components/CardFormModal.vue'
import FabAddCard from '../components/FabAddCard.vue'
import { useStorage } from '../composables/useStorage'
import { maskCard } from '../utils/cardFormat'
import type { Card } from '../types'

const message = useMessage()
const dialog = useDialog()
const { state, addCard, updateCard, deleteCard } = useStorage()

const selectedCardId = ref<string | null>(null)
const loginLoading = ref(false)
const formShow = ref(false)
const formMode = ref<'add' | 'edit'>('add')
const editingCard = ref<Card | null>(null)

const selectedCard = computed(
  () => state.value.cards.find((c) => c.id === selectedCardId.value) ?? null,
)

function formatResultMessage(result: {
  status: number
  statusText: string
  body: string
  error?: string
}) {
  const body = result.body?.trim()
  const snippet = body ? (body.length > 80 ? `${body.slice(0, 80)}…` : body) : ''
  const base = `${result.status} ${result.statusText}`
  return snippet ? `${base} · ${snippet}` : base
}

function openAdd() {
  formMode.value = 'add'
  editingCard.value = null
  formShow.value = true
}

function openEdit(card: Card) {
  formMode.value = 'edit'
  editingCard.value = card
  formShow.value = true
}

function onFormSubmit(payload: { value: string; note: string; presetId: string }) {
  if (formMode.value === 'add') {
    const card = addCard(payload.value, payload.note, payload.presetId)
    if (!card) {
      message.error('卡号须为 20 位数字')
      return
    }
    selectedCardId.value = card.id
    formShow.value = false
    message.success('卡片已添加')
    return
  }

  if (!editingCard.value) return
  const ok = updateCard(editingCard.value.id, payload)
  if (!ok) {
    message.error('保存失败，请检查卡号格式')
    return
  }
  formShow.value = false
  message.success('已保存修改')
}

function onFormDelete() {
  if (!editingCard.value) return
  const card = editingCard.value
  dialog.warning({
    title: '删除卡片',
    content: `确定删除 ${maskCard(card.value)}？`,
    positiveText: '删除',
    negativeText: '取消',
    onPositiveClick: () => {
      deleteCard(card.id)
      if (selectedCardId.value === card.id) selectedCardId.value = null
      formShow.value = false
      message.success('已删除')
    },
  })
}

function selectCard(id: string) {
  selectedCardId.value = selectedCardId.value === id ? null : id
}

async function handleSendLogin() {
  const card = selectedCard.value
  if (!card) {
    message.warning('请先选择一张卡片')
    return
  }
  const endpoint = state.value.settings.endpoint.trim()
  if (!endpoint) {
    message.warning('请先在设置中配置端点')
    return
  }

  loginLoading.value = true
  try {
    const result = await sendAimeLogin(endpoint, card.value, false)
    const detail = formatResultMessage(result)
    if (result.ok) {
      message.success(`刷卡成功：${detail}`, { duration: 5000 })
    } else {
      message.error(result.error ? `${result.error}` : `刷卡失败：${detail}`, {
        duration: 6000,
      })
    }
  } finally {
    loginLoading.value = false
  }
}
</script>

<template>
  <section class="block block--compact block--send">
    <h2 class="section-heading">发送刷卡请求</h2>
    <p v-if="selectedCard" class="hint hint--tight">
      {{ selectedCard.note || '未命名' }} · {{ maskCard(selectedCard.value) }}
    </p>
    <p v-else class="hint hint--muted hint--tight">选择下方卡片后发送</p>
    <NButton
      type="primary"
      size="medium"
      :loading="loginLoading"
      :disabled="!selectedCard"
      @click="handleSendLogin"
    >
      发送刷卡请求
    </NButton>
  </section>

  <section class="block block--cards">
    <h2 class="section-heading">我的卡片</h2>
    <div class="card-wall">
      <AimeCardFace
        v-for="card in state.cards"
        :key="card.id"
        :card="card"
        :selected="selectedCardId === card.id"
        @select="selectCard(card.id)"
        @edit="openEdit(card)"
      />
    </div>
    <p v-if="state.cards.length === 0" class="hint hint--muted hint--tight">暂无卡片，点右下角 +</p>
  </section>

  <FabAddCard @click="openAdd" />

  <CardFormModal
    v-model:show="formShow"
    :mode="formMode"
    :card="editingCard"
    @submit="onFormSubmit"
    @delete="onFormDelete"
  />
</template>
