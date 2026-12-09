import { describe, it, expect } from 'vitest'
import { render, renderHook } from '@testing-library/react'
import { VseprRightPanel } from '../components/VseprRightPanel'
import { useVseprChemistry } from '../hooks/useVseprChemistry'
import { VSEPR_MOLECULE_LIST } from '../data/vseprData'

describe('VseprRightPanel 右屏自适应公式与规范显示守门测试', () => {
  it('全库 37 种微粒均采用 AdaptiveFormula 2 行渲染，零裸 sp2/sp3/sp3d、零英文 Lobes、零非对称极性离子', () => {
    expect(VSEPR_MOLECULE_LIST.length).toBe(37)

    for (const molecule of VSEPR_MOLECULE_LIST) {
      const { result } = renderHook(() => useVseprChemistry(molecule))

      const { container, unmount } = render(
        <VseprRightPanel calcResult={result.current} displayMode="hybrid_orbital" />,
      )

      const text = container.textContent ?? ''
      expect(text).toContain('VSEPR 课标推导计算')
      expect(text).toContain('分步踩分推导步骤')
      expect(text).toContain('高考命题核心踩分点')

      // 严禁裸露代码枚举值或超纲术语或非规范英文词
      expect(text).not.toMatch(/\bsp2\b/)
      expect(text).not.toMatch(/\bsp3\b/)
      expect(text).not.toMatch(/\bsp3d\b/)
      expect(text).not.toMatch(/\bsp3d2\b/)
      expect(text).not.toContain('Lobe')
      expect(text).not.toContain('极性离子')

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
