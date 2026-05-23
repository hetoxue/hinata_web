import { buildRequestUrl } from '../constants'
import type { LoginResult } from '../types'

/** 与常见浏览器 curl 一致的请求头 */
function buildHeaders(): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Accept: '*/*',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    Origin: 'https://aime-ws.neri.moe',
    Referer: 'https://aime-ws.neri.moe/',
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'sec-ch-ua': '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brand";v="24"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"Windows"',
    'sec-fetch-dest': 'empty',
    'sec-fetch-mode': 'cors',
    'sec-fetch-site': 'same-origin',
  }
}

export async function sendAimeLogin(
  endpoint: string,
  cardValue: string,
  once = false,
): Promise<LoginResult> {
  const url = buildRequestUrl(endpoint)
  const body = JSON.stringify({
    type: 'aime',
    value: cardValue,
    once,
  })

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: buildHeaders(),
      body,
    })
    const text = await res.text()
    return {
      ok: res.ok,
      status: res.status,
      statusText: res.statusText,
      body: text,
    }
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e)
    return {
      ok: false,
      status: 0,
      statusText: 'Network Error',
      body: '',
      error: message,
    }
  }
}
