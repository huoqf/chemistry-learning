import { describe, expect, it, beforeAll } from 'vitest'
import katex from 'katex'
import { DOC_ARCHIVE_CATALOG, FINALE_PROBLEMS } from '@/data/gaokaoFinale'
import { getGaokaoModel } from '@/data/gaokaoModels'
import { getAnimationConfig, loadExtendedRegistry } from '@/data/animationRegistry'
import { findClaimViolations } from '@/data/__tests__/helpers/chemistryClaimGuard'
import {
  ALL_CHEMISTRY_TOPICS,
  CHEMISTRY_TOPIC_CATALOG,
  PROVINCE_CATALOG,
  PROVINCE_PRIORITY,
  describeProvinceFocus,
  filterFinaleProblems,
  getAvailableYears,
  getProblemPriority,
  getProvinceSummaries,
  getProvinceTopicGroups,
  getTopicSummaries,
  groupProblemsByProvince,
  groupProblemsByTopic,
  groupProblemsByYear,
  isFocusTopic,
} from '@/chemistry/gaokaoFinaleIndex'
import { validateProblemRedlines } from '@/chemistry/gaokaoFinaleValidator'
import {
  ALL_ERROR_CATEGORIES,
  buildCoachSystemPrompt,
  countChineseFriendlyChars,
  isWithinCoachLimit,
  sanitizeCoachReply,
} from '@/chemistry/socraticCoachEngine'
import type { FinaleProblem, LogicSkeletonStep } from '@/types/gaokaoFinale'

