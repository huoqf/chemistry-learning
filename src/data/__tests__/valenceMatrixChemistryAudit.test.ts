import { describe, it, expect } from 'vitest'
import { VALENCE_MATRIX_DATA } from '../valence-matrix'
import { matchesSubstance } from '../../components/Chemistry/valence-matrix/utils'
import { PHENOMENON_COLORS } from '@/theme'

describe('专题一：无机元素价类二维矩阵 深度化学科学性审计', () => {
  it('40 个元素数据完整性与基础化合价定义审查', () => {
    const elements = Object.values(VALENCE_MATRIX_DATA)
    expect(elements.length).toBe(40)

    elements.forEach(elem => {
      // 1. 元素符号和名称
      expect(elem.symbol).toBeTruthy()
      expect(elem.name).toBeTruthy()

      // 2. 检查化合价范围
      expect(elem.valences.length).toBeGreaterThan(0)
      elem.valences.forEach(v => {
        expect(v).toBeGreaterThanOrEqual(-4)
        expect(v).toBeLessThanOrEqual(8)
      })

      // 3. 必须包含单质价态 0 (大多数元素为0价单质)
      expect(elem.valences).toContain(0)

      // 4. 每个声明的化合价都必须在 items 中有至少一个对应的代表物质
      const missingValences: number[] = []
      elem.valences.forEach(v => {
        const hasItem = elem.items.some(item => item.valence === v)
        if (!hasItem) missingValences.push(v)
      })
      expect(
        missingValences,
        `元素 [${elem.symbol}] 声明了化合价 [${missingValences.join(', ')}]，但在 items 中缺失对应物质！`
      ).toEqual([])
    })
  })

  it('审查所有物质节点的化合价、分类归属与化学常识', () => {
    const allItems: { element: string; substance: string; valence: number; category: string }[] = []

    Object.values(VALENCE_MATRIX_DATA).forEach(elem => {
      elem.items.forEach(item => {
        allItems.push({
          element: elem.symbol,
          substance: item.substance,
          valence: item.valence,
          category: item.category,
        })

        // 1. 单质化合价必须为 0
        if (item.category === '单质') {
          expect(item.valence, `${elem.symbol} 单质 [${item.substance}] 化合价必须为 0`).toBe(0)
        }

        // 2. 氧化物不能为 0 价或负价（除特殊电负性如OF2外，常规氧化物正离子/中心原子化合价必须 > 0，氧为 -2 或 -1）
        if (item.category === '氧化物' && elem.symbol !== 'O') {
          expect(item.valence, `${elem.symbol} 氧化物 [${item.substance}] 化合价必须大于 0`).toBeGreaterThan(0)
        }

        // 3. 氧化性与还原性逻辑
        const maxVal = Math.max(...elem.valences)
        const minVal = Math.min(...elem.valences)
        if (item.isOxidant) {
          expect(item.valence, `${elem.symbol} 最低价 [${item.substance}] 绝不能标记为氧化剂`).toBeGreaterThan(minVal)
        }
        if (item.isReductant) {
          expect(item.valence, `${elem.symbol} 最高价 [${item.substance}] 绝不能标记为还原剂`).toBeLessThan(maxVal)
        }
      })
    })
  })

  it('审查全部 40 个元素的转化路径电子转移与化学反应科学性', () => {
    Object.values(VALENCE_MATRIX_DATA).forEach(elem => {
      elem.transformations.forEach(trans => {
        const eq = trans.equation
        expect(eq, `[${elem.symbol}] 转化路径 ${trans.id} 缺少方程式`).toBeTruthy()

        // 检查电子转移描述中的化学合理性
        if (trans.type === 'oxidation') {
          expect(trans.electronTransfer, `[${elem.symbol}] 氧化反应电子转移描述应包含 '失'、'升' 或 '氧化'`).toMatch(/(失|升高|升|放|氧化)/)
        } else if (trans.type === 'reduction') {
          expect(trans.electronTransfer, `[${elem.symbol}] 还原反应电子转移描述应包含 '得'、'降' 或 '还原'`).toMatch(/(得|降低|降|还原|接收)/)
        } else if (trans.type === 'disproportionation') {
          expect(trans.electronTransfer, `[${elem.symbol}] 歧化反应应说明歧化或得失电子`).toMatch(/(歧化|转移|失|得|升|降)/)
        } else if (trans.type === 'comproportionation') {
          expect(trans.electronTransfer, `[${elem.symbol}] 归中反应应说明归中或得失电子`).toMatch(/(归中|转移|失|得|升|降)/)
        } else if (trans.type === 'other') {
          expect(trans.electronTransfer, `[${elem.symbol}] 非氧化还原反应应明确标明`).toMatch(/(非氧化还原|复分解|水解|脱水|中和|配合|配位|沉淀|吸热|放热|同素异形体|强酸制弱酸)/)
        }
      })
    })
  })

  it('审查转化反应类型（type）与起止物质化合价升降数值的严格逻辑一致性', () => {
    const inconsistencies: string[] = []

    Object.values(VALENCE_MATRIX_DATA).forEach(elem => {
      elem.transformations.forEach(trans => {
        const fromItems = elem.items.filter(i => matchesSubstance(trans.fromSubstance, i.substance))
        const toItems = elem.items.filter(i => matchesSubstance(trans.toSubstance, i.substance))

        if (fromItems.length === 0 || toItems.length === 0) return

        const fromValence = fromItems[0].valence
        const toValence = toItems[0].valence

        // 1. 单纯 oxidation 价态必不能降低；单纯 reduction 价态必不能升高
        if (trans.type === 'oxidation' && toValence < fromValence) {
          inconsistencies.push(
            `[${elem.symbol}] 转化 ${trans.id} 声明为 oxidation，但中心元素价态从 ${fromValence} 降至 ${toValence}`
          )
        } else if (trans.type === 'reduction' && toValence > fromValence) {
          inconsistencies.push(
            `[${elem.symbol}] 转化 ${trans.id} 声明为 reduction，但中心元素价态从 ${fromValence} 升至 ${toValence}`
          )
        } else if (trans.type === 'other' && toValence !== fromValence) {
          inconsistencies.push(
            `[${elem.symbol}] 转化 ${trans.id} 声明为 other (非氧化还原)，但中心元素价态从 ${fromValence} 变到 ${toValence} (发生改变)`
          )
        } else if (trans.type === 'other' && /(失\s*\d*e|得\s*\d*e|还原剂|氧化剂|升至|降至)/.test(trans.electronTransfer)) {
          inconsistencies.push(
            `[${elem.symbol}] 转化 ${trans.id} 若存在实际电子转移（氧化剂/还原剂），不应强行标为 type: "other" (非氧化还原)`
          )
        } else if (toValence === fromValence) {
          // 中心元素价态未变时，若标记为 oxidation/reduction，必须是配位/阴离子或辅助还原剂发生氧化还原（并在 electronTransfer 中明确说明）
          if (trans.type === 'oxidation' || trans.type === 'reduction') {
            const hasExplicitRedoxNotes = /(升|降|失|得|还原剂|氧化剂|转移)/.test(trans.electronTransfer)
            if (!hasExplicitRedoxNotes) {
              inconsistencies.push(
                `[${elem.symbol}] 转化 ${trans.id} 中心元素价态从 ${fromValence} 到 ${toValence} (未变)，type 声明为 ${trans.type}，但 electronTransfer 未说明伴随氧化还原原因`
              )
            }
          }
        }
      })
    })

    expect(inconsistencies).toEqual([])
  })

  it('审查化学反应方程式配平与常见化学事实', () => {
    const problematicEquations: string[] = []

    Object.values(VALENCE_MATRIX_DATA).forEach(elem => {
      elem.transformations.forEach(trans => {
        const eq = trans.equation
        if (!eq) {
          problematicEquations.push(`[${elem.symbol}] 缺少方程式: ${trans.fromSubstance} -> ${trans.toSubstance}`)
          return
        }

        // 检查是否存在明显的未配平占位符或格式错误 (注意排除 NaNO3 等化学式)
        if (eq.includes('undefined') || eq.includes('null') || /\bNaN\b/.test(eq)) {
          problematicEquations.push(`[${elem.symbol}] 方程式含非法字符: ${eq}`)
        }
      })
    })

    expect(problematicEquations).toEqual([])
  })

  it('审查元素声明的 categories 是否在 items 中均有对应物质节点 (彻底杜绝空列)', () => {
    const emptyCategories: string[] = []
    Object.values(VALENCE_MATRIX_DATA).forEach(elem => {
      elem.categories.forEach(cat => {
        const hasItem = elem.items.some(item => item.category === cat)
        if (!hasItem) {
          emptyCategories.push(`[${elem.symbol}] 声明了分类 [${cat}]，但 items 中无任何属于该分类的物质`)
        }
      })
    })
    expect(emptyCategories).toEqual([])
  })

  it('审查转化路径起止物质是否都能在 items 中找到对应实体', () => {
    const missingMatches: string[] = []
    Object.values(VALENCE_MATRIX_DATA).forEach(elem => {
      elem.transformations.forEach(trans => {
        const hasFrom = elem.items.some(item => matchesSubstance(trans.fromSubstance, item.substance))
        const hasTo = elem.items.some(item => matchesSubstance(trans.toSubstance, item.substance))
        if (!hasFrom) {
          missingMatches.push(`[${elem.symbol}] 转化 ${trans.id} 的 fromSubstance "${trans.fromSubstance}" 未在 items 中匹配到实体`)
        }
        if (!hasTo) {
          missingMatches.push(`[${elem.symbol}] 转化 ${trans.id} 的 toSubstance "${trans.toSubstance}" 未在 items 中匹配到实体`)
        }
      })
    })
    expect(missingMatches).toEqual([])
  })

  it('11 大核心高考元素均具备完整横纵转化闭环（每元素 ≥ 7 条路径且覆盖同价与变价）', () => {
    const coreSymbols = ['Fe', 'Cu', 'Al', 'Na', 'S', 'N', 'Cl', 'C', 'Si', 'Mn', 'Cr']
    const nonRedoxCovered = ['Fe', 'Cu', 'Al', 'Na', 'S', 'N', 'Cl', 'C', 'Si', 'Mn', 'Cr']

    coreSymbols.forEach(sym => {
      const cfg = VALENCE_MATRIX_DATA[sym]
      expect(cfg, `缺少核心元素 ${sym}`).toBeDefined()
      expect(
        cfg.transformations.length,
        `核心元素 [${sym}] 转化路径数 (${cfg.transformations.length}) 不足 7 条`
      ).toBeGreaterThanOrEqual(7)

      const hasRedox = cfg.transformations.some(t => t.type !== 'other')
      expect(hasRedox, `核心元素 [${sym}] 缺少纵向变价转化`).toBe(true)
    })

    nonRedoxCovered.forEach(sym => {
      const cfg = VALENCE_MATRIX_DATA[sym]
      const hasOther = cfg.transformations.some(t => t.type === 'other')
      expect(hasOther, `核心元素 [${sym}] 缺少横向同价非氧化还原转化`).toBe(true)
    })
  })

  it('关键化学科学性回归守门：SiH₄价态、主干核心节点补全、Cr(III)色标与电子转移规范', () => {
    // 1. SiH4 中 Si 为 +4 价（χ(H) > χ(Si)）
    const siCfg = VALENCE_MATRIX_DATA['Si']
    const sih4 = siCfg.items.find(i => i.substance === 'SiH₄')
    expect(sih4).toBeDefined()
    expect(sih4!.valence).toBe(4)
    expect(siCfg.valences).not.toContain(-4)

    // 2. 高中核心主干节点存在性：Fe3O4、NH3·H2O、ClO2
    expect(VALENCE_MATRIX_DATA['Fe'].items.some(i => i.substance.includes('Fe₃O₄'))).toBe(true)
    expect(VALENCE_MATRIX_DATA['N'].items.some(i => i.substance === 'NH₃·H₂O')).toBe(true)
    expect(VALENCE_MATRIX_DATA['Cl'].items.some(i => i.substance.includes('ClO₂'))).toBe(true)

    // 3. Cr(III) 物质颜色绝不能误标为 CrO4^2- 黄色
    const crCfg = VALENCE_MATRIX_DATA['Cr']
    crCfg.items
      .filter(i => i.valence === 3)
      .forEach(item => {
        expect(item.rgbColor).not.toBe(PHENOMENON_COLORS.cro42Minus)
      })

    // 4. electronTransfer 禁止出现 ASCII 分子式如 BaCO3/BaSO4
    Object.values(VALENCE_MATRIX_DATA).forEach(elem => {
      elem.transformations.forEach(t => {
        expect(t.electronTransfer).not.toMatch(/BaCO3|BaSO4/)
      })
    })
  })

  it('全库 40 元素常规化学/离子方程式原子守恒与电荷守恒自动验证', () => {
    const subMap: Record<string, string> = {
      '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
      '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
    }
    const supMap: Record<string, string> = {
      '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
      '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
      '⁺': '+', '⁻': '-',
    }

    const parseTerm = (raw: string): { atoms: Record<string, number>; charge: number } | null => {
      let s = raw
        .trim()
        .replace(
          /\s*\((?:浓|稀|熔融|冷|热|足量|过量|少量|胶体|粗|白磷|红磷|g|s|l|aq)\)/g,
          ''
        )
        .replace(/[↓↑]/g, '')
        .trim()

      let charge = 0
      const supMatch = s.match(/([⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻])$/)
      if (supMatch) {
        const supStr = supMatch[1].replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, c => supMap[c])
        const sign = supStr.endsWith('+') ? 1 : -1
        const numStr = supStr.slice(0, -1)
        charge = sign * (numStr ? parseInt(numStr, 10) : 1)
        s = s.slice(0, -supMatch[1].length)
      }
      s = s.replace(/[₀-₉]/g, c => subMap[c])

      let coef = 1
      const coefMatch = s.match(/^(\d+)(?=[A-Z([e])/)
      if (coefMatch) {
        coef = parseInt(coefMatch[1], 10)
        s = s.slice(coefMatch[1].length)
      }
      if (s === 'e') return { atoms: {}, charge: coef * charge }
      s = s.replace(/[-=]/g, '')

      const parseGroup = (str: string): Record<string, number> | null => {
        if (str.includes('·') && !str.startsWith('(')) {
          const total: Record<string, number> = {}
          for (const part of str.split('·')) {
            const mm = part.match(/^(\d+)(.+)$/)
            const m = mm ? parseInt(mm[1], 10) : 1
            const rest = mm ? mm[2] : part
            const sub = parseGroup(rest)
            if (!sub) return null
            for (const [k, v] of Object.entries(sub)) total[k] = (total[k] || 0) + v * m
          }
          return total
        }
        const stack: Record<string, number>[] = [{}]
        let i = 0
        while (i < str.length) {
          const ch = str[i]
          if (ch === '(' || ch === '[') {
            stack.push({})
            i++
          } else if (ch === ')' || ch === ']') {
            const top = stack.pop()
            if (!top) return null
            i++
            let num = ''
            while (i < str.length && /\d/.test(str[i])) num += str[i++]
            const mult = num ? parseInt(num, 10) : 1
            const cur = stack[stack.length - 1]
            for (const [k, v] of Object.entries(top)) cur[k] = (cur[k] || 0) + v * mult
          } else if (ch === '·') {
            i++
            let mStr = ''
            while (i < str.length && /\d/.test(str[i])) mStr += str[i++]
            const mult = mStr ? parseInt(mStr, 10) : 1
            let subStr = ''
            while (i < str.length && str[i] !== ')') subStr += str[i++]
            const sub = parseGroup(subStr)
            if (!sub) return null
            const cur = stack[stack.length - 1]
            for (const [k, v] of Object.entries(sub)) cur[k] = (cur[k] || 0) + v * mult
          } else if (/[A-Z]/.test(ch)) {
            let el = ch
            i++
            while (i < str.length && /[a-z]/.test(str[i])) el += str[i++]
            let num = ''
            while (i < str.length && /\d/.test(str[i])) num += str[i++]
            const mult = num ? parseInt(num, 10) : 1
            const cur = stack[stack.length - 1]
            cur[el] = (cur[el] || 0) + mult
          } else {
            return null
          }
        }
        return stack.length === 1 ? stack[0] : null
      }

      const atoms = parseGroup(s)
      if (!atoms) return null
      const scaled: Record<string, number> = {}
      for (const [k, v] of Object.entries(atoms)) scaled[k] = v * coef
      return { atoms: scaled, charge: charge * coef }
    }

    const errors: string[] = []
    Object.values(VALENCE_MATRIX_DATA).forEach(elem => {
      const eqEntries = [
        ...elem.items.map(i => ({ label: i.substance, eq: i.equation || '' })),
        ...elem.transformations.map(t => ({ label: t.id, eq: t.equation })),
      ]
      for (const { label, eq } of eqEntries) {
        for (const sub of eq.split(/\s*[;；]\s*/).filter(Boolean)) {
          // 跳过含未知数通式、减号简写半反应及结构简式定性展示
          if (/HDMG|DMG|R-|·xH|\s-\s*(?:\d+\s*)?e⁻/.test(sub)) continue
          const clean = sub.trim()
          const protectedSub = clean.replace(/([A-Za-z₀-₉])=([A-Za-z])/g, '$1__DBL__$2')
          const sides = protectedSub.split(/\s*(?:=[^=\s]+?=|⇌[^⇌\s]+?⇌|⇌\([^)]+\)|=|⇌|→)\s*/)
          if (sides.length !== 2) continue

          const parseSide = (sideStr: string) => {
            const totalAtoms: Record<string, number> = {}
            let totalCharge = 0
            for (const term of sideStr.replace(/__DBL__/g, '=').split(/\s+\+\s+/)) {
              const parsed = parseTerm(term)
              if (!parsed) return null
              for (const [k, v] of Object.entries(parsed.atoms)) {
                totalAtoms[k] = (totalAtoms[k] || 0) + v
              }
              totalCharge += parsed.charge
            }
            return { atoms: totalAtoms, charge: totalCharge }
          }

          const L = parseSide(sides[0])
          const R = parseSide(sides[1])
          if (!L || !R) {
            errors.push(`[${elem.symbol}] ${label} 存在无法解析的化学项: ${sub}`)
            continue
          }
          const allEls = new Set([...Object.keys(L.atoms), ...Object.keys(R.atoms)])
          for (const el of allEls) {
            if ((L.atoms[el] || 0) !== (R.atoms[el] || 0)) {
              errors.push(`[${elem.symbol}] ${label} ${el}原子不守恒 (${L.atoms[el] || 0} vs ${R.atoms[el] || 0}): ${sub}`)
            }
          }
          if (L.charge !== R.charge) {
            errors.push(`[${elem.symbol}] ${label} 电荷不守恒 (${L.charge} vs ${R.charge}): ${sub}`)
          }
        }
      }
    })

    expect(errors).toEqual([])
  })

  it('2019 人教版新教材方程式书写规范与术语守门', () => {
    const eqViolations: string[] = []
    const termViolations: string[] = []
    const forbiddenTerms = [
      '晶格能',
      '焰色反应',
      '原子晶体',
      '偏铝酸',
      '络离子',
      '络合',
      '自偶电离',
      '比重',
      '滕氏蓝',
      '鹤顶红',
      '密陀僧',
      '立德粉',
      '雷尼镍',
      'Kroll',
    ]

    Object.values(VALENCE_MATRIX_DATA).forEach(elem => {
      const eqEntries = [
        ...elem.items.map(i => ({ label: i.substance, eq: i.equation || '' })),
        ...elem.transformations.map(t => ({ label: t.id, eq: t.equation })),
      ]

      for (const { label, eq } of eqEntries) {
        if (eq.includes('△')) {
          eqViolations.push(`[${elem.symbol}] ${label} 含非标准△: ${eq}`)
        }
        if (/品红|酚酞/.test(eq)) {
          eqViolations.push(`[${elem.symbol}] ${label} 含非正规文字定性式: ${eq}`)
        }
        if (eq.includes('(胶体)↓')) {
          eqViolations.push(`[${elem.symbol}] ${label} 含自相矛盾的(胶体)↓: ${eq}`)
        }
        if (eq.includes('2Cu²⁺ + CH₃CHO')) {
          eqViolations.push(`[${elem.symbol}] ${label} 将Cu(OH)₂错误拆写为Cu²⁺: ${eq}`)
        }
        if (eq.includes('ΔH') && !/\((?:g|l|s|aq)\)/.test(eq)) {
          eqViolations.push(`[${elem.symbol}] ${label} 缺物态标注却附带ΔH: ${eq}`)
        }
        if (eq.includes('=熔融=') && /[⁺⁻]/.test(eq)) {
          eqViolations.push(`[${elem.symbol}] ${label} 熔融固相反应混用离子符号: ${eq}`)
        }
        for (const sub of eq.split(/\s*[;；]\s*/).filter(Boolean)) {
          if (/e⁻/.test(sub) && sub.includes('⇌')) {
            eqViolations.push(`[${elem.symbol}] ${label} 单向电极反应误用⇌: ${sub}`)
          }
        }
      }

      const textFields: string[] = [
        elem.badgeText || '',
        ...elem.items.flatMap(i => [
          i.substance,
          i.colorText || '',
          i.testReaction || '',
          i.roleDescription || '',
        ]),
        ...elem.transformations.flatMap(t => [t.reagent || '', t.electronTransfer || '']),
        ...(elem.examTips || []),
      ]
      const joined = textFields.join('\n')
      for (const term of forbiddenTerms) {
        if (joined.includes(term)) {
          termViolations.push(`[${elem.symbol}] 含有过时/超纲术语 "${term}"`)
        }
      }
    })

    expect(eqViolations).toEqual([])
    expect(termViolations).toEqual([])
  })
})
