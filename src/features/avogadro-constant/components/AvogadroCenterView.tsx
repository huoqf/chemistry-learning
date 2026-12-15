import React, { useMemo } from 'react'
import { AnimationSvgCanvas } from '@/components/Layout'
import { useAnimationViewport } from '@/hooks/useAnimationViewport'
import { useSceneScale } from '@/hooks/useSceneScale'
import { CANVAS_PRESETS, CHART_COLORS } from '@/theme'
import { BaseChart } from '@/components/Chart/BaseChart'
import { ChartLine } from '@/components/Chart/ChartLine'
import { ChartCursor } from '@/components/Chart/ChartCursor'
import { KatexText } from '@/components/UI'
import { AvogadroScene } from './AvogadroScene'
import type { AvogadroParams, AvogadroResult } from '../types'

interface AvogadroCenterViewProps {
  params: AvogadroParams
  chemistry: AvogadroResult
  animTime: number
  currentStageIndex: number
  currentStageLabel: string
}

const MATRIX_DECISION_CARDS = [
  {
    step: '审环境条件',
    check: '是否为标况 (0℃, 101 kPa)？溶液是否给出体积 V？是否忽略溶剂水？',
    examples: '常温 22.4 L 气体 (< 1 mol)、pH=1 缺体积、100 g 46% 乙醇水溶液含 O',
    rule: '先看温度压强与体积 V 是否齐全，缺条件直接排除',
  },
  {
    step: '审聚集状态',
    check: '标况下该物质是否为气态？是否属于单原子稀有气体或最简式/等摩尔质量混合气？',
    examples: 'SO₃(固)、H₂O(固/液)、HF(液)、CCl₄(液)、新戊烷(液)、He(单原子)',
    rule: '标况非气体禁用 22.4；He 单原子 0 键；最简式相同定质量原子数恒定',
  },
  {
    step: '审结构键数',
    check: '是否存在晶体均摊、离子晶体无分子、σ/π 拆分、烷烃通式或基团电性？',
    examples: 'SiO₂(4)、P₄(6)、NaCl(无分子)、苯(12σ/0双键)、烷烃(3n+1)、-OH(9e⁻)',
    rule: '画结构、算均摊、离子晶体无分子、配位键计入 σ 键、区分基团与离子',
  },
  {
    step: '审反应限度',
    check: '是否存在弱电解质电离、盐水解、胶体聚集、可逆反应、钝化或变稀？',
    examples: 'CH₃COOH、NH₄⁺/ClO⁻ 水解、2NO₂⇌N₂O₄、N₂+3H₂/酯化、MnO₂+浓HCl、Fe 钝化',
    rule: '水解/可逆/聚集/变稀/钝化均无法 100% 转化为目标微粒',
  },
  {
    step: '审电子转移',
    check: '是否为歧化反应？是否存在弱氧化剂、电解精炼粗铜杂质或连续取代？',
    examples: 'Cl₂+NaOH(1e⁻)、Na₂O₂+H₂O(1e⁻)、Cu+S(1e⁻)、Na+O₂(1e⁻)、粗铜精炼(阴极恒定)',
    rule: '歧化只算单边升降；粗铜电解看阴极纯 Cu 增重，阳极减重电子不定',
  },
]

