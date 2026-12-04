import { RefObject, useMemo } from 'react'
import { AnimationSvgCanvas } from '@/components/Layout'
import { AnimationControls, ScoringCardSection, GaokaoVariantQuiz, KatexText } from '@/components/UI'
import { BaseChart, ChartLine } from '@/components/Chart'
import { CHART_COLORS } from '@/theme'
import { FlashCardSvgScene } from './FlashCardSvgScene'
import { computeNo2Conc } from '../utils/no2Kinetics'
import type { FlashCard, FlashCardParams, FlashCardStudyMode } from '../types'
import type { ModelQuizData } from '@/data/quiz'
import { HelpCircle, CheckCircle2, FileCheck, ChevronLeft, ChevronRight } from 'lucide-react'

interface FlashCardCenterViewProps {
  containerRef: RefObject<HTMLDivElement | null>
  vp: { transform: string }
  card: FlashCard
  params: FlashCardParams
  studyMode: FlashCardStudyMode
  currentIndex: number
  totalCards: number
  time: number
  maxTime: number
  isPlaying: boolean
  speed: number
  quizData?: ModelQuizData
  font?: (n: number) => number
  onSelectOption: (opt: 'A' | 'B') => void
  onToggleReveal: () => void
  onPrevCard: () => void
  onNextCard: () => void
  onPlayPause: () => void
  onReset: () => void
  onSpeedChange: (speed: number) => void
  onTimeChange: (time: number) => void
}

