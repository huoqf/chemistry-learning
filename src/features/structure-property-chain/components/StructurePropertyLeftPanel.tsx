import React from 'react'
import { LeftPanel, LeftPanelSection, SegmentedControl, Button } from '@/components/UI'
import {
  CRYSTAL_MELTING_GROUPS,
  HYDROGEN_BOND_CASES,
  COORDINATION_PRESETS,
  DELOCALIZED_PI_PRESETS,
  ACIDITY_LADDER_GROUPS,
} from '../data/structurePropertyData'
import type { PropertyChainMode, StructurePropertyParams } from '../types'

interface StructurePropertyLeftPanelProps {
  params: StructurePropertyParams
  onUpdateParams: (updated: Partial<StructurePropertyParams>) => void
  onReset: () => void
}

const TEACHING_GUIDES: Record<
  PropertyChainMode,
  { condition: string; coreQuestion: string; observationGuide: string }
> = {
  'crystal-mp': {
    condition: '同温常压下晶体熔化、沸腾或升华（相变克服微粒间作用力）',
    coreQuestion: '为何 AlCl₃ 易升华属分子晶体，而同属 VA 族的 SbH₃ 沸点高于 NH₃？',
    observationGuide: '观察中屏升温相变动画：先定晶体类型，再比共价键能、离子键强弱、氢键与范德华力。',
  },
  'hydrogen-bond': {
    condition: '含 N—H、O—H 或 F—H 键的极性分子聚集态、热分解或超分子体系',
    coreQuestion: '为何沸点 H₂O > HF，而热稳定性却恰恰相反 (HF > H₂O)？',
    observationGuide: '对比中屏分子间/分子内氢键与共价键图示，分清物理性质（氢键）与化学性质（共价键）。',
  },
  coordination: {
    condition: '水溶液中过渡金属空轨道接受配体孤电子对形成配合物',
    coreQuestion: '为何双齿配体乙二胺 [Cu(en)₂]²⁺ 的配位数为 4，且胆矾中 5 个水环境不同？',
    observationGuide: '观察中屏配体→中心离子的配位键箭头、内界括号锁定及外界离子检验响应。',
  },
  'pi-acidity': {
    condition: '共平面 sp²/sp 杂化体系未杂化 p 轨道肩并肩重叠，及诱导效应传递',
    coreQuestion: '吡咯与吡啶均含环内 N 原子，为何二者在水溶液中的碱性截然不同？',
    observationGuide: '核对大 π 键电子计数与 N 孤电子对去向，并在下方对比取代羧酸与含氧酸酸性阶梯。',
  },
}

export const StructurePropertyLeftPanel: React.FC<StructurePropertyLeftPanelProps> = ({
  params,
  onUpdateParams,
  onReset,
}) => {
  const guide = TEACHING_GUIDES[params.exploreMode]

  return (
    <LeftPanel>
      <LeftPanelSection title="构性因果维度">
        <SegmentedControl
          cols={2}
          options={[
            { label: '晶体熔沸点', value: 'crystal-mp' },
            { label: '氢键与溶解', value: 'hydrogen-bond' },
            { label: '配合物内外界', value: 'coordination' },
            { label: '大π键与酸性', value: 'pi-acidity' },
          ]}
          value={params.exploreMode}
          onChange={(val) => onUpdateParams({ exploreMode: val as PropertyChainMode })}
        />
      </LeftPanelSection>

      {params.exploreMode === 'crystal-mp' && (
        <LeftPanelSection title="晶体比较组">
          <SegmentedControl
            cols={2}
            options={CRYSTAL_MELTING_GROUPS.map((g) => ({ label: g.shortLabel, value: g.id }))}
            value={params.crystalGroupId}
            onChange={(val) => onUpdateParams({ crystalGroupId: val as string })}
          />
        </LeftPanelSection>
      )}

      {params.exploreMode === 'hydrogen-bond' && (
        <LeftPanelSection title="氢键对照情景">
          <SegmentedControl
            cols={2}
            options={HYDROGEN_BOND_CASES.map((c) => ({ label: c.shortLabel, value: c.id }))}
            value={params.hbondCaseId}
            onChange={(val) => onUpdateParams({ hbondCaseId: val as string })}
          />
        </LeftPanelSection>
      )}

      {params.exploreMode === 'coordination' && (
        <LeftPanelSection title="典型配合物">
          <SegmentedControl
            cols={2}
            options={COORDINATION_PRESETS.map((c) => ({ label: c.shortLabel, value: c.id }))}
            value={params.coordComplexId}
            onChange={(val) => onUpdateParams({ coordComplexId: val as string })}
          />
        </LeftPanelSection>
      )}

      {params.exploreMode === 'pi-acidity' && (
        <>
          <LeftPanelSection title="离域大 π 键【信息题素材】">
            <SegmentedControl
              cols={3}
              options={DELOCALIZED_PI_PRESETS.map((p) => ({ label: p.formula, value: p.id }))}
              value={params.piParticleId}
              onChange={(val) => onUpdateParams({ piParticleId: val as string })}
            />
          </LeftPanelSection>
          <LeftPanelSection title="酸性阶梯对照">
            <SegmentedControl
              cols={2}
              options={ACIDITY_LADDER_GROUPS.map((a) => ({ label: a.shortLabel, value: a.id }))}
              value={params.acidityGroupId}
              onChange={(val) => onUpdateParams({ acidityGroupId: val as string })}
            />
          </LeftPanelSection>
        </>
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
          重置默认探究
        </Button>
      </div>
    </LeftPanel>
  )
}