export const AvogadroCenterView: React.FC<AvogadroCenterViewProps> = ({
  params,
  chemistry,
  animTime,
  currentStageIndex,
  currentStageLabel,
}) => {
  // 1. Viewport 绑定：选择 CANVAS_PRESETS.splitH (420×650 左右等宽)
  const { containerRef, canvasSize, vp } = useAnimationViewport({
    preset: CANVAS_PRESETS.splitH,
  })
  const sceneScale = useSceneScale({ vp, preset: CANVAS_PRESETS.splitH, anchor: 'center', scaleDesign: 1 })

  const primaryStat = useMemo(
    () =>
      chemistry.particleStats.find((s) => s.isTrap && !s.isIndeterminate) ??
      chemistry.particleStats[0],
    [chemistry.particleStats],
  )

  // 2. 右侧图表科学对比曲线（全量预计算：真实微粒数 vs 错解陷阱误判数）
  const { actualPoints, fallacyPoints, extraLines, xLabel, yLabel, maxRangeX, maxRangeY } = useMemo(() => {
    const act: { x: number; y: number }[] = []
    const fal: { x: number; y: number }[] = []
    const extras: { points: { x: number; y: number }[]; color: string }[] = []
    const count = 40

    let maxX = 50
    let maxY = 100
    let xName = '物质用量'
    let yName = '粒子数 / 电子数 (×Nₐ)'

    const cat = params.trapCategory

    if (cat === 'state-volume') {
      const isMix = params.stateItem === 'O2-O3-mix' || params.stateItem === 'CO-N2-mix'
      xName = isMix && params.amountUnit === 'L'
        ? '质量 m (g)'
        : params.amountUnit === 'L'
        ? '体积 V (L)'
        : params.amountUnit === 'g'
        ? '质量 m (g)'
        : '物质的量 n (mol)'
      yName = '微粒数 (×Nₐ)'
      maxX = Math.max(50, Math.ceil(params.amountValue / 10) * 10)

      const curStat = primaryStat
      const xCur = Math.max(0.01, params.amountValue)
      const actualSlope = curStat ? curStat.actualMoles / xCur : 1 / chemistry.vmValue
      const trapSlope = curStat ? curStat.theoreticalMoles / xCur : 1 / chemistry.vmValue

      maxY = Math.max(3, Math.ceil(Math.max(actualSlope, trapSlope) * maxX * 1.1))

      for (let i = 0; i <= count; i++) {
        const x = (i / count) * maxX
        if (curStat?.isTrap) {
          fal.push({ x, y: x * trapSlope })
        }
        act.push({ x, y: x * actualSlope })
      }
    } else if (cat === 'structure-bonds') {
      xName = params.amountUnit === 'g' ? '质量 m (g)' : '摩尔数 n (mol)'
      yName = '化学键 / 粒子数 (×Nₐ)'
      maxX = params.amountUnit === 'g'
        ? Math.max(60, Math.ceil(params.amountValue / 10) * 10)
        : Math.max(5, Math.ceil(params.amountValue / 5) * 5)

      const curStat = primaryStat
      const xCur = Math.max(0.01, params.amountValue)
      const actualSlope = curStat ? curStat.actualMoles / xCur : 1
      const trapSlope = curStat ? curStat.theoreticalMoles / xCur : 1

      for (let i = 0; i <= count; i++) {
        const x = (i / count) * maxX
        act.push({ x, y: x * actualSlope })
        if (curStat?.isTrap) {
          fal.push({ x, y: x * trapSlope })
        }
      }
      const peakY = Math.max(...act.map((p) => p.y), ...fal.map((p) => p.y), 6)
      maxY = Math.ceil(peakY * 1.1)
    } else if (cat === 'electrolyte-hydrolysis') {
      const isMolten = params.electrolyteItem === 'NaHSO4-molten'
      const isMoltenGrams = isMolten && params.amountUnit === 'g'
      const isPureWater = params.electrolyteItem === 'pureH2O'
      const isMissingVol = params.electrolyteItem === 'missing-volume'
      const isSolventO = params.electrolyteItem === 'solvent-oxygen'

      if (isMissingVol) {
        xName = '浓度 c (mol/L)'
        yName = 'H⁺ 数目 (随未知体积 V 发散)'
        maxX = 2
        maxY = 4
        const vols = [0.5, 1.0, 2.0]
        const colorsList = [CHART_COLORS.compareB, CHART_COLORS.primary, CHART_COLORS.compareD]
        vols.forEach((v, idx) => {
          const pts: { x: number; y: number }[] = []
          for (let i = 0; i <= count; i++) {
            const x = (i / count) * maxX
            pts.push({ x, y: x * v })
          }
          extras.push({ points: pts, color: colorsList[idx] })
        })
      } else if (isSolventO) {
        xName = '46% 乙醇水溶液质量 m (g)'
        yName = '氧原子总数 (×Nₐ)'
        maxX = Math.max(100, Math.ceil(params.amountValue / 20) * 20)
        for (let i = 0; i <= count; i++) {
          const m = (i / count) * maxX
          const eth = (m * 0.46) / 46
          const wat = (m * 0.54) / 18
          act.push({ x: m, y: eth + wat })
          fal.push({ x: m, y: eth })
        }
        const peakY = Math.max(...act.map((p) => p.y), 4)
        maxY = Math.ceil(peakY * 1.1)
      } else if (isPureWater) {
        xName = '纯水体积 V (L)'
        yName = '水电离 H⁺ 数 (×10⁻⁷ Nₐ)'
        maxX = 5
        maxY = 6
        for (let i = 0; i <= count; i++) {
          const v = (i / count) * maxX
          act.push({ x: v, y: v }) // 单位为 10^-7 Nₐ
        }
      } else {
        xName = isMolten ? (isMoltenGrams ? '质量 m (g)' : '用量 n (mol)') : '浓度 c (mol/L)'
        yName = '离子 / 微粒数 (×Nₐ)'
        maxX = isMolten
          ? isMoltenGrams
            ? Math.max(120, Math.ceil(params.amountValue / 20) * 20)
            : Math.max(5, Math.ceil(params.amountValue / 5) * 5)
          : 2

        for (let i = 0; i <= count; i++) {
          const x = (i / count) * maxX
          let yReal = 0
          let yTrap = 0

          if (isMolten) {
            const moltenMoles = isMoltenGrams ? x / 120 : x
            yReal = moltenMoles * 2
            yTrap = moltenMoles * 3
          } else if (params.electrolyteItem === 'CH3COOH') {
            const ka = 1.75e-5
            const alpha = x > 0 ? (-ka + Math.sqrt(ka * ka + 4 * ka * x)) / (2 * x) : 0
            yReal = x * params.solutionVolume * alpha
            yTrap = x * params.solutionVolume * 1.0
          } else if (params.electrolyteItem === 'FeCl3') {
            yReal = x * params.solutionVolume * 0.001
            yTrap = x * params.solutionVolume * 1.0
          } else if (params.electrolyteItem === 'NH4Cl') {
            // NH4Cl 水解：NH4+ 数目 (< cV)
            yReal = x * params.solutionVolume * 0.92
            yTrap = x * params.solutionVolume * 1.0
          } else {
            // Na2CO3 阴离子总数 (> cV)
            yReal = x * params.solutionVolume * 1.1
            yTrap = x * params.solutionVolume * 1.0
          }

          act.push({ x, y: yReal })
          fal.push({ x, y: yTrap })
        }
        const peakY = Math.max(...act.map((p) => p.y), ...fal.map((p) => p.y), 3)
        maxY = Math.ceil(peakY * 1.1)
      }
    } else if (cat === 'redox-electron') {
      xName = params.amountUnit === 'g' ? '反应物质量 m (g)' : params.amountUnit === 'L' ? '气体体积 V (L)' : '反应物投料 n (mol)'
      yName = '转移电子 / 微粒数 (×Nₐ)'
      maxX = params.amountUnit === 'L'
        ? Math.max(44.8, Math.ceil(params.amountValue / 10) * 10)
        : params.amountUnit === 'g'
        ? Math.max(100, Math.ceil(params.amountValue / 20) * 20)
        : Math.max(5, Math.ceil(params.amountValue / 5) * 5)

      if (params.redoxItem === 'electrolysis-Cu') {
        // 粗铜阳极减重受杂质 (Zn/Fe 偏大) 与阳极泥 (Ag/Au 偏小) 发散；阴极纯 Cu 恒为 2n
        const slopes = [
          { factor: 2 * (64 / 56), color: CHART_COLORS.compareA }, // 含 Fe 杂质偏大
          { factor: 2, color: CHART_COLORS.primary },             // 阴极纯 Cu 恒定 2n
          { factor: 1.6, color: CHART_COLORS.compareD },          // 含阳极泥偏小
        ]
        slopes.forEach(({ factor, color }) => {
          const pts: { x: number; y: number }[] = []
          for (let i = 0; i <= count; i++) {
            const x = (i / count) * maxX
            const n = params.amountUnit === 'g' ? x / 64 : x
            pts.push({ x, y: n * factor })
          }
          extras.push({ points: pts, color })
        })
        const peakY = Math.max(...extras.flatMap((l) => l.points.map((p) => p.y)), 4)
        maxY = Math.ceil(peakY * 1.1)
      } else {
        const curStat = primaryStat
        const xCur = Math.max(0.01, params.amountValue)
        const actualSlope = curStat ? curStat.actualMoles / xCur : 1
        const trapSlope = curStat ? curStat.theoreticalMoles / xCur : 2

        for (let i = 0; i <= count; i++) {
          const x = (i / count) * maxX
          act.push({ x, y: x * actualSlope })
          if (curStat?.isTrap) {
            fal.push({ x, y: x * trapSlope })
          }
        }
        const peakY = Math.max(...act.map((p) => p.y), ...fal.map((p) => p.y), 4)
        maxY = Math.ceil(peakY * 1.1)
      }
    }

    return {
      actualPoints: act,
      fallacyPoints: fal,
      extraLines: extras,
      xLabel: xName,
      yLabel: yName,
      maxRangeX: maxX,
      maxRangeY: maxY,
    }
  }, [params, primaryStat, chemistry.vmValue])

  // 当前游标精确横纵坐标（绝不静默钳位，越界时隐藏坐标轴内游标）
  const rawCursorX = useMemo(() => {
    if (params.trapCategory === 'electrolyte-hydrolysis') {
      if (params.electrolyteItem === 'pureH2O') return params.solutionVolume
      if (params.electrolyteItem === 'solvent-oxygen') return params.amountValue
      if (params.electrolyteItem !== 'NaHSO4-molten') return params.solutionConcentration
    }
    return params.amountValue
  }, [params])

  const cursorY = useMemo(() => {
    if (params.trapCategory === 'electrolyte-hydrolysis' && params.electrolyteItem === 'pureH2O') {
      return params.solutionVolume
    }
    return primaryStat?.actualMoles ?? 0
  }, [params.trapCategory, params.electrolyteItem, params.solutionVolume, primaryStat])

  const trapCursorY = useMemo(() => {
    if (!primaryStat?.isTrap || fallacyPoints.length === 0) return null
    return primaryStat.theoreticalMoles
  }, [primaryStat, fallacyPoints.length])

  const isCursorInDomain =
    rawCursorX >= 0 &&
    rawCursorX <= maxRangeX * 1.05 &&
    cursorY >= 0 &&
    cursorY <= maxRangeY * 1.05 &&
    actualPoints.length > 0

  const isTrapCursorInDomain =
    trapCursorY !== null &&
    rawCursorX >= 0 &&
    rawCursorX <= maxRangeX * 1.05 &&
    trapCursorY >= 0 &&
    trapCursorY <= maxRangeY * 1.05 &&
    Math.abs(trapCursorY - cursorY) > maxRangeY * 0.015

  // 气体分子运动坐标预设
  const gasMolecules = useMemo(() => [
    { base: [50, 70], seed: 1.1, rot0: 15 },
    { base: [145, 65], seed: 2.3, rot0: 45 },
    { base: [95, 105], seed: 3.7, rot0: -30 },
    { base: [165, 115], seed: 0.8, rot0: 75 },
    { base: [55, 145], seed: 4.2, rot0: -60 },
    { base: [130, 155], seed: 1.9, rot0: 10 },
    { base: [85, 185], seed: 5.1, rot0: 120 },
    { base: [160, 180], seed: 2.7, rot0: -85 },
  ], [])

  const isMissingVol = params.trapCategory === 'electrolyte-hydrolysis' && params.electrolyteItem === 'missing-volume'
  const isElectrolysisCu = params.trapCategory === 'redox-electron' && params.redoxItem === 'electrolysis-Cu'

  const formatStatDisplay = (val: number, indicative?: boolean) => {
    const prefix = indicative ? '≈' : ''
    if (val >= 100) return `${prefix}${val.toFixed(0)}+`
    if (val > 0 && val < 0.001) return `${prefix}${val.toExponential(1)}`
    return `${prefix}${val.toFixed(2)}`
  }

  const formatUnitLatex = (unit?: string) => {
    if (!unit) return ''
    return unit
  }

  const deviationRule = useMemo(() => {
    if (!primaryStat) return '—'
    if (primaryStat.isIndeterminate) return '缺条件不定'
    if (!primaryStat.isTrap) return '实际 = 基准'
    if (primaryStat.actualMoles === 0) return '实际 = 0 (无此键)'
    if (primaryStat.actualMoles < primaryStat.theoreticalMoles) {
      return primaryStat.actualMoles * 10 <= primaryStat.theoreticalMoles ? '实际 ≪ 错解' : '实际 < 错解'
    }
    return primaryStat.actualMoles >= primaryStat.theoreticalMoles * 10 ? '实际 ≫ 错解' : '实际 > 错解'
  }, [primaryStat])

  return (
    <div className="w-full h-full flex flex-row overflow-hidden select-none">
      {/* ── 左侧：纯 SVG 化学装置与微观拓扑场景 (CANVAS_PRESETS.splitH 420×650) ── */}
      <div className="flex-[1.22] h-full min-w-0 relative">
        <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
          <AvogadroScene
            params={params}
            chemistry={chemistry}
            animTime={animTime}
            currentStageIndex={currentStageIndex}
            currentStageLabel={currentStageLabel}
            canvasSize={canvasSize}
            sceneScale={sceneScale}
            gasMolecules={gasMolecules}
          />
        </AnimationSvgCanvas>
      </div>

      {/* ── 右侧：科学对比图表 / 五步排查决策卡 ── */}
      <div className="flex-1 h-full min-w-0 flex flex-col overflow-hidden border-l border-slate-200/80 p-4">
        {params.trapCategory === '5-step-matrix' ? (
          <div className="flex-1 flex flex-col overflow-y-auto pr-1">
            <div className="flex items-center justify-between mb-3 shrink-0">
              <span className="text-xs font-bold text-slate-800">五步解题排查决策对照表</span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
                第 {params.matrixStepIndex + 1} / 5 步
              </span>
            </div>
            <div className="space-y-2.5">
              {MATRIX_DECISION_CARDS.map((card, idx) => {
                const isAct = params.matrixStepIndex === idx
                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border transition-all ${
                      isAct
                        ? 'bg-emerald-50/70 border-emerald-400 shadow-xs'
                        : 'bg-slate-50/60 border-slate-200/80 opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs font-bold ${isAct ? 'text-emerald-800' : 'text-slate-700'}`}>
                        {idx + 1}. {card.step}
                      </span>
                      {isAct && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-600 text-white font-semibold">
                          当前排查
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-700 mb-1 leading-relaxed">{card.check}</div>
                    <div className="text-[11px] text-slate-500 mb-1">典型陷阱：{card.examples}</div>
                    <div className="text-[11px] font-semibold text-indigo-700">口诀：{card.rule}</div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <>
            {/* 图表标题与图例说明 */}
            <div className="flex items-center justify-between mb-2 shrink-0 gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-slate-800">
                  {isMissingVol
                    ? '缺少体积 V 时粒子数随浓度发散关系'
                    : isElectrolysisCu
                    ? '粗铜阳极减重发散 vs 阴极纯 Cu 恒定'
                    : '微粒数量 / 电子数对比演变'}
                </span>
                <div className="flex items-center gap-2 text-[10px]">
                  {!isMissingVol && !isElectrolysisCu && (
                    <span className="flex items-center gap-1 text-sky-600 font-bold">
                      <span className="inline-block w-2.5 h-0.5 bg-sky-600 rounded-sm"></span> 真实值
                    </span>
                  )}
                  {fallacyPoints.length > 0 && (
                    <span className="flex items-center gap-1 text-rose-500 font-bold">
                      <span className="inline-block w-2.5 h-0.5 bg-rose-500 border-b border-dashed border-rose-500"></span> 错解陷阱
                    </span>
                  )}
                  {isMissingVol && (
                    <span className="text-amber-700 font-semibold">
                      不同 V (0.5 / 1.0 / 2.0 L) 对应不同曲线
                    </span>
                  )}
                  {isElectrolysisCu && (
                    <div className="flex items-center gap-2 flex-wrap font-semibold">
                      <span className="flex items-center gap-1" style={{ color: CHART_COLORS.compareA }}>
                        <span className="inline-block w-2.5 h-0.5 rounded-sm" style={{ backgroundColor: CHART_COLORS.compareA }}></span> 阳极含 Fe (&gt;2n)
                      </span>
                      <span className="flex items-center gap-1" style={{ color: CHART_COLORS.primary }}>
                        <span className="inline-block w-2.5 h-0.5 rounded-sm" style={{ backgroundColor: CHART_COLORS.primary }}></span> 阴极纯 Cu (=2n)
                      </span>
                      <span className="flex items-center gap-1" style={{ color: CHART_COLORS.compareD }}>
                        <span className="inline-block w-2.5 h-0.5 rounded-sm" style={{ backgroundColor: CHART_COLORS.compareD }}></span> 含阳极泥 (&lt;2n)
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 font-bold shrink-0">
                {!isCursorInDomain && !isMissingVol && !isElectrolysisCu
                  ? `当前: ${cursorY.toFixed(2)} (超出视图)`
                  : params.trapCategory === 'state-volume' || (params.trapCategory === 'redox-electron' && params.amountUnit === 'L')
                  ? params.temperatureCondition === 'standard'
                    ? '标况 0℃'
                    : '常温 25℃'
                  : chemistry.physicalState}
              </span>
            </div>

            {/* BaseChart 核心图表 */}
            <div className="flex-1 min-h-0 relative">
              <BaseChart
                title=""
                xDomain={[0, maxRangeX * 1.05]}
                yDomain={[0, maxRangeY * 1.05]}
                xLabel={xLabel}
                yLabel={yLabel}
              >
                {actualPoints.length > 0 && (
                  <ChartLine
                    points={actualPoints}
                    color={CHART_COLORS.primary}
                    strokeWidth={2.5}
                  />
                )}

                {fallacyPoints.length > 0 && (
                  <ChartLine
                    points={fallacyPoints}
                    color={CHART_COLORS.compareA}
                    strokeWidth={1.8}
                    dash={[4, 3]}
                  />
                )}

                {extraLines.map((line, i) => (
                  <ChartLine
                    key={i}
                    points={line.points}
                    color={line.color}
                    strokeWidth={2}
                  />
                ))}

                {(isCursorInDomain || isTrapCursorInDomain) && (
                  <ChartCursor
                    x={rawCursorX}
                    dataPoints={[
                      ...(isCursorInDomain
                        ? [
                            {
                              y: cursorY,
                              label: primaryStat?.isIndicative ? '示意' : '实际',
                              series: 'primary' as const,
                            },
                          ]
                        : []),
                      ...(isTrapCursorInDomain && trapCursorY !== null
                        ? [
                            {
                              y: trapCursorY,
                              label: '错解',
                              series: 'secondary' as const,
                            },
                          ]
                        : []),
                    ]}
                    formatValue={(v) => {
                      const isActualVal = Math.abs(v - cursorY) <= Math.max(1e-9, Math.abs(cursorY) * 1e-4)
                      const prefix = primaryStat?.isIndicative && isActualVal ? '≈' : ''
                      const isPureWaterMode =
                        params.trapCategory === 'electrolyte-hydrolysis' && params.electrolyteItem === 'pureH2O'
                      const unitSuffix = isPureWaterMode ? '×10⁻⁷ Nₐ' : ' Nₐ'
                      if (v >= 100) return `${prefix}${v.toFixed(0)}+${unitSuffix}`
                      if (v > 0 && v < 0.001) return `${prefix}${v.toExponential(1)}${unitSuffix}`
                      return `${prefix}${v.toFixed(2)}${unitSuffix}`
                    }}
                    font={canvasSize.font}
                  />
                )}
              </BaseChart>
            </div>

            {/* 紧凑定量速览条（1行3格纯定量对比，严禁背景色覆盖） */}
            {primaryStat && (
              <div className="shrink-0 mt-2 pt-2 border-t border-slate-200/80 grid grid-cols-3 gap-2 text-[11px]">
                <div className="px-2 py-1.5 rounded border border-sky-200/80">
                  <div className="text-slate-500 text-[10px]">
                    {primaryStat.isIndeterminate ? '实际微粒数' : primaryStat.isIndicative ? '示意数量' : '真实微粒数'}
                  </div>
                  <div className="font-mono font-bold text-sky-700 truncate">
                    {primaryStat.isIndeterminate ? (
                      '无法定值'
                    ) : (
                      <KatexText
                        text={`${formatStatDisplay(primaryStat.actualMoles, primaryStat.isIndicative)} ${formatUnitLatex(primaryStat.unit)}`}
                      />
                    )}
                  </div>
                </div>
                <div className="px-2 py-1.5 rounded border border-rose-200/80">
                  <div className="text-slate-500 text-[10px]">
                    {primaryStat.isTrap ? '高频错解值' : '理论基准值'}
                  </div>
                  <div className="font-mono font-bold text-rose-600 truncate">
                    <KatexText
                      text={`${formatStatDisplay(primaryStat.theoreticalMoles)} ${formatUnitLatex(primaryStat.unit)}`}
                    />
                  </div>
                </div>
                <div className="px-2 py-1.5 rounded border border-slate-200/90">
                  <div className="text-slate-500 text-[10px]">偏差规律</div>
                  <div className="font-bold text-slate-800 truncate">{deviationRule}</div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
