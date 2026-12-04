import { describe, it, expect, beforeAll } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { FlashCardCanvas } from '../FlashCardCanvas'

beforeAll(() => {
  if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  }
})

describe('专题五三屏布局、系统精学/易错自测双模式与分阶段播放控制验收', () => {
  it('默认进入系统精学模式：左屏无嵌套滚动框且无播放控制，中屏与右屏直接展示规范解析与语义化阶段', () => {
    const { container } = render(
      <MemoryRouter>
        <FlashCardCanvas />
      </MemoryRouter>,
    )

    // 左屏不包含播放控制，也不存在 max-h-48 嵌套滚动容器
    expect(screen.queryByText(/开启酒精灯加热/)).toBeNull()
    expect(screen.queryByText(/快速推动活塞/)).toBeNull()
    expect(container.querySelector('.max-h-48')).toBeNull()

    // 默认精学模式：右屏直接展开（含核心原理解析），中屏不重复大段解析，底部展示真实化学阶段
    expect(screen.queryByText('自测排雷中')).toBeNull()
    expect(screen.queryByText(/盲盒/)).toBeNull()
    expect(screen.getByText('核心原理解析')).toBeInTheDocument()
    expect(screen.getByText('易错警示')).toBeInTheDocument()
    expect(screen.getByText('公式区')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: '化学过程阶段' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '1. 原液品红' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '3. 加热验证' })).toBeInTheDocument()

    // 切换到 NO2/N2O4 卡片后，中屏上下分屏渲染 c(NO2) 浓度图表
    fireEvent.click(screen.getByText('NO₂ 与 N₂O₄ 平衡体系压缩体积加压变色探究'))
    expect(screen.getByText('c(NO₂) 浓度演变 (示意量级)')).toBeInTheDocument()
  })

  it('切换到易错自测模式后启用防剧透闭环：未作答前锁定右屏与阶段提示，作答后解锁并累计自测统计', () => {
    render(
      <MemoryRouter>
        <FlashCardCanvas />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByRole('radio', { name: '易错自测' }))

    // 锁定右屏知识与阶段名称
    expect(screen.getByText('自测排雷中')).toBeInTheDocument()
    expect(screen.queryByText('易错警示')).toBeNull()
    expect(screen.queryByText('公式区')).toBeNull()
    expect(screen.getByRole('button', { name: '1. 实验准备' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '1. 原液品红' })).toBeNull()

    // 完成 A/B 作答后解锁并更新统计
    fireEvent.click(screen.getByRole('button', { name: /选项 A:/ }))
    expect(screen.queryByText('自测排雷中')).toBeNull()
    expect(screen.getByText('易错警示')).toBeInTheDocument()
    expect(screen.getByText('公式区')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '1. 原液品红' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '3. 加热验证' })).toBeInTheDocument()
    expect(screen.getByText(/已测/)).toBeInTheDocument()
  })
})
