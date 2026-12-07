import React from 'react'
import {
  Button,
  LeftPanel,
  LeftPanelSection,
  SegmentedControl,
  Slider,
} from '@/components/UI'
import { REACTION_SYSTEMS } from '../data/reactionSystems'
import type { CatalystType, ChartTabMode, NexusParams, SystemReactionId } from '../types'

export type PerturbPresetId = 'heat' | 'pressurize' | 'add-reactant' | 'catalyst' | 'inert-p'

interface ReactionPrincipleLeftPanelProps {
  params: NexusParams
  onUpdateParams: (updated: Partial<NexusParams>) => void
  onApplyPresetPerturb: (preset: PerturbPresetId) => void
  onReset: () => void
}

export const ReactionPrincipleLeftPanel: React.FC<ReactionPrincipleLeftPanelProps> = ({
  params,
  onUpdateParams,
  onApplyPresetPerturb,
  onReset,
}) => {
  const { chartTab } = params
  const system = REACTION_SYSTEMS[params.reactionId] || REACTION_SYSTEMS['no2-n2o4']
  const [sysTMin, sysTMax] = system.tempRange
  const sliderTMin = chartTab === 'spontaneity' ? 200 : sysTMin
  const sliderTMax = chartTab === 'spontaneity' ? 1200 : sysTMax

  return (
    <LeftPanel>
      {/* 1. 反应体系选择 (6 大典型体系) */}
      <LeftPanelSection title="反应体系">
        <SegmentedControl
          cols={2}
          options={[
            { label: 'NO₂ 体系', value: 'no2-n2o4' },
            { label: '合成氨', value: 'nh3-synthesis' },
            { label: '甲醇合成', value: 'methanol-synthesis' },
            { label: '焦炭还原 CO₂', value: 'c-co2-reforming' },
            { label: 'HI 合成', value: 'hi-synthesis' },
            { label: '臭氧生成 (非自发)', value: 'ozone-formation' },
          ]}
          value={params.reactionId}
          onChange={(val) => onUpdateParams({ reactionId: val as SystemReactionId })}
        />
      </LeftPanelSection>

      {/* 2. 探究图谱 (2×4 覆盖新高考全部核心三维) */}
      <LeftPanelSection title="探究图谱">
        <SegmentedControl
          cols={2}
          options={[
            { label: 'ΔG 自发判据', value: 'spontaneity' },
            { label: '活化能历程', value: 'energy-profile' },
            { label: '平衡移动双图', value: 'le-chatelier' },
            { label: '拐点与火山图', value: 'kinetics-curves' },
            { label: 'lnK 与速率常数', value: 'lnk-invt' },
            { label: '转化率 α-T-P', value: 'alpha-tp' },
            { label: '平衡标志与投料', value: 'equilibrium-flags' },
            { label: '选择性与 Kp', value: 'competition' },
          ]}
          value={params.chartTab}
          onChange={(val) => onUpdateParams({ chartTab: val as ChartTabMode })}
        />
      </LeftPanelSection>

      {/* 3. 催化历程路径 */}
      {(chartTab === 'energy-profile' ||
        chartTab === 'le-chatelier' ||
        chartTab === 'kinetics-curves' ||
        chartTab === 'lnk-invt' ||
        chartTab === 'competition') && (
        <LeftPanelSection title="催化剂路径">
          <SegmentedControl
            options={[
              { label: '无催化剂', value: 'none' },
              { label: '催化剂 A', value: 'catalyst-a' },
              { label: '催化剂 B', value: 'catalyst-b' },
            ]}
            value={params.catalyst}
            onChange={(val) => onUpdateParams({ catalyst: val as CatalystType })}
          />
          <div className="text-[11px] text-slate-500 mt-1.5 flex justify-between px-1">
            <span>基准态</span>
            <span>A: 单步机理</span>
            <span>B: 两步·决速步</span>
          </div>
        </LeftPanelSection>
      )}

      {/* 4. 控制变量参数 */}
      <LeftPanelSection title="控制变量参数">
        <div className="flex flex-col gap-3">
          <Slider
            label="体系温度 T / K"
            value={params.temperature}
            min={sliderTMin}
            max={sliderTMax}
            step={5}
            unit="K"
            onChange={(val: number) => onUpdateParams({ temperature: val })}
          />

          {(chartTab === 'le-chatelier' ||
            chartTab === 'alpha-tp' ||
            chartTab === 'kinetics-curves' ||
            chartTab === 'equilibrium-flags' ||
            chartTab === 'competition') && (
            <Slider
              label="体系总压 P / kPa"
              value={params.pressure}
              min={50}
              max={500}
              step={10}
              unit="kPa"
              onChange={(val: number) => onUpdateParams({ pressure: val })}
            />
          )}

          {chartTab === 'kinetics-curves' && (
            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
                先拐先平对比条件
              </label>
              <SegmentedControl
                options={[
                  { label: '温度对比 (T₁ vs T₂)', value: 'temp' },
                  { label: '压强对比 (P₁ vs P₂)', value: 'pressure' },
                ]}
                value={params.kineticsCompareMode}
                onChange={(val) =>
                  onUpdateParams({ kineticsCompareMode: val as 'temp' | 'pressure' })
                }
              />
            </div>
          )}

          {chartTab === 'equilibrium-flags' && (
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
                  反应器约束条件
                </label>
                <SegmentedControl
                  options={[
                    { label: '恒温恒容', value: 'constant-v' },
                    { label: '恒温恒压', value: 'constant-p' },
                  ]}
                  value={params.vesselMode}
                  onChange={(val) =>
                    onUpdateParams({ vesselMode: val as 'constant-v' | 'constant-p' })
                  }
                />
              </div>

              {system.feedConfig && (
                <Slider
                  label={`投料比 n₀(${system.feedConfig.reactantB})/n₀(${system.feedConfig.reactantA})`}
                  value={params.feedRatio}
                  min={0.5}
                  max={6.0}
                  step={0.25}
                  unit=""
                  onChange={(val: number) => onUpdateParams({ feedRatio: val })}
                />
              )}
            </div>
          )}

          {chartTab === 'le-chatelier' && (
            <div className="pt-1 border-t border-slate-200/60 flex flex-col gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
                  一键单一扰动（控制单一变量）
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  <Button variant="secondary" className="text-xs py-1 px-2" onClick={() => onApplyPresetPerturb('heat')}>
                    升温
                  </Button>
                  <Button variant="secondary" className="text-xs py-1 px-2" onClick={() => onApplyPresetPerturb('pressurize')}>
                    增压
                  </Button>
                  <Button variant="secondary" className="text-xs py-1 px-2" onClick={() => onApplyPresetPerturb('add-reactant')}>
                    加反应物
                  </Button>
                  <Button variant="secondary" className="text-xs py-1 px-2" onClick={() => onApplyPresetPerturb('catalyst')}>
                    加催化剂
                  </Button>
                  <Button variant="secondary" className="text-xs py-1 px-2 col-span-2" onClick={() => onApplyPresetPerturb('inert-p')}>
                    恒压充 He
                  </Button>
                </div>
              </div>

              <Slider
                label="气态反应物浓度阶跃突变"
                value={params.addedReactant}
                min={0}
                max={2.0}
                step={0.1}
                unit="mol/L"
                onChange={(val: number) => onUpdateParams({ addedReactant: val })}
              />

              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
                  充入惰性气体 (He)
                </label>
                <SegmentedControl
                  options={[
                    { label: '不充入', value: 'none' },
                    { label: '恒温恒容', value: 'constant-v' },
                    { label: '恒温恒压', value: 'constant-p' },
                  ]}
                  value={params.inertGasMode}
                  onChange={(val) =>
                    onUpdateParams({
                      inertGasMode: val as 'none' | 'constant-v' | 'constant-p',
                    })
                  }
                />
              </div>
            </div>
          )}

          {chartTab === 'energy-profile' && (
            <div className="text-[11px] text-slate-500 leading-relaxed rounded border border-slate-200/60 p-2 bg-slate-50/50">
              <span className="font-semibold text-slate-700">控制变量提示：</span>
              分子能量分布与活化能垒仅受温度及催化剂调控，与外界压强无关。
            </div>
          )}

          {chartTab === 'kinetics-curves' && (
            <div className="text-[11px] text-slate-500 leading-relaxed rounded border border-slate-200/60 p-2 bg-slate-50/50">
              <span className="font-semibold text-slate-700">控制变量提示：</span>
              上图对比固定条件，下方火山图游标随温度 T、压强 P 与催化剂实时联动（催化剂使拐点左移）。
            </div>
          )}

          {chartTab === 'lnk-invt' && (
            <div className="text-[11px] text-slate-500 leading-relaxed rounded border border-slate-200/60 p-2 bg-slate-50/50">
              <span className="font-semibold text-slate-700">控制变量提示：</span>
              平衡常数 K 仅由温度决定；催化剂同等增大 k(正) 与 k(逆)（下图两线斜率变缓），但 ln K 与交点温度不变。
            </div>
          )}
        </div>
      </LeftPanelSection>

      {/* 5. 结构化教学提示卡片 (遵循铁律 3C) */}
      <LeftPanelSection title="教学提示">
        <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed border border-slate-200 rounded-lg p-3 bg-slate-50/80">
          {chartTab === 'spontaneity' && (
            <>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 mr-1.5">
                  实验条件
                </span>
                【教材主线】等温等压热力学体系，考察焓变 ΔH 与熵变 ΔS 对自发方向的联合约束。
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 mr-1.5">
                  核心设问
                </span>
                为何焦炭还原 CO₂ 仅高温自发，而 3O₂ ⇌ 2O₃ 任意温度均非自发？
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 mr-1.5">
                  观察指引
                </span>
                拖动温度滑块越过临界温度 Tc，观察 ΔG(T) 直线穿越零轴的过程。
              </div>
            </>
          )}

          {chartTab === 'energy-profile' && (
            <>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 mr-1.5">
                  实验条件
                </span>
                【教材主线】基元反应有效碰撞与催化剂过渡态模型。
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 mr-1.5">
                  核心设问
                </span>
                升温与加催化剂，谁改变活化能门槛？谁改变能量分布？多步催化决速步由何决定？
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 mr-1.5">
                  观察指引
                </span>
                对比玻尔兹曼图中的灰色基准态虚线；切换催化剂 B 观察相对能垒 ΔEa1 与 ΔEa2。
              </div>
            </>
          )}

          {chartTab === 'le-chatelier' && (
            <>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 mr-1.5">
                  实验条件
                </span>
                【教材主线】在 t = 4 s 时施加条件突变扰动，拖动下方时间轴观察全过程。
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 mr-1.5">
                  核心设问
                </span>
                升温后吸热方向增大幅度为何更大？恒压充惰性气体为何等效减压？
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 mr-1.5">
                  观察指引
                </span>
                观察 v-t 图中 4 s 处阶跃特征，区分“单速率跳跃（浓度）”与“双速率跳跃（温度/压强/催化）”。
              </div>
            </>
          )}

          {chartTab === 'kinetics-curves' && (
            <>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 mr-1.5">
                  实验条件
                </span>
                【教材主线】上图对比不同 T/P 下达平衡快慢；下图对比相同时间实测转化率与平衡限度。
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 mr-1.5">
                  核心设问
                </span>
                为何“先拐”的一定温度或压强更大？火山图拐点前后分别受什么控制？
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 mr-1.5">
                  观察指引
                </span>
                切换 HI 体系并选“压强对比”，观察高压线先拐平但与低压线平台重合的特征。
              </div>
            </>
          )}

          {chartTab === 'lnk-invt' && (
            <>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 mr-1.5">
                  实验条件
                </span>
                【信息题素材】变温测平衡常数 K 及正逆速率常数 k(正)、k(逆)。
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 mr-1.5">
                  核心设问
                </span>
                横坐标向右代表升温还是降温？速率常数双线交点与斜率差各代表什么？
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 mr-1.5">
                  观察指引
                </span>
                下图中 ln k(正) 与 ln k(逆) 的纵坐标差值在任意温度下均严格等于上图 ln K。
              </div>
            </>
          )}

          {chartTab === 'alpha-tp' && (
            <>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 mr-1.5">
                  实验条件
                </span>
                【教材主线】可逆气相反应体系，考察温度 (ΔH) 与压强 (Δng) 对平衡转化率的影响。
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 mr-1.5">
                  核心设问
                </span>
                如何用“定一议二”比较两条等压线的压强大小？等体积反应有何特征？
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 mr-1.5">
                  观察指引
                </span>
                切换合成氨、焦炭还原 CO₂ 与 HI 合成，对比两条压强曲线的高低与重合规律。
              </div>
            </>
          )}

          {chartTab === 'equilibrium-flags' && (
            <>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 mr-1.5">
                  实验条件
                </span>
                【教材主线】恒容与恒压容器下的平衡状态判别及起始投料比探究。
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 mr-1.5">
                  核心设问
                </span>
                为什么全气相恒容反应密度不变，而含固体 C(s) 时密度却可作为平衡标志？
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 mr-1.5">
                  观察指引
                </span>
                拖动合成氨或甲醇的投料比滑块，观察产物体积分数在化学计量数比处达到极大值。
              </div>
            </>
          )}

          {chartTab === 'competition' && (
            <>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 mr-1.5">
                  实验条件
                </span>
                【信息题素材】平行竞争主/副路径选择性 + 【教材主线】当前体系 Kp 三段式。
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800 mr-1.5">
                  核心设问
                </span>
                为何低温及高选择性催化剂有利于主产物，而高温却让副产物比例攀升？
              </div>
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 mr-1.5">
                  观察指引
                </span>
                切换催化剂观察主产物选择性提升，并在下方核对固体不入 Kp 的三段式推导。
              </div>
            </>
          )}
        </div>
      </LeftPanelSection>

      {/* 5. 重置 */}
      <div className="pt-2 pb-1">
        <Button variant="secondary" className="w-full text-xs" onClick={onReset}>
          重置参数与时间轴
        </Button>
      </div>
    </LeftPanel>
  )
}
