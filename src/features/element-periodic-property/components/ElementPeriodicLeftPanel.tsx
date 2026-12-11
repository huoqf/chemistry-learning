import React from 'react'
import { LeftPanel, LeftPanelSection, SegmentedControl, Button } from '@/components/UI'
import type {
  ElementPeriodicParams,
  PeriodicExploreMode,
  RadiusGroupId,
  StateType,
  TrendMetric,
} from '../types'
import { PERIODIC_ELEMENTS } from '../data/periodicData'

interface ElementPeriodicLeftPanelProps {
  params: ElementPeriodicParams
  onUpdateParams: (updated: Partial<ElementPeriodicParams>) => void
  onReset: () => void
}

const TEACHING_GUIDES: Record<
  PeriodicExploreMode,
  { condition: string; coreQuestion: string; observationGuide: string }
> = {
  'orbital-config': {
    condition: '基态遵循构造原理、泡利原理与洪特规则；阳离子先失最外层高能级电子',
    coreQuestion: '为什么 Cr、Cu 出现 3d⁵4s¹、3d¹⁰4s¹ 特例，且 Fe³⁺ 比 Fe²⁺ 更稳定？',
    observationGuide: '对比中屏连框轨道表示图与价层排布式，切换激发态/离子态观察电子得失顺序。',
  },
  'ion-energy': {
    condition: '气态基态电中性原子失去 1 个电子所需最低能量 (I₁) 与成键吸引电子能力 (χ)',
    coreQuestion: '同周期为什么 I₁(N) > I₁(O)、I₁(As) > I₁(Se)，而电负性却是 χ(O) > χ(N)？',
    observationGuide: '切换 I₁ 与 χ 两条曲线，对比半充满/全充满锯齿反常与电负性单调递增的差异。',
  },
  'step-ion-energy': {
    condition: '气态原子依次失去第 1、2、3… 个电子所需各级电离能 (I₁, I₂, I₃…)',
    coreQuestion: '如何通过相邻两级电离能倍率突跃，判断主族元素的最外层价电子数与最高正价？',
    observationGuide: '观察中屏红色突跃倍率徽章与左侧内层边界圈，区分主族突跃与过渡元素不适用情形。',
  },
  'radius-matrix': {
    condition: '同电子层结构离子、同元素不同价态微粒、同周期主族原子半径（不含 0 族）',
    coreQuestion: '电子层数相同时，为何 Al³⁺ 半径远小于 O²⁻？同周期比较为何要排除 0 族？',
    observationGuide: '点击中屏微粒圆球同步查看左侧能层数，核对“一看层数、二看核电荷数、三看电子数”。',
  },
  'inference-nexus': {
    condition: '依据电子排布特征、结构式共价成键数及周期律推断元素身份',
    coreQuestion: '在配位阴离子结构式中，为何形成 4 条单键且带 -1 电荷的中心常为 B⁻？',
    observationGuide: '点击中屏元素推断卡片联动切换左侧原子，核对结构线索与性质递变结论。',
  },
}

type SelectorPeriodGroup = '1-2' | '3' | '4'

const PERIOD_ELEMENT_GROUPS: Record<
  SelectorPeriodGroup,
  { defaultZ: number; colsClass: string; items: number[] }
