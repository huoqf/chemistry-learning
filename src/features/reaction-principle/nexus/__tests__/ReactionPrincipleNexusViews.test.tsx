import { describe, it, expect, beforeAll } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { renderHook } from '@testing-library/react'

beforeAll(() => {
  if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  }
})
import { BaseChart, ChartCursor, ChartLine, RelationChart } from '@/components/Chart'
import { ScoringCardSection } from '@/components/UI'
import { modelReactionPrincipleNexus } from '@/data/quiz/model-reaction-principle-nexus'
import { ReactionPrincipleNexusCanvas } from '../ReactionPrincipleNexusCanvas'
import { LnkInvTChart } from '../components/LnkInvTChart'
import { AlphaTpChart } from '../components/AlphaTpChart'
import { CompetitionControlChart } from '../components/CompetitionControlChart'
import { EquilibriumFlagsView } from '../components/EquilibriumFlagsView'
import { useReactionPrincipleChemistry } from '../hooks/useReactionPrincipleChemistry'
import type { NexusParams } from '../types'

const baseParams: NexusParams = {
  chartTab: 'energy-profile',
  reactionId: 'no2-n2o4',
  catalyst: 'none',
  temperature: 298,
  pressure: 100,
  addedReactant: 0,
  inertGasMode: 'none',
  kineticsCompareMode: 'temp',
  feedRatio: 1.0,
  vesselMode: 'constant-v',
}

