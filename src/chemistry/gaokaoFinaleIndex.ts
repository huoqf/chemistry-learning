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
  ProblemPriority,
} from '@/types/gaokaoFinale'

export type SidebarIndexMode = 'province' | 'year' | 'topic'

export type SidebarStatusFilter = 'all' | 'unmastered' | 'bookmarked'

export type SidebarCategoryFilter = 'all' | FinaleQuestionCategory

export type SidebarPriorityFilter = 'all' | ProblemPriority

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

export const ALL_CHEMISTRY_TOPICS: readonly ChemistryTopic[] = CHEMISTRY_TOPIC_CATALOG.map(
  (item) => item.id,
)

/** 「选择题（结构 / 电化学 / 水溶液）」模块覆盖的全部专题 */
const SELECTION_MODULE_TOPICS: readonly ChemistryTopic[] = [
  'structure-crystal',
  'electrochemistry',
  'aqueous-equilibrium',
  'inorganic-redox',
]

export interface ProvinceCatalogItem {
  readonly id: ChemistryProvince
  readonly label: string
  readonly shortLabel: string
  readonly priority: number
  /** 选卷梯队：1=第一梯队限时整套模拟；2=第二梯队专题切片 */
  readonly tier: 1 | 2
  readonly tierLabel: string
  readonly isCorePriority: boolean
  readonly badgeLabel?: string
  readonly badgeClass: string
  /**
   * 该省列入「五大模块推荐专题组合」的强项专题（对应题目即重点题目）。
   * 依据：选择模块=湖北+湖南+山东+浙江；工艺流程=湖北+江苏+湖南+河北；实验探究=湖北+北京+山东+江苏；
   * 反应原理=湖北+山东+湖南+浙江；有机推断=湖北+湖南+山东+广东。未列入的其余专题题目即非重点题目。
   */
  readonly focusTopics: readonly ChemistryTopic[]
  /** 选卷策略定位（整套限时 / 专题切片用法） */
  readonly strategyLabel: string
}

export const PROVINCE_PRIORITY: Readonly<Record<ChemistryProvince, number>> = {
  hubei: 0,
  hunan: 1,
  hebei: 2,
  shandong: 3,
  jiangsu: 4,
  zhejiang: 5,
  beijing: 6,
  guangdong: 7,
  anhui: 8,
  heijiliao: 9,
}

