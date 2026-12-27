/**
 * @file src/chemistry/gaokaoFinaleIndex.ts
 * @description 高考化学真题库三维度分类索引纯函数（按省份[湖北最高优先级]、按年份、按知识点），零 React/DOM 依赖。
 */

import type {
  ChemistryProvince,
  ChemistryTopic,
  FinaleProblem,
  FinaleQuestionCategory,
  FinaleQuestionFormat,
} from '@/types/gaokaoFinale'

export type SidebarIndexMode = 'province' | 'year' | 'topic'

export type SidebarStatusFilter = 'all' | 'unmastered' | 'bookmarked'

export type SidebarCategoryFilter = 'all' | FinaleQuestionCategory

export interface ProvinceCatalogItem {
  readonly id: ChemistryProvince
  readonly label: string
  readonly shortLabel: string
  readonly priority: number
  readonly isCorePriority: boolean
  readonly badgeLabel?: string
  readonly badgeClass: string
}

export const PROVINCE_PRIORITY: Readonly<Record<ChemistryProvince, number>> = {
  hubei: 0,
  guangdong: 1,
  hunan: 2,
}

export const PROVINCE_CATALOG: readonly ProvinceCatalogItem[] = [
  {
    id: 'hubei',
    label: '湖北卷',
    shortLabel: '湖北',
    priority: 0,
    isCorePriority: true,
    badgeLabel: '湖北核心',
    badgeClass: 'border-amber-300 bg-amber-50 text-amber-800',
  },
  {
    id: 'guangdong',
    label: '广东卷',
    shortLabel: '广东',
    priority: 1,
    isCorePriority: false,
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-800',
  },
  {
    id: 'hunan',
    label: '湖南卷',
    shortLabel: '湖南',
    priority: 2,
    isCorePriority: false,
    badgeClass: 'border-purple-200 bg-purple-50 text-purple-800',
  },
]

export const PROVINCE_META_MAP: Readonly<Record<ChemistryProvince, ProvinceCatalogItem>> = {
  hubei: PROVINCE_CATALOG[0],
  guangdong: PROVINCE_CATALOG[1],
  hunan: PROVINCE_CATALOG[2],
}

export interface TopicCatalogItem {
  readonly id: ChemistryTopic
  readonly label: string
}

export const CHEMISTRY_TOPIC_CATALOG: readonly TopicCatalogItem[] = [
  { id: 'industrial-flow', label: '化工工艺流程' },
  { id: 'reaction-principle', label: '化学反应原理' },
  { id: 'aqueous-equilibrium', label: '水溶液离子平衡' },
  { id: 'organic-synthesis', label: '有机推断与合成' },
  { id: 'experiment-comprehensive', label: '综合实验与定量' },
  { id: 'electrochemistry', label: '电化学双池与膜' },
  { id: 'structure-crystal', label: '物质结构与晶胞' },
  { id: 'inorganic-redox', label: '元素转化与氧化还原' },
]

export interface QuestionFormatMeta {
  readonly label: string
  readonly shortLabel: string
  readonly badgeClass: string
}

