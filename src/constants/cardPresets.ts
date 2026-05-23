export interface CardPreset {
  id: string
  name: string
  gradient: string
  textColor: '#ffffff' | '#1e293b'
}

export const CARD_PRESETS: CardPreset[] = [
  {
    id: 'ocean',
    name: '海洋',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    textColor: '#ffffff',
  },
  {
    id: 'violet',
    name: '紫罗兰',
    gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    textColor: '#1e293b',
  },
  {
    id: 'sunset',
    name: '晚霞',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    textColor: '#1e293b',
  },
  {
    id: 'forest',
    name: '森林',
    gradient: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)',
    textColor: '#ffffff',
  },
  {
    id: 'slate',
    name: '岩灰',
    gradient: 'linear-gradient(135deg, #536976 0%, #292e49 100%)',
    textColor: '#ffffff',
  },
  {
    id: 'coral',
    name: '珊瑚',
    gradient: 'linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)',
    textColor: '#1e293b',
  },
]

export const DEFAULT_PRESET_ID = 'ocean'

export function getPresetById(id: string): CardPreset {
  return CARD_PRESETS.find((p) => p.id === id) ?? CARD_PRESETS[0]
}
