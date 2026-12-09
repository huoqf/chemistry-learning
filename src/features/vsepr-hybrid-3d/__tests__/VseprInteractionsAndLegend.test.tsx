import { describe, it, expect, vi } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { VseprLeftPanel } from '../components/VseprLeftPanel'
import { VseprCenterLegend } from '../components/VseprCenterLegend'
import { VseprCenterView } from '../components/VseprCenterView'
import { VSEPR_MOLECULE_MAP } from '../data/vseprData'
import { vseprHybridQuizData } from '@/data/quiz/model-vsepr-hybrid-3d'
import { ScoringCardSection } from '@/components/UI'

vi.mock('../components/3d/VseprScene', () => ({
  VseprScene: () => <div data-testid="mock-vsepr-scene" />,
}))

vi.mock('@/components/Chemistry3D', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/components/Chemistry3D')>()
  return {
    ...actual,
    isWebGLAvailable: () => true,
  }
})

describe('VseprLeftPanel 分类切换、中屏播控与图例防回归测试', () => {
  it('选中 ch4 时点击各分类标签，必须停留在目标分类且左屏不含播控控件', () => {
    const onSelectMoleculeId = vi.fn()
    const { getByRole, container } = render(
      <VseprLeftPanel
        selectedMoleculeId="ch4"
        onSelectMoleculeId={onSelectMoleculeId}
        displayMode="repulsion_demo"
        onChangeDisplayMode={vi.fn()}
        showAngleAnnotation={true}
        onToggleAngleAnnotation={vi.fn()}
        showSpaceFilling={false}
        onToggleSpaceFilling={vi.fn()}
      />,
    )

    expect(container.textContent).not.toContain('重播挤压形变动画')
    expect(container.textContent).not.toContain('孤对/多重键挤压程度')

    fireEvent.click(getByRole('radio', { name: '有机极性' }))
    for (const formula of ['HCN', 'HCHO', 'CH₃Cl', 'C₂H₄', 'C₂H₂', 'CCl₄', 'COCl₂']) {
      expect(container.textContent).toContain(formula)
    }

    fireEvent.click(getByRole('radio', { name: '高频离子' }))
    expect(container.textContent).toContain('CO₃²⁻')
    expect(container.textContent).toContain('ClO₄⁻')

    fireEvent.click(getByRole('radio', { name: '信息素材' }))
    expect(container.textContent).toContain('PCl₅')
    expect(container.textContent).toContain('【信息题素材】')

    fireEvent.click(getByRole('button', { name: /BF₄⁻/ }))
    expect(onSelectMoleculeId).toHaveBeenCalledWith('bf4_minus')
  })

  it('VseprCenterView 在静电排斥播控模式下于中屏底部渲染标准 AnimationControls', () => {
    const onPlayPause = vi.fn()
    const { container, getByRole } = render(
      <VseprCenterView
        molecule={VSEPR_MOLECULE_MAP.h2o}
        displayMode="repulsion_demo"
        showAngleAnnotation={true}
        showSpaceFilling={false}
        compressionProgress={0.5}
        repulsionPlayback={{
          controlsMode: 'timed',
          isPlaying: false,
          speed: 1,
          time: 1.2,
          maxTime: 2.4,
          stages: [
            { label: '理想构型', time: 0 },
            { label: '孤对挤压', time: 1.2 },
            { label: '实测构型', time: 2.4 },
          ],
          showStepButtons: false,
          onPlayPause,
          onReset: vi.fn(),
          onSpeedChange: vi.fn(),
          onTimeChange: vi.fn(),
        }}
      />,
    )

    expect(container.textContent).toContain('理想构型')
    expect(container.textContent).toContain('孤对挤压')
    expect(container.textContent).toContain('实测构型')
    expect(container.querySelector('.bg-white.border-t')).toBeNull()
    expect(VSEPR_MOLECULE_MAP.c2h4.idealAtomPositions).toBeDefined()
    fireEvent.click(getByRole('button', { name: /播放/ }))
    expect(onPlayPause).toHaveBeenCalledTimes(1)
  })

  it('VseprCenterLegend 对 BeCl₂/BF₃ 空 p 轨道与 HCHO 多重键畸变展示准确化学文案', () => {
    const { container: emptyPContainer, unmount: u1 } = render(
      <VseprCenterLegend
        displayMode="hybrid_orbital"
        showAngleAnnotation={true}
        hasLonePairs={false}
        isAngleCompressed={false}
        hasUnhybridizedP={true}
        hasPiBonds={false}
        hybridization="sp2"
      />,
    )
    expect(emptyPContainer.textContent).toContain('未杂化空 p 轨道')
    expect(emptyPContainer.textContent).not.toContain('形成 π 键')
    u1()

    const { container: piContainer, unmount: u2 } = render(
      <VseprCenterLegend
        displayMode="hybrid_orbital"
        showAngleAnnotation={true}
        hasLonePairs={false}
        isAngleCompressed={false}
        hasUnhybridizedP={true}
        hasPiBonds={true}
        hybridization="sp"
      />,
    )
    expect(piContainer.textContent).toContain('未杂化 p 轨道 (形成 π 键)')
    u2()

    const { container: hchoContainer, unmount: u3 } = render(
      <VseprCenterLegend
        displayMode="repulsion_demo"
        showAngleAnnotation={true}
        hasLonePairs={false}
        isAngleCompressed={true}
        hasUnhybridizedP={true}
        hasPiBonds={true}
        hybridization="sp2"
      />,
    )
    expect(hchoContainer.textContent).toContain('多重键或异种配位原子引起键角轻微畸变')
    expect(hchoContainer.textContent).not.toContain('均匀排斥')
    u3()

    const { container: ch4Container, unmount: u4 } = render(
      <VseprCenterLegend
        displayMode="repulsion_demo"
        showAngleAnnotation={true}
        hasLonePairs={false}
        isAngleCompressed={false}
        hasUnhybridizedP={false}
        hasPiBonds={false}
        hybridization="sp3"
      />,
    )
    expect(ch4Container.textContent).toContain('可切换 H₂O / NH₃ / SO₂ 观看挤压动画')
    u4()
  })

  it('规范踩分 step-2 提交前不得泄漏答案公式', () => {
    const step2 = vseprHybridQuizData.scoringSteps.find((s) => s.id === 'step-2')
    expect(step2?.revealFormulaAfterSubmit).toBe(true)

    const { container } = render(<ScoringCardSection steps={vseprHybridQuizData.scoringSteps} />)
    expect(container.textContent).not.toContain('= 3')
  })
})
