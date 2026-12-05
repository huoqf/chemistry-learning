import { describe, it, expect, beforeAll } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { TitrationBalanceCanvas } from '../TitrationBalanceCanvas'

beforeAll(() => {
  if (typeof (globalThis as Record<string, unknown>).ResizeObserver === 'undefined') {
    ;(globalThis as Record<string, unknown>).ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  }
})

function renderCanvas() {
  return render(
    <MemoryRouter>
      <TitrationBalanceCanvas />
    </MemoryRouter>
  )
}

describe('TitrationLeftPanel 左屏规范与三屏联动测试', () => {
  it('消除卡片套卡片与冗余“参数设置”标题，左屏与底栏分工清晰且无重复节点', () => {
    renderCanvas()
    expect(screen.queryByText('参数设置')).toBeNull()
    expect(screen.queryByText('高考关键解题节点')).toBeNull()
    expect(screen.getByText('滴定体系与实验条件')).toBeInTheDocument()
    expect(screen.getByText('教学思考与探究提示')).toBeInTheDocument()
    // 底栏保留完整特征节点快跳与化学计量点刻度
    expect(screen.getByRole('button', { name: '半中和点 (0.5Veq)' })).toBeInTheDocument()
    expect(screen.getByTitle('化学计量点 Veq')).toBeInTheDocument()
  })

  it('切换滴定体系自动归零 V = 0.00 mL 并从头开始自动滴定，底栏重置归零且保留当前体系', () => {
    renderCanvas()

    // 切换到 HCl 滴定一元弱碱 BOH：应自动归零 V = 0.00 mL 并进入自动播放（显示“暂停”按钮）
    fireEvent.click(screen.getByRole('radio', { name: 'HCl 滴定一元弱碱 BOH (如 NH₃·H₂O)' }))
    expect(screen.getByText(/V = 0\.00 mL/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '暂停' })).toBeInTheDocument()

    // 跳转至计量点后点击底栏“洗净锥形瓶，重置滴定”：应归零 V = 0.00 mL 且保留当前弱碱体系
    fireEvent.click(screen.getByRole('button', { name: '计量点 (1.0Veq)' }))
    expect(screen.getByText(/V = 20\.00 mL/)).toBeInTheDocument()

    fireEvent.click(screen.getByTitle('洗净锥形瓶，重置滴定'))
    expect(screen.getByText(/V = 0\.00 mL/)).toBeInTheDocument()
    expect(screen.getByText(/HCl 滴定 BOH/)).toBeInTheDocument()
  })

  it('在规范踩分视角下点击左屏专题模式或特征节点，自动切回图谱探究并同步中右屏', () => {
    renderCanvas()

    // 切到规范踩分视角
    fireEvent.click(screen.getByRole('button', { name: '规范踩分' }))
    expect(screen.getByText('高考规范答题踩分点与三大守恒推导')).toBeInTheDocument()

    // 在左屏切换到二元弱酸 δ-pH 图：应自动切回图谱探究且同步更新中屏与右屏
    fireEvent.click(screen.getByRole('radio', { name: '二元弱酸分布系数 δ-pH 图' }))
    expect(screen.queryByText('高考规范答题踩分点与三大守恒推导')).toBeNull()
    expect(screen.getByText(/二元弱酸分布系数 δ — pH 曲线/)).toBeInTheDocument()

    // 切换二元弱酸为碳酸 (H₂CO₃)，自动定位至 pKa2 = 10.25 并显示特征交点按钮
    fireEvent.click(screen.getByRole('radio', { name: 'H₂CO₃' }))
    expect(screen.getAllByText('10.25').length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: '交点1 (pKa₁)' })).toBeInTheDocument()
  })

  it('沉淀溶解模式切换 Al(OH)₃ 时展示强碱两性溶解快跳，重置恢复对应默认态', () => {
    renderCanvas()

    fireEvent.click(screen.getByRole('radio', { name: '沉淀溶解平衡 pM-pH 直线' }))
    fireEvent.click(screen.getByRole('radio', { name: 'Al(OH)₃' }))

    const amphotericBtn = screen.getByRole('button', { name: '强碱两性溶解' })
    expect(amphotericBtn).toBeInTheDocument()
    fireEvent.click(amphotericBtn)
    expect(screen.getByText('强碱区 · Al(OH)₃ 两性溶解为 [Al(OH)₄]⁻')).toBeInTheDocument()

    // 点击重置回到 Fe(OH)₃ 默认平衡点
    fireEvent.click(screen.getByRole('button', { name: '重置参数' }))
    expect(screen.getByText(/沉淀溶解平衡：Fe\(OH\)₃/)).toBeInTheDocument()
  })
})