const PUBLIC_PAPER_FILES = new Set(
  Object.keys(import.meta.glob('/public/gaokao-papers/**/*')).map((p) =>
    p.replace(/^\/public\//, ''),
  ),
)

const PUBLIC_PAPER_SVGS = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('/public/gaokao-papers/**/*.svg', {
      query: '?raw',
      import: 'default',
      eager: true,
    }),
  ).map(([p, content]) => [p.replace(/^\/public\//, ''), content]),
)

const FINALE_COMPONENT_SOURCES = import.meta.glob<string>(
  '/src/features/gaokaoFinale/**/*.tsx',
  { query: '?raw', import: 'default', eager: true },
)

function cloneProblem(problem: FinaleProblem): FinaleProblem {
  return JSON.parse(JSON.stringify(problem)) as FinaleProblem
}

function withFirstStep(
  problem: FinaleProblem,
  patch: Partial<LogicSkeletonStep>,
): FinaleProblem {
  const steps = [...problem.deconstruction.logicSteps]
  steps[0] = { ...steps[0], ...patch }
  return {
    ...problem,
    deconstruction: { ...problem.deconstruction, logicSteps: steps },
  }
}

function collectTextFields(problem: FinaleProblem): string[] {
  const fields: string[] = [problem.stem, problem.officialAnswer]
  if (problem.answerAnchorNote) fields.push(problem.answerAnchorNote)
  const { onion, conditionTable, logicSteps, hintCards, microVariant } = problem.deconstruction
  onion.baseModels.forEach((m) => fields.push(m.name, m.coreIdea))
  fields.push(...onion.stitchingPoints, ...onion.disguises)
  conditionTable.forEach((r) => fields.push(r.signal, r.triggeredModel, r.hiddenTrap, r.firstAction))
  logicSteps.forEach((s) => {
    fields.push(s.title, s.derivation)
    if (s.motivation) fields.push(s.motivation)
    if (s.extensionNote) fields.push(s.extensionNote)
  })
  hintCards.forEach((h) => fields.push(h.stage, h.prompt))
  fields.push(microVariant.statement, microVariant.oralRequirement, microVariant.referenceApproach)
  const { coachScript } = problem
  fields.push(coachScript.openingMessage, coachScript.variantQuestion, ...coachScript.closingSummary)
  coachScript.checkpoints.forEach((cp) => {
    fields.push(cp.title, cp.prompt, cp.successFeedback)
    ALL_ERROR_CATEGORIES.forEach((cat) => fields.push(cp.diagnostics[cat]))
  })
  return fields
}

beforeAll(async () => {
  await loadExtendedRegistry()
})

describe('gaokaoFinale 化学红线校验器与题库契约', () => {
  it('已录入的 2026/2025/2024/2023/2022/2021 湖北卷、2026/2025 广东卷与 2026 湖南卷压轴大题全部通过 2019 新课标红线校验（0 errors）', () => {
    expect(FINALE_PROBLEMS.length).toBeGreaterThanOrEqual(57)
    expect(DOC_ARCHIVE_CATALOG.length).toBe(42)
    expect(DOC_ARCHIVE_CATALOG[0].province).toBe('hubei')
    expect(DOC_ARCHIVE_CATALOG[0].year).toBe(2026)
    expect(new Set(DOC_ARCHIVE_CATALOG.map((item) => item.province))).toEqual(
      new Set([
        'hubei', 'hunan', 'hebei', 'shandong', 'jiangsu',
        'zhejiang', 'beijing', 'guangdong', 'heijiliao',
      ]),
    )

    const hubei2026Ids = FINALE_PROBLEMS.filter((p) => p.province === 'hubei' && p.year === 2026).map((p) => p.id)
    const hubei2025Ids = FINALE_PROBLEMS.filter((p) => p.province === 'hubei' && p.year === 2025).map((p) => p.id)
    const hubei2024Ids = FINALE_PROBLEMS.filter((p) => p.province === 'hubei' && p.year === 2024).map((p) => p.id)
    const hubei2023Ids = FINALE_PROBLEMS.filter((p) => p.province === 'hubei' && p.year === 2023).map((p) => p.id)
    const hubei2022Ids = FINALE_PROBLEMS.filter((p) => p.province === 'hubei' && p.year === 2022).map((p) => p.id)
    const hubei2021Ids = FINALE_PROBLEMS.filter((p) => p.province === 'hubei' && p.year === 2021).map((p) => p.id)
    const gd2026Ids = FINALE_PROBLEMS.filter((p) => p.province === 'guangdong' && p.year === 2026).map((p) => p.id)
    const gd2025Ids = FINALE_PROBLEMS.filter((p) => p.province === 'guangdong' && p.year === 2025).map((p) => p.id)
    const hunan2026Ids = FINALE_PROBLEMS.filter((p) => p.province === 'hunan' && p.year === 2026).map((p) => p.id)
    const hebei2026Ids = FINALE_PROBLEMS.filter((p) => p.province === 'hebei' && p.year === 2026).map((p) => p.id)
    const shandong2026Ids = FINALE_PROBLEMS.filter((p) => p.province === 'shandong' && p.year === 2026).map((p) => p.id)
    const jiangsu2026Ids = FINALE_PROBLEMS.filter((p) => p.province === 'jiangsu' && p.year === 2026).map((p) => p.id)
    const zhejiang2026Ids = FINALE_PROBLEMS.filter((p) => p.province === 'zhejiang' && p.year === 2026).map((p) => p.id)
    const beijing2026Ids = FINALE_PROBLEMS.filter((p) => p.province === 'beijing' && p.year === 2026).map((p) => p.id)
    expect(hubei2026Ids).toEqual([
      '2026-hubei-chem-6',
      '2026-hubei-chem-10',
      '2026-hubei-chem-14',
      '2026-hubei-chem-15',
      '2026-hubei-chem-16',
      '2026-hubei-chem-17',
      '2026-hubei-chem-18',
      '2026-hubei-chem-19',
    ])
    expect(hubei2025Ids).toEqual([
      '2025-hubei-chem-8',
      '2025-hubei-chem-9',
      '2025-hubei-chem-14',
      '2025-hubei-chem-15',
      '2025-hubei-chem-16',
      '2025-hubei-chem-17',
      '2025-hubei-chem-18',
      '2025-hubei-chem-19',
    ])
    expect(hubei2024Ids).toEqual([
      '2024-hubei-chem-16',
      '2024-hubei-chem-17',
      '2024-hubei-chem-18',
      '2024-hubei-chem-19',
    ])
    expect(hubei2023Ids).toEqual([
      '2023-hubei-chem-16',
      '2023-hubei-chem-17',
      '2023-hubei-chem-18',
      '2023-hubei-chem-19',
    ])
    expect(hubei2022Ids).toEqual([
      '2022-hubei-chem-16',
      '2022-hubei-chem-17',
      '2022-hubei-chem-18',
      '2022-hubei-chem-19',
    ])
    expect(hubei2021Ids).toEqual([
      '2021-hubei-chem-16',
      '2021-hubei-chem-17',
      '2021-hubei-chem-18',
      '2021-hubei-chem-19',
    ])
    expect(gd2026Ids).toEqual([
      '2026-guangdong-chem-17',
      '2026-guangdong-chem-18',
      '2026-guangdong-chem-19',
      '2026-guangdong-chem-20',
    ])
    expect(gd2025Ids).toEqual([
      '2025-guangdong-chem-17',
      '2025-guangdong-chem-18',
      '2025-guangdong-chem-19',
      '2025-guangdong-chem-20',
    ])
    expect(hunan2026Ids).toEqual([
      '2026-hunan-chem-15',
      '2026-hunan-chem-16',
      '2026-hunan-chem-17',
      '2026-hunan-chem-18',
    ])
    expect(hebei2026Ids).toEqual(['2026-hebei-chem-16'])
    expect(shandong2026Ids).toEqual([
      '2026-shandong-chem-12',
      '2026-shandong-chem-15',
      '2026-shandong-chem-18',
      '2026-shandong-chem-19',
      '2026-shandong-chem-20',
    ])
    expect(jiangsu2026Ids).toEqual([
      '2026-jiangsu-chem-14',
      '2026-jiangsu-chem-16',
    ])
    expect(zhejiang2026Ids).toEqual([
      '2026-zhejiang-jan-chem-12',
      '2026-zhejiang-jun-chem-15',
      '2026-zhejiang-jan-chem-18',
      '2026-zhejiang-jun-chem-18',
    ])
    expect(beijing2026Ids).toEqual(['2026-beijing-chem-19'])
    const sliceIds = new Set([
      ...hebei2026Ids,
      ...shandong2026Ids,
      ...jiangsu2026Ids,
      ...zhejiang2026Ids,
      ...beijing2026Ids,
    ])
    for (const p of FINALE_PROBLEMS.filter((item) => sliceIds.has(item.id))) {
      expect(getProblemPriority(p.province, p.topic), `${p.id} 应为重点题目`).toBe('focus')
    }
    const multiChoiceCount = FINALE_PROBLEMS.filter(
      (p) => p.questionFormat === 'multi-choice',
    ).length
    expect(multiChoiceCount).toBeGreaterThanOrEqual(2)
    expect(FINALE_PROBLEMS[0].id).toBe('2026-hubei-chem-6')

    for (const problem of FINALE_PROBLEMS) {
      const report = validateProblemRedlines(problem)
      expect(
        report.errors,
        `${problem.id} 存在红线违规: ${JSON.stringify(report.errors)}`,
      ).toEqual([])
      expect(report.passed).toBe(true)
      expect(report.decisiveMoveCount).toBeGreaterThanOrEqual(1)
      expect(report.decisiveMoveCount).toBeLessThanOrEqual(2)
    }
  })

  it('所有底层母题关联的站内路由必须真实存在于 gaokaoModels 或 animationRegistry', () => {
    for (const problem of FINALE_PROBLEMS) {
      for (const model of problem.deconstruction.onion.baseModels) {
        if (!model.relatedRoute) continue
        if (model.relatedRoute.startsWith('/gaokao-tool/')) {
          const id = model.relatedRoute.replace('/gaokao-tool/', '')
          expect(
            getGaokaoModel(id),
            `${problem.id} 引用了不存在的母题路由 ${model.relatedRoute}`,
          ).toBeDefined()
        } else if (model.relatedRoute.startsWith('/animation/')) {
          const id = model.relatedRoute.replace('/animation/', '')
          expect(
            getAnimationConfig(id),
            `${problem.id} 引用了不存在的动画路由 ${model.relatedRoute}`,
          ).toBeDefined()
        } else {
          throw new Error(`未知路由前缀: ${model.relatedRoute}`)
        }
      }
    }
  })

  it('所有原卷配图必须真实存在于 public/ 目录', () => {
    expect(PUBLIC_PAPER_FILES.size).toBeGreaterThan(0)
    for (const problem of FINALE_PROBLEMS) {
      const figures = [
        ...(problem.stemImages ?? []),
        ...(problem.answerImages ?? []),
      ]
      for (const fig of figures) {
        expect(
          PUBLIC_PAPER_FILES.has(fig.src),
          `${problem.id} 缺少配图文件: public/${fig.src}`,
        ).toBe(true)
      }
    }
  })

  it('public/gaokao-papers/ 仅允许浏览器可渲染洁净格式，且所有原生 SVG 必须具备完整矢量根属性', () => {
    const allowedExts = new Set(['.svg', '.png', '.jpg', '.jpeg', '.webp'])
    for (const relPath of PUBLIC_PAPER_FILES) {
      const dotIdx = relPath.lastIndexOf('.')
      const ext = dotIdx >= 0 ? relPath.slice(dotIdx).toLowerCase() : ''
      expect(
        allowedExts.has(ext),
        `public/${relPath} 使用了不支持或待清理的格式 (${ext || '无扩展名'})`,
      ).toBe(true)
      if (ext === '.svg') {
        const svgContent = PUBLIC_PAPER_SVGS[relPath] ?? ''
        expect(svgContent, `public/${relPath} 内容为空或未能读取`).not.toBe('')
        expect(svgContent, `public/${relPath} 缺少 xmlns`).toContain('xmlns="http://www.w3.org/2000/svg"')
        expect(svgContent, `public/${relPath} 缺少 viewBox`).toMatch(/\bviewBox="/)
        expect(svgContent, `public/${relPath} 缺少 width`).toMatch(/\bwidth="/)
        expect(svgContent, `public/${relPath} 缺少 height`).toMatch(/\bheight="/)
      }
    }
  })

  it('拦截旧册名、上帝视角跳跃词与主步骤大学工具，但在 extensionNote 中放行拓展验证', () => {
    const base = cloneProblem(FINALE_PROBLEMS[0])

    const legacyBad = withFirstStep(base, { derivation: '参阅选修4平衡章节。' })
    expect(
      validateProblemRedlines(legacyBad).errors.some((e) => e.kind === 'legacy_topic'),
    ).toBe(true)

    const godEyeBad = withFirstStep(base, { derivation: '显然可得结论成立。' })
    expect(
      validateProblemRedlines(godEyeBad).errors.some((e) => e.kind === 'god_eye_phrase'),
    ).toBe(true)

    const mainStepUniBad = withFirstStep(base, { derivation: '直接套用能斯特方程计算。' })
    expect(
      validateProblemRedlines(mainStepUniBad).errors.some(
        (e) => e.kind === 'university_tool_in_main_step',
      ),
    ).toBe(true)

    const isolatedOk = withFirstStep(base, { extensionNote: '选填验证可用能斯特方程趋势辅助判断。' })
    expect(validateProblemRedlines(isolatedOk).passed).toBe(true)
  })

  it('所有内联与行间 KaTeX 公式均可无错渲染且无错误化学陈述', () => {
    const formulaPattern = /\$\$([\s\S]+?)\$\$|\$(?!\$)([^$\n]+?)\$/g
    for (const problem of FINALE_PROBLEMS) {
      for (const text of collectTextFields(problem)) {
        const violations = findClaimViolations(text)
        expect(
          violations,
          `${problem.id} 命中错误化学陈述: ${JSON.stringify(violations)}`,
        ).toEqual([])

        for (const match of text.matchAll(formulaPattern)) {
          const expr = (match[1] ?? match[2] ?? '').trim()
          if (!expr) continue
          expect(
            () => katex.renderToString(expr, { displayMode: Boolean(match[1]), throwOnError: true, strict: 'ignore' }),
            `${problem.id} KaTeX 渲染失败: ${expr}`,
          ).not.toThrow()
        }
      }
    }
  })

  it('全库 44 题（含 coachScript）不含漏转义控制字符，且 problem.title 不含原始 $', () => {
    for (const problem of FINALE_PROBLEMS) {
      for (const text of collectTextFields(problem)) {
        expect(
          /[\t\b\f\r]/.test(text),
          `${problem.id} 检测到意外控制字符（可能漏写双反斜杠，如 \\text/\\frac）: ${text.slice(0, 80)}`,
        ).toBe(false)
      }
      expect(problem.title, `${problem.id}.title 不得包含原始 $`).not.toContain('$')
    }
  })

  it('FinaleChemText 支持在粗体 **...** 内解析行内公式与代码，且 DeconstructionView 用 FinaleChemText 渲染 scorePoint 与 microVariant.title', () => {
    const chemTextSrc =
      FINALE_COMPONENT_SOURCES['/src/features/gaokaoFinale/shared/FinaleChemText.tsx'] ?? ''
    expect(chemTextSrc).toContain('INLINE_TOKEN_PATTERN')
    expect(chemTextSrc).toContain('renderInlineContent(tok.value)')
    expect(chemTextSrc).toContain('<table')

    const deconstructSrc =
      FINALE_COMPONENT_SOURCES['/src/features/gaokaoFinale/DeconstructionView.tsx'] ?? ''
    expect(deconstructSrc).toContain('<FinaleChemText text={step.scorePoint} inline />')
    expect(deconstructSrc).toContain('<FinaleChemText text={microVariant.title} inline />')
  })
})

describe('gaokaoFinale 三维度索引与湖北最高优先级排序', () => {
  it('省份优先级恒为 第一梯队(湖北 < 湖南 < 河北) < 第二梯队专题切片，且支持按省份/年份/知识点分组筛选', () => {
    expect(PROVINCE_PRIORITY.hubei).toBeLessThan(PROVINCE_PRIORITY.hunan)
    expect(PROVINCE_PRIORITY.hunan).toBeLessThan(PROVINCE_PRIORITY.hebei)
    expect(PROVINCE_PRIORITY.hebei).toBeLessThan(PROVINCE_PRIORITY.shandong)
    expect(PROVINCE_PRIORITY.shandong).toBeLessThan(PROVINCE_PRIORITY.jiangsu)
    expect(PROVINCE_PRIORITY.guangdong).toBeLessThan(PROVINCE_PRIORITY.heijiliao)

    const mockHunan: FinaleProblem = {
      ...cloneProblem(FINALE_PROBLEMS[0]),
      id: 'mock-2025-hunan-16',
      province: 'hunan',
      provinceLabel: '湖南卷',
      paper: '湖南卷',
      year: 2025,
      questionNumber: 16,
    }
    const mockGuangdong: FinaleProblem = {
      ...cloneProblem(FINALE_PROBLEMS[0]),
      id: 'mock-2024-guangdong-17',
      province: 'guangdong',
      provinceLabel: '广东卷',
      paper: '广东卷',
      year: 2024,
      questionNumber: 17,
    }
    const mixed = [mockHunan, mockGuangdong, ...FINALE_PROBLEMS]

    const provinceGroups = groupProblemsByProvince(mixed)
    expect(provinceGroups.map((g) => g.title)).toEqual([
      '湖北卷',
      '湖南卷',
      '河北卷',
      '山东卷',
      '江苏卷',
      '浙江卷',
      '北京卷',
      '广东卷',
    ])

    const yearGroups = groupProblemsByYear(mixed)
    expect(yearGroups[0].key).toBe('year-2026')
    expect(yearGroups[0].problems[0].province).toBe('hubei')

    const topicGroups = groupProblemsByTopic(mixed)
    expect(topicGroups.length).toBeGreaterThanOrEqual(4)

    const onlyHubei2025 = filterFinaleProblems(mixed, {
      statusFilter: 'all',
      categoryFilter: 'free-response',
      provinceFilter: 'hubei',
      yearFilter: 2025,
      topicFilter: 'all',
      bookmarkedIds: [],
      masteredIds: [],
    })
    expect(onlyHubei2025.every((p) => p.province === 'hubei' && p.year === 2025)).toBe(true)

    expect(getProvinceSummaries(mixed)[0].id).toBe('hubei')
    expect(getAvailableYears(mixed)).toEqual([2026, 2025, 2024, 2023, 2022, 2021])
    expect(getTopicSummaries(mixed).some((t) => t.id === 'industrial-flow' && t.count > 0)).toBe(true)
  })

  it('8 大化学专题均至少覆盖 2 题且已录入不少于 8 道选择压轴真题', () => {
    const topicSummaries = getTopicSummaries(FINALE_PROBLEMS)
    expect(topicSummaries.length).toBe(8)
    for (const summary of topicSummaries) {
      expect(
        summary.count,
        `专题 ${summary.id} (${summary.label}) 覆盖不足 2 题`,
      ).toBeGreaterThanOrEqual(2)
    }
    const objectiveCount = FINALE_PROBLEMS.filter(
      (p) => p.category === 'objective-finale',
    ).length
    expect(objectiveCount).toBeGreaterThanOrEqual(8)
  })
})

describe('gaokaoFinale 各省重点题目 / 非重点题目标注', () => {
  it('省份目录覆盖选卷策略全部 10 省，focusTopics 均为合法专题且重点与非重点之和为专题全集', () => {
    expect(PROVINCE_CATALOG.map((p) => p.id)).toEqual([
      'hubei',
      'hunan',
      'hebei',
      'shandong',
      'jiangsu',
      'zhejiang',
      'beijing',
      'guangdong',
      'anhui',
      'heijiliao',
    ])
    for (const item of PROVINCE_CATALOG) {
      for (const topic of item.focusTopics) {
        expect(ALL_CHEMISTRY_TOPICS).toContain(topic)
      }
      const { focus, normal } = getProvinceTopicGroups(item.id)
      expect(focus.length + normal.length).toBe(CHEMISTRY_TOPIC_CATALOG.length)
    }
  })

  it('按「省份 × 专题」正确判定重点题目与非重点题目', () => {
    const hubei = PROVINCE_CATALOG.find((p) => p.id === 'hubei')
    expect(hubei?.focusTopics.length).toBe(CHEMISTRY_TOPIC_CATALOG.length)
    expect(getProblemPriority('hubei', 'experiment-comprehensive')).toBe('focus')
    expect(getProblemPriority('hunan', 'reaction-principle')).toBe('focus')
    expect(getProblemPriority('hunan', 'experiment-comprehensive')).toBe('normal')
    expect(getProblemPriority('hebei', 'industrial-flow')).toBe('focus')
    expect(getProblemPriority('hebei', 'organic-synthesis')).toBe('normal')
    expect(getProblemPriority('shandong', 'experiment-comprehensive')).toBe('focus')
    expect(getProblemPriority('shandong', 'industrial-flow')).toBe('normal')
    expect(getProblemPriority('jiangsu', 'industrial-flow')).toBe('focus')
    expect(getProblemPriority('jiangsu', 'organic-synthesis')).toBe('normal')
    expect(getProblemPriority('zhejiang', 'structure-crystal')).toBe('focus')
    expect(getProblemPriority('beijing', 'experiment-comprehensive')).toBe('focus')
    expect(getProblemPriority('guangdong', 'organic-synthesis')).toBe('focus')
    expect(getProblemPriority('guangdong', 'industrial-flow')).toBe('normal')
    expect(isFocusTopic('anhui', 'industrial-flow')).toBe(false)
    expect(getProblemPriority('heijiliao', 'organic-synthesis')).toBe('normal')
  })

  it('侧栏 priorityFilter 能分别筛出重点与非重点题目，省份分组副标题同步标注', () => {
    const baseOptions = {
      statusFilter: 'all' as const,
      categoryFilter: 'all' as const,
      provinceFilter: 'all' as const,
      yearFilter: 'all' as const,
      topicFilter: 'all' as const,
      bookmarkedIds: [],
      masteredIds: [],
    }
    const focusProblems = filterFinaleProblems(FINALE_PROBLEMS, {
      ...baseOptions,
      priorityFilter: 'focus',
    })
    const normalProblems = filterFinaleProblems(FINALE_PROBLEMS, {
      ...baseOptions,
      priorityFilter: 'normal',
    })
    expect(focusProblems.length).toBeGreaterThan(0)
    expect(normalProblems.length).toBeGreaterThan(0)
    expect(focusProblems.length + normalProblems.length).toBe(FINALE_PROBLEMS.length)
    expect(focusProblems.every((p) => getProblemPriority(p.province, p.topic) === 'focus')).toBe(true)
    expect(normalProblems.every((p) => getProblemPriority(p.province, p.topic) === 'normal')).toBe(true)
    expect(
      normalProblems.some((p) => p.province === 'guangdong' && p.topic === 'industrial-flow'),
    ).toBe(true)

    const gdGroup = groupProblemsByProvince(FINALE_PROBLEMS).find(
      (g) => g.key === 'province-guangdong',
    )
    expect(gdGroup?.subtitle).toContain('重点题目：有机推断与合成')
    expect(gdGroup?.subtitle).toContain('非重点题目：其余 7 个专题')
    expect(describeProvinceFocus('hubei').summary).toBe('重点题目：全部 8 个专题；非重点题目：无')
    expect(describeProvinceFocus('heijiliao').summary).toContain('重点题目：无')
  })
})

describe('socraticCoachEngine 化学模式 B 教练状态机', () => {
  it('生成的 System Prompt 包含锁死答案、150 字上限与化学四维错因诊断', () => {
    const prompt = buildCoachSystemPrompt(FINALE_PROBLEMS[0])
    expect(prompt).toContain('锁死答案')
    expect(prompt).toContain('150 字以内')
    expect(prompt).toContain('读题漏条件')
    expect(prompt).toContain('模型识别错')
    expect(prompt).toContain('化学工具转化卡顿')
    expect(prompt).toContain('配平或计算失误')
  })

  it('所有节点的提问与四维错因降级提示严格控制在 150 字以内，总结严格 3 句', () => {
    for (const problem of FINALE_PROBLEMS) {
      expect(problem.coachScript.closingSummary).toHaveLength(3)
      for (const cp of problem.coachScript.checkpoints) {
        expect(
          isWithinCoachLimit(cp.prompt, 150),
          `${problem.id}/${cp.id} prompt 超长: ${countChineseFriendlyChars(cp.prompt)}`,
        ).toBe(true)
        for (const cat of ALL_ERROR_CATEGORIES) {
          const hint = cp.diagnostics[cat]
          expect(
            isWithinCoachLimit(hint, 150),
            `${problem.id}/${cp.id}/${cat} hint 超长: ${countChineseFriendlyChars(hint)}`,
          ).toBe(true)
        }
      }
    }
  })

  it('sanitizeCoachReply 剥离 <think> 并安全解析 <coach_state>', () => {
    const raw = [
      '<think>答案是 4c³，不能提前说。</think>',
      '先写出 CaF₂ 的电离平衡式，标出 Ca²⁺ 与 F⁻ 浓度？',
      '<coach_state>{"advance":false,"errorCategory":"tool_conversion_stuck","completed":false}</coach_state>',
    ].join('\n')
    const res = sanitizeCoachReply(raw)
    expect(res.displayContent).not.toContain('4c³')
    expect(res.displayContent).not.toContain('<coach_state>')
    expect(res.errorCategory).toBe('tool_conversion_stuck')
    expect(res.advance).toBe(false)
    expect(res.completed).toBe(false)
  })
})

describe('gaokaoFinale 样式与渲染防回归守卫', () => {
  it('FinaleChemText 必须自行引入 katex/dist/katex.min.css，防止懒加载路由双份渲染', () => {
    const src = FINALE_COMPONENT_SOURCES['/src/features/gaokaoFinale/shared/FinaleChemText.tsx'] ?? ''
    expect(src).toContain("import 'katex/dist/katex.min.css'")
  })

  it('gaokaoFinale 阅读区禁用 text-xs 及硬编码像素字号，统一走三档字号变量', () => {
    const entries = Object.entries(FINALE_COMPONENT_SOURCES)
    expect(entries.length).toBeGreaterThanOrEqual(8)
    for (const [path, src] of entries) {
      expect(src, `${path} 不得使用 text-xs`).not.toMatch(/\btext-xs\b/)
      expect(
        src,
        `${path} 不得硬编码 text-[13px]/text-[14.5px]/text-[15px]，请改用 --finale-*-size`,
      ).not.toMatch(/text-\[(?:13|14\.5|15)px\]/)
    }
  })

  it('学生端真题拆解与侧栏组件严禁渲染内部校对锚定说明或原卷档案目录', () => {
    const forbiddenTokens = [
      'answerAnchorNote',
      'answerAnchorStatus',
      'sourceDoc',
      'DOC_ARCHIVE_CATALOG',
      '校对与锚定',
      '原卷档案',
    ]
    for (const [path, src] of Object.entries(FINALE_COMPONENT_SOURCES)) {
      for (const token of forbiddenTokens) {
        expect(
          src,
          `${path} 不得向学生界面暴露内部校对/归档字段或文案: ${token}`,
        ).not.toContain(token)
      }
    }
  })
})
