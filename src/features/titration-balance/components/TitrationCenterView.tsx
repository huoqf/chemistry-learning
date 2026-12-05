/**
 * src/features/titration-balance/components/TitrationCenterView.tsx
 * 滴定突跃与离子浓度排序解题工具 - 中屏 splitHw 左右分屏 UI Component
 */

import { useMemo } from 'react'
import { useAnimationViewport } from '@/hooks/useAnimationViewport'
import { CANVAS_PRESETS, CANVAS_COLORS, SCENE_COLORS, CHART_COLORS, FONT, STROKE, withAlpha } from '@/theme'
import { AnimationSvgCanvas } from '@/components/Layout'
import {
  IronSupportApparatus,
  BuretteApparatus,
  ErlenmeyerFlaskApparatus,
  PhMeterApparatus,
  getBurettePorts,
  getErlenmeyerFlaskPorts,
  solveIronStandForVessel,
} from '@/components/Chemistry'
import { TitrationCurveChart } from '@/components/Chart/TitrationCurveChart'
import { BaseChart } from '@/components/Chart/BaseChart'
import { ChartLine } from '@/components/Chart/ChartLine'
import { ChartCursor } from '@/components/Chart/ChartCursor'
import {
  TitrationControls,
  ScoringCardSection,
  GaokaoVariantQuiz,
  KatexFormula,
} from '@/components/UI'
import type { TitrationParams, TitrationChemistryResult } from '../types'
import type { ModelQuizData } from '@/data/quiz/types'
import { Eye, FileCheck, HelpCircle, Activity } from 'lucide-react'

export interface TitrationCenterViewProps {
  params: TitrationParams
  chemistry: TitrationChemistryResult
  quizData: ModelQuizData | undefined
  updateParam: (key: keyof TitrationParams, value: any) => void
  isAutoPlaying: boolean
  isDropping: boolean
  onPlayPause: () => void
  onSingleDrop: () => void
  onBulkAdd: () => void
  onReset: () => void
}

