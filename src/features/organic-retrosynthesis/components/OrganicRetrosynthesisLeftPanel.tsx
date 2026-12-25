import { RotateCcw } from 'lucide-react'
import { LeftPanel, LeftPanelSection, ToggleSwitch } from '@/components/UI'
import { RETRO_MODELS_DATA, RETRO_MODEL_ORDER } from '../data/retrosynthesisData'
import type {
  RetrosynthesisModelData,
  RetrosynthesisModelId,
  SyllabusTierLevel,
} from '../types'

const SYLLABUS_TIER_META: Record<
  SyllabusTierLevel,
  { label: string; chip: string; text: string }
> = {
  textbook: {
    label: '教材主线',
    chip: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    text: 'text-neutral-700',
  },
  'info-item': {
    label: '信息题素材',
    chip: 'bg-amber-50 text-amber-700 border-amber-200',
    text: 'text-neutral-700',
  },
  beyond: {
    label: '超纲',
    chip: 'bg-danger-50 text-danger-700 border-danger-200',
    text: 'text-neutral-700',
  },
}

interface OrganicRetrosynthesisLeftPanelProps {
  modelId: RetrosynthesisModelId
  onSelectModel: (id: RetrosynthesisModelId) => void
  currentModel: RetrosynthesisModelData
  showCrashContrast: boolean
  onToggleCrashContrast: (next: boolean) => void
  showCheatSheet: boolean
  onToggleCheatSheet: (next: boolean) => void
  quizMaskMode: boolean
  onToggleQuizMaskMode: (next: boolean) => void
  onResetAll: () => void
}

export function OrganicRetrosynthesisLeftPanel({
  modelId,
  onSelectModel,
  currentModel,
  showCrashContrast,
  onToggleCrashContrast,
  showCheatSheet,
  onToggleCheatSheet,
  quizMaskMode,
  onToggleQuizMaskMode,
  onResetAll,
}: OrganicRetrosynthesisLeftPanelProps) {
  const resetAction = (
    <button
      type="button"
      onClick={onResetAll}
      title="重置状态"
      aria-label="重置状态"
      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-neutral-600 hover:text-primary-700 hover:bg-primary-50 border border-neutral-200 transition-colors cursor-pointer"
    >
      <RotateCcw className="w-3 h-3" />
      <span>重置</span>
    </button>
  )

  return (
    <LeftPanel>
      {/* 1. 合成母题模型选择（先选模型，再看对应课标层级归属） */}
      <LeftPanelSection title="有机合成探究模型" action={resetAction}>
        <div className="flex flex-col gap-1.5">
          {RETRO_MODEL_ORDER.map((id) => {
            const item = RETRO_MODELS_DATA[id]
            const isSelected = id === modelId
            const isTextbook = item.difficulty === '教材主线'
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectModel(id)}
                className={`w-full px-3 py-2 rounded-lg text-left border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-primary-50 text-primary-700 border-primary-600 font-semibold'
                    : 'bg-white text-neutral-700 hover:bg-neutral-50 border-neutral-200 font-medium'
                }`}
              >
                <span className="text-[12.5px] truncate">{item.shortName}</span>
                <span
                  className={`text-[10.5px] px-1.5 py-0.5 rounded shrink-0 border font-medium ${
                    isTextbook
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}
                >
                  {item.difficulty}
                </span>
              </button>
            )
          })}
        </div>

        {/* 所选模型的课标层级说明（平铺分割线，不套嵌套框） */}
        <div className="mt-3 pt-2.5 border-t border-neutral-100 flex flex-col gap-1.5">
          {currentModel.syllabusTiers.map((tier) => {
            const meta = SYLLABUS_TIER_META[tier.level]
            return (
              <div key={tier.level} className="flex items-start gap-1.5">
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold shrink-0 mt-0.5 ${meta.chip}`}
                >
                  {meta.label}
                </span>
                <span className={`text-[11px] leading-relaxed ${meta.text}`}>
                  {tier.techniques.join('、')}
                </span>
              </div>
            )
          })}
        </div>
      </LeftPanelSection>

      {/* 2. 探究辅助与自测（标准 ToggleSwitch，步骤切换统一归底栏与路线图） */}
      <LeftPanelSection title="探究辅助与自测">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-neutral-700">未保护 / 错路风险对照</span>
            <ToggleSwitch
              checked={showCrashContrast}
              onChange={onToggleCrashContrast}
              ariaLabel="未保护 / 错路风险对照"
            />
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-neutral-700">路线遮罩默写自测</span>
            <ToggleSwitch
              checked={quizMaskMode}
              onChange={onToggleQuizMaskMode}
              ariaLabel="路线遮罩默写自测"
            />
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-neutral-700">保护基与定位顺序速查表</span>
            <ToggleSwitch
              checked={showCheatSheet}
              onChange={onToggleCheatSheet}
              ariaLabel="保护基与定位顺序速查表"
            />
          </div>
        </div>
      </LeftPanelSection>

      {/* 3. 教学思考与探究提示（严格对齐 08_THREE_PANEL_RULES.md §2.5） */}
      <LeftPanelSection title="教学思考与探究提示">
        <div className="space-y-2 text-[11.5px] text-neutral-600 leading-relaxed">
          <div>
            <span className="font-semibold text-neutral-800">实验条件：</span>
            {currentModel.teachingPrompt.condition}
          </div>
          <div>
            <div className="font-semibold text-neutral-800 mb-1">核心设问：</div>
            <ul className="list-disc pl-4 space-y-1">
              {currentModel.teachingPrompt.questions.map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="font-semibold text-neutral-800">观察指引：</span>
            {currentModel.teachingPrompt.observation}
          </div>
        </div>
      </LeftPanelSection>
    </LeftPanel>
  )
}