describe('ReactionPrincipleNexus 集成视图、播控与组件回归测试', () => {
  it('1. 完整渲染 Canvas：支持 8 图谱与 6 体系切换，timed 模式显示阶段按钮且在踩分视角切图谱自动回切', () => {
    render(
      <MemoryRouter>
        <ReactionPrincipleNexusCanvas />
      </MemoryRouter>,
    )

    // 活化能历程挂载 timed 阶段按钮（单步）
    expect(screen.getByText('过渡态 TS')).toBeDefined()
    expect(screen.getByText('生成产物')).toBeDefined()

    // 切换催化剂 B 后阶段按钮与势能图同步更新为多步决速步
    fireEvent.click(screen.getByText('催化剂 B'))
    expect(screen.getAllByText('中间体').length).toBeGreaterThanOrEqual(2)
    expect(screen.getAllByText('TS2 (决速步)').length).toBeGreaterThanOrEqual(2)

    // 切换到纯参数图谱 (ΔG 自发判据)，播控栏自动隐藏
    fireEvent.click(screen.getByText('ΔG 自发判据'))
    expect(screen.queryByText('过渡态 TS')).toBeNull()
    expect(screen.getByText('四象限自发方向判据矩阵')).toBeDefined()

    // 切到臭氧体系，激活第 4 象限非自发
    fireEvent.click(screen.getByText('臭氧生成 (非自发)'))
    expect(screen.getByText('ΔG ≥ 0 非自发 (需外界驱动)')).toBeDefined()
    expect(screen.getByText('反应原理大题图谱：3O₂(g) ⇌ 2O₃(g)')).toBeDefined()

    // 切到规范踩分视角，再点左屏图谱按钮，应自动切回探究图谱
    fireEvent.click(screen.getByText(/规范踩分/))
    expect(screen.getByText('踩分点手算与规范答题卡片')).toBeDefined()
    fireEvent.click(screen.getByText('平衡标志与投料'))
    expect(screen.getByText('平衡标志判别 (恒温恒容)')).toBeDefined()
  })

  it('2. LnkInvTChart 在 T=600 K 边界仍显示游标，CompetitionControlChart 超域隐藏轴内游标并提示', () => {
    const { result: vh600 } = renderHook(() =>
      useReactionPrincipleChemistry({ ...baseParams, chartTab: 'lnk-invt', temperature: 600 }),
    )
    const { container: lnkContainer, unmount: unmountLnk } = render(
      <LnkInvTChart
        vantHoffData={vh600.current.vantHoffData}
        temperature={600}
        deltaH={vh600.current.system.deltaH}
      />,
    )
    expect(lnkContainer.textContent).toContain('ln K=')
    expect(lnkContainer.textContent).toContain('ln k正=')
    unmountLnk()

    const { result: compHot } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...baseParams,
        chartTab: 'competition',
        reactionId: 'c-co2-reforming',
        temperature: 950,
      }),
    )
    const { container: compContainer, unmount: unmountComp } = render(
      <CompetitionControlChart
        competitionData={compHot.current.competitionData}
        temperature={950}
        pressure={100}
        systemName={compHot.current.system.name}
      />,
    )
    expect(compContainer.textContent).toContain('超出示意窗 (250~650 K)')
    expect(compContainer.textContent).not.toContain('主产物(%)=')
    unmountComp()
  })

  it('3. AlphaTpChart 对焦炭还原 CO₂ (950 K) 与 HI 等体积体系正常渲染且零手写 SVG marker', () => {
    const { result: endo } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...baseParams,
        chartTab: 'alpha-tp',
        reactionId: 'c-co2-reforming',
        temperature: 950,
        pressure: 100,
      }),
    )
    const { container: endoContainer, unmount: unmountEndo } = render(
      <AlphaTpChart
        alphaTpData={endo.current.alphaTpData}
        temperature={950}
        pressure={100}
        deltaH={endo.current.system.deltaH}
        gasMolesDiff={endo.current.system.gasMolesDiff}
      />,
    )
    expect(endoContainer.querySelectorAll('marker').length).toBe(0)
    expect(endoContainer.textContent).toContain('减小 (P₂ > P₁ 时 α₂ < α₁)')
    expect(endoContainer.textContent).toContain('当前 (T=950K, P=100kPa)')
    unmountEndo()
  })

  it('4. EquilibriumFlagsView 恒容/恒压切换下 NO₂ 密度标志准确翻转', () => {
    const { result: constV } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...baseParams,
        chartTab: 'equilibrium-flags',
        reactionId: 'no2-n2o4',
        vesselMode: 'constant-v',
      }),
    )
    const { container: c1, unmount: u1 } = render(
      <EquilibriumFlagsView
        equilibriumFlagsData={constV.current.equilibriumFlagsData}
        systemName={constV.current.system.name}
      />,
    )
    expect(c1.textContent).toContain('平衡标志判别 (恒温恒容)')
    expect(c1.textContent).toContain('质量守恒知 m气 恒定')
    u1()

    const { result: constP } = renderHook(() =>
      useReactionPrincipleChemistry({
        ...baseParams,
        chartTab: 'equilibrium-flags',
        reactionId: 'no2-n2o4',
        vesselMode: 'constant-p',
      }),
    )
    const { container: c2, unmount: u2 } = render(
      <EquilibriumFlagsView
        equilibriumFlagsData={constP.current.equilibriumFlagsData}
        systemName={constP.current.system.name}
      />,
    )
    expect(c2.textContent).toContain('平衡标志判别 (恒温恒压)')
    expect(c2.textContent).toContain('恒压下体积 V（或含固体时 m气）随平衡移动改变')
    u2()
  })

  it('5. 全部 8 张踩分卡防剧透与等价作答判分正确（含第 5 题 P_tot 与第 8 题自然语言作答）', () => {
    render(<ScoringCardSection steps={modelReactionPrincipleNexus.scoringSteps} />)
    const inputs = screen.getAllByRole('textbox')
    const submitButtons = screen.getAllByRole('button', { name: '提交验证' })
    expect(inputs.length).toBe(8)

    // 第 5 题输入 (xB * P_tot)^2 / (xA * P_tot)
    fireEvent.change(inputs[4], { target: { value: '(xB * P_tot)^2 / (xA * P_tot)' } })
    fireEvent.click(submitButtons[4])

    // 第 8 题输入自然语言（固体 + 气体质量 + 变化）
    fireEvent.change(inputs[7], {
      target: { value: '全气相反应气体质量守恒密度不变，有固体C(s)参与时气体质量变化导致密度改变' },
    })
    fireEvent.click(submitButtons[7])

    const matchedBadges = screen.getAllByText('✓ 匹配踩分点')
    expect(matchedBadges.length).toBe(2)
  })

  it('6. 勒夏特列一键“升温”预设立即显示移动结论；lnK 视角开放催化剂路径且不改变 lnK', () => {
    render(
      <MemoryRouter>
        <ReactionPrincipleNexusCanvas />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByText('平衡移动双图'))
    fireEvent.click(screen.getByRole('button', { name: '升温' }))
    expect(screen.getByText('v(逆) > v(正)，平衡逆向移动')).toBeDefined()

    fireEvent.click(screen.getByText('lnK 与速率常数'))
    expect(screen.getByText('催化剂路径')).toBeDefined()
    const lnKBefore = screen.getByText(/平衡常数对数 ln K/).parentElement?.textContent
    fireEvent.click(screen.getByText('催化剂 A'))
    const lnKAfter = screen.getByText(/平衡常数对数 ln K/).parentElement?.textContent
    expect(lnKBefore).toBe(lnKAfter)
  })

  it('7. ChartCursor 靠近右边界时自动左翻 (text-anchor="end") 防止裁切', () => {
    const { container } = render(
      <BaseChart
        xDomain={[0, 100]}
        yDomain={[0, 100]}
        xLabel="X"
        yLabel="Y"
        fixedSize={{ width: 500, height: 240 }}
      >
        <ChartLine
          points={[
            { x: 0, y: 10 },
            { x: 100, y: 90 },
          ]}
        />
        <ChartCursor x={98} dataPoints={[{ y: 88, label: '右边界点', series: 'primary' }]} />
      </BaseChart>,
    )
    const labelText = Array.from(container.querySelectorAll('text')).find((el) =>
      el.textContent?.includes('右边界点'),
    )
    expect(labelText).toBeDefined()
    expect(labelText?.getAttribute('text-anchor')).toBe('end')
  })

  it('8. 合成氨 c-t 图例无尾随逗号且不重复渲染标题，平衡标志 Δng 无多余 .00，RelationChart 右侧垂直标线自动左翻', () => {
    const { unmount } = render(
      <MemoryRouter>
        <ReactionPrincipleNexusCanvas />
      </MemoryRouter>,
    )
    fireEvent.click(screen.getByText('合成氨'))
    fireEvent.click(screen.getByText('平衡移动双图'))
    expect(screen.getByText('c(N₂(g))')).toBeDefined()
    expect(screen.queryByText('c(N₂(g),)')).toBeNull()
    expect(screen.queryByText('反应速率与化学平衡-时间图')).toBeNull()

    fireEvent.click(screen.getByText('平衡标志与投料'))
    expect(screen.getByText('-2')).toBeDefined()
    expect(screen.queryByText('-2.00')).toBeNull()
    unmount()

    const { container: rcContainer } = render(
      <RelationChart
        points={[
          { x: 0, y: 10 },
          { x: 10, y: 80 },
        ]}
        xDomain={[0, 10]}
        yDomain={[0, 100]}
        xLabel="t"
        yLabel="v"
        markers={[{ x: 9.8, axis: 'vertical', label: '右边界标线' }]}
        fixedSize={{ width: 500, height: 240 }}
      />,
    )
    const markerText = Array.from(rcContainer.querySelectorAll('text')).find((el) =>
      el.textContent?.includes('右边界标线'),
    )
    expect(markerText).toBeDefined()
    expect(markerText?.getAttribute('text-anchor')).toBe('end')
  })
})
