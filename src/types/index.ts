export interface Settings {
  endpoint: string
}

export interface Card {
  id: string
  value: string
  note: string
  presetId: string
  createdAt: number
}

export interface AppState {
  settings: Settings
  cards: Card[]
}

export interface LoginResult {
  ok: boolean
  status: number
  statusText: string
  body: string
  error?: string
}
