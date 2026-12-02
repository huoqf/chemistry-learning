import { useState, useMemo, useRef, useCallback } from 'react'
import {
  Layers,
  Edit3,
  HelpCircle,
  Sparkles,
  GitBranch,
} from 'lucide-react'
import {
  VALENCE_MATRIX_DATA,
  type ElementValenceConfig,
  type ValenceCategory,
  type ValenceSubstanceNode,
} from '@/data/valence-matrix'
import { ThreePanel } from '@/components/Layout'
import { LeftPanel, LeftPanelSection } from '@/components/UI/LeftPanel'
import { ScoringCardSection, GaokaoVariantQuiz, ChemicalFormula, GaokaoToolHeader } from '@/components/UI'
import { getModelQuizData } from '@/data/gaokaoQuizData'
import { colors } from '@/theme'
import { ValenceRightPanel } from './valence-matrix/ValenceRightPanel'
import { ChemicalEquationView } from './valence-matrix/ChemicalEquationView'
import { ValenceNetworkOverlay } from './valence-matrix/ValenceNetworkOverlay'
import {
  matchesSubstance,
  formatValenceLabel,
  findShortestTransformationPath,
  summarizeTransformationDirections,
} from './valence-matrix/utils'

export interface MatrixItem {
  valence: number
  category: string
  substance: string
  colorText: string
  colorStyle: string
  testReaction?: string
  equation?: string
  rgbColor?: string
}

interface ValenceMatrixCanvasProps {
  elementName?: string
  valences?: number[]
  categories?: string[]
  items?: MatrixItem[]
  defaultElementSymbol?: string
}

export type MainViewMode = 'matrix' | 'scoring' | 'quiz'
export type MatrixInquiryMode = 'overview' | 'redox-path'

/**
 * ValenceMatrixCanvas — 无机元素“价类二维矩阵”探究工具 (标准 ThreePanel 三屏联动架构)
 */
