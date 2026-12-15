import React, { useEffect, useMemo } from 'react'
import {
  LeftPanel,
  LeftPanelSection,
  Slider,
  SegmentedControl,
  Button,
  KatexText,
} from '@/components/UI'
import { RotateCcw } from 'lucide-react'
import type {
  AvogadroParams,
  ElectrolyteTrapItem,
  RedoxTrapItem,
  StateTrapItem,
  StructureTrapItem,
  TeachingPrompt,
  TrapCategory,
} from '../types'

interface AvogadroLeftPanelProps {
  params: AvogadroParams
  teachingPrompt?: TeachingPrompt
  onUpdateParams: (updated: Partial<AvogadroParams>) => void
  onReset: () => void
}

const NON_GAS_REDOX_ITEMS: ReadonlySet<RedoxTrapItem> = new Set([
  'Cu-S',
  'Fe-HNO3',
  'Na2O2-H2O',
  'NO2-N2O4-reversible',
  'MnO2-concHCl',
  'Fe-passivation',
  'electrolysis-Cu',
])

export const AvogadroLeftPanel: React.FC<AvogadroLeftPanelProps> = ({
  params,
  teachingPrompt,
  onUpdateParams,
  onReset,
}) => {
  const isCurrentNonGas = useMemo(() => {
    if (params.trapCategory === 'state-volume') {
      if (['SO3', 'CCl4', 'H2O', 'CH3OH'].includes(params.stateItem)) return true
      if (params.temperatureCondition === 'standard' && ['HF', 'neopentane'].includes(params.stateItem)) {
        return true
      }
      return false
    }
    if (params.trapCategory === 'structure-bonds') return true
    if (params.trapCategory === 'redox-electron' && NON_GAS_REDOX_ITEMS.has(params.redoxItem)) {
      return true
    }
    return false
  }, [params.trapCategory, params.stateItem, params.temperatureCondition, params.redoxItem])

  // 自动修正非气态分支或熔融/溶剂含氧模式的单位
  useEffect(() => {
    if (params.trapCategory === 'structure-bonds' && params.amountUnit === 'L') {
      onUpdateParams({ amountUnit: 'g' })
    } else if (
      params.trapCategory === 'state-volume' &&
      params.stateItem === 'O2-O3-mix' &&
      params.amountUnit !== 'g'
    ) {
      onUpdateParams({ amountUnit: 'g', amountValue: 48 })
    } else if (
      params.trapCategory === 'redox-electron' &&
      NON_GAS_REDOX_ITEMS.has(params.redoxItem) &&
      params.amountUnit === 'L'
    ) {
      onUpdateParams({ amountUnit: 'mol', amountValue: 1 })
    } else if (
      params.trapCategory === 'electrolyte-hydrolysis' &&
      params.electrolyteItem === 'NaHSO4-molten' &&
      params.amountUnit === 'L'
    ) {
      onUpdateParams({ amountUnit: 'mol', amountValue: 1 })
    } else if (
      params.trapCategory === 'electrolyte-hydrolysis' &&
      params.electrolyteItem === 'solvent-oxygen' &&
      params.amountUnit !== 'g'
    ) {
      onUpdateParams({ amountUnit: 'g', amountValue: 100 })
    }
  }, [
    params.trapCategory,
    params.stateItem,
    params.redoxItem,
    params.electrolyteItem,
    params.amountUnit,
    onUpdateParams,
  ])

  const handleLoadPreset = (presetKey: string) => {
    switch (presetKey) {
      case 'preset-p4':
        onUpdateParams({ trapCategory: 'structure-bonds', structureItem: 'P4', amountValue: 31, amountUnit: 'g' })
        break
      case 'preset-sio2':
        onUpdateParams({ trapCategory: 'structure-bonds', structureItem: 'SiO2', amountValue: 60, amountUnit: 'g' })
        break
      case 'preset-fecl3':
        onUpdateParams({ trapCategory: 'electrolyte-hydrolysis', electrolyteItem: 'FeCl3', solutionVolume: 1.0, solutionConcentration: 0.1 })
        break
      case 'preset-na2o2':
        onUpdateParams({ trapCategory: 'redox-electron', redoxItem: 'Na2O2-H2O', amountValue: 78, amountUnit: 'g' })
        break
    }
  }

  return (
    <LeftPanel>
      {/* 1. 高考陷阱维度选择 */}
      <LeftPanelSection title="高考陷阱维度">
        <SegmentedControl
          cols={2}
          value={params.trapCategory}
          onChange={(val) => onUpdateParams({ trapCategory: val as TrapCategory })}
          options={[
            { label: '标况状态', value: 'state-volume' },
            { label: '结构键数', value: 'structure-bonds' },
            { label: '弱电水解', value: 'electrolyte-hydrolysis' },
            { label: '氧化还原', value: 'redox-electron' },
            { label: '五步秒杀', value: '5-step-matrix' },
          ]}
        />
      </LeftPanelSection>

      {/* 2. 题设典型物料与环境 */}
      {params.trapCategory === 'state-volume' && (
        <LeftPanelSection title="物料状态与环境">
          <div className="text-[11px] text-slate-500 mb-1.5 font-medium">典型易错物料：</div>
          <SegmentedControl
            cols={2}
            value={params.stateItem}
            onChange={(val) => onUpdateParams({ stateItem: val as StateTrapItem })}
            options={[
              { label: 'SO₃', value: 'SO3' },
              { label: 'HF', value: 'HF' },
              { label: 'CCl₄', value: 'CCl4' },
              { label: 'H₂O', value: 'H2O' },
              { label: 'CH₃OH', value: 'CH3OH' },
              { label: '新戊烷', value: 'neopentane' },
              { label: 'Cl₂', value: 'Cl2' },
              { label: 'O₂', value: 'O2' },
              { label: 'He 稀有气体', value: 'He' },
              { label: 'O₂/O₃ 混合', value: 'O2-O3-mix' },
              { label: 'CO/N₂ 混合', value: 'CO-N2-mix' },
            ]}
          />

          <div className="mt-3">
            <div className="text-[11px] text-slate-500 mb-1.5 font-medium">温度与压强环境：</div>
            <SegmentedControl
              cols={2}
              value={params.temperatureCondition}
              onChange={(val) => onUpdateParams({ temperatureCondition: val as 'standard' | 'ambient' })}
              options={[
                { label: '标况 0℃', value: 'standard' },
                { label: '常温 25℃', value: 'ambient' },
              ]}
            />
          </div>

          <div className="mt-3 w-full overflow-hidden">
            <Slider
              label="题设用量数值"
              value={params.amountValue}
              onChange={(val: number) => onUpdateParams({ amountValue: val })}
              min={params.amountUnit === 'L' && isCurrentNonGas ? 0.1 : 1}
              max={params.amountUnit === 'L' && isCurrentNonGas ? 50 : 100}
              step={params.amountUnit === 'L' && isCurrentNonGas ? 0.1 : 1}
              unit={params.amountUnit}
            />
          </div>

          <div className="mt-2 w-full overflow-hidden">
            <div className="text-[11px] text-slate-500 mb-1.5 font-medium">
              题给物理量单位{' '}
              {params.stateItem === 'O2-O3-mix' ? (
                <span className="text-sky-600 font-bold">[最简式法仅按质量 g 守恒]</span>
              ) : (
                isCurrentNonGas && <span className="text-rose-500 font-bold">[非气禁用 L]</span>
              )}
              ：
            </div>
            {params.stateItem === 'O2-O3-mix' ? (
              <SegmentedControl
                cols={1}
                value="g"
                onChange={() => onUpdateParams({ amountUnit: 'g' })}
                options={[{ label: '克 (g) · 定质量守恒', value: 'g' }]}
              />
            ) : (
              <SegmentedControl
                cols={3}
                value={params.amountUnit}
                onChange={(val) => onUpdateParams({ amountUnit: val as AvogadroParams['amountUnit'] })}
                options={[
                  { label: '升 (L)', value: 'L' },
                  { label: '克 (g)', value: 'g' },
                  { label: '摩尔 (mol)', value: 'mol' },
                ]}
              />
            )}
          </div>
        </LeftPanelSection>
      )}

      {params.trapCategory === 'structure-bonds' && (
        <LeftPanelSection title="微观结构与化学键">
          <div className="text-[11px] text-slate-500 mb-1.5 font-medium">结构化学典型物料：</div>
          <SegmentedControl
            cols={2}
            value={params.structureItem}
            onChange={(val) => onUpdateParams({ structureItem: val as StructureTrapItem })}
            options={[
              { label: 'SiO₂', value: 'SiO2' },
              { label: '金刚石', value: 'diamond' },
              { label: '石墨', value: 'graphite' },
              { label: 'P₄ 白磷', value: 'P4' },
              { label: 'S₈ 硫', value: 'S8' },
              { label: '冰氢键', value: 'ice' },
              { label: 'D₂O 重水', value: 'D2O' },
              { label: 'T₂O 氚水', value: 'T2O' },
              { label: 'Na₂O₂', value: 'Na2O2' },
              { label: 'NH₄Cl', value: 'NH4Cl' },
              { label: '苯环', value: 'benzene' },
              { label: '乙烯', value: 'ethylene' },
              { label: '[Cu(NH₃)₄]²⁺', value: 'Cu-NH3-4' },
              { label: '-OH 羟基', value: 'OH-radical' },
            ]}
          />

          <div className="mt-3 w-full overflow-hidden">
            <Slider
              label="晶体/微粒用量"
              value={params.amountValue}
              onChange={(val: number) => onUpdateParams({ amountValue: val })}
              min={1}
              max={100}
              step={1}
              unit={params.amountUnit === 'L' ? 'g' : params.amountUnit}
            />
          </div>

          <div className="mt-2 w-full overflow-hidden">
            <div className="text-[11px] text-slate-500 mb-1.5 font-medium">题给物理量单位：</div>
            <SegmentedControl
              cols={2}
              value={params.amountUnit === 'L' ? 'g' : params.amountUnit}
              onChange={(val) => onUpdateParams({ amountUnit: val as AvogadroParams['amountUnit'] })}
              options={[
                { label: '克 (g)', value: 'g' },
                { label: '摩尔 (mol)', value: 'mol' },
              ]}
            />
          </div>
        </LeftPanelSection>
      )}

      {params.trapCategory === 'electrolyte-hydrolysis' && (
        <LeftPanelSection title="电解质、胶体与溶液">
          <div className="text-[11px] text-slate-500 mb-1.5 font-medium">分散系与离解情境：</div>
          <SegmentedControl
            cols={2}
            value={params.electrolyteItem}
            onChange={(val) => onUpdateParams({ electrolyteItem: val as ElectrolyteTrapItem })}
            options={[
              { label: 'CH₃COOH 电离', value: 'CH3COOH' },
              { label: 'Fe(OH)₃ 胶体', value: 'FeCl3' },
              { label: 'NaHSO₄ 熔融', value: 'NaHSO4-molten' },
              { label: 'Na₂CO₃ 水解', value: 'Na2CO3' },
              { label: 'NH₄Cl 水解', value: 'NH4Cl' },
              { label: '纯水电离', value: 'pureH2O' },
              { label: '缺体积 V', value: 'missing-volume' },
              { label: '乙醇水含氧', value: 'solvent-oxygen' },
            ]}
          />

          {params.electrolyteItem === 'NaHSO4-molten' ? (
            <>
              <div className="mt-3 w-full overflow-hidden">
                <Slider
                  label="熔融 NaHSO₄ 用量"
                  value={params.amountValue}
                  onChange={(val: number) => onUpdateParams({ amountValue: val })}
                  min={1}
                  max={240}
                  step={1}
                  unit={params.amountUnit === 'L' ? 'mol' : params.amountUnit}
                />
              </div>
              <div className="mt-2 w-full overflow-hidden">
                <SegmentedControl
                  cols={2}
                  value={params.amountUnit === 'L' ? 'mol' : params.amountUnit}
                  onChange={(val) => onUpdateParams({ amountUnit: val as AvogadroParams['amountUnit'] })}
                  options={[
                    { label: '摩尔 (mol)', value: 'mol' },
                    { label: '克 (g)', value: 'g' },
                  ]}
                />
              </div>
            </>
          ) : params.electrolyteItem === 'solvent-oxygen' ? (
            <div className="mt-3 w-full overflow-hidden">
              <Slider
                label="46% 乙醇水溶液质量"
                value={params.amountValue}
                onChange={(val: number) => onUpdateParams({ amountValue: val, amountUnit: 'g' })}
                min={10}
                max={200}
                step={10}
                unit="g"
              />
            </div>
          ) : (
            <>
              {params.electrolyteItem !== 'missing-volume' ? (
                <div className="mt-3 w-full overflow-hidden">
                  <Slider
                    label="水溶液体积 V (L)"
                    value={params.solutionVolume}
                    onChange={(val: number) => onUpdateParams({ solutionVolume: val })}
                    min={0.1}
                    max={5}
                    step={0.1}
                    unit="L"
                  />
                </div>
              ) : (
                <div className="mt-3 text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded px-2.5 py-1.5 font-medium">
                  当前情境未给定溶液体积 V，无法求算微粒数目
                </div>
              )}

              {params.electrolyteItem !== 'pureH2O' && (
                <div className="mt-2 w-full overflow-hidden">
                  <Slider
                    label="水溶液浓度 c (mol/L)"
                    value={params.solutionConcentration}
                    onChange={(val: number) => onUpdateParams({ solutionConcentration: val })}
                    min={0.01}
                    max={2}
                    step={0.01}
                    unit="mol/L"
                  />
                </div>
              )}
            </>
          )}
        </LeftPanelSection>
      )}

      {params.trapCategory === 'redox-electron' && (
        <LeftPanelSection title="氧化还原与反应限度">
          <div className="text-[11px] text-slate-500 mb-1.5 font-medium">典型反应类型：</div>
          <SegmentedControl
            cols={2}
            value={params.redoxItem}
            onChange={(val) => onUpdateParams({ redoxItem: val as RedoxTrapItem })}
            options={[
              { label: 'Cl₂ + NaOH', value: 'Cl2-NaOH' },
              { label: 'Cl₂ 溶于水', value: 'Cl2-H2O' },
              { label: 'Na₂O₂ + H₂O', value: 'Na2O2-H2O' },
              { label: 'Cu + S', value: 'Cu-S' },
              { label: 'NO₂ 二聚', value: 'NO2-N2O4-reversible' },
              { label: 'NO₂ + H₂O', value: 'NO2-H2O' },
              { label: 'Fe + 稀 HNO₃', value: 'Fe-HNO3' },
              { label: '2SO₂ + O₂', value: 'SO2-O2-reversible' },
              { label: 'MnO₂ + 浓 HCl', value: 'MnO2-concHCl' },
              { label: 'Fe 冷浓酸钝化', value: 'Fe-passivation' },
              { label: 'CH₄ + Cl₂ 取代', value: 'CH4-Cl2-sub' },
              { label: '粗铜电解精炼', value: 'electrolysis-Cu' },
            ]}
          />

          <div className="mt-3 w-full overflow-hidden">
            <Slider
              label="题设投料量"
              value={params.amountValue}
              onChange={(val: number) => onUpdateParams({ amountValue: val })}
              min={1}
              max={100}
              step={1}
              unit={NON_GAS_REDOX_ITEMS.has(params.redoxItem) && params.amountUnit === 'L' ? 'mol' : params.amountUnit}
            />
          </div>
          <div className="mt-2 w-full overflow-hidden">
            <SegmentedControl
              cols={NON_GAS_REDOX_ITEMS.has(params.redoxItem) ? 2 : 3}
              value={
                NON_GAS_REDOX_ITEMS.has(params.redoxItem) && params.amountUnit === 'L'
                  ? 'mol'
                  : params.amountUnit
              }
              onChange={(val) => onUpdateParams({ amountUnit: val as AvogadroParams['amountUnit'] })}
              options={
                NON_GAS_REDOX_ITEMS.has(params.redoxItem)
                  ? [
                      { label: '克 (g)', value: 'g' },
                      { label: '摩尔 (mol)', value: 'mol' },
                    ]
                  : [
                      { label: '升 (L)', value: 'L' },
                      { label: '摩尔 (mol)', value: 'mol' },
                      { label: '克 (g)', value: 'g' },
                    ]
              }
            />
          </div>
        </LeftPanelSection>
      )}

      {params.trapCategory === '5-step-matrix' && (
        <LeftPanelSection title="五步解题秒杀矩阵">
          <div className="text-xs text-slate-600 mb-3 bg-slate-50 p-2.5 rounded-lg border border-slate-200 leading-relaxed">
            按照「审环境 ➔ 审状态 ➔ 审结构 ➔ 审限度 ➔ 审电子」思维链逐级排查考题陷阱。
          </div>
          <SegmentedControl
            cols={2}
            value={params.matrixStepIndex}
            onChange={(val) => onUpdateParams({ matrixStepIndex: Number(val) })}
            options={[
              { label: '审环境条件', value: 0 },
              { label: '审聚集状态', value: 1 },
              { label: '审结构键数', value: 2 },
              { label: '审反应限度', value: 3 },
              { label: '审电子转移', value: 4 },
            ]}
          />
        </LeftPanelSection>
      )}

      {/* 3. 高频考点一键预设直达 */}
      <LeftPanelSection title="高频考点一键直达">
        <div className="grid grid-cols-2 gap-1.5">
          <Button
            variant="ghost"
            onClick={() => handleLoadPreset('preset-sio2')}
            className="text-xs justify-center px-2 py-1.5 h-auto text-slate-700 hover:bg-slate-100 border border-slate-200"
          >
            SiO₂ 晶体键数
          </Button>
          <Button
            variant="ghost"
            onClick={() => handleLoadPreset('preset-p4')}
            className="text-xs justify-center px-2 py-1.5 h-auto text-slate-700 hover:bg-slate-100 border border-slate-200"
          >
            P₄ 正四面体
          </Button>
          <Button
            variant="ghost"
            onClick={() => handleLoadPreset('preset-fecl3')}
            className="text-xs justify-center px-2 py-1.5 h-auto text-slate-700 hover:bg-slate-100 border border-slate-200"
          >
            Fe(OH)₃ 胶体
          </Button>
          <Button
            variant="ghost"
            onClick={() => handleLoadPreset('preset-na2o2')}
            className="text-xs justify-center px-2 py-1.5 h-auto text-slate-700 hover:bg-slate-100 border border-slate-200"
          >
            Na₂O₂ 歧化
          </Button>
        </div>
      </LeftPanelSection>

      {/* 4. 教学思考与探究提示（按需呈现） */}
      {teachingPrompt && (
        <LeftPanelSection title="教学思考与探究提示">
          <div className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
            <div><span className="font-semibold text-slate-800">反应/环境条件：</span><KatexText text={teachingPrompt.condition} /></div>
            <div><span className="font-semibold text-slate-800">核心设问：</span><KatexText text={teachingPrompt.question} /></div>
            <div><span className="font-semibold text-slate-800">观察指引：</span><KatexText text={teachingPrompt.observation} /></div>
          </div>
        </LeftPanelSection>
      )}

      {/* 5. 操作与重置 */}
      <LeftPanelSection title="操作">
        <Button
          variant="secondary"
          onClick={onReset}
          className="w-full flex items-center justify-center gap-1.5 text-xs py-2"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          重置控制台
        </Button>
      </LeftPanelSection>
    </LeftPanel>
  )
}