export function TitrationCenterView({
  params,
  chemistry,
  quizData,
  updateParam,
  isAutoPlaying,
  isDropping,
  onPlayPause,
  onSingleDrop,
  onBulkAdd,
  onReset,
}: TitrationCenterViewProps) {
  const { viewMode } = params

  // 1. Viewport 绑定：遵照 AGENTS.md 铁律，化学滴定与图像场景首选 CANVAS_PRESETS.splitHw (280px + 560px)
  const { containerRef, canvasSize, vp } = useAnimationViewport({
    preset: CANVAS_PRESETS.splitHw,
  })

  const isAcidTitrant = params.systemType === 'strongAcidWeakBase'
  const isWeakSystem = params.systemType !== 'strongBaseStrongAcid'

  // 滴定突跃曲线点集
  const chartPoints = useMemo(() => {
    return chemistry.curvePoints.map((pt) => ({
      x: pt.vAdd,
      y: pt.pH,
    }))
  }, [chemistry.curvePoints])

  // 微粒浓度演变图：直接使用 Hook 由「同源精确解」导出的物种曲线，游标 series 与 curve.color 严格一致
  const speciesCurves = chemistry.speciesCurves
  const cursorPoints = useMemo(() => {
    return speciesCurves.map((curve) => {
      const ion = chemistry.ionConcs.find((i) => i.name === curve.name)
      const series: 'secondary' | 'accent' | 'primary' =
        curve.color === CHART_COLORS.compareA
          ? 'secondary'
          : curve.color === CHART_COLORS.compareB || curve.color === CHART_COLORS.highlight
          ? 'accent'
          : 'primary'
      return {
        y: ion?.conc ?? 0,
        label: curve.name,
        series,
      }
    })
  }, [chemistry.ionConcs, speciesCurves])

  // 滴定控制条的快跳特征节点（高考核心离散节点，集中于底栏避免与左屏重复）
  const stepsForControls = useMemo(() => {
    const overLabel = isAcidTitrant ? '酸过量点 (1.5Veq)' : '碱过量点 (1.5Veq)'
    return [
      { title: '起点 (V=0)', volume: 0 },
      ...(isWeakSystem ? [{ title: '半中和点 (0.5Veq)', volume: chemistry.vEq * 0.5 }] : []),
      ...(isWeakSystem && Math.abs(chemistry.neutralV - chemistry.vEq) > 0.05
        ? [{ title: '中性点 (pH=7)', volume: chemistry.neutralV }]
        : []),
      { title: '计量点 (1.0Veq)', volume: chemistry.vEq },
      { title: overLabel, volume: chemistry.vEq * 1.5 },
    ]
  }, [chemistry.vEq, chemistry.neutralV, isWeakSystem, isAcidTitrant])

  // 280 × 650 装置画布标准装配坐标解算（L3 标准组件组合）
  const apparatusLayout = useMemo(() => {
    const baseY = 560
    const buretteCenterX = 148
    const buretteTopY = 86
    const buretteW = 34
    const buretteH = 250
    const buretteX = buretteCenterX - buretteW * 0.5
    const burettePorts = getBurettePorts(buretteX, buretteTopY, buretteW, buretteH)
    const stand = solveIronStandForVessel({
      vesselWallX: burettePorts.clampLeftWall.x - 4,
      clampY: burettePorts.clampLeftWall.y,
      standY: 74,
      baseY,
      clampSide: 'right',
      standWidth: 225,
      clearance: 82,
    })

    const flaskW = 110
    const flaskH = 154
    const paperTopY = 546
    const flaskX = buretteCenterX - flaskW * 0.5
    const flaskY = paperTopY - flaskH
    const flaskFillLevel = Math.min(0.68, 0.22 + (chemistry.vAdd / (chemistry.vEq * 2)) * 0.42)
    const flaskPorts = getErlenmeyerFlaskPorts(flaskX, flaskY, flaskW, flaskH, flaskFillLevel)

    const isColorlessSolution = chemistry.indicatorColor.endsWith(', 0)')
    const flaskLiquidColor = isColorlessSolution
      ? withAlpha(SCENE_COLORS.reagent.solution, 0.45)
      : chemistry.indicatorColor

    return {
      baseY,
      buretteCenterX,
      buretteTopY,
      buretteW,
      buretteH,
      buretteX,
      stand,
      flaskW,
      flaskH,
      flaskX,
      flaskY,
      paperTopY,
      flaskFillLevel,
      flaskLiquidColor,
      probeStemTopY: flaskY - 24,
      probeTarget: {
        x: flaskPorts.rightHoleX + 3,
        y: Math.min(paperTopY - 10, flaskPorts.liquidSurfaceY + 18),
      },
    }
  }, [chemistry.vAdd, chemistry.vEq, chemistry.indicatorColor])

  const shortIndicatorLabel =
    params.indicator === 'phenolphthalein'
      ? '指示剂：酚酞 (8.2–10.0)'
      : params.indicator === 'methylOrange'
      ? '指示剂：甲基橙 (3.1–4.4)'
      : '指示剂：无'

  if (viewMode === 1 && quizData && quizData.scoringSteps.length > 0) {
    return (
      <div className="w-full h-full p-4 overflow-y-auto">
        <div className="flex items-center justify-between border-b pb-2 mb-3">
          <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-emerald-600" />
            高考规范答题踩分点与三大守恒推导
          </h3>
          <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md font-medium border border-emerald-200">
            高考选择题与大题踩分规范
          </span>
        </div>
        <ScoringCardSection steps={quizData.scoringSteps} />
      </div>
    )
  }

  if (viewMode === 2 && quizData && quizData.variantQuizzes.length > 0) {
    return (
      <div className="w-full h-full p-4 overflow-y-auto">
        <div className="flex items-center justify-between border-b pb-2 mb-3">
          <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-amber-600" />
            考点变式选择题 & 详细解析
          </h3>
          <span className="text-xs text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md font-medium border border-amber-200">
            滴定突跃与粒子排序考点变式
          </span>
        </div>
        <GaokaoVariantQuiz quizzes={quizData.variantQuizzes} />
      </div>
    )
  }

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      {/* 上半区：分屏模式 (左 280px 装置区 + 右 560px 滴定曲线与图表区，零外层滚动条) */}
      <div className="flex-1 min-h-0 w-full flex flex-row overflow-hidden border-b border-slate-200">
        {/* 左侧 280px 滴定装置与测定视口区 */}
        <div className="w-[280px] h-full shrink-0 border-r border-slate-200/80 relative">
          {/* SVG 滴定装置场景 */}
          <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
            <defs>
              <pattern id="titration-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke={CANVAS_COLORS.grid} strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="280" height="650" fill="url(#titration-grid)" opacity={0.45} />

            {/* 实验台桌面基准线 */}
            <line
              x1={12}
              y1={apparatusLayout.baseY}
              x2={268}
              y2={apparatusLayout.baseY}
              stroke={CANVAS_COLORS.axis}
              strokeWidth={STROKE.objectLine}
            />

            {/* 铁架台 + 两爪滴定管夹（立杆靠左、底座承托右侧容器） */}
            <IronSupportApparatus
              x={apparatusLayout.stand.x}
              y={apparatusLayout.stand.y}
              width={apparatusLayout.stand.width}
              height={apparatusLayout.stand.height}
              hasClamp={true}
              clampSide={apparatusLayout.stand.clampSide}
              targetClampPoint={apparatusLayout.stand.targetClampPoint}
              font={canvasSize.font}
            />

            {/* 锥形瓶底白色衬垫（高锰酸钾/酸碱滴定观察终点变色习惯，完整置于铁架台底座上） */}
            <rect
              x={apparatusLayout.buretteCenterX - 60}
              y={apparatusLayout.paperTopY}
              width={120}
              height={4}
              rx={1}
              fill={SCENE_COLORS.porcelain.porcelainWhite}
              stroke={CANVAS_COLORS.axis}
              strokeWidth={STROKE.reference}
            />

            {/* 滴定管 (酸式 / 碱式，无色酸碱液柱与 0~50 mL 刻度精确联动) */}
            <BuretteApparatus
              x={apparatusLayout.buretteX}
              y={apparatusLayout.buretteTopY}
              width={apparatusLayout.buretteW}
              height={apparatusLayout.buretteH}
              variant={isAcidTitrant ? 'acid' : 'base'}
              fillLevel={Math.max(0.08, 1 - chemistry.vAdd / 50)}
              fillColor={withAlpha(SCENE_COLORS.reagent.solution, 0.65)}
              isOpen={isAutoPlaying || isDropping}
              showDrop={isAutoPlaying || isDropping}
              font={canvasSize.font}
            />

            {/* 标准锥形瓶（瓶口在尖嘴下方，液位随滴定体积升高） */}
            <ErlenmeyerFlaskApparatus
              x={apparatusLayout.flaskX}
              y={apparatusLayout.flaskY}
              width={apparatusLayout.flaskW}
              height={apparatusLayout.flaskH}
              fillLevel={apparatusLayout.flaskFillLevel}
              fillColor={apparatusLayout.flaskLiquidColor}
              label="250 mL"
              font={canvasSize.font}
            />

            {/* 数字 pH 计（仪表位于右上画布内，柔性导线连至高出瓶口的电极帽，电极垂直浸入液面下） */}
            <PhMeterApparatus
              x={190}
              y={62}
              phValue={chemistry.pH}
              probeStemTopY={apparatusLayout.probeStemTopY}
              probeTarget={apparatusLayout.probeTarget}
              font={canvasSize.font}
            />

            {/* 规范器材与条件标注（位于立柱右缘与滴定管刻度之间空白区） */}
            <text
              x={64}
              y={104}
              fontSize={canvasSize.font(FONT.annotation)}
              fill={SCENE_COLORS.labels.chemicalFormula}
              fontWeight="bold"
            >
              {isAcidTitrant ? '酸式滴定管' : '碱式滴定管'}
            </text>
            <text
              x={64}
              y={119}
              fontSize={canvasSize.font(FONT.annotation)}
              fill={SCENE_COLORS.labels.coefficient}
            >
              {isAcidTitrant ? 'HCl 标准液' : 'NaOH 标准液'}
            </text>
            <text
              x={64}
              y={134}
              fontSize={canvasSize.font(FONT.annotation)}
              fill={SCENE_COLORS.labels.stateSymbol}
            >
              {`${params.c0.toFixed(2)} mol/L`}
            </text>
            <text
              x={140}
              y={584}
              textAnchor="middle"
              fontSize={canvasSize.font(FONT.annotation)}
              fill={SCENE_COLORS.labels.coefficient}
              fontWeight="bold"
            >
              {shortIndicatorLabel}
            </text>
            <text
              x={140}
              y={602}
              textAnchor="middle"
              fontSize={canvasSize.font(FONT.annotation)}
              fill={SCENE_COLORS.labels.stateSymbol}
            >
              常温 25℃ · Kw = 1.0×10⁻¹⁴ · 瓶底垫白纸
            </text>
          </AnimationSvgCanvas>

          {/* 浮动试剂与实时数值标注卡 */}
          <div className="absolute top-2 left-2 right-2 bg-white/90 border border-slate-200 px-2.5 py-1.5 rounded-lg flex items-center justify-between text-xs font-mono backdrop-blur shadow-xs">
            <span className="font-bold text-slate-800 flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-amber-500" />
              {params.systemType === 'strongAcidWeakBase'
                ? Math.abs(params.pKa - 4.75) < 0.05
                  ? 'HCl 滴定 BOH (氨水)'
                  : `HCl 滴定 BOH (pKb=${params.pKa.toFixed(1)})`
                : params.systemType === 'strongBaseStrongAcid'
                ? 'NaOH 滴定 HCl'
                : Math.abs(params.pKa - 4.75) < 0.05
                ? 'NaOH 滴定 HA (醋酸)'
                : `NaOH 滴定 HA (pKa=${params.pKa.toFixed(1)})`}
            </span>
            <span className="text-indigo-700 font-bold">
              pH {chemistry.pH.toFixed(2)}
            </span>
          </div>
        </div>

        {/* 右侧 560px 宽图表区 (上下弹性平分或大图表展示) */}
        <div className="flex-1 h-full min-w-0 flex flex-col">
          {/* 上层：主 pH 滴定突跃曲线 */}
          <div className="flex-1 min-h-0 w-full p-2 border-b border-slate-200/60 relative flex flex-col">
            <div className="flex items-center justify-between mb-1 px-1 shrink-0">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-indigo-600" />
                pH 滴定突跃曲线 (pH - V)
              </span>
              <div className="flex items-center gap-2 text-[11px]">
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold border border-amber-200">
                  突跃带: pH {chemistry.jumpStartPH} ~ {chemistry.jumpEndPH}
                </span>
                {chemistry.isInJumpZone && (
                  <span className="px-2 py-0.5 rounded bg-rose-500 text-white font-bold animate-pulse">
                    突跃中！
                  </span>
                )}
              </div>
            </div>

            <div className="flex-1 min-h-0 relative">
              <TitrationCurveChart
                points={chartPoints}
                currentV={chemistry.vAdd}
                equivalencePointV={chemistry.vEq}
                equivalenceLabel="化学计量点"
                halfEquivalenceV={isWeakSystem ? chemistry.vEq * 0.5 : undefined}
                halfEquivalenceLabel={
                  isAcidTitrant ? '半中和点(pH≈14-pKb)' : '半中和点(pH≈pKa)'
                }
                neutralPointV={isWeakSystem ? chemistry.neutralV : undefined}
                jumpRange={[chemistry.jumpStartPH, chemistry.jumpEndPH]}
                indicator={params.indicator}
              />
            </div>
          </div>

          {/* 下层：微粒浓度演变图 (BaseChart，与右屏数值同源) */}
          <div className="flex-1 min-h-0 w-full p-2 relative flex flex-col">
            <div className="flex items-center justify-between mb-1 px-1 shrink-0">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-amber-600" />
                微粒浓度演变曲线 c - V(滴加)
              </span>
              <div className="flex items-center gap-2 text-[10px]">
                {speciesCurves.map((curve) => (
                  <span key={curve.key} className="flex items-center gap-1 text-slate-600">
                    <span
                      className="inline-block w-3 h-0.5 rounded-full"
                      style={{ backgroundColor: curve.color }}
                    />
                    <KatexFormula formula={curve.labelLatex} mode="inline" />
                  </span>
                ))}
              </div>
            </div>

            <div className="flex-1 min-h-0 relative">
              <BaseChart
                title=""
                xDomain={[0, chemistry.vEq * 2]}
                yDomain={[0, Math.max(0.01, params.c0 * 1.05)]}
                xLabel="V(滴加试剂) / mL"
                yLabel="微粒浓度 c / (mol/L)"
              >
                {speciesCurves.map((curve) => (
                  <ChartLine
                    key={curve.key}
                    points={curve.points}
                    color={curve.color}
                    strokeWidth={2}
                  />
                ))}
                <ChartCursor
                  x={chemistry.vAdd}
                  dataPoints={cursorPoints}
                  formatValue={(v) => (v >= 1e-3 ? v.toFixed(3) : v.toExponential(1))}
                />
              </BaseChart>
            </div>
          </div>
        </div>
      </div>

      {/* 下半区：化学专属滴定演练控制组件 TitrationControls (挂载于底部，零外层滚动条) */}
      <div className="shrink-0 p-2 bg-slate-50 border-t border-slate-200">
        <TitrationControls
          volume={chemistry.vAdd}
          maxVolume={chemistry.vEq * 2.0}
          equivalenceVolume={chemistry.vEq}
          reagentName={`${params.c0.toFixed(2)} mol/L ${isAcidTitrant ? 'HCl' : 'NaOH'} 滴加试剂`}
          isPlaying={isAutoPlaying}
          onPlayPause={onPlayPause}
          onSingleDrop={onSingleDrop}
          onBulkAdd={onBulkAdd}
          onReset={onReset}
          singleDropTitle="滴定管滴加 1 滴（+0.05 mL）"
          bulkAddTitle="滴定管滴加 1.0 mL"
          resetTitle="洗净锥形瓶，重置滴定"
          onVolumeChange={(vol) => {
            updateParam('vRatio', vol / chemistry.vEq)
          }}
          steps={stepsForControls}
          onJumpToStep={(vol) => {
            updateParam('vRatio', vol / chemistry.vEq)
          }}
        />
      </div>
    </div>
  )
}
