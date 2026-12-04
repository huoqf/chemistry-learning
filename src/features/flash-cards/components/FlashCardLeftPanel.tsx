import { Shuffle } from 'lucide-react'
import {
  LeftPanel,
  LeftPanelSection,
  Button,
  SegmentedControl,
  OptionButton,
} from '@/components/UI'
import { FLASH_CARD_CATEGORIES } from '../constants'
import type { FlashCard, FlashCardCategory, FlashCardStudyMode } from '../types'
import type { FlashCardQuizStats } from '../hooks/useFlashCardChemistry'

interface FlashCardLeftPanelProps {
  studyMode: FlashCardStudyMode
  quizStats: FlashCardQuizStats
  category: FlashCardCategory
  cards: FlashCard[]
  currentIndex: number
  totalCards: number
  onChangeStudyMode: (mode: FlashCardStudyMode) => void
  onChangeCategory: (cat: FlashCardCategory) => void
  onSelectCard: (index: number) => void
  onRandomCard: () => void
}

const STUDY_MODE_OPTIONS = [
  { label: '系统精学', value: 'study' },
  { label: '易错自测', value: 'quiz' },
]

export function FlashCardLeftPanel({
  studyMode,
  quizStats,
  category,
  cards,
  currentIndex,
  totalCards,
  onChangeStudyMode,
  onChangeCategory,
  onSelectCard,
  onRandomCard,
}: FlashCardLeftPanelProps) {
  const accuracy =
    quizStats.answered > 0
      ? Math.round((quizStats.correct / quizStats.answered) * 100)
      : 0

  return (
    <LeftPanel>
      <LeftPanelSection compact title="学习模式">
        <SegmentedControl
          options={STUDY_MODE_OPTIONS}
          value={studyMode}
          onChange={(val) => onChangeStudyMode(val as FlashCardStudyMode)}
        />
        {studyMode === 'quiz' ? (
          <div className="flex flex-col gap-1.5 pt-1">
            <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-xs text-indigo-800">
              <span>
                已测 <strong>{quizStats.answered}</strong> 题 · 正确{' '}
                <strong>{quizStats.correct}</strong>
              </span>
              <span className="font-semibold">
                {quizStats.answered > 0 ? `${accuracy}%` : '--'}
              </span>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={onRandomCard}
              className="w-full"
            >
              <Shuffle className="w-3.5 h-3.5 mr-1.5" />
              随机抽测一题
            </Button>
          </div>
        ) : (
          <p className="text-[11px] text-neutral-500 leading-relaxed">
            精学模式默认展开右屏解析与分阶段动画，适合系统梳理易错点与答题模板。
          </p>
        )}
      </LeftPanelSection>

      <LeftPanelSection compact title="考点分类筛选">
        <div className="grid grid-cols-2 gap-1.5">
          {FLASH_CARD_CATEGORIES.map((cat) => (
            <OptionButton
              key={cat.value}
              label={cat.label}
              selected={category === cat.value}
              onClick={() => onChangeCategory(cat.value)}
              className="!px-2 !py-1.5 !text-xs text-center justify-center"
            />
          ))}
        </div>
      </LeftPanelSection>

      <LeftPanelSection
        compact
        title={`考点与模板列表 (${totalCards})`}
        subtitle={studyMode === 'study' ? '点击切换精学专题' : '自测模式切换自动锁定解析'}
      >
        <div className="flex flex-col gap-1.5">
          {cards.map((card, idx) => {
            const isSelected = idx === currentIndex
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectCard(idx)}
                className={`w-full shrink-0 text-left px-2.5 py-2 rounded-lg text-xs transition-colors border flex items-start gap-1.5 ${
                  isSelected
                    ? 'bg-primary-50 border-primary-300 text-primary-700 font-semibold shadow-2xs'
                    : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50 hover:border-neutral-300'
                }`}
              >
                <span className="font-mono text-[11px] opacity-65 shrink-0 pt-0.5">
                  {idx + 1}.
                </span>
                <span className="leading-snug">{card.title}</span>
              </button>
            )
          })}
        </div>
      </LeftPanelSection>

      <LeftPanelSection compact title="教学思考与探究提示">
        <div className="text-xs text-neutral-600 leading-relaxed space-y-1.5">
          <p>
            <strong className="text-neutral-800">实验条件：</strong>
            关注常温/加热、浓度差异、溶液酸碱性及表面钝化膜等限定条件。
          </p>
          <p>
            <strong className="text-neutral-800">核心设问：</strong>
            为何现象看似相同（如褪色、沉淀溶解），微观粒子与反应机理却截然不同？
          </p>
          <p>
            <strong className="text-neutral-800">观察指引：</strong>
            拖动或点击中屏底部阶段节点，对比操作规范与化学量变化，再结合右屏模板校准表述。
          </p>
        </div>
      </LeftPanelSection>
    </LeftPanel>
  )
}
