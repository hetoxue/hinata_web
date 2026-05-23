import { ref, watch } from 'vue'
import { DEFAULT_PRESET_ID } from '../constants/cardPresets'
import { DEFAULT_ENDPOINT, STORAGE_KEY, STORAGE_KEY_LEGACY } from '../constants'
import type { AppState, Card, Settings } from '../types'

function uid(): string {
  return crypto.randomUUID()
}

function defaultState(): AppState {
  return {
    settings: { endpoint: DEFAULT_ENDPOINT },
    cards: [],
  }
}

interface LegacyCard {
  id: string
  packId?: string
  value: string
  note: string
  presetId?: string
  createdAt: number
}

interface LegacyState {
  settings?: Settings
  packs?: unknown[]
  cards?: LegacyCard[]
}

function migrateRaw(raw: string): AppState | null {
  try {
    const parsed = JSON.parse(raw) as AppState | LegacyState
    if (!parsed.settings?.endpoint) return null

    const cards = Array.isArray(parsed.cards)
      ? parsed.cards.map((c) => ({
          id: c.id,
          value: c.value,
          note: c.note ?? '',
          presetId: c.presetId ?? DEFAULT_PRESET_ID,
          createdAt: c.createdAt ?? Date.now(),
        }))
      : []

    return { settings: parsed.settings, cards }
  } catch {
    return null
  }
}

function loadState(): AppState {
  const current = localStorage.getItem(STORAGE_KEY)
  if (current) {
    const migrated = migrateRaw(current)
    if (migrated) return migrated
  }

  const legacy = localStorage.getItem(STORAGE_KEY_LEGACY)
  if (legacy) {
    const migrated = migrateRaw(legacy)
    if (migrated) return migrated
  }

  return defaultState()
}

function saveState(state: AppState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

const state = ref<AppState>(loadState())

watch(state, (v) => saveState(v), { deep: true })

export function useStorage() {
  function updateSettings(partial: Partial<Settings>): void {
    state.value.settings = { ...state.value.settings, ...partial }
  }

  function addCard(value: string, note: string, presetId: string): Card | null {
    const trimmed = value.replace(/\s/g, '')
    if (!/^\d{20}$/.test(trimmed)) return null
    const card: Card = {
      id: uid(),
      value: trimmed,
      note: note.trim(),
      presetId,
      createdAt: Date.now(),
    }
    state.value.cards.push(card)
    return card
  }

  function updateCard(
    cardId: string,
    patch: Partial<Pick<Card, 'value' | 'note' | 'presetId'>>,
  ): boolean {
    const card = state.value.cards.find((c) => c.id === cardId)
    if (!card) return false
    if (patch.value !== undefined) {
      const trimmed = patch.value.replace(/\s/g, '')
      if (!/^\d{20}$/.test(trimmed)) return false
      card.value = trimmed
    }
    if (patch.note !== undefined) card.note = patch.note
    if (patch.presetId !== undefined) card.presetId = patch.presetId
    return true
  }

  function deleteCard(cardId: string): void {
    state.value.cards = state.value.cards.filter((c) => c.id !== cardId)
  }

  return {
    state,
    updateSettings,
    addCard,
    updateCard,
    deleteCard,
  }
}
