/**
 * src/features/electrochemical-twin/components/ElectrochemicalTwinLeftPanel.tsx
 * 左屏控制台：标准 SegmentedControl、ToggleSwitch、Slider 驱动，零硬编码状态色与无用序号
 */

import React from 'react'
import { RotateCcw } from 'lucide-react'
import {
  LeftPanel,
  LeftPanelSection,
  SegmentedControl,
  Slider,
  ToggleSwitch,
} from '@/components/UI'
import type { ElectrochemicalParams } from '../types'

interface Props {
  params: ElectrochemicalParams
  onChange: <K extends keyof ElectrochemicalParams>(key: K, value: ElectrochemicalParams[K]) => void
  onReset: () => void
}

const OBSERVATION_GUIDANCE: Record<number, { condition: string; question: string; guide: string }> = {
  0: {
    condition: '25℃，稀溶液，外电路闭合或直流稳压电源供电',
    question: '为什么同样作还原剂，Mg-Al 在 NaOH 溶液中负极发生反转？',
    guide: '对比盐桥内 K⁺/Cl⁻ 出管口方向与电解池阴阳极电子得失顺序。',
  },
  1: {
    condition: '酸性介质（全钒液流为 H₂SO₄ 介质；铅蓄电池为稀 H₂SO₄）',
    question: '二次电池充电时，原电池的正极为何必须接直流电源正极？',
    guide: '观察放电/充电转换后 H⁺ 穿膜方向反转及两极质量变化趋势。',
  },
  2: {
    condition: '惰性阳极，直流电场驱动选择性离子交换膜定向迁移',
    question: '氯碱工业若误用阴离子交换膜，对产物纯度有何影响？',
    guide: '关注四室双极膜中 AEM 与 CEM 如何阻隔 NaCl 混杂与 OH⁻ 反迁。',
  },
  3: {
    condition: 'A 池 (1 L CuSO₄) 与 B 池 (饱和 NaCl) 串联，标况气体折算',
    question: '当 Cu²⁺ 完全耗尽后继续通电，阴极产物与复原所加试剂如何变化？',
    guide: '点击中屏“Cu²⁺ 耗尽拐点”阶段书签，观察 A 池阴极冒出 H₂ 气泡。',
  },
  4: {
    condition: '多孔惰性电极分别通入燃料气与氧气，不同离子传导介质',
    question: '同一燃料在不同电解质介质中，负极反应式与载流子流向如何改写？',
    guide: '切换四大介质，比较酸性 H⁺ 往正极与碱/熔融/固体阴离子往负极规律。',
  },
  5: {
    condition: '钢铁 (Fe-C) 置于不同酸碱性水膜或海水阴极保护回路',
    question: '牺牲阳极法与外加电流法保护钢铁的原理有何本质区别？',
    guide: '观察两法中钢铁分别作原电池正极与电解池阴极时电子的去向。',
  },
}

