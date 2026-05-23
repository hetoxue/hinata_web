export const STORAGE_KEY = 'aime-remote-login-v2'
export const STORAGE_KEY_LEGACY = 'aime-remote-login-v1'

export const DEFAULT_ENDPOINT = 'aime_test111'

export const REMOTE_ORIGIN = 'https://aime-ws.neri.moe'

/** 开发环境经 Vite 代理；生产直连（可能受 CORS 限制） */
export function getBaseUrl(): string {
  return import.meta.env.DEV ? '/aime-ws' : REMOTE_ORIGIN
}

export function buildRequestUrl(endpoint: string): string {
  const trimmed = endpoint.replace(/^\/+|\/+$/g, '')
  return `${getBaseUrl()}/${trimmed}`
}

export function buildPreviewUrl(endpoint: string): string {
  const trimmed = endpoint.replace(/^\/+|\/+$/g, '')
  return `${REMOTE_ORIGIN}/${trimmed}`
}
