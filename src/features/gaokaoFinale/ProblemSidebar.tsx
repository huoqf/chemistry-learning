/**
 * @file src/features/gaokaoFinale/ProblemSidebar.tsx
 * @description 左侧化学真题库三维度分类索引：按「省份（湖北最高优先级）」「年份」「知识点」自由切换与组合筛选。
 */

import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import {
  describeProvinceFocus,
  filterFinaleProblems,
  getAvailableYears,
  getCategoryCounts,
  getProblemPriority,
  getProblemPriorityMeta,
  getProvinceMeta,
  getProvinceSummaries,
  getQuestionFormatMeta,
  getTopicSummaries,
  groupProblemsByProvince,
  groupProblemsByTopic,
  groupProblemsByYear,
  type SidebarCategoryFilter,
  type SidebarIndexMode,
  type SidebarPriorityFilter,
  type SidebarStatusFilter,
} from '@/chemistry/gaokaoFinaleIndex'
import type {
  ChemistryProvince,
  ChemistryTopic,
  FinaleProblem,
} from '@/types/gaokaoFinale'

interface ProblemSidebarProps {
  readonly problems: readonly FinaleProblem[]
  readonly selectedProblemId: string
  readonly bookmarkedIds: readonly string[]
  readonly masteredIds: readonly string[]
  readonly onSelect: (problemId: string) => void
}

const STATUS_FILTERS: readonly {
  readonly id: SidebarStatusFilter
  readonly label: string
}[] = [
  { id: 'all', label: '全部' },
  { id: 'unmastered', label: '未掌握' },
  { id: 'bookmarked', label: '已收藏' },
]