export function FlashCardCenterView({
  containerRef,
  vp,
  card,
  params,
  studyMode,
  currentIndex,
  totalCards,
  time,
  maxTime,
  isPlaying,
  speed,
  quizData,
  font = (n: number) => n,
  onSelectOption,
  onToggleReveal,
  onPrevCard,
  onNextCard,
  onPlayPause,
  onReset,
  onSpeedChange,
  onTimeChange,
}: FlashCardCenterViewProps) {
  const no2CurveFull = useMemo(() => {
    const pts: Array<{ x: number; y: number }> = []
    for (let t = 0; t <= 9; t += 0.25) {
      pts.push({ x: Number(t.toFixed(2)), y: Number(computeNo2Conc(t).toFixed(3)) })
    }
    return pts
  }, [])

  const ieCurveFull = useMemo(
    () => [
      { x: 1, y: 520 },
      { x: 2, y: 899 },
      { x: 3, y: 801 },
      { x: 4, y: 1086 },
      { x: 5, y: 1402 },
      { x: 6, y: 1314 },
    ],
    [],
  )

  const displayStages = useMemo(() => {
    if (params.isRevealed) return card.stages
    const neutralLabels = ['1. 实验准备', '2. 过程观察', '3. 现象定格']
    if (card.category === 'experiment-templates') {
      return card.stages.map((st, idx) => ({
        label: neutralLabels[idx] ?? `阶段 ${idx + 1}`,
        time: st.time,
        hint: '观察实验过程与现象，在上方选出规范操作描述',
      }))
    }
    return card.stages.map((st, idx) => ({
      label: neutralLabels[idx] ?? `阶段 ${idx + 1}`,
      time: st.time,
      hint: '观察各阶段实验现象，再于上方完成判断',
    }))
  }, [params.isRevealed, card.stages, card.category])

  const showNo2Chart = card.sceneType === 'no2-compress'
  const showIeChart = card.sceneType === 'ionization-energy'
  const ieStageCount = time < 3 ? 2 : time < 6 ? 4 : 6

  return (
    <div className="w-full h-full flex flex-col p-4 overflow-y-auto">
      {/* 视角 0：精学标题栏 / 易错自测卡 + 现象动画 + 中屏底部统一分阶段播放控制 */}
      {params.viewMode === 0 && (
        <div className="w-full flex-1 flex flex-col gap-3 min-h-0">
          {studyMode === 'study' ? (
            <div className="bg-white rounded-xl border border-slate-200 px-4 py-2.5 shadow-xs flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 shrink-0">
                  {card.categoryLabel}
                </span>
                <h3 className="font-bold text-slate-800 text-sm truncate">
                  {card.title}
                </h3>
                <span className="text-xs text-slate-500 font-mono shrink-0">
                  第 {currentIndex + 1}/{totalCards} 题
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onPrevCard}
                  className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  上一题
                </button>
                <button
                  type="button"
                  onClick={onNextCard}
                  className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium cursor-pointer"
                >
                  下一题
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col gap-2.5 shrink-0">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded border border-indigo-100">
                  {card.categoryLabel} · 高考易错对比自测
                </span>
                <button
                  type="button"
                  onClick={onToggleReveal}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer underline"
                >
                  {params.isRevealed ? '折叠解析' : '查看解析'}
                </button>
              </div>

              <div className="flex items-start gap-2.5">
                <HelpCircle className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <h4 className="font-bold text-slate-800 text-sm leading-relaxed">
                  <KatexText text={card.question} />
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mt-0.5">
                <button
                  type="button"
                  onClick={() => onSelectOption('A')}
                  className={`p-3 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                    params.selectedOption === 'A'
                      ? card.correctOption === 'A'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-200'
                        : 'bg-rose-50 border-rose-400 text-rose-900 ring-2 ring-rose-200'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <span className="font-bold text-indigo-600 mr-1.5">选项 A:</span>
                  <KatexText text={card.optionA} />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectOption('B')}
                  className={`p-3 rounded-lg border text-left text-xs font-semibold transition-all cursor-pointer ${
                    params.selectedOption === 'B'
                      ? card.correctOption === 'B'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-200'
                        : 'bg-rose-50 border-rose-400 text-rose-900 ring-2 ring-rose-200'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <span className="font-bold text-indigo-600 mr-1.5">选项 B:</span>
                  <KatexText text={card.optionB} />
                </button>
              </div>

              {params.isRevealed && (
                <div className="p-3.5 bg-indigo-50/70 border border-indigo-200 rounded-lg flex flex-col gap-1.5 mt-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-indigo-950 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      正确选项：【{card.correctOption}】 · 易错辨析与解析：
                    </span>
                    <button
                      type="button"
                      onClick={onNextCard}
                      className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-bold transition-colors shadow-xs cursor-pointer"
                    >
                      下一题 ➔
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    <KatexText text={card.explanation} />
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 现象对比 SVG 场景画布与配套图表上下分屏组合（铁律 1：画布区包裹 div 不得手写背景色） */}
          <div
            className={`w-full flex-1 ${
              showNo2Chart || showIeChart
                ? 'min-h-[420px] flex-col gap-2'
                : studyMode === 'study'
                  ? 'min-h-[420px]'
                  : 'min-h-[300px]'
            } border border-slate-200 rounded-xl p-2 relative flex items-stretch`}
          >
            <div className={showNo2Chart || showIeChart ? 'w-full flex-1 min-h-[210px] relative' : 'w-full relative'}>
              <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
                <FlashCardSvgScene
                  card={card}
                  time={time}
                  isRevealed={params.isRevealed}
                  font={font}
                />
              </AnimationSvgCanvas>
            </div>
            {showNo2Chart && (
              <div className="w-full h-[195px] shrink-0 flex items-center justify-center border-t border-slate-200 pt-2">
                <BaseChart
                  xDomain={[0, maxTime]}
                  yDomain={[0, 2.4]}
                  xLabel="时间 t (s)"
                  yLabel="c(NO₂) 示意量级"
                  title="c(NO₂) 浓度演变 (示意量级)"
                  variant="standard"
                >
                  <ChartLine
                    points={no2CurveFull.filter((p) => p.x <= time + 0.05)}
                    color={CHART_COLORS.primary}
                    strokeWidth={2.5}
                  />
                </BaseChart>
              </div>
            )}
            {showIeChart && (
              <div className="w-full h-[195px] shrink-0 flex items-center justify-center border-t border-slate-200 pt-2">
                <BaseChart
                  xDomain={[1, 6]}
                  yDomain={[400, 1600]}
                  gridCount={{ x: 5 }}
                  formatX={(v) => ['', 'Li', 'Be', 'B', 'C', 'N', 'O'][Math.round(v)] ?? ''}
                  xLabel="第二周期元素 (Li→O)"
                  yLabel="I₁ (kJ/mol)"
                  title="第二周期第一电离能 (I₁)"
                  variant="standard"
                >
                  <ChartLine
                    points={ieCurveFull.slice(0, ieStageCount)}
                    color={CHART_COLORS.primary}
                    strokeWidth={2.5}
                  />
                </BaseChart>
              </div>
            )}
          </div>

          {/* 中屏底部：统一分阶段动画播放控制组件 */}
          <div className="w-full shrink-0">
            <AnimationControls
              isPlaying={isPlaying}
              speed={speed}
              time={time}
              maxTime={maxTime}
              onPlayPause={onPlayPause}
              onReset={onReset}
              onSpeedChange={onSpeedChange}
              onTimeChange={onTimeChange}
              controlsMode="timed"
              stages={displayStages}
              equilibriumReached={card.sceneType === 'no2-compress' && time >= maxTime - 0.05}
            />
          </div>
        </div>
      )}

      {/* 视角 1：规范踩分卡 */}
      {params.viewMode === 1 && quizData && (
        <div className="w-full flex-1 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b pb-2">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-emerald-600" />
              高考规范答题踩分点与高频易错大题规范作答
            </h3>
            <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md font-medium border border-emerald-200">
              规范答题踩分点
            </span>
          </div>
          <ScoringCardSection steps={quizData.scoringSteps} />
        </div>
      )}

      {/* 视角 2：变式演练 */}
      {params.viewMode === 2 && quizData && (
        <div className="w-full flex-1 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b pb-2">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-amber-600" />
              历年高考真题（已核实） & 高频易错情境变式
            </h3>
            <span className="text-xs text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md font-medium border border-amber-200">
              真题核实 + 考点变式
            </span>
          </div>
          <GaokaoVariantQuiz quizzes={quizData.variantQuizzes} />
        </div>
      )}
    </div>
  )
}