export const PROVINCE_CATALOG: readonly ProvinceCatalogItem[] = [
  {
    id: 'hubei',
    label: '湖北卷',
    shortLabel: '湖北',
    priority: 0,
    tier: 1,
    tierLabel: '第一梯队',
    isCorePriority: true,
    badgeLabel: '湖北核心',
    badgeClass: 'border-amber-300 bg-amber-50 text-amber-800',
    focusTopics: ALL_CHEMISTRY_TOPICS,
    strategyLabel: '第一梯队 · 核心母本（75 分钟限时整刷）',
  },
  {
    id: 'hunan',
    label: '湖南卷',
    shortLabel: '湖南',
    priority: 1,
    tier: 1,
    tierLabel: '第一梯队',
    isCorePriority: false,
    badgeClass: 'border-purple-200 bg-purple-50 text-purple-800',
    focusTopics: [
      ...SELECTION_MODULE_TOPICS,
      'industrial-flow',
      'reaction-principle',
      'organic-synthesis',
    ],
    strategyLabel: '第一梯队 · 最贴合平替套卷（75 分钟限时整刷）',
  },
  {
    id: 'hebei',
    label: '河北卷',
    shortLabel: '河北',
    priority: 2,
    tier: 1,
    tierLabel: '第一梯队',
    isCorePriority: false,
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-800',
    focusTopics: ['industrial-flow'],
    strategyLabel: '第一梯队 · 高难度抗压套卷（75 分钟限时整刷）',
  },
  {
    id: 'shandong',
    label: '山东卷',
    shortLabel: '山东',
    priority: 3,
    tier: 2,
    tierLabel: '第二梯队专题切片',
    isCorePriority: false,
    badgeClass: 'border-blue-200 bg-blue-50 text-blue-800',
    focusTopics: [
      ...SELECTION_MODULE_TOPICS,
      'reaction-principle',
      'experiment-comprehensive',
      'organic-synthesis',
    ],
    strategyLabel: '第二梯队专题切片 · 命题风向标（拆刷不定项与压轴大题）',
  },
  {
    id: 'jiangsu',
    label: '江苏卷',
    shortLabel: '江苏',
    priority: 4,
    tier: 2,
    tierLabel: '第二梯队专题切片',
    isCorePriority: false,
    badgeClass: 'border-teal-200 bg-teal-50 text-teal-800',
    focusTopics: ['industrial-flow', 'experiment-comprehensive'],
    strategyLabel: '第二梯队专题切片 · 化工流程天花板',
  },
  {
    id: 'zhejiang',
    label: '浙江卷',
    shortLabel: '浙江',
    priority: 5,
    tier: 2,
    tierLabel: '第二梯队专题切片',
    isCorePriority: false,
    badgeClass: 'border-cyan-200 bg-cyan-50 text-cyan-800',
    focusTopics: [...SELECTION_MODULE_TOPICS, 'reaction-principle'],
    strategyLabel: '第二梯队专题切片 · 新情境图谱题库（一年两考）',
  },
  {
    id: 'beijing',
    label: '北京卷',
    shortLabel: '北京',
    priority: 6,
    tier: 2,
    tierLabel: '第二梯队专题切片',
    isCorePriority: false,
    badgeClass: 'border-orange-200 bg-orange-50 text-orange-800',
    focusTopics: ['experiment-comprehensive'],
    strategyLabel: '第二梯队专题切片 · 实验探究标杆',
  },
  {
    id: 'guangdong',
    label: '广东卷',
    shortLabel: '广东',
    priority: 7,
    tier: 2,
    tierLabel: '第二梯队专题切片',
    isCorePriority: false,
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-800',
    focusTopics: ['organic-synthesis'],
    strategyLabel: '第二梯队专题切片 · 新教材口径（中档题提速 / 查漏补缺）',
  },
  {
    id: 'anhui',
    label: '安徽卷',
    shortLabel: '安徽',
    priority: 8,
    tier: 2,
    tierLabel: '第二梯队专题切片',
    isCorePriority: false,
    badgeClass: 'border-lime-200 bg-lime-50 text-lime-800',
    focusTopics: [],
    strategyLabel: '第二梯队专题切片 · 新教材口径（中档题提速 / 查漏补缺）',
  },
  {
    id: 'heijiliao',
    label: '黑吉辽蒙卷',
    shortLabel: '黑吉辽蒙',
    priority: 9,
    tier: 2,
    tierLabel: '第二梯队专题切片',
    isCorePriority: false,
    badgeClass: 'border-violet-200 bg-violet-50 text-violet-800',
    focusTopics: [],
    strategyLabel: '第二梯队专题切片 · 新教材口径（中档题提速 / 查漏补缺）',
  },
]

export const PROVINCE_META_MAP = Object.fromEntries(
  PROVINCE_CATALOG.map((item) => [item.id, item]),
) as Readonly<Record<ChemistryProvince, ProvinceCatalogItem>>

export interface ProblemPriorityMeta {
  readonly label: string
  readonly shortLabel: string
  readonly description: string
  readonly badgeClass: string
}

export const PROBLEM_PRIORITY_META: Readonly<Record<ProblemPriority, ProblemPriorityMeta>> = {
  focus: {
    label: '重点题目',
    shortLabel: '重点',
    description: '该省列入五大模块推荐专题组合的强项专题题目，优先吃透',
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-700',
  },
  normal: {
    label: '非重点题目',
    shortLabel: '非重点',
    description: '该省未列入推荐专题组合的其余专题题目（第一梯队整套卷仍建议全刷）',
    badgeClass: 'border-neutral-200 bg-neutral-100 text-neutral-600',
  },
}

export function getProblemPriorityMeta(priority: ProblemPriority): ProblemPriorityMeta {
  return PROBLEM_PRIORITY_META[priority]
}

export function isFocusTopic(
  province: ChemistryProvince,
  topic: ChemistryTopic,
): boolean {
  return PROVINCE_META_MAP[province].focusTopics.includes(topic)
}