export const ElectrochemicalTwinLeftPanel: React.FC<Props> = ({
  params,
  onChange,
  onReset,
}) => {
  const guide = OBSERVATION_GUIDANCE[params.mode] ?? OBSERVATION_GUIDANCE[0]
  const showCurrentSlider = params.mode !== 5 || (params.corrosionSubtype ?? 0) === 1

  const resetAction = (
    <button
      type="button"
      onClick={onReset}
      title="重置参数"
      aria-label="重置参数"
      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-neutral-600 hover:text-primary-700 hover:bg-primary-50 border border-neutral-200 transition-colors cursor-pointer"
    >
      <RotateCcw className="w-3 h-3" />
      <span>重置</span>
    </button>
  )

  return (
    <LeftPanel>
      <LeftPanelSection title="探究模型" action={resetAction}>
        <SegmentedControl
          cols={2}
          options={[
            { label: '经典双池', value: 0 },
            { label: '蓄电池充放', value: 1 },
            { label: '膜法多室', value: 2 },
            { label: '串联定量', value: 3 },
            { label: '燃料电池', value: 4 },
            { label: '腐蚀防护', value: 5 },
          ]}
          value={params.mode}
          onChange={(val) => onChange('mode', Number(val))}
        />
      </LeftPanelSection>

      {params.mode === 0 && (
        <LeftPanelSection title="双池对比场景">
          <SegmentedControl
            cols={1}
            options={[
              { label: 'Zn-Cu 盐桥 vs C-Cu 电解', value: 0 },
              { label: 'Mg-Al 极性反转 vs 粗铜精炼', value: 1 },
            ]}
            value={params.classicSubtype ?? 0}
            onChange={(val) => onChange('classicSubtype', Number(val))}
          />
        </LeftPanelSection>
      )}

      {params.mode === 1 && (
        <LeftPanelSection title="二次电池体系与状态">
          <div className="space-y-2">
            <SegmentedControl
              cols={2}
              options={[
                { label: '全钒液流电池', value: 0 },
                { label: '铅蓄电池', value: 1 },
              ]}
              value={params.batteryType ?? 0}
              onChange={(val) => onChange('batteryType', Number(val))}
            />
            <SegmentedControl
              cols={2}
              options={[
                { label: '放电·原电池', value: 0 },
                { label: '充电·电解池', value: 1 },
              ]}
              value={params.batteryState}
              onChange={(val) => onChange('batteryState', Number(val))}
            />
          </div>
        </LeftPanelSection>
      )}

      {params.mode === 2 && (
        <LeftPanelSection title="离子交换膜类型">
          <SegmentedControl
            cols={1}
            options={[
              { label: '多孔隔膜', value: 0 },
              { label: '阳离子交换膜', value: 1 },
              { label: '阴离子交换膜', value: 2 },
              { label: '双极膜 (BPM 四室)', value: 3 },
            ]}
            value={params.membraneType}
            onChange={(val) => onChange('membraneType', Number(val))}
          />
        </LeftPanelSection>
      )}

      {params.mode === 4 && (
        <LeftPanelSection title="燃料与电解质介质">
          <div className="space-y-2">
            <SegmentedControl
              cols={2}
              options={[
                { label: '氢气 (H₂)', value: 0 },
                { label: '甲烷 (CH₄)', value: 1 },
              ]}
              value={params.fuelType ?? 0}
              onChange={(val) => onChange('fuelType', Number(val))}
            />
            <SegmentedControl
              cols={2}
              options={[
                { label: '酸性 (H⁺)', value: 0 },
                { label: '碱性 (OH⁻)', value: 1 },
                { label: '熔融 CO₃²⁻', value: 2 },
                { label: '固体 O²⁻', value: 3 },
              ]}
              value={params.fuelMedium ?? 0}
              onChange={(val) => onChange('fuelMedium', Number(val))}
            />
          </div>
        </LeftPanelSection>
      )}

      {params.mode === 5 && (
        <LeftPanelSection title="腐蚀与防护专题">
          <SegmentedControl
            cols={1}
            options={[
              { label: '析氢腐蚀 vs 吸氧腐蚀', value: 0 },
              { label: '牺牲阳极法 vs 外加电流法', value: 1 },
            ]}
            value={params.corrosionSubtype ?? 0}
            onChange={(val) => onChange('corrosionSubtype', Number(val))}
          />
        </LeftPanelSection>
      )}

      {(showCurrentSlider || params.mode === 3) && (
        <LeftPanelSection title="实验参数调节">
          <div className="space-y-3">
            {showCurrentSlider && (
              <Slider
                label="电流强度 I"
                min={0.5}
                max={10.0}
                step={0.5}
                unit="A"
                value={params.currentAmp}
                onChange={(val) => onChange('currentAmp', val)}
              />
            )}
            {params.mode === 3 && (
              <Slider
                label="CuSO₄ 初始浓度 c₀"
                min={0.1}
                max={1.0}
                step={0.1}
                unit="mol/L"
                value={params.electrolyteConc}
                onChange={(val) => onChange('electrolyteConc', val)}
              />
            )}
          </div>
        </LeftPanelSection>
      )}

      <LeftPanelSection title="微粒轨迹显示">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-neutral-700">外电路电子流向 (e⁻)</span>
            <ToggleSwitch
              checked={params.showElectrons === 1}
              onChange={(checked) => onChange('showElectrons', checked ? 1 : 0)}
              ariaLabel="外电路电子流向 (e⁻)"
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-neutral-700">溶液离子定向迁移</span>
            <ToggleSwitch
              checked={params.showIons === 1}
              onChange={(checked) => onChange('showIons', checked ? 1 : 0)}
              ariaLabel="溶液离子定向迁移"
            />
          </div>
          {((params.mode === 1 && (params.batteryType ?? 0) === 0) || params.mode === 2) && (
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-neutral-700">膜穿透细节高亮</span>
              <ToggleSwitch
                checked={params.showMembraneFlow === 1}
                onChange={(checked) => onChange('showMembraneFlow', checked ? 1 : 0)}
                ariaLabel="膜穿透细节高亮"
              />
            </div>
          )}
        </div>
      </LeftPanelSection>

      <LeftPanelSection title="教学思考与探究提示">
        <div className="space-y-1.5 text-[11px] text-neutral-600 leading-relaxed">
          <p><span className="font-semibold text-neutral-800">实验条件：</span>{guide.condition}</p>
          <p><span className="font-semibold text-neutral-800">核心设问：</span>{guide.question}</p>
          <p><span className="font-semibold text-neutral-800">观察指引：</span>{guide.guide}</p>
        </div>
      </LeftPanelSection>
    </LeftPanel>
  )
}
