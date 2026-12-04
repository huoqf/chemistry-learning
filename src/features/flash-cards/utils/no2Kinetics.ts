/**
 * 2NO2(g) ⇌ N2O4(g) 压缩体积加压瞬变与平衡重建教学示意模型浓度函数。
 * 0~3.0s 保持原平衡 (1.0)；3.0~3.6s 压缩瞬间陡升至 2.0；
 * 3.6~6.5s 平衡右移指数回落至 1.45；6.5~9.0s 维持新平衡 1.45。
 */
export function computeNo2Conc(t: number): number {
  if (t < 3.0) return 1.0
  if (t < 3.6) return 1.0 + ((t - 3.0) / 0.6) * 1.0
  if (t < 6.5) {
    const progress = (t - 3.6) / 2.9
    const decay = (1 - Math.exp(-3.2 * progress)) / (1 - Math.exp(-3.2))
    return 2.0 - 0.55 * decay
  }
  return 1.45
}