export function ProblemSidebar({
  problems,
  selectedProblemId,
  bookmarkedIds,
  masteredIds,
  onSelect,
}: ProblemSidebarProps) {
  const [indexMode, setIndexMode] = useState<SidebarIndexMode>('province')
  const [categoryFilter, setCategoryFilter] =
    useState<SidebarCategoryFilter>('all')
  const [priorityFilter, setPriorityFilter] =
    useState<SidebarPriorityFilter>('all')
  const [provinceFilter, setProvinceFilter] = useState<
    ChemistryProvince | 'all'
  >('all')
  const [yearFilter, setYearFilter] = useState<number | 'all'>('all')
  const [topicFilter, setTopicFilter] = useState<ChemistryTopic | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<SidebarStatusFilter>('all')
  const [collapsedGroups, setCollapsedGroups] = useState<
    Record<string, boolean>
  >({})

  const provinceSummaries = useMemo(
    () => getProvinceSummaries(problems),
    [problems],
  )
  const availableYears = useMemo(() => getAvailableYears(problems), [problems])
  const topicSummaries = useMemo(() => getTopicSummaries(problems), [problems])
  const categoryCounts = useMemo(() => getCategoryCounts(problems), [problems])
  const priorityCounts = useMemo(() => {
    let focus = 0
    let normal = 0
    for (const p of problems) {
      if (getProblemPriority(p.province, p.topic) === 'focus') focus += 1
      else normal += 1
    }
    return { focus, normal }
  }, [problems])

  const yearCountMap = useMemo(() => {
    const map = new Map<number, number>()
    for (const p of problems) {
      map.set(p.year, (map.get(p.year) ?? 0) + 1)
    }
    return map
  }, [problems])

  const filteredProblems = useMemo(
    () =>
      filterFinaleProblems(problems, {
        statusFilter,
        categoryFilter,
        provinceFilter,
        yearFilter,
        topicFilter,
        priorityFilter,
        bookmarkedIds,
        masteredIds,
      }),
    [
      problems,
      statusFilter,
      categoryFilter,
      priorityFilter,
      provinceFilter,
      yearFilter,
      topicFilter,
      bookmarkedIds,
      masteredIds,
    ],
  )

  const groups = useMemo(() => {
    if (indexMode === 'province') return groupProblemsByProvince(filteredProblems)
    if (indexMode === 'year') return groupProblemsByYear(filteredProblems)
    return groupProblemsByTopic(filteredProblems)
  }, [indexMode, filteredProblems])

  useEffect(() => {
    const activeGroup = groups.find((g) =>
      g.problems.some((p) => p.id === selectedProblemId),
    )
    if (!activeGroup) return
    setCollapsedGroups((prev) =>
      prev[activeGroup.key] ? { ...prev, [activeGroup.key]: false } : prev,
    )
  }, [selectedProblemId, groups])

  const masteredCount = useMemo(
    () => problems.filter((p) => masteredIds.includes(p.id)).length,
    [problems, masteredIds],
  )

  function toggleGroup(key: string) {
    setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function resetAllFilters() {
    setCategoryFilter('all')
    setPriorityFilter('all')
    setProvinceFilter('all')
    setYearFilter('all')
    setTopicFilter('all')
    setStatusFilter('all')
  }

  const hasActiveFilter =
    categoryFilter !== 'all' ||
    priorityFilter !== 'all' ||
    provinceFilter !== 'all' ||
    yearFilter !== 'all' ||
    topicFilter !== 'all' ||
    statusFilter !== 'all'

  return (
    <aside className="flex w-full flex-col gap-4 border-b border-neutral-200 bg-white p-4 lg:h-full lg:w-[350px] lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r xl:w-[370px]">
      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-[length:var(--finale-sub-size)] font-bold tracking-tight text-neutral-800">
            真题题库（湖北核心优先）
          </h2>
          <span className="text-[length:var(--finale-meta-size)] font-medium text-neutral-500">
            已录 {problems.length} 题 · 已掌握 {masteredCount}
          </span>
        </div>

        {/* 一级三维度索引切换 */}
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1">
          <button
            type="button"
            onClick={() => setIndexMode('province')}
            className={`rounded-lg px-2 py-2 text-sm font-semibold transition ${
              indexMode === 'province'
                ? 'bg-white text-amber-700 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            按省份
          </button>
          <button
            type="button"
            onClick={() => setIndexMode('year')}
            className={`rounded-lg px-2 py-2 text-sm font-semibold transition ${
              indexMode === 'year'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            按年份
          </button>
          <button
            type="button"
            onClick={() => setIndexMode('topic')}
            className={`rounded-lg px-2 py-2 text-sm font-semibold transition ${
              indexMode === 'topic'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            按知识点
          </button>
        </div>

        {/* 二级快速筛选胶囊（按当前维度呈现，同时保留组合筛选能力） */}
        {indexMode === 'province' && (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setProvinceFilter('all')}
              className={`rounded-full px-3 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
                provinceFilter === 'all'
                  ? 'bg-neutral-800 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              全部省份 ({problems.length})
            </button>
            {provinceSummaries
              .filter((item) => item.count > 0)
              .map((item) => {
              const active = provinceFilter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  title={`${item.strategyLabel} · ${describeProvinceFocus(item.id).detail}`}
                  onClick={() => setProvinceFilter(item.id)}
                  className={`rounded-full px-3 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
                    active
                      ? item.isCorePriority
                        ? 'bg-amber-600 text-white'
                        : 'bg-indigo-600 text-white'
                      : item.isCorePriority
                        ? 'bg-amber-50 text-amber-800 border border-amber-300 hover:bg-amber-100'
                        : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {item.shortLabel}
                  {item.isCorePriority ? '·优先' : ''} ({item.count})
                </button>
              )
            })}
          </div>
        )}

        {indexMode === 'year' && (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setYearFilter('all')}
              className={`rounded-full px-3 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
                yearFilter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              全部年份 ({problems.length})
            </button>
            {availableYears.map((year) => {
              const active = yearFilter === year
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setYearFilter(year)}
                  className={`rounded-full px-3 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
                    active
                      ? 'bg-indigo-600 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {year} ({yearCountMap.get(year) ?? 0})
                </button>
              )
            })}
          </div>
        )}

        {indexMode === 'topic' && (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTopicFilter('all')}
              className={`rounded-full px-3 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
                topicFilter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              全部专题 ({problems.length})
            </button>
            {topicSummaries
              .filter((t) => t.count > 0)
              .map((topic) => {
                const active = topicFilter === topic.id
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setTopicFilter(topic.id)}
                    className={`rounded-full px-3 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
                      active
                        ? 'bg-indigo-600 text-white'
                        : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                    }`}
                  >
                    {topic.label} ({topic.count})
                  </button>
                )
              })}
          </div>
        )}

        {/* 题型与掌握状态组合过滤 */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`rounded-lg px-2.5 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
                categoryFilter === 'all'
                  ? 'bg-neutral-800 text-white'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              全题型 ({categoryCounts.total})
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter('free-response')}
              className={`rounded-lg px-2.5 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
                categoryFilter === 'free-response'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              大题 ({categoryCounts.freeResponse})
            </button>
            <button
              type="button"
              onClick={() => setCategoryFilter('objective-finale')}
              className={`rounded-lg px-2.5 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
                categoryFilter === 'objective-finale'
                  ? 'bg-amber-600 text-white'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              选择压轴 ({categoryCounts.objectiveFinale})
            </button>
          </div>
        </div>

        {/* 重点题目 / 非重点题目（按「省份 × 专题」选卷策略分级） */}
        <div className="flex flex-wrap gap-1.5" aria-label="重点题目分级筛选">
          <button
            type="button"
            onClick={() => setPriorityFilter('all')}
            className={`rounded-lg px-2.5 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
              priorityFilter === 'all'
                ? 'bg-neutral-800 text-white'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            全部题目 ({problems.length})
          </button>
          <button
            type="button"
            title={getProblemPriorityMeta('focus').description}
            onClick={() => setPriorityFilter('focus')}
            className={`rounded-lg px-2.5 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
              priorityFilter === 'focus'
                ? 'bg-rose-600 text-white'
                : 'border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
            }`}
          >
            重点题目 ({priorityCounts.focus})
          </button>
          <button
            type="button"
            title={getProblemPriorityMeta('normal').description}
            onClick={() => setPriorityFilter('normal')}
            className={`rounded-lg px-2.5 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
              priorityFilter === 'normal'
                ? 'bg-neutral-600 text-white'
                : 'border border-neutral-200 bg-neutral-50 text-neutral-600 hover:bg-neutral-100'
            }`}
          >
            非重点题目 ({priorityCounts.normal})
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {STATUS_FILTERS.map((sf) => (
              <button
                key={sf.id}
                type="button"
                onClick={() => setStatusFilter(sf.id)}
                className={`rounded-lg px-2.5 py-1 text-[length:var(--finale-meta-size)] font-medium transition ${
                  statusFilter === sf.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {sf.label}
              </button>
            ))}
          </div>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-[length:var(--finale-meta-size)] font-medium text-indigo-600 hover:text-indigo-800"
            >
              重置筛选
            </button>
          )}
        </div>
      </div>

      {/* 分组题目列表 */}
      <div className="space-y-3">
        {groups.length === 0 ? (
          <div className="rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-8 text-center text-sm text-neutral-500">
            当前筛选条件下暂无已录入真题
          </div>
        ) : (
          groups.map((group) => {
            const collapsed = Boolean(collapsedGroups[group.key])
            return (
              <div
                key={group.key}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50/50"
              >
                <button
                  type="button"
                  onClick={() => toggleGroup(group.key)}
                  className="flex w-full items-center justify-between gap-2 bg-neutral-100/80 px-3.5 py-2.5 text-left hover:bg-neutral-100"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-sm font-bold text-neutral-800">
                        {group.title}
                      </span>
                      {group.badgeLabel && (
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[length:var(--finale-meta-size)] font-semibold ${group.badgeClass ?? ''}`}
                        >
                          {group.badgeLabel}
                        </span>
                      )}
                    </div>
                    {group.subtitle && (
                      <div className="mt-0.5 text-[length:var(--finale-meta-size)] text-neutral-500">
                        {group.subtitle}
                      </div>
                    )}
                  </div>
                  {collapsed ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-neutral-500" />
                  ) : (
                    <ChevronUp className="h-4 w-4 shrink-0 text-neutral-500" />
                  )}
                </button>

                {!collapsed && (
                  <div className="divide-y divide-neutral-200/80 bg-white">
                    {group.problems.map((p) => {
                      const active = p.id === selectedProblemId
                      const isMastered = masteredIds.includes(p.id)
                      const isBookmarked = bookmarkedIds.includes(p.id)
                      const formatMeta = getQuestionFormatMeta(p.questionFormat)
                      const provinceMeta = getProvinceMeta(p.province)
                      const priorityMeta = getProblemPriorityMeta(
                        getProblemPriority(p.province, p.topic),
                      )

                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => onSelect(p.id)}
                          className={`block w-full px-3.5 py-3 text-left transition ${
                            active
                              ? 'bg-indigo-50/90 border-l-4 border-l-indigo-600'
                              : 'hover:bg-neutral-50 border-l-4 border-l-transparent'
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--finale-meta-size)]">
                            <span
                              className={`rounded-full border px-2 py-0.5 font-semibold ${provinceMeta.badgeClass}`}
                            >
                              {provinceMeta.shortLabel}
                            </span>
                            <span className="font-semibold text-neutral-700">
                              {p.year}·T{p.questionNumber}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 font-medium ${formatMeta.badgeClass}`}
                            >
                              {formatMeta.shortLabel}
                            </span>
                            <span
                              title={priorityMeta.description}
                              className={`rounded-full border px-2 py-0.5 font-semibold ${priorityMeta.badgeClass}`}
                            >
                              {priorityMeta.label}
                            </span>
                            {isMastered && (
                              <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-medium text-emerald-800">
                                已掌握
                              </span>
                            )}
                            {isBookmarked && (
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 font-medium text-amber-800">
                                收藏
                              </span>
                            )}
                          </div>
                          <div
                            className={`mt-1.5 text-[length:var(--finale-sub-size)] font-semibold leading-snug ${
                              active ? 'text-indigo-900' : 'text-neutral-800'
                            }`}
                          >
                            {p.title}
                          </div>
                          <div className="mt-1 text-[length:var(--finale-meta-size)] text-neutral-500">
                            {p.topicLabel} · {p.totalScore} 分
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
    </aside>
  )
}
