import type { FlashCard } from '../types'
import { FormulaSection, GaokaoSection, WarningSection, KatexText, Button } from '@/components/UI'
import { parseChemicalEquationEntry } from '../utils/equationParser'
import { BookOpen, ListChecks, Lock, Eye } from 'lucide-react'
import { getKnowledgeNode } from '@/data/knowledgeTree'
import { useNavigate } from 'react-router-dom'

interface FlashCardRightPanelProps {
  card: FlashCard
  isRevealed: boolean
  onToggleReveal: () => void
}

export function FlashCardRightPanel({ card, isRevealed, onToggleReveal }: FlashCardRightPanelProps) {
  const navigate = useNavigate()

  const warnings = [
    {
      text: card.warningTip,
      level: 'warning' as const,
    },
  ]

  const hasTemplateSteps = Boolean(card.templateSteps && card.templateSteps.length > 0)

  const formulas = (card.chemicalEquations || []).map((eq, idx) => {
    const { latex, note } = parseChemicalEquationEntry(eq)
    return {
      name: `核心化学反应 ${idx + 1}`,
      latex,
      note,
      level: 'core' as const,
    }
  })

  const gaokaoPoints = [
    {
      text: card.examPoint,
      importance: 'gaokao' as const,
    },
  ]

  return (
    <div className="w-full max-w-full min-w-0 flex flex-col gap-3 p-4">
      {!isRevealed ? (
        <div className="w-full min-w-0 max-w-full p-4 bg-white rounded-xl border border-dashed border-indigo-300 flex flex-col items-center text-center gap-2.5 shadow-2xs">
          <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
            <Lock className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-800 text-sm">自测排雷中</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            请先在中屏观察实验过程动画并独立完成 A/B 选项判断；作答或点击查看解析后，将立即解锁「高考避坑红线」「规范答题三步模板」与「核心化学方程式」。
          </p>
          <Button variant="primary" size="sm" onClick={onToggleReveal} className="mt-1">
            <Eye className="w-4 h-4 mr-1" />
            查看解析与规范
          </Button>
        </div>
      ) : (
        <>
          <div className="w-full min-w-0 max-w-full p-3 bg-indigo-50/60 rounded-xl border border-indigo-200 flex flex-col gap-1.5 shadow-2xs">
            <h4 className="font-bold text-indigo-950 text-xs flex items-center gap-1.5 border-b border-indigo-200/60 pb-1">
              <span>核心原理解析</span>
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed">
              <KatexText text={card.explanation} />
            </p>
          </div>

          <div className="w-full min-w-0 max-w-full">
            <WarningSection warnings={warnings} />
          </div>

          {hasTemplateSteps && (
            <div className="w-full min-w-0 max-w-full p-3 bg-amber-50/60 rounded-xl border border-amber-200 flex flex-col gap-2.5 shadow-2xs">
              <h4 className="font-bold text-amber-950 text-xs flex items-center gap-1.5 border-b border-amber-200/60 pb-1.5">
                <ListChecks className="w-4 h-4 text-amber-600 shrink-0" />
                <span>新高考规范答题标准流程 (踩分三步法)</span>
              </h4>
              <div className="flex flex-col gap-2 w-full min-w-0">
                {card.templateSteps!.map((step) => (
                  <div
                    key={step.step}
                    className="flex items-start gap-2 p-2 rounded-lg bg-white/90 border border-amber-100 text-xs text-neutral-800 shadow-2xs"
                  >
                    <span className="shrink-0 w-5 h-5 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center text-[10px] mt-0.5">
                      {step.step}
                    </span>
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="font-bold text-amber-900 mb-0.5">
                        <KatexText text={step.title} />
                      </span>
                      <span className="text-neutral-700 leading-relaxed text-[11px] break-words">
                        <KatexText text={step.desc} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {formulas.length > 0 && (
            <div className="w-full min-w-0 max-w-full">
              <FormulaSection formulas={formulas} />
            </div>
          )}

          <div className="w-full min-w-0 max-w-full">
            <GaokaoSection points={gaokaoPoints} />
          </div>
        </>
      )}

      <div className="w-full min-w-0 max-w-full p-3 bg-white rounded-xl border border-neutral-200 flex flex-col gap-2 shadow-2xs">
        <h4 className="font-bold text-neutral-800 text-xs flex items-center gap-1.5 border-b border-neutral-100 pb-1">
          <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>关联教材知识节点 ({card.relatedKnowledgeIds.length})</span>
        </h4>
        <div className="flex flex-col gap-1.5 w-full min-w-0">
          {card.relatedKnowledgeIds.map((kid) => {
            const knode = getKnowledgeNode(kid)
            const animId = knode?.animationIds?.[0]
            return (
              <button
                key={kid}
                type="button"
                onClick={() => {
                  if (animId) navigate(`/animation/${animId}`)
                  else navigate('/')
                }}
                className="w-full min-w-0 p-2.5 rounded-lg bg-indigo-50/60 hover:bg-indigo-100/80 border border-indigo-100 text-xs flex items-center justify-between text-indigo-950 transition-colors text-left group cursor-pointer"
              >
                <div className="flex flex-col min-w-0 flex-1 mr-2">
                  <span className="font-semibold group-hover:text-indigo-700 truncate">{knode ? knode.title : kid}</span>
                  <span className="text-[10px] text-indigo-500 font-mono truncate">
                    {knode ? `${knode.chapter} · ${knode.module}` : '教材考点'}
                  </span>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-200/50 text-indigo-700 font-semibold group-hover:bg-indigo-600 group-hover:text-white transition-colors shrink-0">
                  去学习
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
