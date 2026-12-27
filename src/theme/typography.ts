/**
 * src/theme/typography.ts
 * 长文阅读型专题页（如高考真题教练）三档字号缩放令牌（SSOT）。
 * 具体像素值由 src/index.css 中的 `.finale-reading-scope[data-finale-font="..."]` CSS 变量统一提供。
 */

export type FinaleFontScale = 'standard' | 'large' | 'xlarge'

export const FINALE_FONT_SCALE_OPTIONS: readonly {
  readonly id: FinaleFontScale
  readonly label: string
}[] = [
  { id: 'standard', label: '标准' },
  { id: 'large', label: '大字' },
  { id: 'xlarge', label: '特大' },
]
