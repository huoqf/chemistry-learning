import React from 'react'
import {
  Button,
  KatexFormula,
  LeftPanel,
  LeftPanelSection,
  OptionButton,
  SegmentedControl,
  Slider,
  TipCard,
  ToggleSwitch,
} from '@/components/UI'
import type { HessLawParams, HessTabMode } from '../types'
import {
  HESS_PRESETS,
  BOND_PRESETS,
  THERMO_COMPARE_PRESETS,
  NEUTRALIZATION_CASES,
  ENERGY_PROFILE_PRESETS,
  HESS_TEACHING_GUIDES,
  formatDeltaH,
} from '../data/hessLawData'

interface HessLawLeftPanelProps {
  params: HessLawParams
  onUpdateParams: (updated: Partial<HessLawParams>) => void
  onReplay: () => void
  onReset: () => void
}

const COEFF_MARKS = [
  { value: -2, label: '-2' },
  { value: -1, label: '-1' },
  { value: -0.5, label: '-0.5' },
  { value: 0, label: '0' },
  { value: 0.5, label: '+0.5' },
  { value: 1, label: '+1' },
  { value: 2, label: '+2' },
]

const NEUTRALIZATION_SHORT_LABELS = [
  '稀 HCl + NaOH',
  '稀醋酸 + NaOH',
  '浓 H₂SO₄ + NaOH',
  '稀 H₂SO₄ + Ba(OH)₂',
]

