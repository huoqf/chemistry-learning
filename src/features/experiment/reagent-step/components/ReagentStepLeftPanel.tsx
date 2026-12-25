import { LeftPanel, LeftPanelSection, OptionButton, SegmentedControl, ToggleSwitch } from '@/components/UI'
import type {
  AlTitrationMode,
  CarbonateMode,
  FeTestOrderMode,
  PrecipConversionMode,
  ReagentSceneConfig,
  ReagentSceneId,
  RedoxMode,
} from '../types'

export interface ReagentStepLeftPanelProps {
  sceneId: ReagentSceneId
  currentScene: ReagentSceneConfig
  isAirIsolated: boolean
  alMode: AlTitrationMode
  carbonateMode?: CarbonateMode
  redoxMode?: RedoxMode
  precipMode?: PrecipConversionMode
  feTestOrderMode?: FeTestOrderMode
  activeGuidance?: {
    condition: string
    coreQuestion: string
    observation: string
  }
  handleSceneChange: (id: ReagentSceneId) => void
  handleToggleAirIsolated: () => void
  handleAlModeChange: (mode: AlTitrationMode) => void
  handleCarbonateModeChange?: (mode: CarbonateMode) => void
  handleRedoxModeChange?: (mode: RedoxMode) => void
  handlePrecipModeChange?: (mode: PrecipConversionMode) => void
  handleFeTestOrderChange?: (mode: FeTestOrderMode) => void
}

const SCENE_GROUPS: Array<{
  groupLabel: string
  items: Array<{ id: ReagentSceneId; label: string }>
}> = [
  {
    groupLabel: '滴加先后竞争',
    items: [
      { id: 'multi-cation-comp', label: '多元阳离子五段竞争 (H⁺/Fe³⁺/Al³⁺/NH₄⁺)' },
      { id: 'al-amphoteric', label: 'Al³⁺ / [Al(OH)₄]⁻ 两性互滴' },
      { id: 'carbonate-hcl', label: 'Na₂CO₃ 与稀 HCl 互滴鉴别' },
      { id: 'redox-comp', label: 'FeI₂ / FeBr₂ + 氯水竞争' },
    ],
  },
  {
    groupLabel: '沉淀转化与检验',
    items: [
      { id: 'ag-trans', label: '沉淀转化与配位溶解' },
      { id: 'fe-air-ox', label: 'Fe(OH)₂ 沉淀与空气氧化' },
      { id: 'cu-ammonia', label: 'Cu²⁺ 遇氨水先沉后络合' },
      { id: 'fe-test', label: 'Fe²⁺ 检验试剂滴加顺序' },
    ],
  },
]

/**
 * ReagentStepLeftPanel — 专题四左侧控制台
 *
 * 规范：
 * - 遵守铁律 3C：纯单行/自然折行大标题、无次级副标题、严禁装饰性图标堆砌
 * - 遵守铁律 4：完全复用系统 UI 组件 (LeftPanel, LeftPanelSection, OptionButton, SegmentedControl, ToggleSwitch)
 * - 零截断适配：针对 ThreePanel 左栏 240~280px 宽度采用单列预设列表，保证文字完整显示不溢出
 */
