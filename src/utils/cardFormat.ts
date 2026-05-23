export function maskCard(value: string): string {
  if (value.length <= 8) return value
  return `${value.slice(0, 4)} **** **** ${value.slice(-4)}`
}

/** 20 位卡号分成 5 组显示 */
export function formatCardGroups(value: string, mask = true): string[] {
  const v = value.replace(/\s/g, '')
  const groups: string[] = []
  for (let i = 0; i < 20; i += 4) {
    const chunk = v.slice(i, i + 4)
    if (!chunk) break
    if (mask && i > 0 && i < 16) {
      groups.push('****')
    } else {
      groups.push(chunk.padEnd(4, '•'))
    }
  }
  while (groups.length < 5) groups.push('••••')
  return groups
}