export function ValenceMatrixCanvas({
  defaultElementSymbol = 'Fe',
  elementName: customElementName,
  valences: customValences,
  categories: customCategories,
  items: customItems,
}: ValenceMatrixCanvasProps) {
  // 1. 中屏主视角平行切换：'matrix' 矩阵探究 | 'scoring' 手算演练 | 'quiz' 高考真题变式
  const [mainView, setMainView] = useState<MainViewMode>('matrix')

  // 选中的元素符号 (覆盖新高考 40 大元素)
  const [selectedSymbol, setSelectedSymbol] = useState<string>(defaultElementSymbol)

  // 矩阵内部探究模式：'overview' 全景矩阵 | 'redox-path' 转化路径
  const [inquiryMode, setInquiryMode] = useState<MatrixInquiryMode>('overview')

  // 是否在中屏矩阵上叠加 SVG 转化网流向连线
  const [showNetwork, setShowNetwork] = useState<boolean>(true)
  const tableWrapperRef = useRef<HTMLDivElement>(null)
  const nodeElementsRef = useRef<Map<string, HTMLElement>>(new Map())

  const registerNodeRef = useCallback(
    (substance: string) => (el: HTMLDivElement | null) => {
      if (el) {
        nodeElementsRef.current.set(substance, el)
      } else {
        nodeElementsRef.current.delete(substance)
      }
    },
    []
  )

  // 当前调用的元素全量数据
  const currentConfig = useMemo(() => {
    return VALENCE_MATRIX_DATA[selectedSymbol] || VALENCE_MATRIX_DATA['Fe']
  }, [selectedSymbol])

  // 矩阵维数（化合价与类别）
  const activeValences = customValences || currentConfig.valences
  const activeCategories: ValenceCategory[] =
    (customCategories as ValenceCategory[]) || currentConfig.categories

  // 高中化学标准坐标系：纵坐标化合价从最高正价自上而下递减到最低负价
  const sortedValences = useMemo(() => {
    return [...activeValences].sort((a, b) => b - a)
  }, [activeValences])

  const maxValence = useMemo(() => Math.max(...activeValences), [activeValences])
  const minValence = useMemo(() => Math.min(...activeValences), [activeValences])

  // 选中的化学物质节点 (源物质)
  const [selectedSubstance, setSelectedSubstance] = useState<ValenceSubstanceNode | null>(
    currentConfig.items[0] || null
  )

  // 双选路径推演目标物质 (目标物质)
  const [targetSubstance, setTargetSubstance] = useState<ValenceSubstanceNode | null>(null)

  // 获取试题数据
  const quizData = getModelQuizData('model-valence-matrix')

  // 获取交叉点的所有物质节点
  const getItems = (valence: number, cat: ValenceCategory): ValenceSubstanceNode[] => {
    if (customItems) {
      const foundList = customItems.filter(i => i.valence === valence && i.category === cat)
      return foundList.map(found => ({
        substance: found.substance,
        valence: found.valence,
        category: found.category as ValenceCategory,
        colorText: found.colorText,
        colorStyle: found.colorStyle,
        rgbColor: found.rgbColor || colors.neutral[300],
        testReaction: found.testReaction,
        equation: found.equation,
      }))
    }
    return currentConfig.items.filter(i => i.valence === valence && i.category === cat)
  }

  // 点击元素 Tab 切换
  const handleSymbolChange = (symbol: string) => {
    setSelectedSymbol(symbol)
    setTargetSubstance(null)
    const newCfg = VALENCE_MATRIX_DATA[symbol]
    if (newCfg && newCfg.items.length > 0) {
      setSelectedSubstance(newCfg.items[0])
    }
  }

  // 节点点击处理 (支持双选推演)
  const handleNodeClick = (node: ValenceSubstanceNode) => {
    if (inquiryMode === 'redox-path' && selectedSubstance && selectedSubstance.substance !== node.substance) {
      setTargetSubstance(node)
    } else {
      setSelectedSubstance(node)
      setTargetSubstance(null)
    }
  }

  // 计算选中的两者之间的直接转化关系（区分正向与反向匹配）
  const activePairMatch = useMemo(() => {
    if (!selectedSubstance || !targetSubstance) return null
    const forward = currentConfig.transformations.find(
      t =>
        matchesSubstance(t.fromSubstance, selectedSubstance.substance) &&
        matchesSubstance(t.toSubstance, targetSubstance.substance)
    )
    if (forward) {
      return { transformation: forward, isReversed: false }
    }
    const backward = currentConfig.transformations.find(
      t =>
        matchesSubstance(t.fromSubstance, targetSubstance.substance) &&
        matchesSubstance(t.toSubstance, selectedSubstance.substance)
    )
    if (backward) {
      return { transformation: backward, isReversed: true }
    }
    return null
  }, [selectedSubstance, targetSubstance, currentConfig])
  const activePairTransformation = activePairMatch?.transformation ?? null

  // 当双选无直接一步转化时，自动推演 2~3 步最短多步级联路径
  const multiStepPath = useMemo(() => {
    if (!selectedSubstance || !targetSubstance || activePairTransformation) return null
    return findShortestTransformationPath(
      currentConfig.items,
      currentConfig.transformations,
      selectedSubstance.substance,
      targetSubstance.substance,
      3
    )
  }, [selectedSubstance, targetSubstance, activePairTransformation, currentConfig])

  // 统计横向同价 vs 纵向变价数量
  const directionSummary = useMemo(
    () => summarizeTransformationDirections(currentConfig.items, currentConfig.transformations),
    [currentConfig.items, currentConfig.transformations]
  )

  // 元素分类列表
  const nonMetalElements = useMemo(
    () => Object.values(VALENCE_MATRIX_DATA).filter(e => e.elementCategory === 'non-metal'),
    []
  )
  const mainGroupMetalElements = useMemo(
    () => Object.values(VALENCE_MATRIX_DATA).filter(e => e.elementCategory === 'main-group-metal'),
    []
  )
  const transitionMetalElements = useMemo(
    () => Object.values(VALENCE_MATRIX_DATA).filter(e => e.elementCategory === 'transition-metal'),
    []
  )

  // 左屏元素按钮统一渲染（自动区分高考主干实线 vs 【信息题素材】虚线）
  const renderElementButton = (
    cfg: ElementValenceConfig,
    tone: 'indigo' | 'emerald' | 'amber'
  ) => {
    const isActive = selectedSymbol === cfg.id
    const shortName = cfg.name.replace(/元素|\s*\(.+\)/g, '').trim()
    const isInfoTier = !cfg.isCoreGaokao

    const activeCls =
      tone === 'indigo'
        ? 'bg-indigo-600 text-white border-indigo-700 shadow-2xs scale-[1.02]'
        : tone === 'emerald'
        ? 'bg-emerald-600 text-white border-emerald-700 shadow-2xs scale-[1.02]'
        : 'bg-amber-600 text-white border-amber-700 shadow-2xs scale-[1.02]'

    const idleCls =
      tone === 'indigo'
        ? 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50 hover:border-indigo-200'
        : tone === 'emerald'
        ? 'bg-emerald-50/50 text-emerald-900 border-emerald-200 hover:bg-emerald-100/70'
        : 'bg-amber-50/50 text-amber-900 border-amber-200 hover:bg-amber-100/70'

    return (
      <button
        key={cfg.id}
        onClick={() => handleSymbolChange(cfg.id)}
        title={isInfoTier ? '【信息题素材】教材未作常规必背要求，常以信息题呈现' : `${cfg.name}（高考主干）`}
        className={`py-1 px-1.5 rounded-lg text-xs font-bold border transition-all text-center flex items-center justify-center gap-0.5 ${
          isInfoTier ? 'border-dashed' : ''
        } ${isActive ? activeCls : idleCls}`}
      >
        <span>{cfg.symbol} {shortName}</span>
        {isInfoTier && (
          <span
            className={`text-[9px] px-1 rounded leading-tight ${
              isActive
                ? 'bg-white/25 text-white'
                : 'bg-slate-200/80 text-slate-600'
            }`}
          >
            信
          </span>
        )}
      </button>
    )
  }

  // ───────────────────────────────────────────────────────────────────────────
  // 左屏 Panel 内容
  // ───────────────────────────────────────────────────────────────────────────
  const leftContent = (
    <LeftPanel>
      <LeftPanelSection
        title="价类二维图元素库 (40 种)"
        subtitle="30 种高考主干(实线) + 10 种【信息题素材】(虚线[信])"
      >
        <div className="flex flex-col gap-2.5 pt-1">
          {/* A. 主族非金属 */}
          <div className="flex flex-col gap-1">
            <div className="text-[11px] font-bold text-indigo-700 flex items-center justify-between">
              <span>非金属 (14种):</span>
              <span className="text-[10px] text-slate-400 font-mono font-normal">H ~ I</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {nonMetalElements.map(cfg => renderElementButton(cfg, 'indigo'))}
            </div>
          </div>

          {/* B. 主族金属 */}
          <div className="flex flex-col gap-1 pt-1.5 border-t border-slate-100">
            <div className="text-[11px] font-bold text-emerald-700 flex items-center justify-between">
              <span>主族金属 (14种):</span>
              <span className="text-[10px] text-slate-400 font-mono font-normal">Li ~ Bi</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {mainGroupMetalElements.map(cfg => renderElementButton(cfg, 'emerald'))}
            </div>
          </div>

          {/* C. 过渡金属 */}
          <div className="flex flex-col gap-1 pt-1.5 border-t border-slate-100">
            <div className="text-[11px] font-bold text-amber-800 flex items-center justify-between">
              <span>过渡金属 (12种):</span>
              <span className="text-[10px] text-slate-400 font-mono font-normal">Ti ~ W</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {transitionMetalElements.map(cfg => renderElementButton(cfg, 'amber'))}
            </div>
          </div>
        </div>
      </LeftPanelSection>

      {/* 2. 探究模式 Section */}
      {mainView === 'matrix' && (
        <LeftPanelSection title="矩阵探究模式">
          <div className="flex flex-col gap-1.5 pt-1">
            <button
              onClick={() => {
                setInquiryMode('overview')
                setTargetSubstance(null)
              }}
              className={`w-full py-2 px-2.5 text-xs font-semibold rounded-lg border text-left flex items-center justify-between transition-all ${
                inquiryMode === 'overview'
                  ? 'bg-indigo-50 border-indigo-300 text-indigo-900 font-bold shadow-2xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>全景二维矩阵</span>
              {inquiryMode === 'overview' && <span className="text-[10px] text-indigo-600 font-bold">✓</span>}
            </button>

            <button
              onClick={() => setInquiryMode('redox-path')}
              className={`w-full py-2 px-2.5 text-xs font-semibold rounded-lg border text-left flex items-center justify-between transition-all ${
                inquiryMode === 'redox-path'
                  ? 'bg-amber-50 border-amber-300 text-amber-900 font-bold shadow-2xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>氧化还原路径推演</span>
              {inquiryMode === 'redox-path' && <span className="text-[10px] text-amber-600 font-bold">✓</span>}
            </button>
          </div>
        </LeftPanelSection>
      )}

      {/* 3. 快速切题指引 */}
      <LeftPanelSection title="探究指引">
        <div className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex flex-col gap-1">
          <span className="font-bold text-slate-800">探究操作指引：</span>
          <span>1. 点击中屏任意物质，右屏即时展开该物质的【高考全景档案与性质拆解】。</span>
          <span>2. 开启“氧化还原路径推演”后，连续点击两个物质，可精准推演试剂、机理与多步转化链。</span>
        </div>
      </LeftPanelSection>
    </LeftPanel>
  )

  // ───────────────────────────────────────────────────────────────────────────
  // 中屏 Center Panel 内容 (单层自适应视口，无嵌套滚动条)
  // ───────────────────────────────────────────────────────────────────────────
  const centerContent = (
    <div className="w-full h-full flex flex-col overflow-hidden font-sans">
      {/* 1. 视角 A: 价类二维矩阵 */}
      {mainView === 'matrix' && (
        <div className="w-full h-full flex flex-col p-3 bg-slate-50/80 overflow-hidden gap-2.5">
          {/* 标题说明与顶部工具栏 */}
          <div className="flex items-center justify-between px-3.5 py-2 bg-white border border-slate-200 rounded-xl shadow-2xs shrink-0">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                {customElementName || currentConfig.name} — 价类二维矩阵
                <span className="text-[11px] px-2 py-0.5 rounded font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {currentConfig.badgeText}
                </span>
              </h3>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {showNetwork && (
                <div className="hidden xl:flex items-center gap-2 text-[11px] text-slate-600 mr-1">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-0.5 bg-red-500 inline-block" /> 氧化
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-0.5 bg-blue-500 inline-block" /> 还原
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-0.5 bg-violet-400 inline-block" /> 歧化/归中
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-0.5 bg-emerald-500 inline-block" /> 横向同价
                  </span>
                </div>
              )}
              <button
                onClick={() => setShowNetwork(v => !v)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all border flex items-center gap-1 ${
                  showNetwork
                    ? 'bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <GitBranch className="w-3.5 h-3.5" />
                {showNetwork ? '隐藏转化网' : '显示转化网'}
              </button>
              <button
                onClick={() => {
                  setInquiryMode(inquiryMode === 'redox-path' ? 'overview' : 'redox-path')
                  if (inquiryMode === 'redox-path') setTargetSubstance(null)
                }}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all border ${
                  inquiryMode === 'redox-path'
                    ? 'bg-amber-100 text-amber-900 border-amber-300 shadow-2xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50 hover:border-amber-200'
                }`}
              >
                {inquiryMode === 'redox-path' ? '收起路径推演' : '开启路径推演'}
              </button>
            </div>
          </div>

          {/* 氧化还原路径网推演条 */}
          {inquiryMode === 'redox-path' && (
            <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/90 flex flex-col gap-2 shrink-0 animate-in fade-in duration-150 shadow-2xs">
              {activePairTransformation ? (
                /* 双选精准推演模式 */
                <div className="p-3 bg-white rounded-xl border border-amber-300 shadow-2xs flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>高考转化推演：</span>
                      <span className="text-indigo-700 font-bold">
                        <ChemicalFormula formula={activePairTransformation.fromSubstance} />
                      </span>
                      <span className="text-slate-400 mx-0.5">➔</span>
                      <span className="text-amber-800 font-bold">
                        <ChemicalFormula formula={activePairTransformation.toSubstance} />
                      </span>
                      {activePairMatch?.isReversed && (
                        <span className="ml-1 text-[10px] font-medium px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                          反向匹配已存在路径
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full font-bold bg-amber-100 text-amber-900 border border-amber-300">
                      所需试剂：{activePairTransformation.reagent}
                    </span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs font-bold text-indigo-950">
                    <ChemicalEquationView equation={activePairTransformation.equation} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span className="text-rose-600 font-bold">
                      电子转移：{activePairTransformation.electronTransfer}
                    </span>
                    <button
                      onClick={() => setTargetSubstance(null)}
                      className="text-2xs text-amber-700 hover:text-amber-900 underline font-medium"
                    >
                      重新选择目标物质
                    </button>
                  </div>
                </div>
              ) : selectedSubstance && targetSubstance ? (
                /* 无一步直接转化路径时，反馈多步级联链路或明确提示 */
                <div className="p-3 bg-white rounded-xl border border-amber-300 shadow-2xs flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <GitBranch className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <ChemicalFormula formula={selectedSubstance.substance} />
                      <span className="text-slate-400">➔</span>
                      <ChemicalFormula formula={targetSubstance.substance} />
                      <span className="text-amber-800">暂无一步直接转化路径</span>
                    </span>
                    <button
                      onClick={() => setTargetSubstance(null)}
                      className="text-xs text-amber-700 hover:text-amber-900 underline font-medium"
                    >
                      重新选择目标物质
                    </button>
                  </div>
                  {multiStepPath && multiStepPath.length > 0 ? (
                    <div className="flex flex-col gap-1.5 bg-amber-50/70 p-2 rounded-lg border border-amber-200">
                      <div className="text-[11px] font-bold text-amber-900">
                        推荐 {multiStepPath.length} 步级联转化路径：
                      </div>
                      {multiStepPath.map((step, idx) => (
                        <div
                          key={step.id}
                          className="p-2 bg-white rounded border border-amber-200/80 flex flex-col gap-1 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1 font-bold text-slate-800">
                            <span>
                              第 {idx + 1} 步：<ChemicalFormula formula={step.fromSubstance} /> ➔{' '}
                              <ChemicalFormula formula={step.toSubstance} />
                            </span>
                            <span className="text-[11px] text-amber-800 font-medium">
                              试剂：{step.reagent}
                            </span>
                          </div>
                          <ChemicalEquationView equation={step.equation} className="text-xs" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-xs text-slate-600 bg-slate-50 p-2 rounded border border-slate-200">
                      当前元素矩阵中暂未收录该方向的有向转化链路，可点击其他相邻价态/类别节点继续探究。
                    </div>
                  )}
                </div>
              ) : (
                /* 路径推演指引 */
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-amber-700" />
                    已进入路径推演模式：请在下方矩阵中点击任意第二个物质节点，即刻获得转化试剂、配平方程式与电子转移！
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold">
                    <span className="px-2 py-0.5 rounded bg-white border border-amber-200 text-amber-900">
                      共 {currentConfig.transformations.length} 条
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 border border-emerald-200 text-emerald-800">
                      ↔ 横向同价 {directionSummary.sameValenceCount} 条
                    </span>
                    <span className="px-2 py-0.5 rounded bg-rose-100 border border-rose-200 text-rose-800">
                      ↕ 纵向变价 {directionSummary.redoxShiftCount} 条
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 2D 矩阵 Grid Table + SVG 转化网叠层 */}
          <div className="flex-1 min-h-0 border border-slate-200 rounded-xl bg-white p-3 overflow-auto shadow-2xs">
            <div
              ref={tableWrapperRef}
              className="relative isolate min-h-full"
              style={{ minWidth: `${136 + activeCategories.length * 140}px` }}
            >
              <ValenceNetworkOverlay
                containerRef={tableWrapperRef}
                nodeElementsRef={nodeElementsRef}
                items={currentConfig.items}
                transformations={currentConfig.transformations}
                selectedSubstance={selectedSubstance}
                targetSubstance={targetSubstance}
                activePairTransformation={activePairTransformation}
                multiStepPath={multiStepPath}
                visible={showNetwork && !customItems}
              />
              <table className="w-full h-full border-collapse select-none relative">
              <thead>
                <tr>
                  <th className="p-2.5 border border-slate-200 bg-slate-100 text-xs font-bold text-slate-700 min-w-[132px] w-36 whitespace-nowrap sticky top-0 left-0 z-40 text-center shadow-2xs">
                    <div className="flex flex-col items-center">
                      <span className="text-[11px] text-indigo-700 font-bold">化合价 (纵向升降)</span>
                      <span className="text-[10px] text-slate-500 font-normal">＼ 物质类别 (横向通性)</span>
                    </div>
                  </th>
                  {activeCategories.map(cat => (
                    <th
                      key={cat}
                      className="p-2.5 border border-slate-200 bg-slate-100 text-xs font-bold text-slate-800 text-center sticky top-0 z-30 shadow-2xs"
                    >
                      <div className="flex flex-col items-center gap-0.5">
                        <span>{cat}</span>
                        <span className="text-[9px] text-slate-400 font-normal">
                          {cat === '单质'
                            ? '基准态'
                            : cat.includes('氢化物')
                            ? '负氢/气态氢'
                            : cat.includes('氢氧化物')
                            ? '碱 / 两性 / 含氧酸'
                            : cat.includes('氧化物')
                            ? '金属/非金属氧化物'
                            : cat.includes('含氧酸')
                            ? '含氧酸'
                            : '含氧酸盐/无氧酸盐'}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sortedValences.map(v => {
                  const isMax = v === maxValence && (maxValence > 0 || selectedSymbol === 'F')
                  const isMin = v === minValence
                  const isZero = v === 0
                  const isMixed = Math.abs(v - 2.67) < 0.02

                  return (
                    <tr key={v}>
                      {/* Y 轴化合价行首表头 */}
                      <td className="p-2.5 border border-slate-200 bg-slate-50 text-center min-w-[132px] w-36 whitespace-nowrap sticky left-0 z-30">
                        <div className="flex flex-col items-center justify-center gap-1">
                          <span
                            className={`px-3 py-0.5 rounded-full text-xs font-mono font-bold border ${
                              v > 0
                                ? 'bg-rose-50 text-rose-700 border-rose-200'
                                : v < 0
                                ? 'bg-blue-50 text-blue-700 border-blue-200'
                                : 'bg-slate-200 text-slate-800 border-slate-300 ring-2 ring-slate-400/30'
                            }`}
                          >
                            {formatValenceLabel(v)} 价
                          </span>
                          <span className="text-[9px] font-medium text-slate-500">
                            {isMixed
                              ? '混合价 · 具双重性'
                              : isMax
                              ? '最高价 · 该元素仅降价'
                              : isMin
                              ? '最低价 · 该元素仅升价'
                              : isZero
                              ? '单质 · 基准价态'
                              : '中间价 · 具双重性'}
                          </span>
                        </div>
                      </td>

                      {/* X 轴各类别单元格 */}
                      {activeCategories.map(cat => {
                        const nodes = getItems(v, cat)
                        const hasNodes = nodes.length > 0
                        return (
                          <td
                            key={cat}
                            className={`p-2 border border-slate-200 text-center transition-all align-middle ${
                              hasNodes ? 'bg-white' : 'bg-slate-50/40'
                            }`}
                          >
                            {hasNodes ? (
                              <div className="flex flex-col items-center justify-center gap-2 py-1">
                                {nodes.map(node => {
                                  const isSelected = selectedSubstance?.substance === node.substance
                                  const isTarget = targetSubstance?.substance === node.substance

                                  // 判断与当前焦点物质的关系
                                  let directionHint = ''
                                  if (selectedSubstance && !isSelected && !isTarget) {
                                    if (node.valence > selectedSubstance.valence) {
                                      directionHint = '↑ 氧化产物'
                                    } else if (node.valence < selectedSubstance.valence) {
                                      directionHint = '↓ 还原产物'
                                    } else {
                                      directionHint = '↔ 酸碱/水化'
                                    }
                                  }

                                  return (
                                    <div
                                      key={node.substance}
                                      ref={registerNodeRef(node.substance)}
                                      onClick={() => handleNodeClick(node)}
                                      className={`w-full max-w-[160px] p-2 rounded-xl border transition-all cursor-pointer flex flex-col items-center gap-1.5 relative z-20 group ${
                                        isSelected
                                          ? 'bg-indigo-50 border-indigo-500 shadow-sm ring-2 ring-indigo-400/50 scale-[1.02]'
                                          : isTarget
                                          ? 'bg-amber-50 border-amber-500 shadow-sm ring-2 ring-amber-400/50 scale-[1.02]'
                                          : 'bg-slate-50 border-slate-200 hover:bg-indigo-50/60 hover:border-indigo-300'
                                      }`}
                                    >
                                      {/* 方向指引微标 */}
                                      {directionHint && (
                                        <span className="absolute -top-2 -right-1 text-[8px] px-1 py-0.2 rounded-full font-bold bg-amber-100 text-amber-900 border border-amber-300 opacity-0 group-hover:opacity-100 transition-opacity">
                                          {directionHint}
                                        </span>
                                      )}

                                      <div className="flex items-center justify-between w-full">
                                        <ChemicalFormula formula={node.substance} className="font-bold text-xs text-slate-900" />
                                        <span
                                          className="w-2.5 h-2.5 rounded-full inline-block border border-slate-300 shrink-0"
                                          style={{ backgroundColor: node.rgbColor || '#CBD5E1' }}
                                          title={`外观色泽: ${node.colorText}`}
                                        />
                                      </div>

                                      <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium truncate max-w-[140px] ${node.colorStyle}`}>
                                        {node.colorText}
                                      </span>

                                      {(node.isOxidant || node.isReductant) && (
                                        <div className="flex items-center gap-1 mt-0.5">
                                          {node.isOxidant && (
                                            <span className="text-[9px] px-1 py-0.2 bg-rose-100 text-rose-800 rounded font-bold border border-rose-200">
                                              氧化性
                                            </span>
                                          )}
                                          {node.isReductant && (
                                            <span className="text-[9px] px-1 py-0.2 bg-blue-100 text-blue-800 rounded font-bold border border-blue-200">
                                              还原性
                                            </span>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  )
                                })}
                              </div>
                            ) : (
                              <span className="text-slate-300 text-xs font-mono">—</span>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  )
                })}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. 视角 B: 踩分点规范手算演练 */}
      {mainView === 'scoring' && (
        <div className="w-full h-full p-6 bg-slate-50 overflow-y-auto flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 shrink-0">
            <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-indigo-600" />
              无机元素高考踩分点规范手算演练
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              高考踩分要点 · 离子方程式与规范书写
            </span>
          </div>

          {quizData && quizData.scoringSteps.length > 0 ? (
            <div className="max-w-4xl mx-auto w-full">
              <ScoringCardSection steps={quizData.scoringSteps} />
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 text-sm bg-white rounded-xl border border-slate-200">
              当前暂无踩分点手算题目
            </div>
          )}
        </div>
      )}

      {/* 3. 视角 C: 母题情境变式演练 */}
      {mainView === 'quiz' && (
        <div className="w-full h-full p-6 bg-slate-50 overflow-y-auto flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 shrink-0">
            <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-600" />
              母题高频考点情境变式演练
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              变式强化 · 工业流程与选择题压轴
            </span>
          </div>

          {quizData && quizData.variantQuizzes && quizData.variantQuizzes.length > 0 ? (
            <div className="max-w-4xl mx-auto w-full">
              <GaokaoVariantQuiz quizzes={quizData.variantQuizzes} />
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 text-sm bg-white rounded-xl border border-slate-200">
              当前暂无变式试题数据
            </div>
          )}
        </div>
      )}
    </div>
  )

  // 组装标准 ThreePanel
  return (
    <div className="w-full h-full flex flex-col font-sans text-slate-900 bg-slate-100 overflow-hidden select-none">
      <GaokaoToolHeader
        modelId="model-valence-matrix"
        viewMode={mainView === 'matrix' ? 0 : mainView === 'scoring' ? 1 : 2}
        onViewModeChange={m => {
          setMainView(m === 0 ? 'matrix' : m === 1 ? 'scoring' : 'quiz')
        }}
      />
      <div className="flex-1 overflow-hidden">
        <ThreePanel
          left={leftContent}
          center={centerContent}
          right={
            <ValenceRightPanel
              currentConfig={currentConfig}
              selectedSubstance={selectedSubstance}
              targetSubstance={targetSubstance}
              activePairTransformation={activePairTransformation}
            />
          }
        />
      </div>
    </div>
  )
}