export const QUESTION_FORMAT_META: Readonly<Record<FinaleQuestionFormat, QuestionFormatMeta>> = {
  'free-response': {
    label: '解答大题',
    shortLabel: '大题',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-700',
  },
  'single-choice': {
    label: '单选压轴',
    shortLabel: '单选',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  'multi-choice': {
    label: '多选压轴',
    shortLabel: '多选',
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-800',
  },
}

export function getQuestionFormatMeta(format: FinaleQuestionFormat): QuestionFormatMeta {
  return QUESTION_FORMAT_META[format]
}

export function getProvinceMeta(province: ChemistryProvince): ProvinceCatalogItem {
  return PROVINCE_META_MAP[province]
}

/**
 * 统一排序：省份优先级（湖北置顶） → 年份倒序 → 题号升序
 */
export function compareFinaleProblems(a: FinaleProblem, b: FinaleProblem): number {
  const pDiff = PROVINCE_PRIORITY[a.province] - PROVINCE_PRIORITY[b.province]
  if (pDiff !== 0) return pDiff
  const yDiff = b.year - a.year
  if (yDiff !== 0) return yDiff
  return a.questionNumber - b.questionNumber
}

export interface ProblemFilterOptions {
  readonly statusFilter: SidebarStatusFilter
  readonly categoryFilter: SidebarCategoryFilter
  readonly provinceFilter: ChemistryProvince | 'all'
  readonly yearFilter: number | 'all'
  readonly topicFilter: ChemistryTopic | 'all'
  readonly bookmarkedIds: readonly string[]
  readonly masteredIds: readonly string[]
}

export function filterFinaleProblems(
  problems: readonly FinaleProblem[],
  options: ProblemFilterOptions,
): FinaleProblem[] {
  const bookmarkedSet = new Set(options.bookmarkedIds)
  const masteredSet = new Set(options.masteredIds)

  return problems
    .filter((p) => {
      if (options.statusFilter === 'bookmarked' && !bookmarkedSet.has(p.id)) return false
      if (options.statusFilter === 'unmastered' && masteredSet.has(p.id)) return false
      if (options.categoryFilter !== 'all' && p.category !== options.categoryFilter) return false
      if (options.provinceFilter !== 'all' && p.province !== options.provinceFilter) return false
      if (options.yearFilter !== 'all' && p.year !== options.yearFilter) return false
      if (options.topicFilter !== 'all' && p.topic !== options.topicFilter) return false
      return true
    })
    .sort(compareFinaleProblems)
}

export interface CategoryCounts {
  readonly total: number
  readonly freeResponse: number
  readonly objectiveFinale: number
}

export function getCategoryCounts(problems: readonly FinaleProblem[]): CategoryCounts {
  let freeResponse = 0
  let objectiveFinale = 0
  for (const p of problems) {
    if (p.category === 'free-response') freeResponse += 1
    else objectiveFinale += 1
  }
  return { total: problems.length, freeResponse, objectiveFinale }
}

export interface ProvinceSummary extends ProvinceCatalogItem {
  readonly count: number
}

export function getProvinceSummaries(problems: readonly FinaleProblem[]): ProvinceSummary[] {
  const counts = new Map<ChemistryProvince, number>()
  for (const p of problems) {
    counts.set(p.province, (counts.get(p.province) ?? 0) + 1)
  }
  return PROVINCE_CATALOG.map((item) => ({
    ...item,
    count: counts.get(item.id) ?? 0,
  }))
}

export function getAvailableYears(problems: readonly FinaleProblem[]): number[] {
  const years = new Set<number>()
  for (const p of problems) years.add(p.year)
  return [...years].sort((a, b) => b - a)
}

export interface TopicSummary extends TopicCatalogItem {
  readonly count: number
}

export function getTopicSummaries(problems: readonly FinaleProblem[]): TopicSummary[] {
  const counts = new Map<ChemistryTopic, number>()
  for (const p of problems) {
    counts.set(p.topic, (counts.get(p.topic) ?? 0) + 1)
  }
  return CHEMISTRY_TOPIC_CATALOG.map((item) => ({
    ...item,
    count: counts.get(item.id) ?? 0,
  }))
}

export interface ProblemGroup {
  readonly key: string
  readonly title: string
  readonly subtitle?: string
  readonly badgeLabel?: string
  readonly badgeClass?: string
  readonly problems: readonly FinaleProblem[]
}

export function groupProblemsByProvince(problems: readonly FinaleProblem[]): ProblemGroup[] {
  const map = new Map<ChemistryProvince, FinaleProblem[]>()
  for (const p of problems) {
    const list = map.get(p.province) ?? []
    list.push(p)
    map.set(p.province, list)
  }
  const groups: ProblemGroup[] = []
  for (const item of PROVINCE_CATALOG) {
    const list = map.get(item.id)
    if (!list || list.length === 0) continue
    groups.push({
      key: `province-${item.id}`,
      title: item.label,
      subtitle: item.isCorePriority ? '最高优先级 · 解析与空白双卷精校' : undefined,
      badgeLabel: item.badgeLabel,
      badgeClass: item.badgeClass,
      problems: [...list].sort(compareFinaleProblems),
    })
  }
  return groups
}

export function groupProblemsByYear(problems: readonly FinaleProblem[]): ProblemGroup[] {
  const map = new Map<number, FinaleProblem[]>()
  for (const p of problems) {
    const list = map.get(p.year) ?? []
    list.push(p)
    map.set(p.year, list)
  }
  const years = [...map.keys()].sort((a, b) => b - a)
  return years.map((year) => {
    const list = (map.get(year) ?? []).sort(compareFinaleProblems)
    const hasHubei = list.some((p) => p.province === 'hubei')
    return {
      key: `year-${year}`,
      title: `${year} 年高考真题`,
      subtitle: `共 ${list.length} 题${hasHubei ? ' · 湖北优先排列' : ''}`,
      problems: list,
    }
  })
}

export function groupProblemsByTopic(problems: readonly FinaleProblem[]): ProblemGroup[] {
  const map = new Map<ChemistryTopic, FinaleProblem[]>()
  for (const p of problems) {
    const list = map.get(p.topic) ?? []
    list.push(p)
    map.set(p.topic, list)
  }
  const groups: ProblemGroup[] = []
  for (const item of CHEMISTRY_TOPIC_CATALOG) {
    const list = map.get(item.id)
    if (!list || list.length === 0) continue
    groups.push({
      key: `topic-${item.id}`,
      title: item.label,
      subtitle: `共 ${list.length} 题`,
      problems: [...list].sort(compareFinaleProblems),
    })
  }
  return groups
}
