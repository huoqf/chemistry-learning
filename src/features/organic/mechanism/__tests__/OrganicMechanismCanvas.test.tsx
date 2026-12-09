import { describe, it, expect, beforeAll, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { OrganicMechanismCanvas } from '../OrganicMechanismCanvas'
import { MemoryRouter } from 'react-router-dom'

// Mock 桌面端大屏断点
vi.mock('@/utils/useBreakpoint', () => ({
  useBreakpoint: () => 'standard',
}))

beforeAll(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ;(globalThis as any).ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

describe('OrganicMechanismCanvas Component', () => {
  it('should render the organic mechanism canvas with default title and GaokaoModelShell', () => {
    render(
      <MemoryRouter>
        <OrganicMechanismCanvas />
      </MemoryRouter>
    )

    expect(screen.getByText('母题六：有机反应机理与键位断裂重组')).toBeDefined()
    expect(screen.getByText('图谱探究')).toBeDefined()
    // 顶部课标层级徽章：默认丙烯马氏加成为信息题素材，切换至 1,3-丁二烯 1,4-加成后为教材主线
    expect(screen.getAllByText('信息题素材').length).toBeGreaterThan(0)
    fireEvent.click(screen.getByText('1,3-丁二烯 1,4-加成'))
    expect(screen.getAllByText('教材主线').length).toBeGreaterThan(0)
  })

  it('should switch reaction mechanism upon clicking mechanism buttons for core mechanisms', () => {
    render(
      <MemoryRouter>
        <OrganicMechanismCanvas />
      </MemoryRouter>
    )

    expect(screen.getByText('丙烯 (CH₃-CH=CH₂) + HCl 加成 (马氏规则)')).toBeDefined()

    fireEvent.click(screen.getByText('卤代烃消去取代'))
    expect(screen.getByText(/2-溴丁烷消去反应/)).toBeDefined()

    fireEvent.click(screen.getByText('醇的催化氧化'))
    expect(screen.getByText('乙醇 (含 α-H) 催化氧化生成乙醛')).toBeDefined()

    fireEvent.click(screen.getByText('酯化与酚酯水解'))
    expect(screen.getAllByText(/酸脱羟基/i)[0]).toBeDefined()

    fireEvent.click(screen.getByText('苯酚溴代与缩聚'))
    expect(screen.getByText('苯酚邻对位 C-H 键极化活化 (2,4,6-三溴苯酚三取代反应与酚醛缩聚机理)')).toBeDefined()

    fireEvent.click(screen.getByText('肽键缩合与水解'))
    expect(screen.getByText('氨基酸脱水缩合形成肽键 (-CO-NH-) 与水解断键')).toBeDefined()
  })

  it('should toggle reaction stages via AnimationControls (reactants / transition / products)', () => {
    render(
      <MemoryRouter>
        <OrganicMechanismCanvas />
      </MemoryRouter>
    )

    const productStageBtn = screen.getAllByText('生成物稳态')[0]
    fireEvent.click(productStageBtn)

    expect(screen.getAllByText(/2-氯丙烷/i)[0]).toBeDefined()
  })

  it('should switch parallel view modes (canvas / scoring / quiz) via GaokaoModelShell', () => {
    render(
      <MemoryRouter>
        <OrganicMechanismCanvas />
      </MemoryRouter>
    )

    fireEvent.click(screen.getAllByText('规范踩分')[0])
    expect(screen.getByText(/机制 1 踩分/i)).toBeDefined()
    expect(screen.getByText(/机制 6 踩分/i)).toBeDefined()
    expect(screen.getAllByText(/新高考催化循环/i)[0]).toBeDefined()

    fireEvent.click(screen.getAllByText(/变式演练/i)[0])
    expect(screen.getAllByText(/核心考点 · 情境变式/).length).toBeGreaterThan(0)
  })

  it('should synchronize left panel teaching guide, right chemistry panel, and hide show18O on phenolic ester hydrolysis', () => {
    const { container } = render(
      <MemoryRouter>
        <OrganicMechanismCanvas />
      </MemoryRouter>
    )

    expect(screen.getByText('高考实验条件与设问指引')).toBeDefined()
    expect(screen.getByText(/HCl 中的 H 优先加在/i)).toBeDefined()
    expect(screen.getAllByText(/马氏规则/)[0]).toBeDefined()
    expect(container.textContent).not.toContain('【【')

    fireEvent.click(screen.getByText('卤代烃消去取代'))
    fireEvent.click(screen.getByText('水溶液 (取代成醇)'))
    expect(screen.getByText(/2-溴丁烷水解取代反应/i)).toBeDefined()

    // 切换至机制 3 酯化与酚酯水解，切换到酚酯碱解时 ¹⁸O 开关应自动隐藏
    fireEvent.click(screen.getByText('酯化与酚酯水解'))
    expect(screen.getByText('¹⁸O 同位素示踪高亮')).toBeDefined()
    fireEvent.click(screen.getByText('酚酯碱解耗 2 NaOH'))
    expect(screen.queryByText('¹⁸O 同位素示踪高亮')).toBeNull()
  })

  it('should thoroughly verify mechanisms 0-5 across stages and variants', () => {
    render(
      <MemoryRouter>
        <OrganicMechanismCanvas />
      </MemoryRouter>
    )

    // 机制 0: 烯烃与二烯加成
    fireEvent.click(screen.getAllByText('烯烃与二烯加成')[0])
    fireEvent.click(screen.getAllByText('反应物始态')[0])
    expect(screen.getByText('1号碳 (H多)')).toBeDefined()
    fireEvent.click(screen.getAllByText('断键过渡态')[0])
    expect(screen.getByText('✂ π 键打开')).toBeDefined()
    fireEvent.click(screen.getAllByText('生成物稳态')[0])
    expect(screen.getByText(/主产物：2-氯丙烷/i)).toBeDefined()
    expect(screen.getByText(/新生成 C-Cl σ键/i)).toBeDefined()
    fireEvent.click(screen.getByText('1,3-丁二烯 1,4-加成'))
    expect(screen.getAllByText(/1,4-二溴-2-丁烯/i)[0]).toBeDefined()

    // 机制 1: 卤代烃消去取代
    fireEvent.click(screen.getAllByText('卤代烃消去取代')[0])
    fireEvent.click(screen.getAllByText('反应物始态')[0])
    expect(screen.getByText('3号碳 (β₂-C, 2H)')).toBeDefined()
    fireEvent.click(screen.getAllByText('断键过渡态')[0])
    expect(screen.getByText(/✂ 脱 HBr/i)).toBeDefined()
    fireEvent.click(screen.getAllByText('生成物稳态')[0])
    expect(screen.getAllByText(/2-丁烯/i)[0]).toBeDefined()
    expect(screen.getByText(/新形成 C=C 双键/i)).toBeDefined()
    fireEvent.click(screen.getByText('水溶液 (取代成醇)'))
    expect(screen.getAllByText(/2-丁醇/i)[0]).toBeDefined()
    expect(screen.getByText(/新羟基取代生成/i)).toBeDefined()

    // 机制 2: 醇的催化氧化
    fireEvent.click(screen.getAllByText('醇的催化氧化')[0])
    fireEvent.click(screen.getAllByText('反应物始态')[0])
    expect(screen.getByText('α-C')).toBeDefined()
    fireEvent.click(screen.getAllByText('生成物稳态')[0])
    expect(screen.getAllByText(/生成物：乙醛/i)[0]).toBeDefined()
    expect(screen.getByText(/新生成 C=O 羰基/i)).toBeDefined()
    const toggleBtn = screen.getByRole('switch')
    fireEvent.click(toggleBtn)
    expect(screen.getAllByText(/叔丁醇无 α-H/i)[0]).toBeDefined()
    fireEvent.click(toggleBtn)

    // 机制 3: 酯化与酚酯水解
    fireEvent.click(screen.getAllByText('酯化与酚酯水解')[0])
    fireEvent.click(screen.getAllByText('反应物始态')[0])
    expect(screen.getAllByText(/乙酸 \(CH₃COOH\)/i)[0]).toBeDefined()
    fireEvent.click(screen.getAllByText('断键过渡态')[0])
    expect(screen.getByText('✂ 酸脱 -OH')).toBeDefined()
    expect(screen.getByText('✂ 醇脱 -H')).toBeDefined()
    fireEvent.click(screen.getAllByText('生成物稳态')[0])
    expect(screen.getAllByText(/✓ 成功形成乙酸乙酯/i)[0]).toBeDefined()
    expect(screen.getByText(/新酯键 \(来自醇\)/i)).toBeDefined()

    // 机制 4: 苯酚溴代与缩聚
    fireEvent.click(screen.getAllByText('苯酚溴代与缩聚')[0])
    fireEvent.click(screen.getAllByText('反应物始态')[0])
    expect(screen.getAllByText(/苯酚邻对位 C-H 键极化活化/i)[0]).toBeDefined()
    fireEvent.click(screen.getAllByText('断键过渡态')[0])
    expect(screen.getAllByText('✂ 邻位断 C-H')[0]).toBeDefined()
    expect(screen.getByText('✂ 对位断 C-H')).toBeDefined()
    fireEvent.click(screen.getAllByText('生成物稳态')[0])
    expect(screen.getAllByText(/2,4,6-三溴苯酚白色沉淀/i)[0]).toBeDefined()

    // 机制 5: 肽键缩合与水解
    fireEvent.click(screen.getAllByText('肽键缩合与水解')[0])
    fireEvent.click(screen.getAllByText('反应物始态')[0])
    expect(screen.getAllByText(/甘氨酸 \(H₂N-CH₂-COOH\)/i)[0]).toBeDefined()
    fireEvent.click(screen.getAllByText('断键过渡态')[0])
    expect(screen.getByText('✂ 羧基脱 -OH')).toBeDefined()
    expect(screen.getByText('✂ 氨基脱 -H')).toBeDefined()
    fireEvent.click(screen.getAllByText('生成物稳态')[0])
    expect(screen.getAllByText(/生成甘丙二肽/i)[0]).toBeDefined()
    expect(screen.getByText(/新形成肽键 \(-CO-NH-\)/i)).toBeDefined()
  })

  it('should switch extended mechanisms 6-11, toggle condition variants, and reset useTertiary when jumping from matrix', () => {
    render(
      <MemoryRouter>
        <OrganicMechanismCanvas />
      </MemoryRouter>
    )

    fireEvent.click(screen.getAllByText('醇的温度脱水')[0])
    expect(screen.getAllByText(/170℃/)[0]).toBeDefined()
    fireEvent.click(screen.getByText('140℃ 分子间成醚'))
    expect(screen.getAllByText(/140℃/)[0]).toBeDefined()

    fireEvent.click(screen.getAllByText('芳香烃条件控向')[0])
    fireEvent.click(screen.getByText('光照侧链'))
    expect(screen.getAllByText(/苯基氯甲烷/)[0]).toBeDefined()
    fireEvent.click(screen.getByText('苯的硝化'))
    expect(screen.getAllByText(/硝基苯/)[0]).toBeDefined()

    fireEvent.click(screen.getAllByText('烯烃氧化与增碳')[0])
    expect(screen.getAllByText(/KMnO₄/)[0]).toBeDefined()
    fireEvent.click(screen.getByText('HCN 增碳加成'))
    expect(screen.getAllByText(/信息题素材/)[0]).toBeDefined()

    fireEvent.click(screen.getAllByText('含氮转化与高聚物')[0])
    fireEvent.click(screen.getByText('高聚物反推单体'))
    expect(screen.getAllByText(/断键反推单体/)[0]).toBeDefined()

    fireEvent.click(screen.getAllByText('醛基氧化与加氢')[0])
    expect(screen.getAllByText(/银镜反应/)[0]).toBeDefined()
    fireEvent.click(screen.getByText('催化加氢还原'))
    expect(screen.getAllByText(/乙醇/)[0]).toBeDefined()

    fireEvent.click(screen.getAllByText('烷烃取代与炔烃')[0])
    expect(screen.getAllByText(/甲烷/)[0]).toBeDefined()
    fireEvent.click(screen.getByText('乙炔分步加成'))
    expect(screen.getAllByText(/氯乙烯/)[0]).toBeDefined()

    // 先在醇的催化氧化打开叔丁醇反例，再从总表跳回，验证 useTertiary 复位
    fireEvent.click(screen.getAllByText('醇的催化氧化')[0])
    fireEvent.click(screen.getByRole('switch'))
    expect(screen.getAllByText(/叔丁醇无 α-H/i)[0]).toBeDefined()

    fireEvent.click(screen.getByText('条件控向总表 (19组)'))
    expect(screen.getByText('限定条件同分异构体 · 基团组合与对称定位速查')).toBeDefined()
    // 找到醇催化氧化行并点击定位动画
    const jumpBtns = screen.getAllByText('定位动画')
    // 第 5 行（索引 4）是 roh-ox
    fireEvent.click(jumpBtns[4])
    expect(screen.getByText('乙醇 (含 α-H) 催化氧化生成乙醛')).toBeDefined()
  })

  it('should prevent double font downscaling and apply adaptive contentTransform in SVG', () => {
    const { container } = render(
      <MemoryRouter>
        <OrganicMechanismCanvas />
      </MemoryRouter>
    )

    const svgTexts = Array.from(container.querySelectorAll('svg text'))
    expect(svgTexts.length).toBeGreaterThan(0)
    for (const el of svgTexts) {
      const fs = Number(el.getAttribute('font-size') ?? el.getAttribute('fontSize') ?? 0)
      if (fs > 0) {
        expect(fs).toBeGreaterThanOrEqual(11)
      }
    }

    const scaledGroups = Array.from(container.querySelectorAll('svg g[transform*="scale("]'))
    expect(scaledGroups.length).toBeGreaterThanOrEqual(2)
  })
})
