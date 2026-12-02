import { PHENOMENON_COLORS, FLAME_COLORS, INDICATOR_COLORS } from '@/theme'
import type { StepChemistryState } from './IonMatrixChemistry'

/** 15 种核心阳离子连续滴加真实化学相变计算（100% 显式匹配 reagentId，杜绝串台） */
export function computeCationStepChemistry(
  ionId: string,
  reagentId: string,
  dropCount: number,
  baseColor: string
): StepChemistryState | null {
  // ── 1. Fe3+ ──
  if (ionId === 'Fe3+') {
    if (reagentId === 'fe3-kscn') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.62,
        fillColor: 'rgba(185, 28, 28, 0.95)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: PHENOMENON_COLORS.agclPrecipitate,
        hasGas: false,
        litmusChange: false,
        annotation: '【显色反应】：Fe³⁺ + 3SCN⁻ ⇌ Fe(SCN)₃ 瞬间生成特征血红色配合物溶液',
        stepTitle: dropCount === 1 ? '滴加 KSCN (瞬间显血红色)' : '继续滴加 (血红色加深)',
      }
    }
    if (reagentId === 'fe3-naoh') {
      return {
        fillLevel: dropCount === 1 ? 0.54 : 0.64,
        fillColor: 'rgba(217, 119, 6, 0.35)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.32 : 0.45,
        precipitateColor: PHENOMENON_COLORS.feOh3Precipitate,
        hasGas: false,
        litmusChange: false,
        annotation: '【强碱沉淀】：Fe³⁺ + 3OH⁻ = Fe(OH)₃↓ 生成红褐色絮状沉淀，不溶于过量碱',
        stepTitle: dropCount === 1 ? '滴加少量 NaOH (红褐沉淀)' : '过量 NaOH (沉淀稳定不溶)',
      }
    }
    return {
      fillLevel: dropCount === 1 ? 0.48 : 0.56,
      fillColor: baseColor,
      hasPrecipitate: false,
      precipitateLevel: 0,
      precipitateColor: PHENOMENON_COLORS.agclPrecipitate,
      hasGas: false,
      litmusChange: false,
      annotation: '【无显色反应】：淀粉溶液仅与单质碘 I₂ 变蓝，与 Fe³⁺ 不反应，溶液保持棕黄色',
      stepTitle: '加入淀粉溶液 (无明显现象)',
    }
  }

  // ── 2. Fe2+ ──
  if (ionId === 'Fe2+') {
    if (reagentId === 'fe2-kscn-cl2') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.48,
          fillColor: 'rgba(16, 185, 129, 0.65)',
          hasPrecipitate: false,
          precipitateLevel: 0,
          precipitateColor: PHENOMENON_COLORS.agclPrecipitate,
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '点击滴加新制氯水',
          annotation: '【第一步：先加 2 滴 KSCN】：溶液保持浅绿不变红，证明原液无 Fe³⁺ 干扰',
          stepTitle: '步骤 1/2：加 KSCN (不变红)',
        }
      }
      return {
        fillLevel: 0.64,
        fillColor: 'rgba(185, 28, 28, 0.95)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: PHENOMENON_COLORS.agclPrecipitate,
        hasGas: false,
        litmusChange: false,
        annotation: '【第二步：滴加新制氯水】：2Fe²⁺ + Cl₂ = 2Fe³⁺ + 2Cl⁻，氧化后瞬间变为血红色',
        stepTitle: '步骤 2/2：滴加氯水 (瞬间血红)',
      }
    }
    if (reagentId === 'fe2-k3fecn6') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.62,
        fillColor: 'rgba(30, 64, 175, 0.45)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.34 : 0.46,
        precipitateColor: PHENOMENON_COLORS.prussianBlue,
        hasGas: false,
        litmusChange: false,
        annotation: '【铁氰化钾检验】：K⁺ + Fe²⁺ + [Fe(CN)₆]³⁻ = KFe[Fe(CN)₆]↓ 生成特征蓝色沉淀（不受 Fe³⁺ 干扰）',
        stepTitle: dropCount === 1 ? '滴加 K₃[Fe(CN)₆] (蓝色沉淀)' : '过量试剂 (特征蓝色沉淀)',
      }
    }
    if (reagentId === 'fe2-naoh') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.52,
          fillColor: 'rgba(16, 185, 129, 0.4)',
          hasPrecipitate: true,
          precipitateLevel: 0.3,
          transitionFromPrecipitateColor: PHENOMENON_COLORS.feOh2Precipitate,
          precipitateColor: '#64748b',
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '静置观察空气氧化',
          annotation: '【沉淀生成】：Fe²⁺ + 2OH⁻ = Fe(OH)₂↓ 析出白色絮状沉淀，迅速变为灰绿色',
          stepTitle: '阶段 1/2：白色沉淀转灰绿',
        }
      }
      return {
        fillLevel: 0.66,
        fillColor: 'rgba(120, 53, 15, 0.4)',
        hasPrecipitate: true,
        precipitateLevel: 0.45,
        transitionFromPrecipitateColor: '#64748b',
        precipitateColor: PHENOMENON_COLORS.feOh3Precipitate,
        hasGas: false,
        litmusChange: false,
        annotation: '【空气氧化】：4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃ 灰绿色沉淀最终转变为红褐色',
        stepTitle: '阶段 2/2：被氧化为红褐色',
      }
    }
    return {
      fillLevel: dropCount === 1 ? 0.48 : 0.56,
      fillColor: baseColor,
      hasPrecipitate: false,
      precipitateLevel: 0,
      precipitateColor: PHENOMENON_COLORS.agclPrecipitate,
      hasGas: false,
      litmusChange: false,
      annotation: '【无反应】：Fe²⁺ 与 KSCN 不反应，溶液不变红，无法证明是否含有 Fe²⁺',
      stepTitle: '单加 KSCN (不变红，无法鉴别)',
    }
  }

  // ── 3. Cu2+ ──
  if (ionId === 'Cu2+') {
    if (reagentId === 'cu2-naoh') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.66,
        fillColor: 'rgba(37, 99, 235, 0.35)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.32 : 0.44,
        precipitateColor: PHENOMENON_COLORS.cuOh2Precipitate,
        hasGas: false,
        litmusChange: false,
        annotation:
          dropCount === 1
            ? '【生成碱沉淀】：Cu²⁺ + 2OH⁻ = Cu(OH)₂↓ 析出特征蓝色絮状沉淀'
            : '【过量强碱不溶】：Cu(OH)₂ 不溶于过量 NaOH 溶液（区别于 Al(OH)₃/Zn(OH)₂）',
        stepTitle: dropCount === 1 ? '滴加 NaOH (蓝色絮状沉淀)' : '过量 NaOH (沉淀依然不溶)',
      }
    }
    if (reagentId === 'cu2-nh3-excess') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.52,
          fillColor: 'rgba(37, 99, 235, 0.35)',
          hasPrecipitate: true,
          precipitateLevel: 0.32,
          precipitateColor: PHENOMENON_COLORS.cuOh2Precipitate,
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '继续滴加过量浓氨水',
          annotation: '【滴加少量氨水】：Cu²⁺ + 2NH₃·H₂O = Cu(OH)₂↓ + 2NH₄⁺ 析出蓝色絮状沉淀',
          stepTitle: '阶段 1/2：少量氨水 (蓝色沉淀)',
        }
      }
      return {
        fillLevel: 0.66,
        fillColor: 'rgba(30, 58, 138, 0.9)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: PHENOMENON_COLORS.agclPrecipitate,
        hasGas: false,
        litmusChange: false,
        annotation: '【过量浓氨水配位】：Cu(OH)₂ + 4NH₃·H₂O = [Cu(NH₃)₄]²⁺ + 2OH⁻ + 4H₂O 生成深蓝色澄清溶液',
        stepTitle: '阶段 2/2：过量氨水 (深蓝澄清溶液)',
      }
    }
    return {
      fillLevel: dropCount === 1 ? 0.48 : 0.56,
      fillColor: baseColor,
      hasPrecipitate: false,
      precipitateLevel: 0,
      precipitateColor: PHENOMENON_COLORS.agclPrecipitate,
      hasGas: false,
      litmusChange: false,
      annotation: '【无反应】：不发生沉淀或显色反应，溶液保持蓝色原液',
      stepTitle: '加入试剂 (无明显现象)',
    }
  }

  // ── 4. Al3+ ──
  if (ionId === 'Al3+') {
    if (reagentId === 'al3-naoh-drop') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.5,
          fillColor: 'rgba(240, 249, 255, 0.7)',
          hasPrecipitate: true,
          precipitateLevel: 0.35,
          precipitateColor: '#f1f5f9',
          hasGas: false,
          litmusChange: false,
          annotation: '【滴加少量 NaOH】：Al³⁺ + 3OH⁻ = Al(OH)₃↓ 生成白色胶状沉淀',
          stepTitle: '阶段 1/2：滴加少量 (白色沉淀)',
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
        annotation: '【继续滴加过量 NaOH】：Al(OH)₃ + OH⁻ = [Al(OH)₄]⁻ 两性沉淀完全溶解澄清',
        stepTitle: '阶段 2/2：过量强碱 (完全溶解)',
      }
    }
    if (reagentId === 'al3-nh3') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.66,
        fillColor: 'rgba(240, 249, 255, 0.7)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.32 : 0.45,
        precipitateColor: '#f1f5f9',
        hasGas: false,
        litmusChange: false,
        annotation: '【弱碱反应】：Al(OH)₃ 不溶于弱碱（氨水），过量氨水沉淀依然稳定不溶解',
        stepTitle: dropCount === 1 ? '滴加氨水 (白色沉淀)' : '过量氨水 (沉淀依然不溶)',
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
      annotation: '【无反应】：Al³⁺ 与 BaCl₂ 不发生沉淀或复分解反应',
      stepTitle: '滴加 BaCl₂ (无明显现象)',
    }
  }

  // ── 5. NH4+ ──
  if (ionId === 'NH4+') {
    if (reagentId === 'nh4-naoh-heat') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.64,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: dropCount >= 2,
        litmusChange: dropCount >= 2,
        needsHeating: dropCount >= 2,
        nextActionLabel: dropCount === 1 ? '点击微热观察石蕊试纸' : undefined,
        annotation:
          dropCount === 1
            ? '【滴加浓 NaOH】：生成 NH₃·H₂O，尚需酒精灯微热促使氨气逸出'
            : '【微热促逸出】：NH₄⁺ + OH⁻ 在加热条件下生成 NH₃↑ + H₂O，管口湿润红色石蕊试纸遇氨气迅速变蓝',
        stepTitle: dropCount === 1 ? '阶段 1/2：滴加浓 NaOH' : '阶段 2/2：微热逸出 NH₃ (试纸变蓝)',
      }
    }
    if (reagentId === 'nh4-cold-naoh') {
      return {
        fillLevel: dropCount === 1 ? 0.48 : 0.56,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【室温稀溶液】：氨气极易溶于水，常温稀溶液中极难逸出，试纸无明显变化',
        stepTitle: '室温不加热 (无气体逸出)',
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
      annotation: '【无反应】：NH₄⁺ 与 AgNO₃ 不发生特征沉淀反应',
      stepTitle: '滴加 AgNO₃ (无明显现象)',
    }
  }

  // ── 6. Ba2+ ──
  if (ionId === 'Ba2+') {
    if (reagentId === 'ba2-h2so4') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.66,
        fillColor: 'rgba(248, 250, 252, 0.8)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.32 : 0.45,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        nextActionLabel: dropCount === 1 ? '点击滴加稀硝酸验证' : undefined,
        annotation: '【硫酸钡沉淀】：Ba²⁺ + SO₄²⁻ = BaSO₄↓ 生成不溶于稀硝酸的白色细晶沉淀',
        stepTitle: dropCount === 1 ? '滴加稀硫酸 (白色沉淀)' : '加稀硝酸 (沉淀依然不溶)',
      }
    }
    if (reagentId === 'ba2-na2co3') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.64,
        fillColor: 'rgba(248, 250, 252, 0.7)',
        hasPrecipitate: true,
        precipitateLevel: 0.35,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【干扰陷阱】：Ba²⁺ + CO₃²⁻ = BaCO₃↓ 虽生成白沉但 Ca²⁺/Mg²⁺ 也产生，特异性差',
        stepTitle: '滴加 Na₂CO₃ (易受 Ca²⁺ 干扰)',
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
      annotation: '【无明显反应】：Ba²⁺ 与 KSCN 不反应，无沉淀无显色',
      stepTitle: '滴加 KSCN (无明显现象)',
    }
  }

  // ── 7. Ag+ ──
  if (ionId === 'Ag+') {
    if (reagentId === 'ag-hcl-nh3') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.5,
          fillColor: 'rgba(241, 245, 249, 0.7)',
          hasPrecipitate: true,
          precipitateLevel: 0.35,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '点击滴加氨水验证溶解',
          annotation: '【滴加稀盐酸】：Ag⁺ + Cl⁻ = AgCl↓ 析出白色凝乳状沉淀，不溶于稀硝酸',
          stepTitle: '步骤 1/2：加稀盐酸 (白色沉淀)',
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
        annotation: '【滴加过量氨水】：AgCl + 2NH₃·H₂O = [Ag(NH₃)₂]⁺ + Cl⁻ + 2H₂O 沉淀溶解为澄清银氨溶液',
        stepTitle: '步骤 2/2：加氨水 (沉淀完全溶解)',
      }
    }
    if (reagentId === 'ag-h2so4') {
      return {
        fillLevel: dropCount === 1 ? 0.48 : 0.56,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【灵敏度低】：Ag₂SO₄ 为微溶物，稀溶液中不易析出沉淀，不宜作为首选鉴别试剂',
        stepTitle: '滴加稀硫酸 (现象不明显)',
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
      annotation: '【无明显反应】：淀粉仅对 I₂ 显色，与 Ag⁺ 无反应',
      stepTitle: '加入淀粉溶液 (无明显现象)',
    }
  }

  // ── 8. Mg2+ ──
  if (ionId === 'Mg2+') {
    if (reagentId === 'mg-naoh-excess') {
      return {
        fillLevel: dropCount === 1 ? 0.5 : 0.66,
        fillColor: 'rgba(248, 250, 252, 0.7)',
        hasPrecipitate: true,
        precipitateLevel: dropCount === 1 ? 0.35 : 0.48,
        precipitateColor: '#e2e8f0',
        hasGas: false,
        litmusChange: false,
        annotation: '【生成中强碱】：Mg²⁺ + 2OH⁻ = Mg(OH)₂↓ 白色沉淀在过量强碱中依然不溶 (与 Al³⁺ 区别)',
        stepTitle: dropCount === 1 ? '滴加少量 NaOH (白色沉淀)' : '过量强碱 (沉淀稳定不溶)',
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
      annotation: '【无明显反应】：不与该试剂发生沉淀或显色反应',
      stepTitle: '加入试剂 (无明显现象)',
    }
  }

  // ── 9. H+ ──
  if (ionId === 'H+') {
    if (reagentId === 'h-litmus') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.64,
        fillColor: 'rgba(220, 38, 38, 0.85)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【酸性介质指示】：滴加紫色石蕊试液，溶液瞬间变为特征鲜红色',
        stepTitle: dropCount === 1 ? '滴加紫色石蕊 (变红)' : '红色鲜明稳定',
      }
    }
    if (reagentId === 'h-nahco3') {
      return {
        fillLevel: dropCount === 1 ? 0.52 : 0.64,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: true,
        litmusChange: false,
        annotation: '【酸遇碳酸氢根】：H⁺ + HCO₃⁻ = CO₂↑ + H₂O 剧烈产生大量无色无味气泡',
        stepTitle: dropCount === 1 ? '加入 NaHCO₃ (剧烈冒泡)' : '反应持续放出 CO₂',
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
      annotation: '【无明显反应】：H⁺ 与 BaCl₂ 不反应，溶液保持无色澄清',
      stepTitle: '滴加 BaCl₂ (无明显现象)',
    }
  }

  // ── 10. Na+ ──
  if (ionId === 'Na+') {
    if (reagentId === 'na-flame') {
      return {
        fillLevel: 0.5,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        deliveryMode: 'flame',
        annotation: '【物理原子光谱】：Na 元素在无色火焰中灼烧，呈现特征明亮耀眼的黄色火焰',
        stepTitle: '焰色试验：火焰呈明亮黄色',
        isFlameTest: true,
        flameColor: FLAME_COLORS.Na,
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
      annotation: '【全共存特性】：Na⁺ 不与该试剂发生沉淀或显色反应',
      stepTitle: '化学试剂 (无明显现象)',
    }
  }

  // ── 11. K+ ──
  if (ionId === 'K+') {
    if (reagentId === 'k-flame-cobalt') {
      return {
        fillLevel: 0.5,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        deliveryMode: 'flame',
        annotation: '【蓝色钴玻璃滤光】：透过蓝色钴玻璃滤去微量钠的黄光干扰，清晰观察到钾特征紫色火焰',
        stepTitle: '焰色试验 (透过钴玻璃呈紫色)',
        isFlameTest: true,
        flameColor: FLAME_COLORS.K,
        hasCobaltGlass: true,
      }
    }
    if (reagentId === 'k-flame-direct') {
      return {
        fillLevel: 0.5,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        deliveryMode: 'flame',
        annotation: '【高考经典陷阱】：样品微量混有 Na⁺，肉眼看到强烈黄光彻底掩盖紫色，必须透过蓝色钴玻璃！',
        stepTitle: '直接肉眼观察 (被钠黄光掩盖)',
        isFlameTest: true,
        flameColor: FLAME_COLORS.Na,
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
      annotation: '【无明显反应】：钾盐全溶，无特征沉淀',
      stepTitle: '化学试剂 (无明显现象)',
    }
  }

  // ── 12. Ca2+ ──
  if (ionId === 'Ca2+') {
    if (reagentId === 'ca-flame') {
      return {
        fillLevel: 0.5,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        deliveryMode: 'flame',
        annotation: '【物理焰色特征】：洁净铂丝蘸取待测液在无色火焰灼烧，火焰呈特征砖红色',
        stepTitle: '焰色试验：火焰呈砖红色',
        isFlameTest: true,
        flameColor: FLAME_COLORS.Ca,
      }
    }
    if (reagentId === 'ca-na2co3') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.52,
          fillColor: 'rgba(248, 250, 252, 0.72)',
          hasPrecipitate: true,
          precipitateLevel: 0.34,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '点击滴加稀盐酸验证',
          annotation: '【加碳酸钠沉淀】：Ca²⁺ + CO₃²⁻ = CaCO₃↓ 析出白色碳酸钙沉淀',
          stepTitle: '步骤 1/2：加 Na₂CO₃ (白色沉淀)',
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
        annotation: '【加稀盐酸溶酸产气】：CaCO₃ + 2H⁺ = Ca²⁺ + CO₂↑ + H₂O 沉淀溶解并冒气泡',
        stepTitle: '步骤 2/2：加盐酸溶解产气',
      }
    }
    if (reagentId === 'ca-h2so4-dilute') {
      return {
        fillLevel: dropCount === 1 ? 0.48 : 0.56,
        fillColor: baseColor,
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【灵敏度陷阱】：CaSO₄ 属于微溶物，稀溶液中不易析出沉淀，难以作为定性依据',
        stepTitle: '稀硫酸 (微溶无明显沉淀)',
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
      annotation: '【无明显反应】：Ca²⁺ 与 KSCN 不发生显色或沉淀反应',
      stepTitle: '滴加 KSCN (无明显现象)',
    }
  }

  // ── 13. Zn2+ ──
  if (ionId === 'Zn2+') {
    if (reagentId === 'zn-ammonia-excess') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.5,
          fillColor: 'rgba(240, 249, 255, 0.7)',
          hasPrecipitate: true,
          precipitateLevel: 0.32,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          annotation: '【滴加少量氨水】：Zn²⁺ + 2NH₃·H₂O = Zn(OH)₂↓ + 2NH₄⁺ 析出白色沉淀',
          stepTitle: '阶段 1/2：少量氨水 (白色沉淀)',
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
        annotation: '【过量氨水溶解】：Zn(OH)₂ + 4NH₃·H₂O = [Zn(NH₃)₄]²⁺ + 2OH⁻ + 4H₂O 完全溶解 (区分 Al³⁺)',
        stepTitle: '阶段 2/2：过量氨水 (完全溶解)',
      }
    }
    if (reagentId === 'zn-naoh-only') {
      return {
        fillLevel: 0.52,
        fillColor: 'rgba(248, 250, 252, 0.7)',
        hasPrecipitate: true,
        precipitateLevel: 0.35,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【无法区分陷阱】：仅滴少量强碱生成白色沉淀，与 Al³⁺、Mg²⁺ 现象一致，无法准确定性',
        stepTitle: '单加少量 NaOH (无法区分)',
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
      annotation: '【无明显反应】：Zn²⁺ 与 BaCl₂ 不发生沉淀或显色反应',
      stepTitle: '滴加 BaCl₂ (无明显现象)',
    }
  }

  // ── 14. Mn2+ ──
  if (ionId === 'Mn2+') {
    if (reagentId === 'mn-naoh-air') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.52,
          fillColor: 'rgba(251, 207, 232, 0.28)',
          hasPrecipitate: true,
          precipitateLevel: 0.32,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '静置观察空气氧化',
          annotation: '【生成氢氧化锰】：Mn²⁺ + 2OH⁻ = Mn(OH)₂↓ 析出不稳定白色沉淀',
          stepTitle: '阶段 1/2：析出白色 Mn(OH)₂',
        }
      }
      return {
        fillLevel: 0.66,
        fillColor: 'rgba(120, 53, 15, 0.38)',
        hasPrecipitate: true,
        precipitateLevel: 0.45,
        transitionFromPrecipitateColor: '#ffffff',
        precipitateColor: '#78350f',
        hasGas: false,
        litmusChange: false,
        annotation: '【空气氧化（信息题素材）】：2Mn(OH)₂ + O₂ = 2MnO(OH)₂↓ 沉淀氧化为棕褐色',
        stepTitle: '阶段 2/2：氧化为棕褐色沉淀',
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
      annotation: '【无反应】：不与该试剂发生反应，溶液保持近无色',
      stepTitle: '加入试剂 (无明显现象)',
    }
  }

  // ── 15. Cr3+ ──
  if (ionId === 'Cr3+') {
    if (reagentId === 'cr3-naoh-drop') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.52,
          fillColor: 'rgba(22, 163, 74, 0.38)',
          hasPrecipitate: true,
          precipitateLevel: 0.34,
          precipitateColor: '#4d7c5b',
          hasGas: false,
          litmusChange: false,
          annotation: '【两性沉淀析出】：Cr³⁺ + 3OH⁻ = Cr(OH)₃↓ 生成灰绿色絮状沉淀',
          stepTitle: '阶段 1/2：生成灰绿色沉淀',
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
        annotation: '【过量强碱溶解（信息题素材）】：Cr(OH)₃ + OH⁻ = [Cr(OH)₄]⁻ 沉淀完全溶解为绿色澄清液',
        stepTitle: '阶段 2/2：过量强碱溶解澄清',
      }
    }
    if (reagentId === 'cr3-naoh-h2o2') {
      if (dropCount === 1) {
        return {
          fillLevel: 0.54,
          fillColor: 'rgba(22, 163, 74, 0.72)',
          hasPrecipitate: false,
          precipitateLevel: 0,
          precipitateColor: '#ffffff',
          hasGas: false,
          litmusChange: false,
          nextActionLabel: '点击滴加 H₂O₂ 氧化',
          annotation: '【过量强碱（信息题素材）】：形成绿色四羟基合铬(III)酸根 [Cr(OH)₄]⁻ 溶液',
          stepTitle: '阶段 1/2：碱溶得绿色溶液',
        }
      }
      return {
        fillLevel: 0.66,
        fillColor: 'rgba(234, 179, 8, 0.85)',
        hasPrecipitate: false,
        precipitateLevel: 0,
        precipitateColor: '#ffffff',
        hasGas: false,
        litmusChange: false,
        annotation: '【H₂O₂ 氧化】：2[Cr(OH)₄]⁻ + 3H₂O₂ + 2OH⁻ = 2CrO₄²⁻ + 8H₂O 溶液变为黄色',
        stepTitle: '阶段 2/2：氧化为黄色 CrO₄²⁻',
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
      annotation: '【无反应】：Cr³⁺ 与 BaCl₂ 不反应，溶液保持绿色',
      stepTitle: '滴加 BaCl₂ (无明显现象)',
    }
  }

  void INDICATOR_COLORS
  return null
}