export const HessLawLeftPanel: React.FC<HessLawLeftPanelProps> = ({
  params,
  onUpdateParams,
  onReplay,
  onReset,
}) => {
  const currentHessGroup = HESS_PRESETS[params.hessGroupIndex] || HESS_PRESETS[0]
  const currentBondPreset = BOND_PRESETS[params.bondMoleculeIndex] || BOND_PRESETS[0]
  const currentThermoPreset =
    THERMO_COMPARE_PRESETS[params.thermoPresetIndex] || THERMO_COMPARE_PRESETS[0]
  const currentNeutralizationCase =
    NEUTRALIZATION_CASES[params.neutralizationCaseIndex] || NEUTRALIZATION_CASES[0]
  const hasThirdEq = currentHessGroup.equations.length >= 3
  const guide = HESS_TEACHING_GUIDES[params.mode]

  return (
    <LeftPanel>
      {/* 1. 探究模块选择（2×2 清晰排布，杜绝 4 列挤压折行） */}
      <LeftPanelSection title="热化学四域">
        <SegmentedControl
          cols={2}
          options={[
            { label: '盖斯叠加', value: 'hess-overlay' },
            { label: '微观键能', value: 'bond-energy' },
            { label: '热化学规范', value: 'thermo-compare' },
            { label: '反应历程', value: 'energy-profile' },
          ]}
          value={params.mode}
          onChange={(val) => onUpdateParams({ mode: val as HessTabMode })}
        />
      </LeftPanelSection>

      {/* 2A. 盖斯定律叠加模式 */}
      {params.mode === 'hess-overlay' && (
        <>
          <LeftPanelSection title="盖斯定律考题案例" bodyClassName="space-y-2">
            <div className="grid grid-cols-1 gap-1.5" role="radiogroup" aria-label="盖斯定律考题案例">
              {HESS_PRESETS.map((group, idx) => (
                <OptionButton
                  key={group.id}
                  variant="mode"
                  label={group.title}
                  selected={params.hessGroupIndex === idx}
                  onClick={() => {
                    if (params.hessGroupIndex === idx) {
                      onReplay()
                      return
                    }
                    onUpdateParams({
                      hessGroupIndex: idx,
                      k1: group.equations[0]?.defaultK ?? 1,
                      k2: group.equations[1]?.defaultK ?? 1,
                      k3: group.equations[2]?.defaultK ?? 0,
                    })
                  }}
                />
              ))}
            </div>
            <p className="text-[11px] leading-snug text-neutral-500">
              目标：{currentHessGroup.targetFormula}（ΔH = {formatDeltaH(currentHessGroup.targetDeltaH)} kJ/mol）
            </p>
          </LeftPanelSection>

          <LeftPanelSection title="叠加系数调控" bodyClassName="flex flex-col gap-3">
            <Slider
              label="方程式 ① 叠加系数 k₁"
              value={params.k1}
              min={-2}
              max={2}
              step={0.5}
              marks={COEFF_MARKS}
              showInput
              description="正数表示正向叠加，负数表示反向变号，0 表示剔除"
              onChange={(val) => onUpdateParams({ k1: val })}
            />
            <Slider
              label="方程式 ② 叠加系数 k₂"
              value={params.k2}
              min={-2}
              max={2}
              step={0.5}
              marks={COEFF_MARKS}
              showInput
              onChange={(val) => onUpdateParams({ k2: val })}
            />
            {hasThirdEq && (
              <Slider
                label="方程式 ③ 叠加系数 k₃"
                value={params.k3}
                min={-2}
                max={2}
                step={0.5}
                marks={COEFF_MARKS}
                showInput
                onChange={(val) => onUpdateParams({ k3: val })}
              />
            )}
          </LeftPanelSection>
        </>
      )}

      {/* 2B. 微观键能模式 */}
      {params.mode === 'bond-energy' && (
        <>
          <LeftPanelSection title="微观键能案例" bodyClassName="space-y-2">
            <div className="grid grid-cols-1 gap-1.5" role="radiogroup" aria-label="微观键能案例">
              {BOND_PRESETS.map((preset, idx) => (
                <OptionButton
                  key={preset.id}
                  variant="mode"
                  label={preset.name}
                  selected={params.bondMoleculeIndex === idx}
                  onClick={() => {
                    if (params.bondMoleculeIndex === idx) {
                      onReplay()
                      return
                    }
                    onUpdateParams({ bondMoleculeIndex: idx })
                  }}
                />
              ))}
            </div>
            <p className="text-[11px] leading-snug text-neutral-500">
              {currentBondPreset.formula} | ΔH = {formatDeltaH(currentBondPreset.calculatedDeltaH, 0)} kJ/mol
            </p>
          </LeftPanelSection>

          <LeftPanelSection title="求解方向">
            <SegmentedControl
              cols={2}
              options={[
                { label: '正向求 ΔH', value: 0 },
                { label: '反求未知键能', value: 1 },
              ]}
              value={params.bondSolveMode}
              onChange={(val) => onUpdateParams({ bondSolveMode: Number(val) })}
            />
          </LeftPanelSection>
        </>
      )}

      {/* 2C. 热化学规范与 ΔH 比较模式 */}
      {params.mode === 'thermo-compare' && (
        <>
          <LeftPanelSection title="规范与比较专题" bodyClassName="space-y-2">
            <div className="grid grid-cols-1 gap-1.5" role="radiogroup" aria-label="规范与比较专题">
              {THERMO_COMPARE_PRESETS.map((preset, idx) => (
                <OptionButton
                  key={preset.id}
                  variant="mode"
                  label={preset.title}
                  selected={params.thermoPresetIndex === idx}
                  onClick={() => {
                    if (params.thermoPresetIndex === idx) {
                      onReplay()
                      return
                    }
                    onUpdateParams({ thermoPresetIndex: idx })
                  }}
                />
              ))}
            </div>
            <p className="text-[11px] leading-snug text-neutral-500">
              {currentThermoPreset.conclusion}
            </p>
          </LeftPanelSection>

          {params.thermoPresetIndex === 3 && (
            <LeftPanelSection title="量热计酸碱对比" bodyClassName="space-y-2">
              <SegmentedControl
                cols={2}
                options={NEUTRALIZATION_CASES.map((nc, idx) => ({
                  label: NEUTRALIZATION_SHORT_LABELS[idx] ?? nc.title,
                  value: idx,
                }))}
                value={params.neutralizationCaseIndex}
                onChange={(val) => onUpdateParams({ neutralizationCaseIndex: Number(val) })}
              />
              <p className="text-[11px] leading-snug text-neutral-500">
                {currentNeutralizationCase.reagents} | ΔH = {formatDeltaH(currentNeutralizationCase.deltaH)} kJ/mol
                {currentNeutralizationCase.isIndicative ? '（示意量级）' : ''}
              </p>
            </LeftPanelSection>
          )}
        </>
      )}

      {/* 2D. 反应历程与分步焓变模式 */}
      {params.mode === 'energy-profile' && (
        <LeftPanelSection title="反应历程调控" bodyClassName="flex flex-col gap-3">
          <SegmentedControl
            cols={2}
            label="反应热效应类型"
            options={ENERGY_PROFILE_PRESETS.map((ep, idx) => ({
              label: ep.title,
              value: idx,
            }))}
            value={params.energyProfileIndex}
            onChange={(val) => onUpdateParams({ energyProfileIndex: Number(val) })}
          />
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-neutral-600 select-none">加入催化剂</span>
            <ToggleSwitch
              checked={params.hasCatalyst === 1}
              onChange={(checked) => onUpdateParams({ hasCatalyst: checked ? 1 : 0 })}
              ariaLabel="加入催化剂"
            />
          </div>
          <TipCard variant="warning">
            <span className="font-semibold block mb-1">核心结论</span>
            <span>
              催化剂改变反应途径并降低活化能 <KatexFormula formula="E_a" />，使反应更快进行；分步焓变仍满足{' '}
              <KatexFormula formula="\Delta H_1 + \Delta H_2 = \Delta H_{\text{总}}" />。
            </span>
          </TipCard>
        </LeftPanelSection>
      )}

      {/* 3. 底部结构化教学提示 */}
      <LeftPanelSection title="教学思考与探究提示">
        <div className="space-y-2 text-xs text-slate-600 leading-relaxed border border-slate-200 rounded-lg p-3 bg-slate-50/80">
          <div>
            <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 mr-1.5">
              实验条件
            </span>
            <span>{guide.condition}</span>
          </div>
          <div>
            <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 mr-1.5">
              核心设问
            </span>
            <span>{guide.coreQuestion}</span>
          </div>
          <div>
            <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 mr-1.5">
              观察指引
            </span>
            <span>{guide.observationGuide}</span>
          </div>
        </div>
      </LeftPanelSection>

      {/* 4. 统一重置按钮 */}
      <div className="pt-1 pb-1">
        <Button variant="secondary" className="w-full text-xs" onClick={onReset}>
          重置参数与时间轴
        </Button>
      </div>
    </LeftPanel>
  )
}
