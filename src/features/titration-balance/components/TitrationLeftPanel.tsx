/**
 * src/features/titration-balance/components/TitrationLeftPanel.tsx
 * 滴定突跃与离子浓度排序解题工具 - 左屏控制台 UI Component
 */

import { useMemo } from 'react'
import { LeftPanel, LeftPanelSection, SegmentedControl, Slider, Button } from '@/components/UI'
import { DIPROTIC_ACIDS, PRECIP_HYDROXIDES } from '../hooks/useAqueousEquilibria'
import type {
  TitrationParams,
  TitrationSystemType,
  IndicatorType,
  TitrationExploreMode,
  DiproticAcidId,
  PrecipIonId,
} from '../types'
import { RotateCcw } from 'lucide-react'

export interface TitrationLeftPanelProps {
  params: TitrationParams
  updateParam: (key: keyof TitrationParams, value: any) => void
  onReset: () => void
}

export function TitrationLeftPanel({
  params,
  updateParam,
  onReset,
}: TitrationLeftPanelProps) {
  const systemOptions = useMemo(
    () => [
      { label: 'NaOH 滴定一元弱酸 HA (如 CH₃COOH)', value: 'strongBaseWeakAcid' },
      { label: 'HCl 滴定一元弱碱 BOH (如 NH₃·H₂O)', value: 'strongAcidWeakBase' },
      { label: 'NaOH 滴定强酸 HCl (强强)', value: 'strongBaseStrongAcid' },
    ],
    []
  )

  const indicatorOptions = useMemo(
    () => [
      { label: '无', value: 'none' },
      { label: '酚酞', value: 'phenolphthalein' },
      { label: '甲基橙', value: 'methylOrange' },
    ],
    []
  )

  const exploreMode = params.exploreMode ?? 'titration'
  const activeAcid = DIPROTIC_ACIDS[params.diproticAcidId ?? 'h2c2o4']
  const activeHydroxide = PRECIP_HYDROXIDES[params.precipIonId ?? 'fe3']
  const currentPh = params.aqueousPh ?? 4.27
  const currentPm = params.precipLogConc ?? 2.0

  const startPrecipPh = useMemo(
    () => Math.round((14 - (activeHydroxide.pKsp - 1) / activeHydroxide.chargeN) * 10) / 10,
    [activeHydroxide]
  )
  const completePrecipPh = useMemo(
    () => Math.round((14 - (activeHydroxide.pKsp - 5) / activeHydroxide.chargeN) * 10) / 10,
    [activeHydroxide]
  )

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
      <LeftPanelSection title="水溶液平衡专题模式" action={resetAction}>
        <SegmentedControl
          cols={1}
          options={[
            { label: '酸碱滴定突跃与三大守恒', value: 'titration' },
            { label: '二元弱酸分布系数 δ-pH 图', value: 'distribution' },
            { label: '沉淀溶解平衡 pM-pH 直线', value: 'ksp-precip' },
          ]}
          value={exploreMode}
          onChange={(v) => updateParam('exploreMode', v as TitrationExploreMode)}
        />
      </LeftPanelSection>

      {exploreMode === 'distribution' && (
        <>
          <LeftPanelSection title="二元弱酸体系">
            <SegmentedControl
              cols={3}
              options={[
                { label: 'H₂C₂O₄', value: 'h2c2o4' },
                { label: 'H₂SO₃', value: 'h2so3' },
                { label: 'H₂CO₃', value: 'h2co3' },
              ]}
              value={params.diproticAcidId ?? 'h2c2o4'}
              onChange={(v) => updateParam('diproticAcidId', v as DiproticAcidId)}
            />
          </LeftPanelSection>

          <LeftPanelSection title="pH 游标与特征交点">
            <div className="space-y-3">
              <Slider
                label="溶液 pH 值"
                value={currentPh}
                min={0}
                max={14}
                step={0.1}
                showInput={true}
                onChange={(val) => updateParam('aqueousPh', val)}
              />
              <div className="grid grid-cols-3 gap-1.5">
                <Button
                  variant={Math.abs(currentPh - activeAcid.pKa1) < 0.08 ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => updateParam('aqueousPh', activeAcid.pKa1)}
                >
                  交点1 (pKa₁)
                </Button>
                <Button
                  variant={
                    Math.abs(currentPh - (activeAcid.pKa1 + activeAcid.pKa2) / 2) < 0.08
                      ? 'primary'
                      : 'secondary'
                  }
                  size="sm"
                  onClick={() =>
                    updateParam(
                      'aqueousPh',
                      Math.round(((activeAcid.pKa1 + activeAcid.pKa2) / 2) * 100) / 100
                    )
                  }
                >
                  酸式盐峰值
                </Button>
                <Button
                  variant={Math.abs(currentPh - activeAcid.pKa2) < 0.08 ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => updateParam('aqueousPh', activeAcid.pKa2)}
                >
                  交点2 (pKa₂)
                </Button>
              </div>
            </div>
          </LeftPanelSection>

          <LeftPanelSection title="教学思考与探究提示">
            <ul className="space-y-1.5 text-[11px] text-neutral-600 leading-relaxed">
              <li>
                <strong className="text-neutral-800">实验条件：</strong>常温 25℃ 水溶液，分布系数满足 δ₀ + δ₁ + δ₂ = 1。
              </li>
              <li>
                <strong className="text-neutral-800">核心设问：</strong>为何 NaHSO₃ 显酸性而 NaHCO₃ 显碱性？
              </li>
              <li>
                <strong className="text-neutral-800">观察指引：</strong>快跳两曲线交点读出 pKa₁ / pKa₂，并在右屏核对 Ka₂ 与 Kh₂ 大小关系。
              </li>
            </ul>
          </LeftPanelSection>
        </>
      )}

      {exploreMode === 'ksp-precip' && (
        <>
          <LeftPanelSection title="难溶氢氧化物体系">
            <SegmentedControl
              cols={2}
              options={[
                { label: 'Fe(OH)₃', value: 'fe3' },
                { label: 'Al(OH)₃', value: 'al3' },
                { label: 'Cu(OH)₂', value: 'cu2' },
                { label: 'Fe(OH)₂', value: 'fe2' },
              ]}
              value={params.precipIonId ?? 'fe3'}
              onChange={(v) => updateParam('precipIonId', v as PrecipIonId)}
            />
          </LeftPanelSection>

          <LeftPanelSection title="pH 与 pM 定位">
            <div className="space-y-3">
              <Slider
                label="溶液 pH 值"
                value={currentPh}
                min={0}
                max={14}
                step={0.1}
                showInput={true}
                onChange={(val) => updateParam('aqueousPh', val)}
              />
              <Slider
                label="测试点 pM (−lg c)"
                value={currentPm}
                min={0}
                max={8}
                step={0.2}
                showInput={true}
                onChange={(val) => updateParam('precipLogConc', val)}
              />
              <div className="grid grid-cols-3 gap-1.5">
                <Button
                  variant={Math.abs(currentPh - startPrecipPh) < 0.08 && Math.abs(currentPm - 1.0) < 0.15 ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => {
                    updateParam('aqueousPh', startPrecipPh)
                    updateParam('precipLogConc', 1.0)
                  }}
                >
                  开始沉淀
                </Button>
                <Button
                  variant={Math.abs(currentPh - completePrecipPh) < 0.08 && Math.abs(currentPm - 5.0) < 0.15 ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => {
                    updateParam('aqueousPh', completePrecipPh)
                    updateParam('precipLogConc', 5.0)
                  }}
                >
                  完全沉淀
                </Button>
                {activeHydroxide.id === 'al3' ? (
                  <Button
                    variant={currentPh >= 10.5 ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => {
                      updateParam('aqueousPh', 12.0)
                      updateParam('precipLogConc', 2.0)
                    }}
                  >
                    强碱两性溶解
                  </Button>
                ) : (
                  <Button
                    variant={currentPh < startPrecipPh && Math.abs(currentPm - 2.0) < 0.15 ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => {
                      updateParam('aqueousPh', Math.max(0.5, Math.round((startPrecipPh - 1.5) * 10) / 10))
                      updateParam('precipLogConc', 2.0)
                    }}
                  >
                    不饱和澄清区
                  </Button>
                )}
              </div>
            </div>
          </LeftPanelSection>

          <LeftPanelSection title="教学思考与探究提示">
            <ul className="space-y-1.5 text-[11px] text-neutral-600 leading-relaxed">
              <li>
                <strong className="text-neutral-800">实验条件：</strong>常温 25℃，按初始浓度 0.1 mol/L（pM = 1）与完全沉淀 10⁻⁵ mol/L（pM = 5）定位。
              </li>
              <li>
                <strong className="text-neutral-800">核心设问：</strong>为何 pM−pH 直线的“下方”才是过饱和沉淀区？
              </li>
              <li>
                <strong className="text-neutral-800">观察指引：</strong>对比 +3 价与 +2 价金属直线斜率，并留意 Al(OH)₃ 强碱区的两性溶解。
              </li>
            </ul>
          </LeftPanelSection>
        </>
      )}

      {exploreMode === 'titration' && (
        <>
          <LeftPanelSection title="滴定体系与实验条件">
            <div className="space-y-3">
              <SegmentedControl
                cols={1}
                label="滴定体系"
                options={systemOptions}
                value={params.systemType}
                onChange={(v) => updateParam('systemType', v as TitrationSystemType)}
              />

              <SegmentedControl
                cols={2}
                label="初始浓度 c₀ = c(滴定剂)"
                options={[
                  { label: '0.10 mol/L', value: '0.1' },
                  { label: '0.01 mol/L', value: '0.01' },
                ]}
                value={String(params.c0)}
                onChange={(v) => updateParam('c0', Number(v))}
              />

              {params.systemType !== 'strongBaseStrongAcid' && (
                <Slider
                  label={params.systemType === 'strongAcidWeakBase' ? '弱碱电离常数 (pKb)' : '弱酸电离常数 (pKa)'}
                  value={params.pKa}
                  min={3.5}
                  max={5.5}
                  step={0.1}
                  showInput={true}
                  onChange={(val) => updateParam('pKa', val)}
                />
              )}

              <SegmentedControl
                cols={3}
                label="滴定指示剂"
                options={indicatorOptions}
                value={params.indicator}
                onChange={(v) => updateParam('indicator', v as IndicatorType)}
              />
            </div>
          </LeftPanelSection>

          <LeftPanelSection title="教学思考与探究提示">
            <ul className="space-y-1.5 text-[11px] text-neutral-600 leading-relaxed">
              <li>
                <strong className="text-neutral-800">实验条件：</strong>常温 25℃（Kw = 1.0×10⁻¹⁴），被滴定液体积 V₀ = 20.0 mL。
              </li>
              <li>
                <strong className="text-neutral-800">核心设问：</strong>
                {params.systemType === 'strongAcidWeakBase'
                  ? '为何强酸滴定弱碱的 pH=7 中性点也在计量点之前？计量点因何显酸性？'
                  : params.systemType === 'strongBaseStrongAcid'
                  ? '为何强酸强碱滴定突跃最宽（0.10 mol/L 时 pH 4.3~9.7），酚酞与甲基橙均可选用？'
                  : '为何强碱滴定弱酸的 pH=7 中性点总在计量点之前？水电离何时达极大值？'}
              </li>
              <li>
                <strong className="text-neutral-800">观察指引：</strong>使用中屏底栏“特征节点”快跳对比五大离散点，或用“+1 滴”体会突跃崖壁变化，在右屏核对三大守恒。
              </li>
            </ul>
          </LeftPanelSection>
        </>
      )}
    </LeftPanel>
  )
}
