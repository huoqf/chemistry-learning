import React, { useEffect, useState } from 'react'
import {
  LeftPanel,
  LeftPanelSection,
  OptionButton,
  SegmentedControl,
  ToggleSwitch,
} from '@/components/UI'
import type { DisplayMode, MoleculeCategory } from '../types'
import { VSEPR_MOLECULE_LIST, VSEPR_MOLECULE_MAP } from '../data/vseprData'

interface VseprLeftPanelProps {
  selectedMoleculeId: string
  onSelectMoleculeId: (id: string) => void
  displayMode: DisplayMode
  onChangeDisplayMode: (mode: DisplayMode) => void
  showAngleAnnotation: boolean
  onToggleAngleAnnotation: (show: boolean) => void
  showSpaceFilling: boolean
  onToggleSpaceFilling: (show: boolean) => void
}

/**
 * VSEPR 3D 几何工具左屏控制面板
 */
export const VseprLeftPanel: React.FC<VseprLeftPanelProps> = ({
  selectedMoleculeId,
  onSelectMoleculeId,
  displayMode,
  onChangeDisplayMode,
  showAngleAnnotation,
  onToggleAngleAnnotation,
  showSpaceFilling,
  onToggleSpaceFilling,
}) => {
  const currentMol = VSEPR_MOLECULE_MAP[selectedMoleculeId]
  const [activeCategory, setActiveCategory] = useState<MoleculeCategory>(
    currentMol?.category ?? 'Basic',
  )

  useEffect(() => {
    const cat = VSEPR_MOLECULE_MAP[selectedMoleculeId]?.category
    if (cat) {
      setActiveCategory(cat)
    }
  }, [selectedMoleculeId])

  const filteredMolecules = VSEPR_MOLECULE_LIST.filter((m) => m.category === activeCategory)

  const categoryOptions = [
    { label: '无机分子', value: 'Basic' },
    { label: '有机极性', value: 'Organic_Asym' },
    { label: '高频离子', value: 'Ion' },
    { label: '信息素材', value: 'Expanded' },
  ]

  const displayModeOptions = [
    { label: '分子实际构型', value: 'ball_stick' },
    { label: 'VSEPR 模型', value: 'vsepr_cloud' },
    { label: '杂化轨道', value: 'hybrid_orbital' },
    { label: '静电排斥', value: 'repulsion_demo' },
  ]

  return (
    <LeftPanel>
      {/* 1. 分类选择高考目标微粒 */}
      <LeftPanelSection title="高考高频微粒库（33 主线 + 4 信息素材）">
        <div className="space-y-2.5">
          <SegmentedControl
            options={categoryOptions}
            value={activeCategory}
            onChange={(val) => setActiveCategory(val as MoleculeCategory)}
            cols={2}
          />

          {activeCategory === 'Expanded' && (
            <div className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 leading-snug">
              【信息题素材】以下超价微粒在高考仅按 VSEPR 电子域数推断构型，课标不要求写杂化类型。
            </div>
          )}

          <div className="grid grid-cols-3 gap-1.5">
            {filteredMolecules.map((m) => (
              <OptionButton
                key={m.id}
                label={m.formula}
                selected={selectedMoleculeId === m.id}
                onClick={() => onSelectMoleculeId(m.id)}
              />
            ))}
          </div>
        </div>
      </LeftPanelSection>

      {/* 2. 3D 观察模式分段切片 */}
      <LeftPanelSection title="3D 观察模式透视">
        <SegmentedControl
          options={displayModeOptions}
          value={displayMode}
          onChange={(val) => onChangeDisplayMode(val as DisplayMode)}
          cols={2}
        />
      </LeftPanelSection>

      {/* 3. 视觉图示开关 */}
      <LeftPanelSection title="视觉辅助开关">
        <div className="space-y-3">
          <ToggleSwitch
            label="3D 键角弧线与测量标示"
            checked={showAngleAnnotation}
            onChange={onToggleAngleAnnotation}
          />
          <ToggleSwitch
            label="切换比例/空间填充模型"
            checked={showSpaceFilling}
            onChange={onToggleSpaceFilling}
          />
        </div>
      </LeftPanelSection>

      {/* 4. 核心构型与键角对比组 */}
      <LeftPanelSection title="高考高频对比组">
        <div className="text-[11px] text-slate-600 space-y-3">
          <div>
            <p className="font-semibold text-slate-700 mb-1">孤对增多 ➔ 键角递减 (109.5° &gt; 107.3° &gt; 104.5°)：</p>
            <div className="grid grid-cols-3 gap-1">
              <OptionButton label="CH₄" selected={selectedMoleculeId === 'ch4'} onClick={() => onSelectMoleculeId('ch4')} />
              <OptionButton label="NH₃" selected={selectedMoleculeId === 'nh3'} onClick={() => onSelectMoleculeId('nh3')} />
              <OptionButton label="H₂O" selected={selectedMoleculeId === 'h2o'} onClick={() => onSelectMoleculeId('h2o')} />
            </div>
            <div className="grid grid-cols-3 gap-1 mt-1">
              <OptionButton label="NH₄⁺" selected={selectedMoleculeId === 'nh4_plus'} onClick={() => onSelectMoleculeId('nh4_plus')} />
              <OptionButton label="NH₃" selected={selectedMoleculeId === 'nh3'} onClick={() => onSelectMoleculeId('nh3')} />
              <OptionButton label="NH₂⁻" selected={selectedMoleculeId === 'nh2_minus'} onClick={() => onSelectMoleculeId('nh2_minus')} />
            </div>
          </div>

          <div>
            <p className="font-semibold text-slate-700 mb-1">电负性对比 (NH₃&gt;NF₃&gt;PH₃；H₂O&gt;OF₂&gt;H₂S)：</p>
            <div className="grid grid-cols-3 gap-1">
              <OptionButton label="NH₃" selected={selectedMoleculeId === 'nh3'} onClick={() => onSelectMoleculeId('nh3')} />
              <OptionButton label="NF₃" selected={selectedMoleculeId === 'nf3'} onClick={() => onSelectMoleculeId('nf3')} />
              <OptionButton label="PH₃" selected={selectedMoleculeId === 'ph3'} onClick={() => onSelectMoleculeId('ph3')} />
            </div>
            <div className="grid grid-cols-3 gap-1 mt-1">
              <OptionButton label="H₂O" selected={selectedMoleculeId === 'h2o'} onClick={() => onSelectMoleculeId('h2o')} />
              <OptionButton label="OF₂" selected={selectedMoleculeId === 'of2'} onClick={() => onSelectMoleculeId('of2')} />
              <OptionButton label="H₂S" selected={selectedMoleculeId === 'h2s'} onClick={() => onSelectMoleculeId('h2s')} />
            </div>
          </div>

          <div>
            <p className="font-semibold text-slate-700 mb-1">硫系与硼氟谱系 (sp² 120° vs sp³ 109.5°)：</p>
            <div className="grid grid-cols-2 gap-1">
              <OptionButton label="SO₂" selected={selectedMoleculeId === 'so2'} onClick={() => onSelectMoleculeId('so2')} />
              <OptionButton label="SO₃" selected={selectedMoleculeId === 'so3'} onClick={() => onSelectMoleculeId('so3')} />
              <OptionButton label="SO₃²⁻" selected={selectedMoleculeId === 'so3_2minus'} onClick={() => onSelectMoleculeId('so3_2minus')} />
              <OptionButton label="SO₄²⁻" selected={selectedMoleculeId === 'so4_2minus'} onClick={() => onSelectMoleculeId('so4_2minus')} />
              <OptionButton label="BF₃" selected={selectedMoleculeId === 'bf3'} onClick={() => onSelectMoleculeId('bf3')} />
              <OptionButton label="BF₄⁻" selected={selectedMoleculeId === 'bf4_minus'} onClick={() => onSelectMoleculeId('bf4_minus')} />
            </div>
          </div>

          <div>
            <p className="font-semibold text-slate-700 mb-1">极性对照与有机共面/共线：</p>
            <div className="grid grid-cols-3 gap-1">
              <OptionButton label="O₃" selected={selectedMoleculeId === 'o3'} onClick={() => onSelectMoleculeId('o3')} />
              <OptionButton label="HCN" selected={selectedMoleculeId === 'hcn'} onClick={() => onSelectMoleculeId('hcn')} />
              <OptionButton label="CS₂" selected={selectedMoleculeId === 'cs2'} onClick={() => onSelectMoleculeId('cs2')} />
              <OptionButton label="CH₃Cl" selected={selectedMoleculeId === 'ch3cl'} onClick={() => onSelectMoleculeId('ch3cl')} />
              <OptionButton label="CCl₄" selected={selectedMoleculeId === 'ccl4'} onClick={() => onSelectMoleculeId('ccl4')} />
              <OptionButton label="HCHO" selected={selectedMoleculeId === 'hcho'} onClick={() => onSelectMoleculeId('hcho')} />
              <OptionButton label="COCl₂" selected={selectedMoleculeId === 'cocl2'} onClick={() => onSelectMoleculeId('cocl2')} />
              <OptionButton label="C₂H₄" selected={selectedMoleculeId === 'c2h4'} onClick={() => onSelectMoleculeId('c2h4')} />
              <OptionButton label="C₂H₂" selected={selectedMoleculeId === 'c2h2'} onClick={() => onSelectMoleculeId('c2h2')} />
            </div>
          </div>
        </div>
      </LeftPanelSection>
    </LeftPanel>
  )
}