export function getProblemPriority(
  province: ChemistryProvince,
  topic: ChemistryTopic,
): ProblemPriority {
  return isFocusTopic(province, topic) ? 'focus' : 'normal'
}

export interface ProvinceTopicGroups {
  readonly focus: readonly TopicCatalogItem[]
  readonly normal: readonly TopicCatalogItem[]
}

/** 按标准专题顺序拆分某省对应重点题目与非重点题目的专题 */
export function getProvinceTopicGroups(province: ChemistryProvince): ProvinceTopicGroups {
  const focusSet = new Set(PROVINCE_META_MAP[province].focusTopics)
  return {
    focus: CHEMISTRY_TOPIC_CATALOG.filter((t) => focusSet.has(t.id)),
    normal: CHEMISTRY_TOPIC_CATALOG.filter((t) => !focusSet.has(t.id)),
  }
}

/** 生成某省重点题目/非重点题目专题的精简说明文案（供侧栏分组副标题与悬浮说明复用） */
export function describeProvinceFocus(province: ChemistryProvince): {
  readonly summary: string
  readonly detail: string
} {
  const { focus, normal } = getProvinceTopicGroups(province)
  const focusText =
    focus.length === 0
      ? '无'
      : normal.length === 0
        ? `全部 ${focus.length} 个专题`
        : focus.map((t) => t.label).join('、')
  const normalText =
    normal.length === 0
      ? '无'
      : focus.length === 0
        ? `全部 ${normal.length} 个专题`
        : normal.map((t) => t.label).join('、')
  const detail = `重点题目：${focusText}；非重点题目：${normalText}`

  if (focus.length === 0) {
    return {
      summary: `重点题目：无；非重点题目：全部 ${normal.length} 个专题`,
      detail,
    }
  }
  if (normal.length === 0) {
    return {
      summary: `重点题目：全部 ${focus.length} 个专题；非重点题目：无`,
      detail,
    }
  }
  if (focus.length <= normal.length) {
    return {
      summary: `重点题目：${focus.map((t) => t.label).join('、')}；非重点题目：其余 ${normal.length} 个专题`,
      detail,
    }
  }
  return {
    summary: `非重点题目：${normal.map((t) => t.label).join('、')}；重点题目：其余 ${focus.length} 个专题`,
    detail,
  }
}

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
 * 统一排序：省份优先级（第一梯队湖北 → 湖南 → 河北，第二梯队专题切片山东 → 江苏 → 浙江 → 北京 → 广东 → 安徽 → 黑吉辽蒙）
 * → 年份倒序 → 题号升序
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
  /** 可选：按「省份 × 专题」题目分级筛选重点题目 / 非重点题目，缺省为不筛选 */
  readonly priorityFilter?: SidebarPriorityFilter
  readonly bookmarkedIds: readonly string[]
  readonly masteredIds: readonly string[]
}

export function filterFinaleProblems(
  problems: readonly FinaleProblem[],
  options: ProblemFilterOptions,
): FinaleProblem[] {
  const bookmarkedSet = new Set(options.bookmarkedIds)
  const masteredSet = new Set(options.masteredIds)
  const priorityFilter = options.priorityFilter ?? 'all'

  return problems
    .filter((p) => {
      if (options.statusFilter === 'bookmarked' && !bookmarkedSet.has(p.id)) return false
      if (options.statusFilter === 'unmastered' && masteredSet.has(p.id)) return false
      if (options.categoryFilter !== 'all' && p.category !== options.categoryFilter) return false
      if (options.provinceFilter !== 'all' && p.province !== options.provinceFilter) return false
      if (options.yearFilter !== 'all' && p.year !== options.yearFilter) return false
      if (options.topicFilter !== 'all' && p.topic !== options.topicFilter) return false
      if (priorityFilter !== 'all' && getProblemPriority(p.province, p.topic) !== priorityFilter) {
        return false
      }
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
    const { summary } = describeProvinceFocus(item.id)
    groups.push({
      key: `province-${item.id}`,
      title: item.label,
      subtitle: `${item.strategyLabel} · ${summary}`,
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
