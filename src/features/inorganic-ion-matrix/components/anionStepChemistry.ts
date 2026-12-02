import { PHENOMENON_COLORS } from '@/theme'
import type { StepChemistryState } from './IonMatrixChemistry'

/** 14 种含氧酸根与弱酸根阴离子连续滴加真实化学相变计算（100% 显式匹配 reagentId，杜绝串台） */
export function computeAnionStepChemistry(
  ionId: string,
  reagentId: string,
  dropCount: number,
  baseColor: string
): StepChemistryState | null {
  // ── 6. SO42- ──
  if (ionId === 'SO42-') {
    if (reagentId === 'so4-hcl-bacl2') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.48,
          fillColor: baseColor,
          hasPrecipitate: false,
          precipitateLevel: 0,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '点击滴加 BaCl₂ 溶液',
          annotation: '【第一步：加足量稀盐酸酸化】：无沉淀无气体，彻底排除 Ag⁺、SO₃²⁻、CO₃²⁻ 干扰',
          stepTitle: '步骤 1/2：加稀盐酸 (无现象)',
        }
      }
      return {
        fillLevel: 0.65,
        fillColor: 'rgba(248, 250, 252, 0.8)',
        hasPrecipitate: true,
        precipitateLevel: 0.42,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【第二步：滴加 BaCl₂】：Ba²⁺ + SO₄²⁻ = BaSO₄↓ 产生不溶于盐酸的白色沉淀',
        stepTitle: '步骤 2/2：滴加 BaCl₂ (白色沉淀)',
      }
    }
    if (reagentId === 'so4-bacl2-only') {
      return {
        fillLevel: 0.54,
        fillColor: 'rgba(248, 250, 252, 0.72)',
        hasPrecipitate: true,
        precipitateLevel: 0.35,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【未排除干扰陷阱】：直接加 BaCl₂ 虽有白沉淀，但无法排除 SO₃²⁻/CO₃²⁻ 干扰！',
        stepTitle: '直接加 BaCl₂ (无法排除假阳性)',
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
      annotation: '【非特效试剂】：Ag₂SO₄ 为微溶物，稀溶液中常无明显沉淀，不能用于鉴别 SO₄²⁻',
      stepTitle: '滴加 AgNO₃ (微溶不特异)',
    }
  }

  // ── 7. CO32- ──
  if (ionId === 'CO32-') {
    if (reagentId === 'co3-cacl2-hcl-lime') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.5,
          fillColor: 'rgba(248, 250, 252, 0.7)',
          hasPrecipitate: true,
          precipitateLevel: 0.35,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '点击滴加稀盐酸产气',
          annotation: '【第一步：先加 CaCl₂】：Ca²⁺ + CO₃²⁻ = CaCO₃↓ 产生白色沉淀 (排除 HCO₃⁻)',
          stepTitle: '步骤 1/2：加 CaCl₂ (白色沉淀)',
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
        annotation: '【第二步：加稀盐酸】：CaCO₃ + 2H⁺ = Ca²⁺ + CO₂↑ + H₂O 沉淀溶解并剧烈冒泡',
        stepTitle: '步骤 2/2：加酸溶解并产气',
      }
    }
    if (reagentId === 'co3-hcl-only') {
      return {
        fillLevel: 0.52,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        annotation: '【直接加酸缺陷】：直接加酸剧烈冒泡，但无法排除 HCO₃⁻！必须先用 CaCl₂ 区分',
        stepTitle: '直接加酸冒泡 (无法区分 HCO₃⁻)',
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
      annotation: '【无反应】：CO₃²⁻ 与 KSCN 不反应，无气体无沉淀',
      stepTitle: '滴加 KSCN (无明显现象)',
    }
  }

  // ── 8. HCO3- ──
  if (ionId === 'HCO3-') {
    if (reagentId === 'hco3-cacl2-hcl') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.48,
          fillColor: baseColor,
          hasPrecipitate: false,
          precipitateLevel: 0,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '点击滴加稀盐酸产气',
          annotation: '【第一步：先加 CaCl₂】：Ca(HCO₃)₂ 易溶无沉淀析出，彻底排除 CO₃²⁻ 干扰',
          stepTitle: '步骤 1/2：加 CaCl₂ (无沉淀)',
        }
      }
      return {
        fillLevel: 0.65,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        annotation: '【第二步：滴加稀盐酸】：HCO₃⁻ + H⁺ = CO₂↑ + H₂O 剧烈产生无色无味气泡',
        stepTitle: '步骤 2/2：加稀盐酸剧烈冒泡',
      }
    }
    if (reagentId === 'hco3-hcl-only') {
      return {
        fillLevel: 0.52,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        annotation: '【直接加酸陷阱】：虽冒气泡但 CO₃²⁻ 同样产气，无法确认是否为 HCO₃⁻',
        stepTitle: '直接加酸产气 (无法区分正盐)',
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
      annotation: '【无反应】：HCO₃⁻ 与 KSCN 不反应',
      stepTitle: '滴加 KSCN (无明显现象)',
    }
  }

  // ── 9. [Al(OH)4]- ──
  if (ionId === '[Al(OH)4]-' || ionId === 'AlO2-') {
    if (reagentId === 'alo2-hcl-drop') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.5,
          fillColor: 'rgba(240, 249, 255, 0.7)',
          hasPrecipitate: true,
          precipitateLevel: 0.35,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          annotation: '【滴加少量强酸】：[Al(OH)₄]⁻ + H⁺ = Al(OH)₃↓ + H₂O 析出白色胶状沉淀',
          stepTitle: '阶段 1/2：少量酸 (白色沉淀)',
        }
      }
      return {
        fillLevel: 0.66,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【过量强酸】：Al(OH)₃ + 3H⁺ = Al³⁺ + 3H₂O 两性沉淀完全溶解澄清',
        stepTitle: '阶段 2/2：过量酸 (沉淀溶解)',
      }
    }
    if (reagentId === 'alo2-co2') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.64,
        fillColor: 'rgba(240, 249, 255, 0.75)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.35 : 0.48,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        deliveryMode: 'gas-tube',
        annotation: '【通入弱酸 CO₂】：[Al(OH)₄]⁻ + CO₂ = Al(OH)₃↓ + HCO₃⁻ 沉淀在过量 CO₂ 中绝对不溶',
        stepTitle: dropCount === 1 ? '通入 CO₂ (析出白沉淀)' : '过量 CO₂ (沉淀不溶解)',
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
      annotation: '【无反应】：[Al(OH)₄]⁻ 与 BaCl₂ 不发生沉淀反应',
      stepTitle: '滴加 BaCl₂ (无明显现象)',
    }
  }

  // ── 10. SO32- ──
  if (ionId === 'SO32-') {
    if (reagentId === 'so3-hcl-fuchsin') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.52,
          fillColor: 'rgba(244, 63, 94, 0.08)',
          hasPrecipitate: false,
          precipitateLevel: 0,
          precipitateColor: '#ffffff',
          hasGas: true,
          litmusChange: false,
          needsHeating: false,
          nextActionLabel: '点击微热观察品红复红',
          annotation: '【加稀盐酸产气→通入品红】：SO₃²⁻ + 2H⁺ = SO₂↑ + H₂O，气体通入品红溶液使其褪为无色',
          stepTitle: '阶段 1/2：产气使品红褪色',
        }
      }
      return {
        fillLevel: 0.65,
        fillColor: 'rgba(244, 63, 94, 0.78)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        needsHeating: true,
        annotation: '【微热验证可逆性】：加热褪色后的品红溶液，红色恢复（区别于 ClO⁻/Cl₂ 不可逆漂白）',
        stepTitle: '阶段 2/2：加热恢复红色',
      }
    }
    if (reagentId === 'so3-bacl2-only') {
      return {
        fillLevel: 0.54,
        fillColor: 'rgba(248, 250, 252, 0.72)',
        hasPrecipitate: true,
        precipitateLevel: 0.35,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【干扰陷阱】：Ba²⁺ + SO₃²⁻ = BaSO₃↓ 白沉易被氧化且与 SO₄²⁻/CO₃²⁻ 混淆',
        stepTitle: '直接加 BaCl₂ (白色沉淀陷阱)',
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
      annotation: '【无明显反应】：淀粉溶液对 SO₃²⁻ 无显色作用',
      stepTitle: '加入淀粉溶液 (无明显现象)',
    }
  }

  // ── 11. ClO- ──
  if (ionId === 'ClO-') {
    if (reagentId === 'clo-fuchsin-heat') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.64,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        needsHeating: dropCount >= 2,
        nextActionLabel: dropCount === 1 ? '点击微热验证不可逆' : undefined,
        annotation: '【不可逆氧化漂白】：HClO 强氧化破坏色素，加热后依然无色（区别于 SO₂）',
        stepTitle: dropCount === 1 ? '品红瞬间褪色' : '微热依然不复色 (不可逆)',
      }
    }
    if (reagentId === 'clo-litmus-paper') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.6,
        fillColor: dropCount === 1 ? 'rgba(59, 130, 246, 0.45)' : baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        nextActionLabel: dropCount === 1 ? '继续观察氧化漂白' : undefined,
        annotation: '【先变蓝后漂白】：水解显碱性先使石蕊变蓝，随后 HClO 强氧化性将其漂白褪色',
        stepTitle: dropCount === 1 ? '水解显碱性变蓝' : '强氧化漂白褪色',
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
      annotation: '【无明显反应】：Ba(ClO)₂ 易溶于水，加 BaCl₂ 无沉淀无变化',
      stepTitle: '滴加 BaCl₂ (无明显现象)',
    }
  }

  // ── 12. MnO4- ──
  if (ionId === 'MnO4-') {
    if (reagentId === 'mno4-feso4-acid' || reagentId === 'mno4-na2so3') {
      const eq =
        reagentId === 'mno4-feso4-acid'
          ? '5Fe²⁺ + MnO₄⁻ + 8H⁺ = 5Fe³⁺ + Mn²⁺ + 4H₂O'
          : '2MnO₄⁻ + 5SO₃²⁻ + 6H⁺ = 2Mn²⁺ + 5SO₄²⁻ + 3H₂O'
      if (dropCount === 1) {
        return {
          fillLevel: 0.5,
          fillColor: 'rgba(168, 85, 247, 0.45)',
          hasPrecipitate: false,
          precipitateLevel: 0,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          annotation: `【强氧化消耗】：${eq} 深紫红色迅速变浅`,
          stepTitle: '阶段 1/2：滴加还原剂 (变浅)',
        }
      }
      return {
        fillLevel: 0.66,
        fillColor:
          reagentId === 'mno4-feso4-acid'
            ? 'rgba(254, 240, 138, 0.35)'
            : 'rgba(224, 242, 254, 0.45)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation:
          reagentId === 'mno4-feso4-acid'
            ? '【完全还原】：MnO₄⁻ 氧化 Fe²⁺ 生成 Fe³⁺ 溶液呈黄色，深紫红色褪去'
            : '【完全还原褪色】：MnO₄⁻ 完全还原为 Mn²⁺，深紫红色彻底褪去变为无色',
        stepTitle:
          reagentId === 'mno4-feso4-acid' ? '阶段 2/2：紫红褪去溶液呈黄色' : '阶段 2/2：深紫红彻底褪去',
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
      annotation: '【无反应】：Ba(MnO₄)₂ 易溶于水且 Ba²⁺ 无还原性，深紫红色不褪去',
      stepTitle: '滴加 BaCl₂ (紫红不褪色)',
    }
  }

  // ── 13. SiO32- ──
  if (ionId === 'SiO32-') {
    if (reagentId === 'sio3-hcl') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.66,
        fillColor: 'rgba(240, 249, 255, 0.85)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.35 : 0.5,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【强酸制弱酸】：SiO₃²⁻ + 2H⁺ = H₂SiO₃↓ 生成白色硅酸胶体沉淀，过量酸不溶解',
        stepTitle: dropCount === 1 ? '滴加稀盐酸 (白色凝胶)' : '过量盐酸 (沉淀稳定不溶)',
      }
    }
    if (reagentId === 'sio3-co2') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.64,
        fillColor: 'rgba(240, 249, 255, 0.85)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.35 : 0.48,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        deliveryMode: 'gas-tube',
        annotation:
          dropCount === 1
            ? '【少量 CO₂】：SiO₃²⁻ + CO₂ + H₂O = H₂SiO₃↓ + CO₃²⁻ 析出白色胶状沉淀'
            : '【过量 CO₂】：SiO₃²⁻ + 2CO₂ + 2H₂O = H₂SiO₃↓ + 2HCO₃⁻ 沉淀稳定不溶解',
        stepTitle: dropCount === 1 ? '通入少量 CO₂ (硅酸沉淀)' : '过量 CO₂ (生成 HCO₃⁻，沉淀不溶)',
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
      annotation: '【无明显反应】：SiO₃²⁻ 与 KSCN 不反应',
      stepTitle: '滴加 KSCN (无明显现象)',
    }
  }

  // ── 14. S2O32- ──
  if (ionId === 'S2O32-') {
    if (reagentId === 's2o3-h2so4') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.66,
        fillColor: 'rgba(254, 240, 138, 0.65)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.28 : 0.42,
        precipitateColor: PHENOMENON_COLORS.sPrecipitate,
        hasGas: true,
        litmusChange: false,
        annotation: '【酸性特征歧化】：S₂O₃²⁻ + 2H⁺ = S↓ + SO₂↑ + H₂O 析出淡黄色沉淀并逸出刺激性气体',
        stepTitle: dropCount === 1 ? '滴加稀硫酸 (淡黄沉淀+气体)' : '歧化反应进行完全',
      }
    }
    if (reagentId === 's2o3-bacl2') {
      return {
        fillLevel: dropCount === 1 ? 0.48 : 0.56,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【稀溶液无明显现象】：S₂O₃²⁻ 与 BaCl₂ 稀溶液中一般无明显变化，须加酸验证歧化',
        stepTitle: '滴加 BaCl₂ (无明显现象)',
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
      annotation: '【无明显反应】：S₂O₃²⁻ 与 KSCN 不反应',
      stepTitle: '滴加 KSCN (无明显现象)',
    }
  }

  // ── 15. CH3COO- ──
  if (ionId === 'CH3COO-') {
    if (reagentId === 'ch3coo-h2so4-heat') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.64,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: dropCount >= 2,
        litmusChange: false,
        needsHeating: dropCount >= 2,
        nextActionLabel: dropCount === 1 ? '点击微热闻食醋气味' : undefined,
        annotation: '【挥发性弱酸】：CH₃COO⁻ + H⁺ ⇌ CH₃COOH，微热挥发出强烈刺激性食醋气味',
        stepTitle: dropCount === 1 ? '加入稀硫酸' : '微热逸出食醋气味',
      }
    }
    if (reagentId === 'ch3coo-agno3') {
      return {
        fillLevel: dropCount === 1 ? 0.48 : 0.56,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【灵敏度低】：CH₃COOAg 属于微溶物，稀溶液中不易析出沉淀',
        stepTitle: '滴加 AgNO₃ (现象不明显)',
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
      annotation: '【无反应】：醋酸钡极易溶于水，无任何现象',
      stepTitle: '滴加 BaCl₂ (无明显现象)',
    }
  }

  // ── 16. NO3- ──
  if (ionId === 'NO3-') {
    if (reagentId === 'no3-cu-h2so4') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.65,
        fillColor: dropCount === 1 ? 'rgba(37, 99, 235, 0.42)' : 'rgba(37, 99, 235, 0.82)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        needsHeating: dropCount >= 2,
        brownMouthGas: true,
        nextActionLabel: dropCount === 1 ? '点击酒精灯微热反应' : undefined,
        annotation: '【酸性强氧化】：3Cu + 8H⁺ + 2NO₃⁻ = 3Cu²⁺ + 2NO↑ + 4H₂O，管口变红棕，溶液变天蓝',
        stepTitle: dropCount === 1 ? '铜片+稀硫酸反应开始' : '微热产生无色 NO (管口红棕) 与蓝液',
      }
    }
    if (reagentId === 'no3-cu-only') {
      return {
        fillLevel: dropCount === 1 ? 0.48 : 0.56,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【中性不显氧化性】：中性介质中 NO₃⁻ 不氧化铜单质，铜片光亮无变化',
        stepTitle: '单加铜片 (中性不反应)',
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
      annotation: '【无反应】：Ba(NO₃)₂ 易溶于水且无铜片/还原剂，无任何现象',
      stepTitle: '滴加 BaCl₂ (无明显现象)',
    }
  }

  // ── 17. NO2- ──
  if (ionId === 'NO2-') {
    if (reagentId === 'no2-ki-starch') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.66,
        fillColor: 'rgba(30, 58, 138, 0.95)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        brownMouthGas: true,
        annotation: '【弱酸氧化碘化物】：2NO₂⁻ + 2I⁻ + 4H⁺ = 2NO↑ + I₂ + 2H₂O，淀粉变深蓝，管口红棕',
        stepTitle: '稀酸+KI淀粉 (变深蓝+红棕气)',
      }
    }
    if (reagentId === 'no2-h2so4-only') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.62,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        brownMouthGas: true,
        annotation: '【酸性歧化】：3NO₂⁻ + 2H⁺ = NO₃⁻ + 2NO↑ + H₂O 逸出无色气体在管口变红棕色',
        stepTitle: '单加稀硫酸 (管口红棕色气体)',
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
      annotation: '【无反应】：Ba(NO₂)₂ 易溶于水，无沉淀无气体',
      stepTitle: '滴加 BaCl₂ (无明显现象)',
    }
  }

  // ── 18. OH- ──
  if (ionId === 'OH-') {
    if (reagentId === 'oh-fecl3') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.64,
        fillColor: 'rgba(120, 53, 15, 0.45)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.35 : 0.46,
        precipitateColor: PHENOMENON_COLORS.feOh3Precipitate,
        hasGas: false,
        litmusChange: false,
        annotation: '【沉淀反应】：Fe³⁺ + 3OH⁻ = Fe(OH)₃↓ 生成红褐色絮状沉淀',
        stepTitle: '滴加 FeCl₃ (红褐色沉淀)',
      }
    }
    if (reagentId === 'oh-phenolphthalein') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.64,
        fillColor: 'rgba(236, 72, 153, 0.9)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【碱性指示】：碱性介质促使无色酚酞显色，溶液瞬间变为鲜艳粉红色/红色',
        stepTitle: '滴加无色酚酞 (瞬间变红)',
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
      annotation: '【无反应】：OH⁻ 与 NaCl 不反应，溶液保持无色澄清',
      stepTitle: '滴加 NaCl (无明显现象)',
    }
  }

  // ── 19. PO43- ──
  if (ionId === 'PO43-') {
    if (reagentId === 'po4-agno3-hno3') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.52,
          fillColor: 'rgba(254, 240, 138, 0.65)',
          hasPrecipitate: true,
          precipitateLevel: 0.38,
          precipitateColor: PHENOMENON_COLORS.ag3po4Precipitate,
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '点击滴加稀硝酸验证溶解',
          annotation: '【步骤一：中性滴加 AgNO₃】：3Ag⁺ + PO₄³⁻ = Ag₃PO₄↓ 生成特征黄色沉淀',
          stepTitle: '步骤 1/2：加 AgNO₃ (黄色沉淀)',
        }
      }
      return {
        fillLevel: 0.66,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: PHENOMENON_COLORS.ag3po4Precipitate,
        hasGas: false,
        litmusChange: false,
        annotation: '【步骤二：加稀硝酸验证】：Ag₃PO₄ + 3H⁺ = 3Ag⁺ + H₃PO₄ 黄色沉淀溶解（区别于 AgI）',
        stepTitle: '步骤 2/2：加稀硝酸 (黄色沉淀溶解)',
      }
    }
    if (reagentId === 'po4-agno3-only') {
      return {
        fillLevel: 0.52,
        fillColor: 'rgba(254, 240, 138, 0.65)',
        hasPrecipitate: true,
        precipitateLevel: 0.38,
        precipitateColor: PHENOMENON_COLORS.ag3po4Precipitate,
        hasGas: false,
        litmusChange: false,
        annotation: '【未加酸验证陷阱】：虽有黄色沉淀，但无法与不溶于稀硝酸的 AgI 区分',
        stepTitle: '仅加 AgNO₃ (未验证溶解)',
      }
    }
    if (reagentId === 'po4-bacl2') {
      return {
        fillLevel: 0.52,
        fillColor: 'rgba(248, 250, 252, 0.7)',
        hasPrecipitate: true,
        precipitateLevel: 0.35,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【非特征试剂】：3Ba²⁺ + 2PO₄³⁻ = Ba₃(PO₄)₂↓ 白沉与 BaSO₄/BaCO₃ 难区分',
        stepTitle: '滴加 BaCl₂ (无特征白沉)',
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
      annotation: '【无明显变化】：无特征相变反应',
      stepTitle: '滴加试剂 (无明显现象)',
    }
  }

  return null
}
