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
    condition: '同温常压下晶体熔化或汽化过程（相变克服微粒间作用力）',
    coreQuestion: '为什么同属 VA 族氢化物，NH₃ 沸点低于 SbH₃ 却高于 AsH₃ 与 PH₃？',
    observationGuide: '观察中屏熔沸点阶梯：先定晶体类型，再比共价键能/晶格能/氢键与范德华力。',
  },
  'hydrogen-bond': {
    condition: '含 N—H、O—H 或 F—H 键的极性分子聚集态或水溶液',
    coreQuestion: '同样都有氢键，为何邻羟基苯甲醛熔点远低于对羟基苯甲醛？',
    observationGuide: '对比中屏分子内六元环氢键与分子间网络氢键，体会氢键位置对聚集力的截然相反影响。',
  },
  coordination: {
    condition: '水溶液中过渡金属空轨道接受配体孤电子对形成配合物',
    coreQuestion: '向同浓度的 [Co(NH₃)₅Cl]Cl₂ 与 [Co(NH₃)₄Cl₂]Cl 滴加 AgNO₃ 为何沉淀量不同？',
    observationGuide: '观察中屏内界括号 [ ] 内的配位锁定作用与外界离子的自由电离区别。',
  },
  'pi-acidity': {
    condition: '共平面 sp² 杂化体系未杂化 p 轨道肩并肩重叠，及诱导效应传递',
    coreQuestion: '吡咯中 N 原子孤电子对参与大 π 键后，对其碱性与电子云分布有何影响？',
    observationGuide: '核对总价电子减去 σ 键与定域孤对的算式，并在下方对比卤代乙酸 pKa 阶梯。',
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
            cols={1}
            options={CRYSTAL_MELTING_GROUPS.map((g) => ({ label: g.shortLabel, value: g.id }))}
            value={params.crystalGroupId}
            onChange={(val) => onUpdateParams({ crystalGroupId: val as string })}
          />
        </LeftPanelSection>
      )}

      {params.exploreMode === 'hydrogen-bond' && (
        <LeftPanelSection title="氢键对照情景">
          <SegmentedControl
            cols={1}
            options={HYDROGEN_BOND_CASES.map((c) => ({ label: c.shortLabel, value: c.id }))}
            value={params.hbondCaseId}
            onChange={(val) => onUpdateParams({ hbondCaseId: val as string })}
          />
        </LeftPanelSection>
      )}

      {params.exploreMode === 'coordination' && (
        <LeftPanelSection title="典型配合物">
          <SegmentedControl
            cols={1}
            options={COORDINATION_PRESETS.map((c) => ({ label: c.shortLabel, value: c.id }))}
            value={params.coordComplexId}
            onChange={(val) => onUpdateParams({ coordComplexId: val as string })}
          />
        </LeftPanelSection>
      )}

      {params.exploreMode === 'pi-acidity' && (
        <>
          <LeftPanelSection title="离域大 π 键微粒">
            <SegmentedControl
              cols={3}
              options={DELOCALIZED_PI_PRESETS.map((p) => ({ label: p.formula, value: p.id }))}
              value={params.piParticleId}
              onChange={(val) => onUpdateParams({ piParticleId: val as string })}
            />
          </LeftPanelSection>
          <LeftPanelSection title="酸性阶梯对照">
            <SegmentedControl
              cols={1}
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
