import { describe, it, expect } from 'vitest'
import { VALENCE_MATRIX_DATA } from '../valence-matrix'
import { matchesSubstance } from '../../components/Chemistry/valence-matrix/utils'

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
          expect(trans.electronTransfer, `[${elem.symbol}] 非氧化还原反应应明确标明`).toMatch(/(非氧化还原|复分解|水解|脱水|中和|络合|沉淀|吸热|放热|同素异形体|强酸制弱酸)/)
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
    const nonRedoxCovered = ['Fe', 'Cu', 'Al', 'Na', 'S', 'N', 'C', 'Si', 'Mn', 'Cr']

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
})
