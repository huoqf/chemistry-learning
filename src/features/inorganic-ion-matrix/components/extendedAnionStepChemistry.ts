import { PHENOMENON_COLORS } from '@/theme'
import type { StepChemistryState } from './IonMatrixChemistry'

/** 6 种新高考增补阴离子连续滴加相变计算 (SCN⁻, HSO₃⁻, HS⁻, Cr₂O₇²⁻, CrO₄²⁻, C₂O₄²⁻) */
export function computeExtendedAnionStepChemistry(
  ionId: string,
  reagentId: string,
  dropCount: number,
  baseColor: string
): StepChemistryState | null {
  // ── 20. SCN- ──
  if (ionId === 'SCN-') {
    if (reagentId === 'scn-fecl3') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.64,
        fillColor: 'rgba(185, 28, 28, 0.95)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【络合显色】：Fe³⁺ + 3SCN⁻ ⇌ Fe(SCN)₃ 溶液瞬间变为特征血红色',
        stepTitle: dropCount === 1 ? '滴加 FeCl₃ (瞬间血红)' : '血红色配合物加深',
      }
    }
    if (reagentId === 'scn-feso4') {
      return {
        fillLevel: dropCount === 1 ? 0.5 : 0.58,
        fillColor: 'rgba(16, 185, 129, 0.35)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【无血红色】：Fe²⁺ 不与 SCN⁻ 形成血红色配合物，仅呈现浅绿色',
        stepTitle: '滴加 FeSO₄ (不变红，呈浅绿)',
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
      annotation: '【无反应】：Ba(SCN)₂ 易溶于水，无沉淀无显色',
      stepTitle: '滴加 BaCl₂ (无明显现象)',
    }
  }

  // ── 21. HSO3- ──
  if (ionId === 'HSO3-') {
    if (reagentId === 'hso3-bacl2-hcl-fuchsin') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.48,
          fillColor: baseColor,
          hasPrecipitate: false,
          precipitateLevel: 0,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '点击加稀盐酸并通入品红',
          annotation: '【第一步：先加 BaCl₂】：Ba(HSO₃)₂ 易溶无沉淀，排除 SO₃²⁻/SO₄²⁻ 干扰',
          stepTitle: '步骤 1/2：加 BaCl₂ (无沉淀)',
        }
      }
      return {
        fillLevel: 0.65,
        fillColor: 'rgba(244, 63, 94, 0.08)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        needsHeating: false,
        annotation: '【加稀盐酸产 SO₂ 漂白品红】：HSO₃⁻ + H⁺ = SO₂↑ + H₂O，气体通入品红褪色且加热可复红',
        stepTitle: '步骤 2/2：产 SO₂ 使品红褪色',
      }
    }
    if (reagentId === 'hso3-hcl-only') {
      return {
        fillLevel: 0.52,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        annotation: '【直接加酸陷阱】：虽放出刺激性 SO₂ 气体，但无法与 SO₃²⁻ 区分',
        stepTitle: '直接加酸产气 (无法区分 SO₃²⁻)',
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
      annotation: '【无反应】：HSO₃⁻ 与 KSCN 不反应',
      stepTitle: '滴加 KSCN (无明显现象)',
    }
  }

  // ── 22. HS- ──
  if (ionId === 'HS-') {
    if (reagentId === 'hs-cuso4') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.66,
        fillColor: 'rgba(15, 23, 42, 0.38)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.35 : 0.46,
        precipitateColor: PHENOMENON_COLORS.blackSulfides,
        hasGas: false,
        litmusChange: false,
        annotation: '【极难溶硫化物】：Cu²⁺ + HS⁻ = CuS↓ + H⁺ 生成黑色难溶 CuS 沉淀',
        stepTitle: '滴加 CuSO₄ (黑色 CuS 沉淀)',
      }
    }
    if (reagentId === 'hs-naoh') {
      return {
        fillLevel: dropCount === 1 ? 0.48 : 0.56,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【外观无现象陷阱】：HS⁻ + OH⁻ = S²⁻ + H₂O 虽反应但无颜色变化，无法检验',
        stepTitle: '加 NaOH (中和无外观变化)',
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
      annotation: '【无反应】：HS⁻ 与 BaCl₂ 无沉淀无气体',
      stepTitle: '滴加 BaCl₂ (无明显现象)',
    }
  }

  // ── 23. Cr2O72- ──
  if (ionId === 'Cr2O72-') {
    if (reagentId === 'cr2o7-h2so4-feso4') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.52,
          fillColor: 'rgba(180, 120, 30, 0.78)',
          hasPrecipitate: false,
          precipitateLevel: 0,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          annotation: '【氧化还原进行中】：Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ = 2Cr³⁺ + 6Fe³⁺ + 7H₂O 橙红褪去',
          stepTitle: '阶段 1/2：滴加少量 FeSO₄ (变暗绿)',
        }
      }
      return {
        fillLevel: 0.66,
        fillColor: 'rgba(22, 163, 74, 0.78)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【反应完全】：Cr₂O₇²⁻ 彻底还原为绿色 Cr³⁺，溶液呈典型绿色',
        stepTitle: '阶段 2/2：完全转为绿色 Cr³⁺',
      }
    }
    if (reagentId === 'cr2o7-naoh') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.64,
        fillColor: 'rgba(234, 179, 8, 0.86)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【pH 平衡移动】：Cr₂O₇²⁻ + 2OH⁻ ⇌ 2CrO₄²⁻ + H₂O 橙红色转为黄色',
        stepTitle: '滴加 NaOH (橙红转为黄色)',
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
      annotation: '【无明显反应】：Cr₂O₇²⁻ 不与 SCN⁻ 显血红色，保持橙红色',
      stepTitle: '滴加 KSCN (保持橙红色)',
    }
  }

  // ── 24. CrO42- ──
  if (ionId === 'CrO42-') {
    if (reagentId === 'cro4-h2so4') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.64,
        fillColor: 'rgba(234, 88, 12, 0.85)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【酸化缩合平衡】：2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O 黄色溶液转为橙红色',
        stepTitle: '滴加稀硫酸 (黄转橙红色)',
      }
    }
    if (reagentId === 'cro4-agno3') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.64,
        fillColor: 'rgba(185, 28, 28, 0.42)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.34 : 0.45,
        precipitateColor: PHENOMENON_COLORS.ag2cro4Precipitate,
        hasGas: false,
        litmusChange: false,
        annotation: '【特征沉淀】：2Ag⁺ + CrO₄²⁻ = Ag₂CrO₄↓ 生成砖红色沉淀',
        stepTitle: '滴加 AgNO₃ (砖红色沉淀)',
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
      annotation: '【无反应】：碱性条件下 CrO₄²⁻ 稳定存在，保持黄色',
      stepTitle: '滴加 NaOH (保持黄色)',
    }
  }

  // ── 25. C2O42- ──
  if (ionId === 'C2O42-') {
    if (reagentId === 'c2o4-kmno4') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.52,
          fillColor: 'rgba(168, 85, 247, 0.45)',
          hasPrecipitate: false,
          precipitateLevel: 0,
          precipitateColor: '#ffffff',
          hasGas: true,
          litmusChange: false,
          needsHeating: true,
          annotation: '【强氧化反应】：2MnO₄⁻ + 5H₂C₂O₄ + 6H⁺ = 2Mn²⁺ + 10CO₂↑ + 8H₂O 紫红开始褪去',
          stepTitle: '阶段 1/2：微热褪色并产气',
        }
      }
      return {
        fillLevel: 0.66,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        needsHeating: true,
        annotation: '【完全褪色】：紫红色完全褪去，大量无色无味 CO₂ 气体逸出',
        stepTitle: '阶段 2/2：紫红褪去气泡涌出',
      }
    }
    if (reagentId === 'c2o4-cacl2') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.64,
        fillColor: 'rgba(248, 250, 252, 0.72)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.34 : 0.45,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【难溶钙盐】：Ca²⁺ + C₂O₄²⁻ = CaC₂O₄↓ 生成白色沉淀（不溶于醋酸溶于盐酸）',
        stepTitle: '滴加 CaCl₂ (白色草酸钙沉淀)',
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
      annotation: '【无反应】：C₂O₄²⁻ 与 KSCN 不反应',
      stepTitle: '滴加 KSCN (无明显现象)',
    }
  }

  return null
}
