/**
 * @file src/features/gaokaoFinale/DeconstructionView.tsx
 * @description 模式 A：化学压轴题双向深度拆解视图（5 模块 + 站内 19 大母题与动画联动 + 红线自检）。
 */

import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react'
import { ConditionTable } from '@/features/gaokaoFinale/shared/ConditionTable'
import { ExamFigureGallery } from '@/features/gaokaoFinale/shared/ExamFigureGallery'
import { ExtensionBlock } from '@/features/gaokaoFinale/shared/ExtensionBlock'
import { FinaleChemText } from '@/features/gaokaoFinale/shared/FinaleChemText'
import { ProgressiveHintDeck } from '@/features/gaokaoFinale/shared/ProgressiveHintDeck'
import {
  getProvinceMeta,
  getQuestionFormatMeta,
} from '@/chemistry/gaokaoFinaleIndex'
import { validateProblemRedlines } from '@/chemistry/gaokaoFinaleValidator'
import type { FinaleProblem } from '@/types/gaokaoFinale'

interface DeconstructionViewProps {
  readonly problem: FinaleProblem
  readonly unlockedHintLevel: number
  readonly isBookmarked: boolean
  readonly isMastered: boolean
  readonly onUnlockNextHint: () => void
  readonly onResetHints: () => void
  readonly onToggleBookmark: () => void
  readonly onToggleMastered: () => void
  readonly onSwitchToCoach: () => void
}

