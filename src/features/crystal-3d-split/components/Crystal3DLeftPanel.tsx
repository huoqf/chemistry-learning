import React from 'react'
import { LeftPanel, LeftPanelSection, OptionButton, SegmentedControl } from '@/components/UI'
import type { CrystalTypeId, DisplayMode, CalculationMode, ModelStyle, LengthUnit } from '../types'
import { CRYSTAL_DATA_MAP } from '../data/crystalData'

interface Crystal3DLeftPanelProps {
  selectedTypeId: CrystalTypeId
  onSelectType: (typeId: CrystalTypeId) => void
  modelStyle: ModelStyle
  onChangeModelStyle: (style: ModelStyle) => void
  displayMode: DisplayMode
  onChangeDisplayMode: (mode: DisplayMode) => void
  calculationMode: CalculationMode
  onChangeCalculationMode: (mode: CalculationMode) => void
  lengthUnit: LengthUnit
  onChangeLengthUnit: (unit: LengthUnit) => void
  highlightElement: string | null
  onSelectHighlightElement: (element: string | null) => void
}

export const Crystal3DLeftPanel: React.FC<Crystal3DLeftPanelProps> = ({
  selectedTypeId,
  onSelectType,
  modelStyle,
  onChangeModelStyle,
  displayMode,
  onChangeDisplayMode,
  calculationMode,
  onChangeCalculationMode,
  lengthUnit,
  onChangeLengthUnit,
  highlightElement,
  onSelectHighlightElement,
}) => {
  const currentCrystal = CRYSTAL_DATA_MAP[selectedTypeId]

  // 仅列出真正参与均摊统计的微粒种类（跳过装饰性卫星原子）
  const availableElements = Array.from(
    new Set(
      currentCrystal.atoms
        .filter((a) => !a.excludeFromCount)
        .map((a) => a.element),
    ),
  )

  const crystalList = Object.values(CRYSTAL_DATA_MAP)

  const modelStyleOptions = [
    { label: '晶格骨架 (点阵)', value: 'ball-stick' },
    { label: '紧密堆积 (刚球)', value: 'space-filling' },
  ]

  const displayModeOptions = [
    { label: '完整晶胞', value: 'default' },
    { label: '爆炸外扩', value: 'exploded' },
    { label: '均摊切割', value: 'cutting' },
    { label: '相切几何', value: 'geometry' },
  ]

  const calculationModeOptions = [
    { label: '字母代数推导', value: 'algebraic' },
    { label: '实测数值代入', value: 'numerical' },
  ]

  const lengthUnitOptions = [
    { label: 'pm (×10⁻³⁰)', value: 'pm' },
    { label: 'nm (×10⁻²¹)', value: 'nm' },
  ]

  return (
    <LeftPanel>
      {/* 晶胞模型选择 (12 大高考典型晶胞) */}
      <LeftPanelSection title="晶胞模型 (四大晶体与晶系)">
        <div className="grid grid-cols-2 gap-1.5">
          {crystalList.map((c) => (
            <OptionButton
              key={c.id}
              label={c.name}
              selected={c.id === selectedTypeId}
              onClick={() => onSelectType(c.id)}
              variant="preset"
            />
          ))}
        </div>
      </LeftPanelSection>

      {/* 晶胞外观风格与均摊剖面模式 */}
      <LeftPanelSection title="外观与均摊剖面">
        <div className="space-y-2">
          <div>
            <div className="text-[11px] font-semibold text-slate-500 mb-1">
              模型呈现风格 (教材对照):
            </div>
            <SegmentedControl
              options={modelStyleOptions}
              value={modelStyle}
              onChange={(val) => onChangeModelStyle(val as ModelStyle)}
            />
          </div>

          <div>
            <div className="text-[11px] font-semibold text-slate-500 mb-1">
              微粒剖面与均摊动作:
            </div>
            <SegmentedControl
              options={displayModeOptions}
              value={displayMode}
              onChange={(val) => onChangeDisplayMode(val as DisplayMode)}
              cols={2}
            />
          </div>
        </div>
      </LeftPanelSection>

      {/* 微粒透视筛选 */}
      <LeftPanelSection title="微粒透视筛选">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onSelectHighlightElement(null)}
            className={`px-2.5 py-1 text-xs rounded-lg border transition-colors ${
              highlightElement === null
                ? 'bg-slate-800 text-white border-slate-800 font-medium shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            全部微粒
          </button>
          {availableElements.map((el) => (
            <button
              key={el}
              onClick={() => onSelectHighlightElement(el)}
              className={`px-2.5 py-1 text-xs rounded-lg border transition-colors ${
                highlightElement === el
                  ? 'bg-blue-600 text-white border-blue-600 font-medium shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              仅看 {el}
            </button>
          ))}
        </div>
      </LeftPanelSection>

      {/* 高考大题推导模式与边长单位 */}
      <LeftPanelSection title="大题推导与单位换算">
        <div className="space-y-2">
          <SegmentedControl
            options={calculationModeOptions}
            value={calculationMode}
            onChange={(val) => onChangeCalculationMode(val as CalculationMode)}
          />
          <div>
            <div className="text-[11px] font-semibold text-slate-500 mb-1">
              晶胞边长单位 (1 pm = 10⁻¹⁰ cm / 1 nm = 10⁻⁷ cm):
            </div>
            <SegmentedControl
              options={lengthUnitOptions}
              value={lengthUnit}
              onChange={(val) => onChangeLengthUnit(val as LengthUnit)}
            />
          </div>
        </div>
      </LeftPanelSection>
    </LeftPanel>
  )
}
