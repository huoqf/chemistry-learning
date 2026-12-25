/**
 * 按视觉宽度（全角=2，半角=1）对 SVG 短文本安全换行
 */
export function wrapShortSvgText(text: string, maxUnits = 34): string[] {
  const lines: string[] = []
  let current = ''
  let width = 0

  for (const ch of text) {
    const chWidth = /[\u4e00-\u9fa5\u3000-\u303f\uff00-\uffef]/.test(ch) ? 2 : 1
    if (width + chWidth > maxUnits && current.length > 0) {
      lines.push(current)
      current = ch
      width = chWidth
    } else {
      current += ch
      width += chWidth
    }
  }
  if (current) lines.push(current)
  return lines
}

/**
 * 标准苯环六边形顶点坐标字符串
 */
export function hexagonPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = []
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`)
  }
  return pts.join(' ')
}
