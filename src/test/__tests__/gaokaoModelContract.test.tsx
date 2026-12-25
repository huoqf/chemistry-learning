import React from 'react'
import { describe, it, expect } from 'vitest'
import { screen, fireEvent } from '@testing-library/react'
import { assertGaokaoModelContract } from '../gaokaoModelContract'

function GoodMockModel() {
  const [mode, setMode] = React.useState(0)
  return (
    <div>
      <button type="button" onClick={() => setMode(1)}>规范踩分</button>
      <button type="button" onClick={() => setMode(0)}>切换模型</button>
      <button type="button" role="switch" aria-checked="false" aria-label="辅助对照" />
      {mode === 0 && <div role="slider" aria-label="动画时间进度" />}
      <button type="button" aria-label="重置" />
    </div>
  )
}

function WarnMockModel() {
  console.warn('[useSceneScale] anchor "center" missing scaleDesign, defaulting to 1')
  return <div />
}

function DoubleResetMockModel() {
  return (
    <div>
      <button type="button" aria-label="重置" />
      <button type="button" aria-label="从头重播" />
    </div>
  )
}

function UnnamedSwitchMockModel() {
  return <button type="button" role="switch" aria-checked="false" />
}

describe('assertGaokaoModelContract', () => {
  it('合规母题模拟组件可通过全部合约检查', () => {
    assertGaokaoModelContract({
      element: <GoodMockModel />,
      expectedSwitchCount: 1,
      triggerLeftPanelAction: () => {
        fireEvent.click(screen.getByRole('button', { name: '切换模型' }))
      },
    })
  })

  it('拦截 useSceneScale 控制台告警', () => {
    expect(() =>
      assertGaokaoModelContract({ element: <WarnMockModel /> }),
    ).toThrow(/违规控制台告警/)
  })

  it('拦截同时存在的“重置”与“从头重播”按钮', () => {
    expect(() =>
      assertGaokaoModelContract({ element: <DoubleResetMockModel /> }),
    ).toThrow(/重置\/重播按钮/)
  })

  it('拦截缺少 aria-label 的裸开关', () => {
    expect(() =>
      assertGaokaoModelContract({ element: <UnnamedSwitchMockModel /> }),
    ).toThrow(/缺少 aria-label/)
  })
})
