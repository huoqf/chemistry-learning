import { PHENOMENON_COLORS } from '@/theme'
import type { StepChemistryState } from './IonMatrixChemistry'

/** 5 种卤素与无氧酸根阴离子连续滴加相变计算 (Cl⁻, Br⁻, I⁻, F⁻, S²⁻) */
export function computeHalogenStepChemistry(
  ionId: string,
  reagentId: string,
  dropCount: number,
  baseColor: string
): StepChemistryState | null {
  // ── 1. Cl- ──
  if (ionId === 'Cl-') {
    if (reagentId === 'cl-hno3-agno3') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.5,
          fillColor: baseColor,
          hasPrecipitate: false,
          precipitateLevel: 0,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '点击滴加 AgNO₃ 溶液',
          annotation: '【第一步：先加稀硝酸酸化】：排除 CO₃²⁻、PO₄³⁻ 等干扰',
          stepTitle: '步骤 1/2：稀硝酸酸化无干扰',
        }
      }
      return {
        fillLevel: 0.66,
        fillColor: 'rgba(241, 245, 249, 0.8)',
        hasPrecipitate: true,
        precipitateLevel: 0.45,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【第二步：滴加 AgNO₃】：Ag⁺ + Cl⁻ = AgCl↓ 生成不溶于稀硝酸的白色凝乳状沉淀',
        stepTitle: '步骤 2/2：生成不溶白色 AgCl',
      }
    }
    if (reagentId === 'cl-agno3-only') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.62,
        fillColor: 'rgba(241, 245, 249, 0.78)',
        hasPrecipitate: true,
        precipitateLevel: 0.36,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【未酸化陷阱】：Ag⁺ + Cl⁻ = AgCl↓ 虽有白色沉淀，但无法排除 CO₃²⁻/PO₄³⁻ 干扰！',
        stepTitle: '直接加 AgNO₃ (无法排除干扰)',
      }
    }
    return {
      fillLevel: dropCount === 1 ? 0.48 : 0.56,
      fillColor: baseColor,
      hasPrecipitate: false,
      precipitateLevel: 0,
      precipitateColor: '#ffffff',
      hasGas: false,
      litmusChange: false,
      annotation: '【无显色反应】：Cl⁻ 与 KSCN 不反应，无沉淀无变化',
      stepTitle: '滴加 KSCN (无明显现象)',
    }
  }

  // ── 2. Br- (萃取分层，绝无沉淀！) ──
  if (ionId === 'Br-') {
    if (reagentId === 'br-cl2-ccl4') {
      return {
        fillLevel: dropCount === 1 ? 0.56 : 0.68,
        fillColor: 'rgba(234, 88, 12, 0.88)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        extractionLayer: {
          topColor: 'rgba(254, 243, 199, 0.55)',
          bottomColor: 'rgba(234, 88, 12, 0.9)',
          topLabel: '水层 (含 Cl⁻)',
          bottomLabel: 'CCl₄ 有机层 (Br₂ 橙红)',
        },
        annotation: '【置换与萃取分层】：2Br⁻ + Cl₂ = Br₂ + 2Cl⁻，Br₂ 溶于下层 CCl₄ 呈橙红色',
        stepTitle: '氯水置换 + CCl₄ 萃取 (下层橙红)',
      }
    }
    if (reagentId === 'br-agno3') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.64,
        fillColor: 'rgba(254, 243, 199, 0.65)',
        hasPrecipitate: true,
        precipitateLevel: 0.36,
        precipitateColor: PHENOMENON_COLORS.agbrPrecipitate,
        hasGas: false,
        litmusChange: false,
        annotation: '【溴化银沉淀】：Ag⁺ + Br⁻ = AgBr↓ 生成不溶于稀硝酸的淡黄色沉淀',
        stepTitle: 'AgNO₃ + 稀硝酸 (淡黄色沉淀)',
      }
    }
    return {
      fillLevel: dropCount === 1 ? 0.48 : 0.56,
      fillColor: baseColor,
      hasPrecipitate: false,
      precipitateLevel: 0,
      precipitateColor: '#ffffff',
      hasGas: false,
      litmusChange: false,
      annotation: '【无反应】：Br⁻ 与 NaOH 溶液不发生反应',
      stepTitle: '滴加 NaOH (无明显现象)',
    }
  }

  // ── 3. I- (淀粉包合物，绝无沉淀！) ──
  if (ionId === 'I-') {
    if (reagentId === 'i-cl2-starch') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.66,
        fillColor: 'rgba(30, 58, 138, 0.95)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【单质碘特性】：2I⁻ + Cl₂ = I₂ + 2Cl⁻，单质 I₂ 与淀粉形成深蓝色包合物溶液',
        stepTitle: '新制氯水 + 淀粉 (溶液变深蓝)',
      }
    }
    if (reagentId === 'i-agno3') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.64,
        fillColor: 'rgba(254, 249, 195, 0.7)',
        hasPrecipitate: true,
        precipitateLevel: 0.38,
        precipitateColor: PHENOMENON_COLORS.agiPrecipitate,
        hasGas: false,
        litmusChange: false,
        annotation: '【碘化银沉淀】：Ag⁺ + I⁻ = AgI↓ 生成特征黄色沉淀，不溶于酸和氨水',
        stepTitle: 'AgNO₃ + 稀硝酸 (黄色沉淀)',
      }
    }
    return {
      fillLevel: dropCount === 1 ? 0.48 : 0.56,
      fillColor: baseColor,
      hasPrecipitate: false,
      precipitateLevel: 0,
      precipitateColor: '#ffffff',
      hasGas: false,
      litmusChange: false,
      annotation: '【非氧化性酸】：稀硫酸无法氧化 I⁻，溶液无明显变化',
      stepTitle: '滴加稀硫酸 (无明显现象)',
    }
  }

  // ── 4. F- ──
  if (ionId === 'F-') {
    if (reagentId === 'f-cacl2-hf') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.66,
        fillColor: 'rgba(248, 250, 252, 0.7)',
        hasPrecipitate: true,
        precipitateLevel: 0.38,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【氟化钙沉淀】：Ca²⁺ + 2F⁻ = CaF₂↓ 生成致密白色沉淀，难溶于水',
        stepTitle: '滴加 CaCl₂ (析出白色 CaF₂)',
      }
    }
    if (reagentId === 'f-agno3') {
      return {
        fillLevel: dropCount === 1 ? 0.48 : 0.56,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【高考经典陷阱】：AgF 极易溶于水，滴加硝酸银绝对无沉淀，与其他卤素截然相反！',
        stepTitle: '滴加 AgNO₃ (AgF 易溶无沉淀)',
      }
    }
    return {
      fillLevel: dropCount === 1 ? 0.48 : 0.56,
      fillColor: baseColor,
      hasPrecipitate: false,
      precipitateLevel: 0,
      precipitateColor: '#ffffff',
      hasGas: false,
      litmusChange: false,
      annotation: '【无反应】：F⁻ 与 KSCN 不反应',
      stepTitle: '滴加 KSCN (无明显现象)',
    }
  }

  // ── 5. S2- ──
  if (ionId === 'S2-') {
    if (reagentId === 's2-cuso4') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.66,
        fillColor: 'rgba(15, 23, 42, 0.4)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.35 : 0.48,
        precipitateColor: '#0f172a',
        hasGas: false,
        litmusChange: false,
        annotation: '【极难溶硫化物】：Cu²⁺ + S²⁻ = CuS↓ 黑色沉淀，不溶于稀盐酸、稀硫酸',
        stepTitle: '滴加 CuSO₄ (特征黑色 CuS 沉淀)',
      }
    }
    if (reagentId === 's2-bacl2') {
      return {
        fillLevel: dropCount === 1 ? 0.48 : 0.56,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【BaS 易溶】：无沉淀析出，无法鉴别 S²⁻',
        stepTitle: '滴加 BaCl₂ (BaS 易溶无沉淀)',
      }
    }
    return {
      fillLevel: dropCount === 1 ? 0.48 : 0.56,
      fillColor: baseColor,
      hasPrecipitate: false,
      precipitateLevel: 0,
      precipitateColor: '#ffffff',
      hasGas: false,
      litmusChange: false,
      annotation: '【无反应】：S²⁻ 与 KSCN 不发生沉淀或显色反应',
      stepTitle: '滴加 KSCN (无明显现象)',
    }
  }

  return null
}
