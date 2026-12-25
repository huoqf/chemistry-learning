import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { GaokaoDiagram } from '../GaokaoDiagram'

describe('GaokaoDiagram 默认看图防剧透守卫测试', () => {
  it('catalytic-cycle 默认模式不泄露 RDS 决速步答案，展开解析后显示', () => {
    const { container: normal } = render(
      <GaokaoDiagram
        diagramType="organic-mechanism-diagram"
        config={{ title: '催化循环图', mechanismType: 'catalytic-cycle' }}
        isAnalysisMode={false}
      />
    )
    expect(normal.textContent).not.toContain('RDS')

    const { container: analysis } = render(
      <GaokaoDiagram
        diagramType="organic-mechanism-diagram"
        config={{ title: '催化循环图', mechanismType: 'catalytic-cycle' }}
        isAnalysisMode={true}
      />
    )
    expect(analysis.textContent).toContain('RDS')
  })

  it('cod-back-titration 默认模式不泄露“红褐色”终点颜色', () => {
    const { container: normal } = render(
      <GaokaoDiagram
        diagramType="titration-error-diagram"
        config={{ title: 'COD 返滴定', errorDiagramType: 'cod-back-titration' }}
        isAnalysisMode={false}
      />
    )
    expect(normal.textContent).not.toContain('红褐色')

    const { container: analysis } = render(
      <GaokaoDiagram
        diagramType="titration-error-diagram"
        config={{ title: 'COD 返滴定', errorDiagramType: 'cod-back-titration' }}
        isAnalysisMode={true}
      />
    )
    expect(analysis.textContent).toContain('红褐色')
  })

  it('iodometry-purity 默认模式不泄露“蓝色恰好褪去”终点现象', () => {
    const { container: normal } = render(
      <GaokaoDiagram
        diagramType="titration-error-diagram"
        config={{ title: '间接碘量法纯度测定', errorDiagramType: 'iodometry-purity' }}
        isAnalysisMode={false}
      />
    )
    expect(normal.textContent).not.toContain('蓝色恰好褪去')

    const { container: analysis } = render(
      <GaokaoDiagram
        diagramType="titration-error-diagram"
        config={{ title: '间接碘量法纯度测定', errorDiagramType: 'iodometry-purity' }}
        isAnalysisMode={true}
      />
    )
    expect(analysis.textContent).toContain('蓝色恰好褪去')
  })

  it('precipitation-curve 先后顺序题默认模式不泄露离子名称，且解析模式动态匹配工艺区间', () => {
    const { container: orderNormal } = render(
      <GaokaoDiagram
        diagramType="precipitation-curve"
        config={{ title: 'Fe³⁺、Al³⁺、Mg²⁺ 混合液滴加强碱分步沉淀 lg c - pH 竞争曲线图' }}
        isAnalysisMode={false}
      />
    )
    const svgText = orderNormal.querySelector('svg')?.textContent ?? ''
    expect(svgText).not.toContain('Fe³⁺')
    expect(svgText).toContain('曲线 ①')

    const { container: orderAnalysis } = render(
      <GaokaoDiagram
        diagramType="precipitation-curve"
        config={{ title: 'Fe³⁺、Al³⁺、Mg²⁺ 混合液滴加强碱分步沉淀 lg c - pH 竞争曲线图' }}
        isAnalysisMode={true}
      />
    )
    const analysisSvgText = orderAnalysis.querySelector('svg')?.textContent ?? ''
    expect(analysisSvgText).toContain('Fe³⁺')
    expect(analysisSvgText).toContain('Al³⁺')
    expect(analysisSvgText).toContain('Mg²⁺')
    // Fe³⁺/Al³⁺/Mg²⁺ 专属直线分支不应混入无关 Ca²⁺ 且必须使用直线 <line> 绘制
    expect(analysisSvgText).not.toContain('Ca²⁺')
    expect(orderAnalysis.querySelectorAll('svg line').length).toBeGreaterThanOrEqual(8)

    const { container: znAnalysis } = render(
      <GaokaoDiagram
        diagramType="precipitation-curve"
        config={{ title: '黄铜废渣中 Cu²⁺/Zn²⁺ 调 pH 除杂 lg c - pH 分布图' }}
        isAnalysisMode={true}
      />
    )
    expect(znAnalysis.textContent).toContain('[4.7 ~ 6.2)')
    expect(znAnalysis.textContent).not.toContain('[4.7 ~ 8.1)')
  })

  it('precipitation-curve Zn/Ti/三元锂电池体系在先后顺序题默认模式下同样隐藏金属离子名称，解析后展示', () => {
    for (const [title, hiddenLabels] of [
      ['Cu²⁺、Zn²⁺ 混合溶液沉淀先后顺序图', ['Cu²⁺', 'Zn²⁺']],
      ['钛铁矿 TiO²⁺、Fe²⁺ 分步沉淀先后顺序图', ['TiO²⁺', 'Fe²⁺']],
      ['三元锂电池 Co²⁺、Ni²⁺ 沉淀先后顺序图', ['Co²⁺', 'Ni²⁺']],
    ] as const) {
      const { container: normal } = render(
        <GaokaoDiagram diagramType="precipitation-curve" config={{ title }} isAnalysisMode={false} />
      )
      const normalSvg = normal.querySelector('svg')?.textContent ?? ''
      for (const lbl of hiddenLabels) {
        expect(normalSvg).not.toContain(lbl)
      }
      expect(normalSvg).toContain('曲线 ③')

      const { container: analysis } = render(
        <GaokaoDiagram diagramType="precipitation-curve" config={{ title }} isAnalysisMode={true} />
      )
      const analysisSvg = analysis.querySelector('svg')?.textContent ?? ''
      for (const lbl of hiddenLabels) {
        expect(analysisSvg).toContain(lbl)
      }
    }
  })

  it('valence-matrix-chart 对 Cr/Co/P/Fe/N/Cl/S 分别渲染对应元素核心微粒且不错误回退到硫图', () => {
    const cases: [string, string[], string[]][] = [
      ['铬/铁元素价类二维坐标映射矩阵图', ['Cr₂O₇²⁻', 'CrO₄²⁻'], ['H₂S']],
      ['钴元素 (0 ~ +3) 价类二维工业回收流程图', ['LiCoO₂', 'CoO'], ['H₂S']],
      ['磷元素 (-3 ~ +5) 价类二维含氧酸图', ['H₃PO₂', 'H₃PO₃', 'H₃PO₄'], ['H₂S']],
      ['铁元素 (0 ~ +3) 价类二维显色反应图', ['FeO', 'Fe³⁺/KSCN'], ['H₂S']],
      ['氮元素 (-3 ~ +5) 价类二维转化图', ['NH₃', 'HNO₃'], ['H₂S']],
      ['氯元素 (-1 ~ +7) 价类二维歧化转化图', ['Cl₂', 'KClO₃'], ['H₂S']],
      ['硫元素 (-2 ~ +6) 价类二维归中转化图', ['H₂S', 'H₂SO₄'], []],
    ]

    for (const [title, mustContain, mustNotContain] of cases) {
      const { container } = render(
        <GaokaoDiagram diagramType="valence-matrix-chart" config={{ title }} isAnalysisMode={true} />
      )
      const svgText = container.querySelector('svg')?.textContent ?? ''
      for (const token of mustContain) {
        expect(svgText).toContain(token)
      }
      for (const forbidden of mustNotContain) {
        expect(svgText).not.toContain(forbidden)
      }
    }
  })

  it('precipitation-curve 软锰矿/铜锌渣/卤水图严格使用折线 <polyline> 且标注横坐标落在正确 pH 区间', () => {
    for (const [title, labelText, maxX] of [
      ['软锰矿 Mn²⁺ 沉淀 lg c - pH 分布曲线图', '8.1', 245],
      ['黄铜废渣 Zn²⁺ 沉淀 lg c - pH 分布曲线图', '6.2', 205],
      ['盐湖卤水 Mg²⁺ 沉淀 lg c - pH 分布曲线图', '8.9', 245],
    ] as const) {
      const { container } = render(
        <GaokaoDiagram diagramType="precipitation-curve" config={{ title }} isAnalysisMode={true} />
      )
      const svg = container.querySelector('svg')
      expect(svg).not.toBeNull()
      // 严禁二次贝塞尔曲线 Q 绘制 lg c - pH 直线段
      const paths = [...(svg?.querySelectorAll('path') ?? [])]
      for (const p of paths) {
        expect(p.getAttribute('d') ?? '').not.toContain('Q')
      }
      expect(svg?.querySelectorAll('polyline').length ?? 0).toBeGreaterThanOrEqual(3)

      const textNode = [...(svg?.querySelectorAll('text') ?? [])].find((t) => t.textContent?.trim() === labelText)
      expect(textNode, `未找到标注 ${labelText}`).toBeDefined()
      const x = Number(textNode?.getAttribute('x'))
      expect(x, `${labelText} 的 x=${x} 必须小于 ${maxX}`).toBeLessThan(maxX)
    }

    // 校验 Zn²⁺ 折线斜率严格为 -2.0（c0=0.05 => lg c=-1.3 在 pH=6.19 起沉，pH=8.04 到 -5，pH=11.54 到 -12）
    const { container: znContainer } = render(
      <GaokaoDiagram
        diagramType="precipitation-curve"
        config={{ title: '黄铜废渣中 Cu²⁺/Zn²⁺ 调 pH 除杂 lg c - pH 分布图' }}
        isAnalysisMode={true}
      />
    )
    const polylines = [...(znContainer.querySelectorAll('svg polyline') ?? [])]
    const znPoly = polylines.find((p) => (p.getAttribute('points') ?? '').includes('168.8'))
    expect(znPoly, '应存在 Zn²⁺ 折线').toBeDefined()
    const pts = (znPoly!.getAttribute('points') ?? '')
      .trim()
      .split(/\s+/)
      .map((pair) => pair.split(',').map(Number))
    const toPh = (sx: number) => (sx - 45) / 20
    const toLgC = (sy: number) => (25 - sy) / 10
    const slope1 = (toLgC(pts[2][1]) - toLgC(pts[1][1])) / (toPh(pts[2][0]) - toPh(pts[1][0]))
    const slope2 = (toLgC(pts[3][1]) - toLgC(pts[2][1])) / (toPh(pts[3][0]) - toPh(pts[2][0]))
    expect(slope1).toBeCloseTo(-2.0, 2)
    expect(slope2).toBeCloseTo(-2.0, 2)

    // 校验三元锂电池解析窗口文案与高亮边界一致为 [4.7 ~ 7.1)
    const { container: batContainer } = render(
      <GaokaoDiagram
        diagramType="precipitation-curve"
        config={{ title: '三元锂电池 Co²⁺、Ni²⁺ 沉淀先后顺序图' }}
        isAnalysisMode={true}
      />
    )
    expect(batContainer.textContent).toContain('[4.7 ~ 7.1)')
    expect(batContainer.textContent).not.toContain('[4.7 ~ 7.2)')
    const highlightRect = batContainer.querySelector('svg rect')
    expect(highlightRect).not.toBeNull()
    const rightX = Number(highlightRect!.getAttribute('x')) + Number(highlightRect!.getAttribute('width'))
    expect(toPh(rightX)).toBeCloseTo(7.11, 2)
  })
})