export function DeconstructionView({
  problem,
  unlockedHintLevel,
  isBookmarked,
  isMastered,
  onUnlockNextHint,
  onResetHints,
  onToggleBookmark,
  onToggleMastered,
  onSwitchToCoach,
}: DeconstructionViewProps) {
  const [showOfficialAnswer, setShowOfficialAnswer] = useState(false)
  const [showVariantRef, setShowVariantRef] = useState(false)

  const report = useMemo(() => validateProblemRedlines(problem), [problem])
  const formatMeta = getQuestionFormatMeta(problem.questionFormat)
  const provinceMeta = getProvinceMeta(problem.province)

  const anchorBadge =
    problem.answerAnchorStatus === 'docx_verified'
      ? {
          label: '原卷解析答案已核对',
          cls: 'border-emerald-300 bg-emerald-50 text-emerald-800',
        }
      : problem.answerAnchorStatus === 'docx_typo_fixed'
        ? {
            label: '原卷答案已核对（已修正排版笔误）',
            cls: 'border-sky-300 bg-sky-50 text-sky-800',
          }
        : {
            label: '未提供参考答案，关键数值与临界条件请二次核对',
            cls: 'border-amber-300 bg-amber-50 text-amber-800',
          }

  const { onion, conditionTable, logicSteps, hintCards, microVariant } =
    problem.deconstruction

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      {/* 题头卡片 */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span
                className={`rounded-full border px-3 py-0.5 font-semibold ${provinceMeta.badgeClass}`}
              >
                {provinceMeta.badgeLabel ?? provinceMeta.label}
              </span>
              <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 font-semibold text-indigo-700">
                {problem.year} {problem.paper} · 第 {problem.questionNumber} 题
              </span>
              <span
                className={`rounded-full border px-3 py-0.5 font-semibold ${formatMeta.badgeClass}`}
              >
                {formatMeta.label}
              </span>
              <span className="rounded-full bg-neutral-100 px-3 py-0.5 text-neutral-700">
                {problem.topicLabel}
              </span>
              <span className="rounded-full bg-neutral-100 px-3 py-0.5 text-neutral-700">
                {problem.totalScore} 分
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold text-neutral-900">
              {problem.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleBookmark}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                isBookmarked
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              {isBookmarked ? '已收藏' : '收藏'}
            </button>
            <button
              type="button"
              onClick={onToggleMastered}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                isMastered
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isMastered ? '已掌握' : '标记掌握'}
            </button>
            <button
              type="button"
              onClick={onSwitchToCoach}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              进入教练模式陪练
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 锚定与红线状态 */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-[length:var(--finale-meta-size)]">
          <span
            className={`rounded-full border px-3 py-1 font-medium ${anchorBadge.cls}`}
          >
            {anchorBadge.label}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-medium ${
              report.passed
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-rose-300 bg-rose-50 text-rose-800'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            课标红线自检：
            {report.passed ? '通过（0 违规）' : `${report.errors.length} 项待修`}
          </span>
          <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-neutral-600">
            胜负手 {report.decisiveMoveCount} 处 · 拓展隔离{' '}
            {report.isolatedExtensionCount} 处
          </span>
        </div>

        {problem.answerAnchorNote && (
          <div className="mt-3.5 rounded-lg border border-sky-200 bg-sky-50/70 px-4 py-3 text-[length:var(--finale-sub-size)] leading-relaxed text-sky-900">
            <span className="font-semibold text-sky-800">校对与锚定说明：</span>
            <FinaleChemText text={problem.answerAnchorNote} inline />
          </div>
        )}

        {/* 原题题干 */}
        <div className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50/80 p-5">
          <div className="mb-2.5 text-sm font-semibold text-neutral-600">
            原题题干（原卷归档：{problem.sourceDoc} · {problem.sourcePages}）
          </div>
          <FinaleChemText
            text={problem.stem}
            className="space-y-2 text-[length:var(--finale-body-size)] leading-8 text-neutral-900"
          />
          <ExamFigureGallery figures={problem.stemImages} className="mt-4" />
        </div>

        {/* 默认折叠核对参考答案 */}
        <div className="mt-3.5">
          <button
            type="button"
            onClick={() => setShowOfficialAnswer((prev) => !prev)}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            {showOfficialAnswer
              ? '▾ 收起核对参考答案'
              : '▸ 查看核对参考答案（建议先看拆解或提示卡）'}
          </button>
          {showOfficialAnswer && (
            <div className="mt-2.5 rounded-lg border border-emerald-200 bg-emerald-50/60 p-4">
              <FinaleChemText
                text={problem.officialAnswer}
                className="space-y-1.5 text-[length:var(--finale-body-size)] leading-relaxed text-emerald-950"
              />
              <ExamFigureGallery figures={problem.answerImages} className="mt-3" />
            </div>
          )}
        </div>
      </section>

      {/* 模块 1：出题人视角——剥洋葱 */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div>
          <span className="text-sm font-semibold text-indigo-600">模块 1</span>
          <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
            出题人视角 —— 剥洋葱（正向包装还原）
          </h2>
        </div>

        <div>
          <h3 className="mb-3 text-base font-semibold text-neutral-800">
            底层母题（点击可直达站内母题工具或交互动画）
          </h3>
          <div className="grid gap-3.5 md:grid-cols-3">
            {onion.baseModels.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-xl border border-neutral-200 bg-neutral-50/60 p-4"
              >
                <div className="text-sm font-semibold text-indigo-700">
                  母题 {idx + 1} · <FinaleChemText text={item.name} inline />
                </div>
                <div className="mt-1 text-[length:var(--finale-meta-size)] text-neutral-600">
                  {item.textbookModule}
                </div>
                <FinaleChemText
                  text={item.coreIdea}
                  className="mt-2.5 flex-1 text-[length:var(--finale-sub-size)] text-neutral-800"
                />
                {item.relatedRoute && (
                  <Link
                    to={item.relatedRoute}
                    className="mt-3.5 inline-flex items-center gap-1.5 self-start rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-[length:var(--finale-meta-size)] font-medium text-indigo-700 transition hover:bg-indigo-50"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {item.relatedRouteLabel ?? '打开配套交互工具'}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4">
            <h3 className="text-base font-semibold text-sky-900">
              知识拼接点（用什么接口焊在一起）
            </h3>
            <ul className="mt-2.5 space-y-2 text-[length:var(--finale-sub-size)] text-neutral-800">
              {onion.stitchingPoints.map((pt, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-semibold text-sky-700">{idx + 1}.</span>
                  <FinaleChemText text={pt} inline />
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
            <h3 className="text-base font-semibold text-amber-900">
              外观伪装术（外壳与设问诱导）
            </h3>
            <ul className="mt-2.5 space-y-2 text-[length:var(--finale-sub-size)] text-neutral-800">
              {onion.disguises.map((dg, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-semibold text-amber-700">
                    {idx + 1}.
                  </span>
                  <FinaleChemText text={dg} inline />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 模块 2：审题人视角——条件翻译表 */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div>
          <span className="text-sm font-semibold text-indigo-600">模块 2</span>
          <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
            审题人视角 —— 条件翻译表（逆向破题地图）
          </h2>
        </div>
        <ConditionTable rows={conditionTable} />
      </section>

      {/* 模块 3：逻辑主线与“胜负手”标注 */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div>
          <span className="text-sm font-semibold text-indigo-600">模块 3</span>
          <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
            逻辑主线与“破题胜负手”标注
          </h2>
        </div>

        <div className="space-y-4">
          {logicSteps.map((step, idx) => (
            <div
              key={step.id}
              className={`rounded-xl border p-4 md:p-5 ${
                step.isDecisiveMove
                  ? 'border-amber-300 bg-amber-50/40'
                  : 'border-neutral-200 bg-neutral-50/40'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                    {idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-neutral-900">
                    <FinaleChemText text={step.title} inline />
                  </h3>
                  {step.isDecisiveMove && (
                    <span className="rounded-full border border-amber-400 bg-amber-100 px-2.5 py-0.5 text-[length:var(--finale-meta-size)] font-bold text-amber-900">
                      破题胜负手
                    </span>
                  )}
                </div>
                {step.scorePoint && (
                  <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[length:var(--finale-meta-size)] font-medium text-neutral-600">
                    {step.scorePoint}
                  </span>
                )}
              </div>

              {step.motivation && (
                <div className="mt-3 rounded-lg border border-indigo-200 bg-indigo-50/60 px-4 py-3 text-[length:var(--finale-sub-size)] text-indigo-950">
                  <span className="font-semibold text-indigo-800">
                    思考动机：
                  </span>
                  <FinaleChemText text={step.motivation} inline />
                </div>
              )}

              <FinaleChemText
                text={step.derivation}
                className="mt-3 space-y-2 text-[length:var(--finale-body-size)] text-neutral-800"
              />

              {step.extensionNote && (
                <ExtensionBlock content={step.extensionNote} />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 模块 4：苏格拉底阶梯提示卡 */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div>
          <span className="text-sm font-semibold text-indigo-600">模块 4</span>
          <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
            苏格拉底阶梯提示卡（供家长 / 学生自练）
          </h2>
        </div>
        <ProgressiveHintDeck
          cards={hintCards}
          unlockedLevel={unlockedHintLevel}
          onUnlockNext={onUnlockNextHint}
          onReset={onResetHints}
        />
      </section>

      {/* 模块 5：结构脱敏微变式口述题 */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-sm font-semibold text-indigo-600">模块 5</span>
            <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
              结构脱敏 —— 口述微变式训练
            </h2>
          </div>
          <span className="rounded-full border border-neutral-300 bg-neutral-100 px-3 py-1 text-[length:var(--finale-meta-size)] font-medium text-neutral-700">
            微变式口述训练 · 非原题
          </span>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 md:p-5">
          <div className="text-base font-bold text-neutral-900">
            {microVariant.title}
          </div>
          <FinaleChemText
            text={microVariant.statement}
            className="mt-2 text-[length:var(--finale-body-size)] text-neutral-800"
          />
          <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-[length:var(--finale-sub-size)] text-emerald-950">
            <span className="font-semibold text-emerald-800">口述要求：</span>
            <FinaleChemText text={microVariant.oralRequirement} inline />
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setShowVariantRef((prev) => !prev)}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            {showVariantRef ? '▾ 收起参考切入思路' : '▸ 查看参考切入思路'}
          </button>
          {showVariantRef && (
            <div className="mt-2.5 rounded-lg border border-indigo-200 bg-indigo-50/50 p-4">
              <FinaleChemText
                text={microVariant.referenceApproach}
                className="text-[length:var(--finale-sub-size)] text-neutral-800"
              />
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
