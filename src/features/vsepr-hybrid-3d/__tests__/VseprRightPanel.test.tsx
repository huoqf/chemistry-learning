import { describe, it, expect } from 'vitest'
import { render, renderHook } from '@testing-library/react'
import { VseprRightPanel } from '../components/VseprRightPanel'
import { useVseprChemistry } from '../hooks/useVseprChemistry'
import { VSEPR_MOLECULE_LIST } from '../data/vseprData'

describe('VseprRightPanel 右屏自适应公式与组件收口测试', () => {
  it('全库 17 种分子/离子均采用 AdaptiveFormula 2 行自适应渲染，零 .katex-display 与 <pre>', () => {
    expect(VSEPR_MOLECULE_LIST.length).toBe(17)

    for (const molecule of VSEPR_MOLECULE_LIST) {
      const { result } = renderHook(() => useVseprChemistry(molecule))

      const { container, unmount } = render(
        <VseprRightPanel calcResult={result.current} displayMode="vsepr_cloud" />,
      )

      expect(container.textContent).toContain('VSEPR 课标推导计算')
      expect(container.textContent).toContain('分步踩分推导步骤')
      expect(container.textContent).toContain('高考命题核心踩分点')

      expect(container.querySelectorAll('.katex-display').length).toBe(0)
      expect(container.querySelectorAll('.katex-error').length).toBe(0)
      expect(container.querySelectorAll('pre').length).toBe(0)

      const wraps = container.querySelectorAll('.katex-wrap')
      expect(wraps.length).toBe(1)
      expect(wraps[0].querySelectorAll(':scope > .flex-wrap').length).toBe(2)

      unmount()
    }
  })
})
