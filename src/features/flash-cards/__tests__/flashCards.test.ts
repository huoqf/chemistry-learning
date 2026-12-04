import { describe, it, expect } from 'vitest'
import { FLASH_CARDS, FLASH_CARD_CATEGORIES } from '../constants'
import { getKnowledgeNode } from '@/data/knowledgeTree'

describe('FlashCards 易错盲盒与新高考实验规范题库完整性审计', () => {
  it('应包含恰好 36 张精选易错与规范卡片', () => {
    expect(FLASH_CARDS.length).toBe(36)
  })

  it('所有卡片必须包含完整的题目、选项、解析、避坑红线、高考考点及分阶段节点', () => {
    FLASH_CARDS.forEach((card) => {
      expect(card.id).toBeTruthy()
      expect(card.title).toBeTruthy()
      expect(card.question).toBeTruthy()
      expect(card.optionA).toBeTruthy()
      expect(card.optionB).toBeTruthy()
      expect(['A', 'B']).toContain(card.correctOption)
      expect(card.explanation).toBeTruthy()
      expect(card.warningTip).toContain('高考避坑红线')
      expect(card.examPoint).toBeTruthy()
      expect(card.relatedKnowledgeIds.length).toBeGreaterThan(0)
      expect(card.stages.length).toBeGreaterThanOrEqual(3)

      for (const kid of card.relatedKnowledgeIds) {
        expect(getKnowledgeNode(kid), `知识节点 ${kid} 应存在于 knowledgeTree`).toBeDefined()
      }
    })
  })

  it('必须完整覆盖 11 大新高考必背实验规范答题模板', () => {
    const templateCards = FLASH_CARDS.filter((c) => c.category === 'experiment-templates')
    expect(templateCards.length).toBe(11)

    const titles = templateCards.map((c) => c.title)
    expect(titles.some((t) => t.includes('沉淀洗涤'))).toBe(true)
    expect(titles.some((t) => t.includes('沉淀是否洗净'))).toBe(true)
    expect(titles.some((t) => t.includes('滴定终点判定'))).toBe(true)
    expect(titles.some((t) => t.includes('微热法'))).toBe(true)
    expect(titles.some((t) => t.includes('液差法'))).toBe(true)
    expect(titles.some((t) => t.includes('恒压滴液漏斗'))).toBe(true)
    expect(titles.some((t) => t.includes('防倒吸原理'))).toBe(true)
    expect(titles.some((t) => t.includes('结晶提纯'))).toBe(true)
    expect(titles.some((t) => t.includes('分液操作'))).toBe(true)
    expect(titles.some((t) => t.includes('通入 N₂/Ar'))).toBe(true)
    expect(titles.some((t) => t.includes('洗涤剂选择'))).toBe(true)
  })

  it('分类列表必须与卡片定义完全匹配', () => {
    const definedCategoryValues = FLASH_CARD_CATEGORIES.map((c) => c.value)
    FLASH_CARDS.forEach((card) => {
      expect(definedCategoryValues).toContain(card.category)
    })
  })

  it('科学性守卫：关键易错卡表述严谨且 A/B 正确选项分布均衡', () => {
    const card7 = FLASH_CARDS.find((c) => c.id === 'card-7')
    expect(card7).toBeDefined()
    expect(card7!.warningTip).not.toContain('或水（溶剂）时才不改变浓度')
    expect(card7!.explanation).not.toContain('配离子 Fe(SCN)₃')

    const card14 = FLASH_CARDS.find((c) => c.id === 'card-14')
    expect(card14!.explanation).not.toContain('吸电子共轭效应')

    const card15 = FLASH_CARDS.find((c) => c.id === 'card-15')
    expect(card15!.optionB).toContain('SO₃ 为固体')
    expect(card15!.explanation).not.toContain('新戊烷除外')
    expect(card15!.explanation).toContain('标准状况 0℃ 下为液态')

    const card18 = FLASH_CARDS.find((c) => c.id === 'card-18')
    expect(card18!.question).toContain('H₂C₂O₄')
    expect(card18!.optionA).toContain('无色变为浅紫红色')

    const card19 = FLASH_CARDS.find((c) => c.id === 'card-19')
    expect(card19!.question).not.toContain('启普发生器')

    const countA = FLASH_CARDS.filter((c) => c.correctOption === 'A').length
    const countB = FLASH_CARDS.filter((c) => c.correctOption === 'B').length
    expect(countA).toBeGreaterThanOrEqual(14)
    expect(countB).toBeGreaterThanOrEqual(14)
  })
})
