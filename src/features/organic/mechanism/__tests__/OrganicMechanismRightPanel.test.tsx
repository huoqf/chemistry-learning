import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { OrganicMechanismRightPanel } from '../components/OrganicMechanismRightPanel'
import {
  getMechanismQuantities,
  getMechanismFormulas,
  getMechanismWarnings,
  getMechanismGaokaoPoints,
  getMechanismMnemonic,
} from '../constants'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

describe('OrganicMechanismRightPanel 右屏独立组件与关联节点测试', () => {
  beforeEach(() => {
    mockNavigate.mockClear()
  })

  it('渲染当前机理易混对比、支持 GaokaoSection 折叠，且关联教材节点可点击导航', () => {
    const { container, getByRole } = render(
      <MemoryRouter>
        <OrganicMechanismRightPanel
          mechanism={0}
          quantities={getMechanismQuantities(0, 0, 0, 0)}
          formulas={getMechanismFormulas(0, 0, 0, 0)}
          warnings={getMechanismWarnings(0, 0, 0, 0)}
          gaokaoPoints={getMechanismGaokaoPoints(0)}
          mnemonic={getMechanismMnemonic(0)}
        />
      </MemoryRouter>,
    )

    expect(container.textContent).toContain('当前机理易混对比')
    expect(container.textContent).toContain('新高考压轴题型破译通法')
    expect(container.textContent).toContain('关联教材知识节点')

    // 新高考压轴题型破译通法支持折叠/展开
    const tipsToggle = getByRole('button', { name: /新高考压轴题型破译通法/ })
    expect(container.textContent).toContain('新高考过渡金属催化循环破译 3 原则')
    fireEvent.click(tipsToggle)
    expect(container.textContent).not.toContain('新高考过渡金属催化循环破译 3 原则')

    // 关联教材知识节点可点击导航
    const ethNodeBtn = getByRole('button', { name: /乙烯/ })
    fireEvent.click(ethNodeBtn)
    expect(mockNavigate).toHaveBeenCalledTimes(1)
  })
})