> = {
  '1-2': {
    defaultZ: 6,
    colsClass: 'grid-cols-5',
    items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  '3': {
    defaultZ: 11,
    colsClass: 'grid-cols-4',
    items: [11, 12, 13, 14, 15, 16, 17, 18],
  },
  '4': {
    defaultZ: 24,
    colsClass: 'grid-cols-6',
    items: [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
  },
}

function getPeriodGroupByZ(z: number): SelectorPeriodGroup {
  if (z <= 10) return '1-2'
  if (z <= 18) return '3'
  return '4'
}

export const ElementPeriodicLeftPanel: React.FC<ElementPeriodicLeftPanelProps> = ({
  params,
  onUpdateParams,
  onReset,
}) => {
  const currentElement = PERIODIC_ELEMENTS[params.selectedAtomicNumber] || PERIODIC_ELEMENTS[6]
  const commonIons = currentElement.commonIons ?? []
  const activeIonCharge =
    params.selectedIonCharge !== null && commonIons.some((i) => i.charge === params.selectedIonCharge)
      ? params.selectedIonCharge
      : commonIons[0]?.charge ?? null

  const activePeriodGroup = getPeriodGroupByZ(currentElement.z)
  const periodGroupMeta = PERIOD_ELEMENT_GROUPS[activePeriodGroup]

  const trendElements = Object.values(PERIODIC_ELEMENTS).filter((e) => {
    if (params.periodFilter === 4) return e.z >= 30 && e.z <= 36
    return e.period === params.periodFilter
  })

  const guide = TEACHING_GUIDES[params.exploreMode]

  const exploreModeOptions = [
    { label: '电子排布与轨道', value: 'orbital-config' },
    { label: '电离能与电负性', value: 'ion-energy' },
    { label: '逐级电离能突跃', value: 'step-ion-energy' },
    { label: '微粒半径比较', value: 'radius-matrix' },
    { label: '高考位构性推断', value: 'inference-nexus' },
  ]

  const stateTypeOptions = [
    { label: '基态', value: 'ground' },
    { label: '激发态', value: 'excited' },
    { label: '常见离子', value: 'ion' },
  ]

  const metricOptions = [
    { label: '第一电离能 I₁', value: 'ionization' },
    { label: '鲍林电负性 χ', value: 'electronegativity' },
  ]

  const periodOptions = [
    { label: '第 2 周期', value: 2 },
    { label: '第 3 周期', value: 3 },
    { label: '4周期(Zn~Kr)', value: 4 },
  ]

  const radiusGroupOptions = [
    { label: '10e⁻ 离子', value: '10e' },
    { label: '18e⁻ 离子', value: '18e' },
    { label: '同元素价态', value: 'same-elem' },
    { label: '第 3 周期原子', value: 'period-3' },
  ]

  const inferenceOptions = [
    { label: '短周期电子排布', value: 'case-short-period' },
    { label: '结构式成键数推断', value: 'case-bond-count' },
    { label: '第四周期过渡与p区', value: 'case-transition-3d' },
    { label: '周期律与对角线', value: 'case-diagonal-periodicity' },
  ]

  const showFullElementSelector =
    params.exploreMode === 'orbital-config' || params.exploreMode === 'step-ion-energy'

  return (
    <LeftPanel>
      <LeftPanelSection title="探究维度模式">
        <SegmentedControl
          cols={1}
          options={exploreModeOptions}
          value={params.exploreMode}
          onChange={(val) => onUpdateParams({ exploreMode: val as PeriodicExploreMode })}
        />
      </LeftPanelSection>

      {showFullElementSelector && (
        <LeftPanelSection
          title="选择元素 (1~36 号)"
          action={
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="上一号元素"
                disabled={currentElement.z <= 1}
                onClick={() => onUpdateParams({ selectedAtomicNumber: Math.max(1, currentElement.z - 1) })}
                className="w-6 h-6 flex items-center justify-center rounded border border-neutral-200 bg-white text-xs text-neutral-600 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="下一号元素"
                disabled={currentElement.z >= 36}
                onClick={() => onUpdateParams({ selectedAtomicNumber: Math.min(36, currentElement.z + 1) })}
                className="w-6 h-6 flex items-center justify-center rounded border border-neutral-200 bg-white text-xs text-neutral-600 hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                →
              </button>
            </div>
          }
        >
          <div className="mb-2.5 px-2.5 py-1.5 rounded-lg border border-neutral-200 bg-neutral-50 flex items-center justify-between text-xs">
            <span className="font-mono font-bold text-primary-700">
              Z = {currentElement.z} · {currentElement.symbol} ({currentElement.name})
            </span>
            <span className="text-neutral-500">
              {currentElement.group} 族 · {currentElement.block} 区
            </span>
          </div>

          <SegmentedControl
            cols={3}
            options={[
              { label: '1~2 周期', value: '1-2' },
              { label: '第 3 周期', value: '3' },
              { label: '第 4 周期', value: '4' },
            ]}
            value={activePeriodGroup}
            onChange={(val) => {
              const target = PERIOD_ELEMENT_GROUPS[val as SelectorPeriodGroup]
              if (target) {
                onUpdateParams({ selectedAtomicNumber: target.defaultZ })
              }
            }}
          />

          <div className={`grid ${periodGroupMeta.colsClass} gap-1 mt-2`}>
            {periodGroupMeta.items.map((z) => {
              const el = PERIODIC_ELEMENTS[z]
              const isSelected = currentElement.z === z
              return (
                <button
                  key={z}
                  type="button"
                  title={`${z}号 ${el.name}`}
                  onClick={() => onUpdateParams({ selectedAtomicNumber: z })}
                  className={`py-1.5 text-xs font-mono rounded-md border transition-all ${
                    isSelected
                      ? 'bg-primary-50 text-primary-700 border-primary-600 font-bold'
                      : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  {el.symbol}
                </button>
              )
            })}
          </div>

          {params.exploreMode === 'orbital-config' && (
            <div className="mt-3 flex flex-col gap-2">
              <SegmentedControl
                cols={3}
                label="电子构型状态"
                options={stateTypeOptions}
                value={params.stateType}
                onChange={(val) => onUpdateParams({ stateType: val as StateType })}
              />

              {params.stateType === 'ion' && (
                <div>
                  {commonIons.length > 1 && activeIonCharge !== null ? (
                    <SegmentedControl
                      cols={Math.min(commonIons.length, 3)}
                      label="选择常见离子"
                      options={commonIons.map((ion) => ({
                        label: ion.symbol,
                        value: ion.charge,
                      }))}
                      value={activeIonCharge}
                      onChange={(val) => onUpdateParams({ selectedIonCharge: Number(val) })}
                    />
                  ) : commonIons.length === 1 ? (
                    <div className="px-2.5 py-1.5 rounded-md border border-neutral-200 bg-neutral-50 text-xs text-neutral-600 flex items-center justify-between">
                      <span>常见离子</span>
                      <span className="font-mono font-bold text-primary-700">
                        {commonIons[0].symbol} ({commonIons[0].name})
                      </span>
                    </div>
                  ) : (
                    <div className="px-2.5 py-1.5 rounded-md border border-neutral-200 bg-neutral-50 text-xs text-neutral-500">
                      {currentElement.symbol} 在高中阶段暂无常见简单离子，当前展示基态
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </LeftPanelSection>
      )}

      {params.exploreMode === 'ion-energy' && (
        <>
          <LeftPanelSection title="周期与指标切换">
            <div className="flex flex-col gap-2">
              <SegmentedControl
                cols={2}
                options={metricOptions}
                value={params.trendMetric}
                onChange={(val) => onUpdateParams({ trendMetric: val as TrendMetric })}
              />
              <SegmentedControl
                cols={3}
                options={periodOptions}
                value={params.periodFilter}
                onChange={(val) => onUpdateParams({ periodFilter: Number(val) as 2 | 3 | 4 })}
              />
            </div>
          </LeftPanelSection>

          <LeftPanelSection title="定位当前周期元素">
            <div className="grid grid-cols-4 gap-1.5">
              {trendElements.map((el) => {
                const isSelected = currentElement.z === el.z
                return (
                  <button
                    key={el.z}
                    type="button"
                    title={`${el.z}号 ${el.name}`}
                    onClick={() => onUpdateParams({ selectedAtomicNumber: el.z })}
                    className={`py-1.5 text-xs font-mono rounded-md border transition-all ${
                      isSelected
                        ? 'bg-primary-50 text-primary-700 border-primary-600 font-bold'
                        : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    {el.symbol}
                  </button>
                )
              })}
            </div>
          </LeftPanelSection>
        </>
      )}

      {params.exploreMode === 'radius-matrix' && (
        <LeftPanelSection title="微粒半径对比维度">
          <SegmentedControl
            cols={2}
            options={radiusGroupOptions}
            value={params.isoGroupFilter}
            onChange={(val) => onUpdateParams({ isoGroupFilter: val as RadiusGroupId })}
          />
        </LeftPanelSection>
      )}

      {params.exploreMode === 'inference-nexus' && (
        <LeftPanelSection title="经典推断模型案例">
          <SegmentedControl
            cols={1}
            options={inferenceOptions}
            value={params.inferenceId}
            onChange={(val) => onUpdateParams({ inferenceId: val as string })}
          />
        </LeftPanelSection>
      )}

      <LeftPanelSection title="教学思考与探究提示">
        <div className="space-y-2 text-xs text-slate-600 leading-relaxed border border-slate-200 rounded-lg p-3 bg-slate-50/80">
          <div>
            <span className="inline-block px-1.5 py-0.2 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 mr-1.5">
              实验条件
            </span>
            {guide.condition}
          </div>
          <div>
            <span className="inline-block px-1.5 py-0.2 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 mr-1.5">
              核心设问
            </span>
            {guide.coreQuestion}
          </div>
          <div>
            <span className="inline-block px-1.5 py-0.2 rounded text-[10px] font-bold bg-amber-100 text-amber-800 mr-1.5">
              观察指引
            </span>
            {guide.observationGuide}
          </div>
        </div>
      </LeftPanelSection>

      <div className="pt-1 pb-1">
        <Button variant="secondary" className="w-full text-xs" onClick={onReset}>
          恢复默认探究
        </Button>
      </div>
    </LeftPanel>
  )
}
