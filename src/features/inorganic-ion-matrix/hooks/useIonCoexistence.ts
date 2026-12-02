import { useMemo } from 'react'
import { COEXISTENCE_CONFLICTS, ION_DATA } from '../constants'
import type { CoexistenceConflict, IonItem } from '../types'

export interface IonCoexistenceResult {
  conflicts: CoexistenceConflict[]
  canCoexist: boolean
  selectedIonObjects: IonItem[]
  conflictCount: number
}

/**
 * useIonCoexistence — 离子共存智能冲突检测 Hook (纯逻辑无副作用)
 *
 * 覆盖：
 * 1. 15 阳 × 25 阴矩阵全量二元互斥（沉淀、双水解、气体、弱电解质、氧化还原、络合）
 * 2. 阴离子-阴离子酸碱中和与转化互斥（如 OH⁻ + HCO₃⁻ / HSO₃⁻ / HS⁻ / Cr₂O₇²⁻）
 * 3. 多离子酸性催化隐蔽氧化还原三元陷阱（H⁺ + NO₃⁻ / ClO⁻ / MnO₄⁻ / Cr₂O₇²⁻）
 * 4. 强氧化性阴离子与强还原性阴离子二元氧化还原互斥（按酸碱介质精确配平）
 */
export function useIonCoexistence(selectedIonIds: string[]): IonCoexistenceResult {
  return useMemo(() => {
    const selectedIonObjects = selectedIonIds
      .map((id) => ION_DATA.find((ion) => ion.id === id))
      .filter((ion): ion is IonItem => Boolean(ion))

    const activeConflicts: CoexistenceConflict[] = []
    const seenConflictIds = new Set<string>()
    const addConflict = (conflict: CoexistenceConflict) => {
      if (!seenConflictIds.has(conflict.id)) {
        seenConflictIds.add(conflict.id)
        activeConflicts.push(conflict)
      }
    }

    // 1. 检查所有二元阳-阴矩阵冲突
    for (let i = 0; i < selectedIonIds.length; i++) {
      for (let j = i + 1; j < selectedIonIds.length; j++) {
        const idA = selectedIonIds[i]
        const idB = selectedIonIds[j]
        const matched = COEXISTENCE_CONFLICTS.filter(
          (c) =>
            (c.ionA === idA && c.ionB === idB) ||
            (c.ionA === idB && c.ionB === idA)
        )
        matched.forEach(addConflict)
      }
    }

    const hasH = selectedIonIds.includes('H+')
    const hasOH = selectedIonIds.includes('OH-')
    const hasNO3 = selectedIonIds.includes('NO3-')
    const hasClO = selectedIonIds.includes('ClO-')
    const hasCl = selectedIonIds.includes('Cl-')
    const hasBr = selectedIonIds.includes('Br-')
    const hasMnO4 = selectedIonIds.includes('MnO4-')
    const hasCr2O7 = selectedIonIds.includes('Cr2O72-')

    // 2. 阴离子-阴离子酸碱中和与平衡转化互斥（解决 OH- + HCO3- / [Al(OH)4]- + HCO3- 等阴-阴漏检问题）
    const anionAcidBasePairs: Array<{
      a: string
      b: string
      type?: CoexistenceConflict['type']
      typeLabel: string
      reason: string
      equation: string
    }> = [
      {
        a: 'OH-',
        b: 'HCO3-',
        typeLabel: '酸式根中和',
        reason: 'HCO₃⁻ 为弱酸酸式酸根，与强碱 OH⁻ 迅速发生中和反应生成 CO₃²⁻ 与水，不能大量共存。',
        equation: 'OH^- + HCO_3^- = CO_3^{2-} + H_2O',
      },
      {
        a: 'OH-',
        b: 'HSO3-',
        typeLabel: '酸式根中和',
        reason: 'HSO₃⁻ 与 OH⁻ 发生酸碱中和生成 SO₃²⁻ 与水，在酸性与碱性介质中均不能大量共存。',
        equation: 'OH^- + HSO_3^- = SO_3^{2-} + H_2O',
      },
      {
        a: 'OH-',
        b: 'HS-',
        typeLabel: '酸式根中和',
        reason: 'HS⁻ 遇强碱 OH⁻ 被中和转化为 S²⁻ 与水，不能大量共存。',
        equation: 'OH^- + HS^- = S^{2-} + H_2O',
      },
      {
        a: 'OH-',
        b: 'Cr2O72-',
        typeLabel: '酸碱平衡转化',
        reason: 'Cr₂O₇²⁻ 在强碱性条件下迅速转化为黄色 CrO₄²⁻，无法大量共存。',
        equation: 'Cr_2O_7^{2-} + 2OH^- \\rightleftharpoons 2CrO_4^{2-} + H_2O',
      },
      {
        a: '[Al(OH)4]-',
        b: 'HCO3-',
        type: 'precipitate',
        typeLabel: '强酸制弱酸沉淀',
        reason: 'HCO₃⁻ 电离出的 H⁺ 酸性强于 Al(OH)₃，促使 [Al(OH)₄]⁻ 转化为白色 Al(OH)₃ 沉淀与 CO₃²⁻，不能大量共存。',
        equation: '[Al(OH)_4]^- + HCO_3^- = Al(OH)_3\\downarrow + CO_3^{2-} + H_2O',
      },
      {
        a: '[Al(OH)4]-',
        b: 'HSO3-',
        type: 'precipitate',
        typeLabel: '强酸制弱酸沉淀',
        reason: 'HSO₃⁻ 酸性较强，促使 [Al(OH)₄]⁻ 迅速析出白色 Al(OH)₃ 沉淀并生成 SO₃²⁻，不能大量共存。',
        equation: '[Al(OH)_4]^- + HSO_3^- = Al(OH)_3\\downarrow + SO_3^{2-} + H_2O',
      },
    ]

    anionAcidBasePairs.forEach((pair) => {
      if (selectedIonIds.includes(pair.a) && selectedIonIds.includes(pair.b)) {
        addConflict({
          id: `anion-ab-${pair.a}-${pair.b}`,
          ionA: pair.a,
          ionB: pair.b,
          type: pair.type ?? 'weak-electrolyte',
          typeLabel: pair.typeLabel,
          reason: pair.reason,
          equation: pair.equation,
        })
      }
    })

    // 3. 多离子隐蔽酸性催化氧化还原三元陷阱
    if (hasH && hasNO3) {
      const no3TrapEquations: Record<string, { label: string; equation: string }> = {
        'Fe2+': {
          label: 'Fe²⁺',
          equation: '3Fe^{2+} + NO_3^- + 4H^+ = 3Fe^{3+} + NO\\uparrow + 2H_2O',
        },
        'I-': {
          label: 'I⁻',
          equation: '6I^- + 2NO_3^- + 8H^+ = 3I_2 + 2NO\\uparrow + 4H_2O',
        },
        'SO32-': {
          label: 'SO₃²⁻',
          equation: '3SO_3^{2-} + 2NO_3^- + 2H^+ = 3SO_4^{2-} + 2NO\\uparrow + H_2O',
        },
        'HSO3-': {
          label: 'HSO₃⁻',
          equation: '3HSO_3^- + 2NO_3^- = 3SO_4^{2-} + 2NO\\uparrow + H^+ + H_2O',
        },
        'S2-': {
          label: 'S²⁻',
          equation: '3S^{2-} + 2NO_3^- + 8H^+ = 3S\\downarrow + 2NO\\uparrow + 4H_2O',
        },
        'HS-': {
          label: 'HS⁻',
          equation: '3HS^- + 2NO_3^- + 5H^+ = 3S\\downarrow + 2NO\\uparrow + 4H_2O',
        },
      }
      Object.entries(no3TrapEquations).forEach(([redId, info]) => {
        if (selectedIonIds.includes(redId)) {
          addConflict({
            id: `trap-h-no3-${redId}`,
            ionA: 'NO3-',
            ionB: redId,
            type: 'redox',
            typeLabel: '酸性介质诱发氧化还原',
            reason: `在 H⁺ 酸化介质中，NO₃⁻ 具备相当于稀硝酸的强氧化性，迅速氧化还原性离子 ${info.label}。`,
            equation: info.equation,
          })
        }
      })
    }

    if (hasH && hasCr2O7) {
      const cr2o7TrapEquations: Record<string, { label: string; equation: string }> = {
        'I-': {
          label: 'I⁻',
          equation: 'Cr_2O_7^{2-} + 6I^- + 14H^+ = 2Cr^{3+} + 3I_2 + 7H_2O',
        },
        'SO32-': {
          label: 'SO₃²⁻',
          equation: 'Cr_2O_7^{2-} + 3SO_3^{2-} + 8H^+ = 2Cr^{3+} + 3SO_4^{2-} + 4H_2O',
        },
        'HSO3-': {
          label: 'HSO₃⁻',
          equation: 'Cr_2O_7^{2-} + 3HSO_3^- + 5H^+ = 2Cr^{3+} + 3SO_4^{2-} + 4H_2O',
        },
        'S2-': {
          label: 'S²⁻',
          equation: 'Cr_2O_7^{2-} + 3S^{2-} + 14H^+ = 2Cr^{3+} + 3S\\downarrow + 7H_2O',
        },
        'HS-': {
          label: 'HS⁻',
          equation: 'Cr_2O_7^{2-} + 3HS^- + 11H^+ = 2Cr^{3+} + 3S\\downarrow + 7H_2O',
        },
        'C2O42-': {
          label: 'C₂O₄²⁻',
          equation: 'Cr_2O_7^{2-} + 3H_2C_2O_4 + 8H^+ = 2Cr^{3+} + 6CO_2\\uparrow + 7H_2O',
        },
        'NO2-': {
          label: 'NO₂⁻',
          equation: 'Cr_2O_7^{2-} + 3NO_2^- + 8H^+ = 2Cr^{3+} + 3NO_3^- + 4H_2O',
        },
      }
      Object.entries(cr2o7TrapEquations).forEach(([redId, info]) => {
        if (selectedIonIds.includes(redId)) {
          addConflict({
            id: `trap-h-cr2o7-${redId}`,
            ionA: 'Cr2O72-',
            ionB: redId,
            type: 'redox',
            typeLabel: '酸性重铬酸根强氧化',
            reason: `在 H⁺ 酸性介质中，Cr₂O₇²⁻ 表现极强氧化性，将 ${info.label} 氧化同时自身还原为绿色 Cr³⁺。`,
            equation: info.equation,
          })
        }
      })
    }

    if (hasH && hasClO && hasCl) {
      addConflict({
        id: 'trap-h-clo-cl',
        ionA: 'ClO-',
        ionB: 'Cl-',
        type: 'redox',
        typeLabel: '酸性归中反应',
        reason: '在酸性条件下，ClO⁻ 与 Cl⁻ 发生剧烈归中反应生成有毒黄绿色 Cl₂ 气体 (84消毒液与洁厕灵混用原理)。',
        equation: 'ClO^- + Cl^- + 2H^+ = Cl_2\\uparrow + H_2O',
      })
    }

    if (hasH && hasClO && hasBr) {
      addConflict({
        id: 'trap-h-clo-br',
        ionA: 'ClO-',
        ionB: 'Br-',
        type: 'redox',
        typeLabel: '酸性氧化溴离子',
        reason: '在酸性条件下，HClO 具有强氧化性，可将 Br⁻ 氧化为 Br₂。',
        equation: 'ClO^- + 2Br^- + 2H^+ = Cl^- + Br_2 + H_2O',
      })
    }

    if (hasH && hasMnO4 && hasCl) {
      addConflict({
        id: 'trap-h-mno4-cl',
        ionA: 'MnO4-',
        ionB: 'Cl-',
        type: 'redox',
        typeLabel: '酸性介质氧化氯化物',
        reason: '在酸性条件下，高锰酸根是极强的氧化剂，可将 Cl⁻ 氧化生成黄绿色 Cl₂ 气体，不能大量共存。',
        equation: '2MnO_4^- + 16H^+ + 10Cl^- = 2Mn^{2+} + 5Cl_2\\uparrow + 8H_2O',
      })
    }

    if (hasH && hasMnO4 && hasBr) {
      addConflict({
        id: 'trap-h-mno4-br',
        ionA: 'MnO4-',
        ionB: 'Br-',
        type: 'redox',
        typeLabel: '酸性介质氧化溴化物',
        reason: '在酸性条件下，MnO₄⁻ 氧化性强于 Br₂，将 Br⁻ 氧化为 Br₂ 并使紫红色褪去。',
        equation: '2MnO_4^- + 16H^+ + 10Br^- = 2Mn^{2+} + 5Br_2 + 8H_2O',
      })
    }

    // 4. 强氧化性阴离子与还原性阴离子二元氧化还原排斥
    const redoxPairEquations: Record<string, { oxLabel: string; redLabel: string; equation: string }> = {
      'MnO4-:I-': {
        oxLabel: 'MnO₄⁻',
        redLabel: 'I⁻',
        equation: hasH
          ? '2MnO_4^- + 10I^- + 16H^+ = 2Mn^{2+} + 5I_2 + 8H_2O'
          : '2MnO_4^- + 6I^- + 4H_2O = 2MnO_2\\downarrow + 3I_2 + 8OH^-',
      },
      'MnO4-:S2-': {
        oxLabel: 'MnO₄⁻',
        redLabel: 'S²⁻',
        equation: hasH
          ? '2MnO_4^- + 5S^{2-} + 16H^+ = 2Mn^{2+} + 5S\\downarrow + 8H_2O'
          : '2MnO_4^- + 3S^{2-} + 4H_2O = 2MnO_2\\downarrow + 3S\\downarrow + 8OH^-',
      },
      'MnO4-:HS-': {
        oxLabel: 'MnO₄⁻',
        redLabel: 'HS⁻',
        equation: hasH
          ? '2MnO_4^- + 5HS^- + 11H^+ = 2Mn^{2+} + 5S\\downarrow + 8H_2O'
          : '2MnO_4^- + 3HS^- + H_2O = 2MnO_2\\downarrow + 3S\\downarrow + 5OH^-',
      },
      'MnO4-:SO32-': {
        oxLabel: 'MnO₄⁻',
        redLabel: 'SO₃²⁻',
        equation: hasH
          ? '2MnO_4^- + 5SO_3^{2-} + 6H^+ = 2Mn^{2+} + 5SO_4^{2-} + 3H_2O'
          : '2MnO_4^- + 3SO_3^{2-} + H_2O = 2MnO_2\\downarrow + 3SO_4^{2-} + 2OH^-',
      },
      'MnO4-:HSO3-': {
        oxLabel: 'MnO₄⁻',
        redLabel: 'HSO₃⁻',
        equation: hasH
          ? '2MnO_4^- + 5HSO_3^- + H^+ = 2Mn^{2+} + 5SO_4^{2-} + 3H_2O'
          : hasOH
          ? '2MnO_4^- + 3HSO_3^- + OH^- = 2MnO_2\\downarrow + 3SO_4^{2-} + 2H_2O'
          : '2MnO_4^- + 3HSO_3^- = 2MnO_2\\downarrow + 3SO_4^{2-} + H^+ + H_2O',
      },
      'MnO4-:S2O32-': {
        oxLabel: 'MnO₄⁻',
        redLabel: 'S₂O₃²⁻',
        equation: hasH
          ? '8MnO_4^- + 5S_2O_3^{2-} + 14H^+ = 8Mn^{2+} + 10SO_4^{2-} + 7H_2O'
          : '8MnO_4^- + 3S_2O_3^{2-} + H_2O = 8MnO_2\\downarrow + 6SO_4^{2-} + 2OH^-',
      },
      'MnO4-:C2O42-': {
        oxLabel: 'MnO₄⁻',
        redLabel: 'C₂O₄²⁻',
        equation: hasH
          ? '2MnO_4^- + 5H_2C_2O_4 + 6H^+ = 2Mn^{2+} + 10CO_2\\uparrow + 8H_2O'
          : hasOH
          ? '2MnO_4^- + 3C_2O_4^{2-} + 4OH^- = 2MnO_2\\downarrow + 6CO_3^{2-} + 2H_2O'
          : '2MnO_4^- + 3C_2O_4^{2-} + 2H_2O = 2MnO_2\\downarrow + 2CO_3^{2-} + 4HCO_3^-',
      },
      'MnO4-:NO2-': {
        oxLabel: 'MnO₄⁻',
        redLabel: 'NO₂⁻',
        equation: hasH
          ? '2MnO_4^- + 5NO_2^- + 6H^+ = 2Mn^{2+} + 5NO_3^- + 3H_2O'
          : '2MnO_4^- + 3NO_2^- + H_2O = 2MnO_2\\downarrow + 3NO_3^- + 2OH^-',
      },
      'ClO-:I-': {
        oxLabel: 'ClO⁻',
        redLabel: 'I⁻',
        equation: hasH
          ? 'ClO^- + 2I^- + 2H^+ = Cl^- + I_2 + H_2O'
          : 'ClO^- + 2I^- + H_2O = Cl^- + I_2 + 2OH^-',
      },
      'ClO-:S2-': {
        oxLabel: 'ClO⁻',
        redLabel: 'S²⁻',
        equation: hasH
          ? 'ClO^- + S^{2-} + 2H^+ = Cl^- + S\\downarrow + H_2O'
          : 'ClO^- + S^{2-} + H_2O = Cl^- + S\\downarrow + 2OH^-',
      },
      'ClO-:HS-': {
        oxLabel: 'ClO⁻',
        redLabel: 'HS⁻',
        equation: hasH
          ? 'ClO^- + HS^- + H^+ = Cl^- + S\\downarrow + H_2O'
          : 'ClO^- + HS^- = Cl^- + S\\downarrow + OH^-',
      },
      'ClO-:SO32-': {
        oxLabel: 'ClO⁻',
        redLabel: 'SO₃²⁻',
        equation: 'ClO^- + SO_3^{2-} = Cl^- + SO_4^{2-}',
      },
      'ClO-:HSO3-': {
        oxLabel: 'ClO⁻',
        redLabel: 'HSO₃⁻',
        equation: hasOH
          ? 'ClO^- + HSO_3^- + OH^- = Cl^- + SO_4^{2-} + H_2O'
          : 'ClO^- + HSO_3^- = Cl^- + SO_4^{2-} + H^+',
      },
      'ClO-:S2O32-': {
        oxLabel: 'ClO⁻',
        redLabel: 'S₂O₃²⁻',
        equation: hasOH
          ? '4ClO^- + S_2O_3^{2-} + 2OH^- = 4Cl^- + 2SO_4^{2-} + H_2O'
          : '4ClO^- + S_2O_3^{2-} + H_2O = 4Cl^- + 2SO_4^{2-} + 2H^+',
      },
      'ClO-:C2O42-': {
        oxLabel: 'ClO⁻',
        redLabel: 'C₂O₄²⁻',
        equation: hasH
          ? 'ClO^- + H_2C_2O_4 = Cl^- + 2CO_2\\uparrow + H_2O'
          : hasOH
          ? 'ClO^- + C_2O_4^{2-} + 2OH^- = Cl^- + 2CO_3^{2-} + H_2O'
          : 'ClO^- + C_2O_4^{2-} + H_2O = Cl^- + 2HCO_3^-',
      },
      'ClO-:NO2-': {
        oxLabel: 'ClO⁻',
        redLabel: 'NO₂⁻',
        equation: 'ClO^- + NO_2^- = Cl^- + NO_3^-',
      },
    }

    const strongOxidantAnions = ['MnO4-', 'ClO-']
    const reducingAnions = ['I-', 'S2-', 'HS-', 'SO32-', 'HSO3-', 'S2O32-', 'C2O42-', 'NO2-']
    strongOxidantAnions.forEach((oxId) => {
      if (selectedIonIds.includes(oxId)) {
        reducingAnions.forEach((redId) => {
          if (selectedIonIds.includes(redId)) {
            const info = redoxPairEquations[`${oxId}:${redId}`]
            if (info) {
              addConflict({
                id: `redox-${oxId}-${redId}`,
                ionA: oxId,
                ionB: redId,
                type: 'redox',
                typeLabel: '氧化还原互斥',
                reason: `${info.oxLabel} 具有强氧化性，与强还原性阴离子 ${info.redLabel} 发生自发氧化还原反应，不能大量共存。`,
                equation: info.equation,
              })
            }
          }
        })
      }
    })

    return {
      conflicts: activeConflicts,
      canCoexist: activeConflicts.length === 0,
      selectedIonObjects,
      conflictCount: activeConflicts.length,
    }
  }, [selectedIonIds])
}
