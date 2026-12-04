import { describe, it, expect } from 'vitest'
import { FLASH_CARDS } from '../constants'
import { parseChemicalEquationEntry } from '../utils/equationParser'
import { formatChemicalEquation } from '@/utils/chemicalEquationFormatter'
import katex from 'katex'

describe('Flash cards and chemical equations validation', () => {
  it('should have exactly 36 unique cards with distinct IDs', () => {
    expect(FLASH_CARDS).toHaveLength(36)
    const ids = FLASH_CARDS.map((c) => c.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(36)
  })

  it('should validate that experiment-templates have templateSteps', () => {
    const templateCards = FLASH_CARDS.filter((c) => c.category === 'experiment-templates')
    expect(templateCards.length).toBe(11)

    for (const card of templateCards) {
      expect(card.templateSteps).toBeDefined()
      expect(card.templateSteps!.length).toBeGreaterThanOrEqual(3)
      for (const step of card.templateSteps!) {
        expect(step.title).toBeTruthy()
        expect(step.desc).toBeTruthy()
      }
    }
  })

  it('should render all chemical equations cleanly without KaTeX errors or raw LaTeX leakage in notes', () => {
    for (const card of FLASH_CARDS) {
      for (const eq of card.chemicalEquations) {
        const { latex, note } = parseChemicalEquationEntry(eq)
        const formatted = formatChemicalEquation(latex, 24)

        expect(() => {
          katex.renderToString(formatted, {
            throwOnError: true,
            displayMode: true,
          })
        }).not.toThrow()

        if (note) {
          expect(note).not.toMatch(/\\text\{|\\mathrm\{|\\frac/)
        }
      }
    }
  })
})
