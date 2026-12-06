/**
 * src/features/electrochemical-twin/components/scenes/svgFont.ts
 * 电化学场景 SVG 字体缩放辅助工具
 */

export type FontScaler = (size: number) => number

export const makeApparatusFont =
  (f: FontScaler): FontScaler =>
  (size) =>
    f(Number((size * 1.15).toFixed(1)))
