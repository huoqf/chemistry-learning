import { describe, it, expect } from 'vitest'
import { render, renderHook } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { TitrationRightPanel } from '../components/TitrationRightPanel'
import { useTitrationChemistry } from '../hooks/useTitrationChemistry'
import { getGaokaoModel } from '@/data/gaokaoModels'
import type { TitrationSystemType } from '../types'

describe('TitrationRightPanel 右屏自适应公式与组件收口测试', () => {
  it('离子浓度排序拆分为原子块且三大守恒采用 FormulaSection，零 .katex-display 与公式裁切', () => {
    const { result } = renderHook(() =>
      useTitrationChemistry({
        viewMode: 0,
        systemType: 'strongBaseWeakAcid',
        vRatio: 1.0,
        pKa: 4.75,
        c0: 0.1,
        indicator: 'phenolphthalein',
      }),
    )

    const model = getGaokaoModel('model-titration-balance')
    const { container } = render(
      <MemoryRouter>
        <TitrationRightPanel chemistry={result.current} model={model} />
      </MemoryRouter>,
    )

    expect(container.textContent).toContain('当前节点离子浓度大小排序')
    expect(container.textContent).toContain('三大守恒推导卡片')
    expect(container.textContent).toContain('指示剂与突跃评估')
    expect(container.textContent).toContain('关联高考教材知识节点')

    // 杜绝 .katex-display 水平滚动条与 KaTeX 渲染异常
    expect(container.querySelectorAll('.katex-display').length).toBe(0)
    expect(container.querySelectorAll('.katex-error').length).toBe(0)

    // 柱状图标签使用 bare 模式，故 .katex-wrap 严格对应 1 个排序 + 3 个守恒 = 4 个
    const wraps = container.querySelectorAll('.katex-wrap')
    expect(wraps.length).toBe(4)

    // 第一个排序 .katex-wrap 必须拆出 >= 5 个原子块以支持自动折行
    expect(wraps[0].querySelectorAll('.katex').length).toBeGreaterThanOrEqual(5)

    wraps.forEach((wrap) => {
      expect(wrap.parentElement?.className ?? '').not.toContain('overflow-hidden')
    })
  })

  it('遍历 3 大滴定体系 × 5 个关键区域，所有排序与守恒式均零报错渲染', () => {
    const systems: TitrationSystemType[] = [
      'strongBaseWeakAcid',
      'strongAcidWeakBase',
      'strongBaseStrongAcid',
    ]
    const ratios = [0, 0.25, 0.5, 1.0, 1.5]
    const model = getGaokaoModel('model-titration-balance')

    for (const systemType of systems) {
      for (const vRatio of ratios) {
        const { result } = renderHook(() =>
          useTitrationChemistry({
            viewMode: 0,
            systemType,
            vRatio,
            pKa: 4.75,
            c0: 0.1,
            indicator: 'phenolphthalein',
          }),
        )

        const { container, unmount } = render(
          <MemoryRouter>
            <TitrationRightPanel chemistry={result.current} model={model} />
          </MemoryRouter>,
        )

        expect(container.querySelectorAll('.katex-display').length).toBe(0)
        expect(container.querySelectorAll('.katex-error').length).toBe(0)
        const wraps = container.querySelectorAll('.katex-wrap')
        expect(wraps.length).toBe(4)
        expect(wraps[0].querySelectorAll('.katex').length).toBeGreaterThanOrEqual(4)
        unmount()
      }
    }
  })
})
