import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { render, fireEvent, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ValenceMatrixCanvas } from '../../ValenceMatrixCanvas'

class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe('ValenceMatrixCanvas 交互与表头回归测试', () => {
  const originalResizeObserver = globalThis.ResizeObserver

  beforeAll(() => {
    globalThis.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver
  })

  afterAll(() => {
    globalThis.ResizeObserver = originalResizeObserver
  })

  it('第 4 列氢氧化物/含氧酸副标题不误匹配为金属/非金属氧化物，且支持双选第4列路径推演、转化网开关及视图切换', () => {
    const { container } = render(
      <MemoryRouter>
        <ValenceMatrixCanvas defaultElementSymbol="Fe" />
      </MemoryRouter>
    )

    // 1. 验证「氢氧化物/含氧酸」列副标题正确
    expect(screen.getByText('氢氧化物/含氧酸')).toBeTruthy()
    expect(screen.getByText('碱 / 两性 / 含氧酸')).toBeTruthy()

    // 2. 开启路径推演，先点击 FeO 再点击第 4 列 Fe(OH)₂，触发 2 步级联路径推演
    fireEvent.click(screen.getByRole('button', { name: '开启路径推演' }))
    const table = container.querySelector('table')!
    const matrixCards = Array.from(table.querySelectorAll('div.cursor-pointer'))
    const feoCard = matrixCards.find(el =>
      Array.from(el.querySelectorAll('span')).some(s => s.textContent === 'FeO')
    )
    const feoh2Card = matrixCards.find(el =>
      Array.from(el.querySelectorAll('span')).some(s => s.textContent === 'Fe(OH)2')
    )
    expect(feoCard).toBeDefined()
    expect(feoh2Card).toBeDefined()
    fireEvent.click(feoCard!)
    fireEvent.click(feoh2Card!)
    expect(screen.getByText('推荐 2 步级联转化路径：')).toBeTruthy()

    // 3. 转化网显示/隐藏切换正常响应
    const hideNetBtn = screen.getByRole('button', { name: /隐藏转化网/ })
    fireEvent.click(hideNetBtn)
    const showNetBtn = screen.getByRole('button', { name: /显示转化网/ })
    expect(showNetBtn).toBeTruthy()
    fireEvent.click(showNetBtn)
    expect(screen.getByRole('button', { name: /隐藏转化网/ })).toBeTruthy()

    // 4. 顶部 Tab「规范踩分」「变式演练」点击可正常切换视图
    fireEvent.click(screen.getByRole('button', { name: '规范踩分' }))
    expect(screen.getByText('无机元素高考踩分点规范手算演练')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: '变式演练' }))
    expect(screen.getByText('母题高频考点情境变式演练')).toBeTruthy()

    expect(container.textContent).toBeTruthy()
  })
})
