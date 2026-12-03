import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ReagentStepLeftPanel } from '../components/ReagentStepLeftPanel'
import { REAGENT_SCENES } from '../data/reagentData'

describe('ReagentStepLeftPanel 左屏控制台', () => {
  it('正确渲染零截断单列母题场景、2x2 铝盐控件及铁律 3C 实验指引', () => {
    const handleSceneChange = vi.fn()
    const handleToggleAirIsolated = vi.fn()
    const handleAlModeChange = vi.fn()

    const { container } = render(
      <ReagentStepLeftPanel
        sceneId="al-amphoteric"
        currentScene={REAGENT_SCENES['al-amphoteric']}
        isAirIsolated={false}
        alMode="forward-strong"
        handleSceneChange={handleSceneChange}
        handleToggleAirIsolated={handleToggleAirIsolated}
        handleAlModeChange={handleAlModeChange}
      />
    )

    expect(screen.getByText('高考母题场景')).toBeTruthy()
    expect(screen.getByText('滴加先后竞争')).toBeTruthy()
    expect(screen.getByText('沉淀转化与检验')).toBeTruthy()
    expect(screen.getByText('多元阳离子五段竞争 (H⁺/Fe³⁺/Al³⁺/NH₄⁺)')).toBeTruthy()
    expect(screen.getByText('Al³⁺ / [Al(OH)₄]⁻ 两性互滴')).toBeTruthy()
    expect(screen.getByText('Na₂CO₃ 与稀 HCl 互滴鉴别')).toBeTruthy()
    expect(screen.getByText('FeI₂ / FeBr₂ + 氯水竞争')).toBeTruthy()
    expect(screen.getByText('沉淀转化与配位溶解')).toBeTruthy()
    expect(screen.getByText('Fe(OH)₂ 沉淀与空气氧化')).toBeTruthy()
    expect(screen.getByText('Cu²⁺ 遇氨水先沉后络合')).toBeTruthy()
    expect(screen.getByText('Fe²⁺ 检验试剂滴加顺序')).toBeTruthy()

    // 所有按钮均不得包含 truncate 或 whitespace-nowrap 截断类
    const buttons = container.querySelectorAll('button')
    buttons.forEach((btn) => {
      expect(btn.className).not.toContain('truncate')
      expect(btn.className).not.toContain('whitespace-nowrap')
    })

    expect(screen.getByText('正滴强碱')).toBeTruthy()
    expect(screen.getByText('反滴强碱')).toBeTruthy()
    expect(screen.getByText('换用弱碱')).toBeTruthy()
    expect(screen.getByText('加酸 1:3')).toBeTruthy()

    expect(screen.getByText('实验观察与核心设问')).toBeTruthy()
    expect(screen.getByText('高考核心设问')).toBeTruthy()
    expect(screen.getByText('现象观察指引')).toBeTruthy()

    fireEvent.click(screen.getByText('反滴强碱'))
    expect(handleAlModeChange).toHaveBeenCalledWith('reverse-strong')

    fireEvent.click(screen.getByText('加酸 1:3'))
    expect(handleAlModeChange).toHaveBeenCalledWith('aluminate-acid')
  })

  it('氧化还原竞争、沉淀转化与检验顺序场景均采用无挤压控件且回调正确', () => {
    const handleRedoxModeChange = vi.fn()
    const { rerender } = render(
      <ReagentStepLeftPanel
        sceneId="redox-comp"
        currentScene={REAGENT_SCENES['redox-comp']}
        isAirIsolated={false}
        alMode="forward-strong"
        redoxMode="fei2"
        handleSceneChange={vi.fn()}
        handleToggleAirIsolated={vi.fn()}
        handleAlModeChange={vi.fn()}
        handleRedoxModeChange={handleRedoxModeChange}
      />
    )
    expect(screen.getByText('FeI₂ + 氯水')).toBeTruthy()
    expect(screen.getByText('FeBr₂ + 氯水')).toBeTruthy()
    fireEvent.click(screen.getByText('FeBr₂ + 氯水'))
    expect(handleRedoxModeChange).toHaveBeenCalledWith('febr2')

    const handlePrecipModeChange = vi.fn()
    rerender(
      <ReagentStepLeftPanel
        sceneId="ag-trans"
        currentScene={REAGENT_SCENES['ag-trans']}
        isAirIsolated={false}
        alMode="forward-strong"
        precipMode="ag-cascade"
        handleSceneChange={vi.fn()}
        handleToggleAirIsolated={vi.fn()}
        handleAlModeChange={vi.fn()}
        handlePrecipModeChange={handlePrecipModeChange}
      />
    )
    expect(screen.getByText('AgCl → AgI → Ag₂S 梯级转化')).toBeTruthy()
    fireEvent.click(screen.getByText('锅炉除垢 CaSO₄ → CaCO₃'))
    expect(handlePrecipModeChange).toHaveBeenCalledWith('boiler-scale')

    const handleFeTestOrderChange = vi.fn()
    rerender(
      <ReagentStepLeftPanel
        sceneId="fe-test"
        currentScene={REAGENT_SCENES['fe-test']}
        isAirIsolated={false}
        alMode="forward-strong"
        feTestOrderMode="correct-order"
        handleSceneChange={vi.fn()}
        handleToggleAirIsolated={vi.fn()}
        handleAlModeChange={vi.fn()}
        handleFeTestOrderChange={handleFeTestOrderChange}
      />
    )
    expect(screen.getByText('正确顺序：先加 KSCN 后滴氯水')).toBeTruthy()
    fireEvent.click(screen.getByText('错误顺序：先滴氯水后加 KSCN'))
    expect(handleFeTestOrderChange).toHaveBeenCalledWith('wrong-order')
  })
})