export function ReagentStepLeftPanel({
  sceneId,
  currentScene,
  isAirIsolated,
  alMode,
  carbonateMode = 'forward',
  redoxMode = 'fei2',
  precipMode = 'ag-cascade',
  feTestOrderMode = 'correct-order',
  activeGuidance,
  handleSceneChange,
  handleToggleAirIsolated,
  handleAlModeChange,
  handleCarbonateModeChange,
  handleRedoxModeChange,
  handlePrecipModeChange,
  handleFeTestOrderChange,
}: ReagentStepLeftPanelProps) {
  const hasModeControls = Boolean(
    currentScene.supportsAirIsolation ||
      currentScene.supportsAlMode ||
      currentScene.supportsCarbonateMode ||
      currentScene.supportsRedoxMode ||
      currentScene.supportsPrecipMode ||
      currentScene.supportsFeTestOrder
  )

  const guidance = activeGuidance ?? currentScene.guidance

  return (
    <LeftPanel>
      {/* 1. 高考核心母题场景（零截断清晰单列分组） */}
      <LeftPanelSection compact title="高考母题场景" bodyClassName="flex flex-col gap-2.5">
        {SCENE_GROUPS.map((group) => (
          <div key={group.groupLabel} className="flex flex-col gap-1.5">
            <div className="text-[11px] font-semibold text-neutral-500 px-0.5">
              {group.groupLabel}
            </div>
            <div role="radiogroup" aria-label={group.groupLabel} className="flex flex-col gap-1.5">
              {group.items.map((item) => (
                <OptionButton
                  key={item.id}
                  variant="preset"
                  selected={sceneId === item.id}
                  onClick={() => handleSceneChange(item.id)}
                  label={item.label}
                  className="py-1.5 leading-snug break-words"
                />
              ))}
            </div>
          </div>
        ))}
      </LeftPanelSection>

      {/* 2. 实验条件对比探究 */}
      {hasModeControls && (
        <LeftPanelSection compact title="实验条件对比探究" bodyClassName="flex flex-col gap-2.5">
          {currentScene.supportsAirIsolation && (
            <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border border-neutral-200 bg-white">
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-neutral-800 break-words">
                  隔绝空气防氧化操作
                </span>
                <span className="text-[10px] text-neutral-500 break-words">
                  长滴管液面下滴加 / 油封
                </span>
              </div>
              <div className="shrink-0">
                <ToggleSwitch
                  checked={isAirIsolated}
                  onChange={handleToggleAirIsolated}
                  ariaLabel="隔绝空气防氧化操作"
                />
              </div>
            </div>
          )}

          {currentScene.supportsAlMode && (
            <SegmentedControl
              label="滴加顺序与酸碱试剂"
              cols={2}
              value={alMode}
              onChange={(val) => handleAlModeChange(val as AlTitrationMode)}
              options={[
                { value: 'forward-strong', label: '正滴强碱' },
                { value: 'reverse-strong', label: '反滴强碱' },
                { value: 'forward-weak', label: '换用弱碱' },
                { value: 'aluminate-acid', label: '加酸 1:3' },
              ]}
            />
          )}

          {currentScene.supportsCarbonateMode && handleCarbonateModeChange && (
            <SegmentedControl
              label="互滴顺序对比"
              cols={2}
              value={carbonateMode}
              onChange={(val) => handleCarbonateModeChange(val as CarbonateMode)}
              options={[
                { value: 'forward', label: '酸滴碳酸钠' },
                { value: 'reverse', label: '碳酸钠滴酸' },
              ]}
            />
          )}

          {currentScene.supportsRedoxMode && handleRedoxModeChange && (
            <SegmentedControl
              label="还原性竞争体系"
              cols={2}
              value={redoxMode}
              onChange={(val) => handleRedoxModeChange(val as RedoxMode)}
              options={[
                { value: 'fei2', label: 'FeI₂ + 氯水' },
                { value: 'febr2', label: 'FeBr₂ + 氯水' },
              ]}
            />
          )}

          {currentScene.supportsPrecipMode && handlePrecipModeChange && (
            <SegmentedControl
              label="沉淀转化与配位体系"
              cols={1}
              value={precipMode}
              onChange={(val) => handlePrecipModeChange(val as PrecipConversionMode)}
              options={[
                { value: 'ag-cascade', label: 'AgCl → AgI → Ag₂S 梯级转化' },
                { value: 'boiler-scale', label: '锅炉除垢 CaSO₄ → CaCO₃' },
                { value: 'agcl-ammonia', label: 'AgCl 氨水配位溶解' },
              ]}
            />
          )}

          {currentScene.supportsFeTestOrder && handleFeTestOrderChange && (
            <SegmentedControl
              label="试剂滴加顺序对比"
              cols={1}
              value={feTestOrderMode}
              onChange={(val) => handleFeTestOrderChange(val as FeTestOrderMode)}
              options={[
                { value: 'correct-order', label: '正确顺序：先加 KSCN 后滴氯水' },
                { value: 'wrong-order', label: '错误顺序：先滴氯水后加 KSCN' },
              ]}
            />
          )}
        </LeftPanelSection>
      )}

      {/* 3. 铁律 3C 结构化实验引导与核心设问 */}
      {guidance && (
        <LeftPanelSection compact title="实验观察与核心设问">
          <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200/80 flex flex-col gap-2 text-xs leading-relaxed">
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-neutral-500">实验前提条件</div>
              <div className="text-neutral-800 font-medium break-words">{guidance.condition}</div>
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-primary-700">高考核心设问</div>
              <div className="text-neutral-800 font-medium break-words">{guidance.coreQuestion}</div>
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-accent-700">现象观察指引</div>
              <div className="text-neutral-700 break-words">{guidance.observation}</div>
            </div>
          </div>
        </LeftPanelSection>
      )}
    </LeftPanel>
  )
}
