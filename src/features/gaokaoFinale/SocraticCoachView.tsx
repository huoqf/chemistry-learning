/**
 * @file src/features/gaokaoFinale/SocraticCoachView.tsx
 * @description 模式 B：化学苏格拉底教练互动通关视图（锁死答案、150 字单步提问、四维错因诊断、需接入大模型）。
 */

import { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Lock,
  PlugZap,
  RotateCcw,
  Send,
  Settings2,
} from 'lucide-react'
import {
  LLM_PROVIDER_PRESETS,
  runCoachTurn,
} from '@/features/gaokaoFinale/coachService'
import { ErrorDiagnosisBadge } from '@/features/gaokaoFinale/shared/ErrorDiagnosisBadge'
import { ExamFigureGallery } from '@/features/gaokaoFinale/shared/ExamFigureGallery'
import { FinaleChemText } from '@/features/gaokaoFinale/shared/FinaleChemText'
import {
  getProvinceMeta,
  getQuestionFormatMeta,
} from '@/chemistry/gaokaoFinaleIndex'
import {
  ALL_ERROR_CATEGORIES,
  ERROR_CATEGORY_META,
} from '@/chemistry/socraticCoachEngine'
import type {
  CoachMessage,
  ErrorCategory,
  FinaleProblem,
  LlmConfig,
  LlmConnectionInfo,
  ProblemCoachSession,
} from '@/types/gaokaoFinale'

interface SocraticCoachViewProps {
  readonly problem: FinaleProblem
  readonly session: ProblemCoachSession | undefined
  readonly llmConfig: LlmConfig
  readonly connectionInfo: LlmConnectionInfo
  readonly onInitSession: () => void
  readonly onAppendMessages: (
    messages: readonly CoachMessage[],
    nextStepIndex: number,
    completed: boolean,
    newDiagnostic?: ErrorCategory,
  ) => void
  readonly onResetSession: () => void
  readonly onSetLlmConfig: (partial: Partial<LlmConfig>) => void
  readonly onCheckConnection: () => void
  readonly onSwitchToDeconstruct: () => void
}

function buildMessage(
  problemId: string,
  role: 'student' | 'coach',
  content: string,
  checkpointIndex: number,
  extra?: { errorCategory?: ErrorCategory; charCount?: number },
): CoachMessage {
  const now = Date.now()
  return {
    id: `${problemId}-${role}-${now}-${Math.random().toString(36).slice(2, 7)}`,
    role,
    content,
    timestamp: now,
    checkpointIndex,
    ...extra,
  }
}

export function SocraticCoachView({
  problem,
  session,
  llmConfig,
  connectionInfo,
  onInitSession,
  onAppendMessages,
  onResetSession,
  onSetLlmConfig,
  onCheckConnection,
  onSwitchToDeconstruct,
}: SocraticCoachViewProps) {
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [chatError, setChatError] = useState<string | null>(null)
  const [showStem, setShowStem] = useState(true)
  const isConnected = connectionInfo.status === 'connected'
  const isChecking = connectionInfo.status === 'checking'
  const [settingsExpanded, setSettingsExpanded] = useState(!isConnected)
  const scrollEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!session) {
      onInitSession()
    }
  }, [session, onInitSession])

  useEffect(() => {
    if (isConnected) {
      setSettingsExpanded(false)
    } else if (connectionInfo.status === 'error') {
      setSettingsExpanded(true)
    }
  }, [isConnected, connectionInfo.status])

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [session?.messages.length])

  const checkpoints = problem.coachScript.checkpoints
  const currentStepIndex = session?.currentStepIndex ?? 0
  const isCompleted = session?.completed ?? false
  const formatMeta = getQuestionFormatMeta(problem.questionFormat)
  const provinceMeta = getProvinceMeta(problem.province)
  const progressPercent = Math.round(
    (Math.min(currentStepIndex, checkpoints.length) / checkpoints.length) * 100,
  )
  const canChat = isConnected && !isSending && llmConfig.model.trim().length > 0

  async function submitTurn(
    text: string,
    requestedCategory?: ErrorCategory,
  ): Promise<void> {
    const trimmed = text.trim()
    if (!trimmed || !canChat) return

    setIsSending(true)
    setChatError(null)
    setInput('')

    const studentMessage = buildMessage(
      problem.id,
      'student',
      trimmed,
      currentStepIndex,
    )

    const result = await runCoachTurn({
      problem,
      currentStepIndex,
      history: [...(session?.messages ?? []), studentMessage],
      studentInput: trimmed,
      requestedCategory,
      llmConfig,
    })

    if (!result.ok || !result.reply) {
      setChatError(result.error ?? '大模型调用失败，请检查连接设置后重试。')
      setIsSending(false)
      return
    }

    const coachMessage = buildMessage(
      problem.id,
      'coach',
      result.reply,
      result.nextStepIndex,
      {
        errorCategory: result.errorCategory,
        charCount: result.charCount,
      },
    )

    onAppendMessages(
      [studentMessage, coachMessage],
      result.nextStepIndex,
      result.completed,
      result.errorCategory,
    )
    setIsSending(false)
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4 p-4 md:p-6">
      {/* 顶栏状态与大模型连接门禁 */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[length:var(--finale-meta-size)]">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-semibold ${provinceMeta.badgeClass}`}
              >
                {provinceMeta.badgeLabel ?? provinceMeta.label}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-0.5 font-semibold ${formatMeta.badgeClass}`}
              >
                {formatMeta.label}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-0.5 font-semibold text-emerald-800">
                <Lock className="h-3.5 w-3.5" />
                答案已锁定 · 防剧透通关
              </span>
            </div>
            <h1 className="mt-2.5 text-xl font-bold text-neutral-900">
              {problem.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSettingsExpanded((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                isConnected
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-amber-300 bg-amber-50 text-amber-800'
              }`}
            >
              <Settings2 className="h-4 w-4" />
              {isConnected
                ? `已连接${connectionInfo.latencyMs ? ` (${connectionInfo.latencyMs}ms)` : ''}`
                : '配置大模型连接'}
            </button>
            <button
              type="button"
              onClick={onResetSession}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
            >
              <RotateCcw className="h-4 w-4" />
              重开本局
            </button>
            <button
              type="button"
              onClick={onSwitchToDeconstruct}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100"
            >
              切回模式 A 拆解
            </button>
          </div>
        </div>

        {/* 进度条 */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-[length:var(--finale-meta-size)] font-medium text-neutral-600">
            <span>
              通关进度：节点 {Math.min(currentStepIndex + (isCompleted ? 0 : 1), checkpoints.length)} / {checkpoints.length}
            </span>
            <span>{isCompleted ? '已通关' : `${progressPercent}%`}</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 大模型连接配置面板 */}
        {settingsExpanded && (
          <div className="mt-4 space-y-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-semibold text-neutral-800">
                OpenAI 兼容接口配置（推荐本机运行 `start-qwen4-coach.bat` 兜底，API Key 仅存内存）
              </div>
              <div className="flex flex-wrap gap-1.5">
                {LLM_PROVIDER_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      onSetLlmConfig({
                        baseUrl: preset.baseUrl,
                        model: preset.defaultModel,
                      })
                    }
                    className="rounded-lg border border-neutral-300 bg-white px-2.5 py-1 text-[length:var(--finale-meta-size)] font-medium text-neutral-700 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <label className="space-y-1 text-[length:var(--finale-meta-size)] font-medium text-neutral-700">
                <span>Base URL</span>
                <input
                  type="text"
                  value={llmConfig.baseUrl}
                  onChange={(e) => onSetLlmConfig({ baseUrl: e.target.value })}
                  placeholder="http://127.0.0.1:8080/v1"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900"
                />
              </label>
              <label className="space-y-1 text-[length:var(--finale-meta-size)] font-medium text-neutral-700">
                <span>模型名称</span>
                <input
                  type="text"
                  value={llmConfig.model}
                  onChange={(e) => onSetLlmConfig({ model: e.target.value })}
                  placeholder="qwen4-35b-a3b / deepseek-chat"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900"
                />
              </label>
              <label className="space-y-1 text-[length:var(--finale-meta-size)] font-medium text-neutral-700">
                <span>API Key（本地可留空）</span>
                <input
                  type="password"
                  value={llmConfig.apiKey}
                  onChange={(e) => onSetLlmConfig({ apiKey: e.target.value })}
                  placeholder="sk-..."
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[length:var(--finale-meta-size)]">
                {connectionInfo.status === 'error' && connectionInfo.error && (
                  <span className="inline-flex items-center gap-1 font-medium text-rose-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {connectionInfo.error}
                  </span>
                )}
                {connectionInfo.status === 'connected' && (
                  <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    已连通，可开始互动陪练
                  </span>
                )}
              </div>
              <button
                type="button"
                disabled={isChecking}
                onClick={onCheckConnection}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
              >
                {isChecking ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <PlugZap className="h-4 w-4" />
                )}
                检测连接
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 可折叠原题参考 */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <button
          type="button"
          onClick={() => setShowStem((prev) => !prev)}
          className="text-sm font-semibold text-neutral-700 hover:text-indigo-700"
        >
          {showStem ? '▾ 收起原题题干与配图' : '▸ 展开原题题干与配图'}
        </button>
        {showStem && (
          <div className="mt-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4">
            <FinaleChemText
              text={problem.stem}
              className="space-y-2 text-[length:var(--finale-sub-size)] leading-7 text-neutral-900"
            />
            <ExamFigureGallery figures={problem.stemImages} className="mt-3" />
          </div>
        )}
      </section>

      {/* 对话区 */}
      <section className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm md:p-5">
        <div className="space-y-3">
          {(session?.messages ?? []).map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'student' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-[length:var(--finale-body-size)] ${
                  msg.role === 'student'
                    ? 'bg-indigo-600 text-white'
                    : 'border border-neutral-200 bg-neutral-50 text-neutral-900'
                }`}
              >
                {msg.errorCategory && (
                  <div className="mb-1.5">
                    <ErrorDiagnosisBadge category={msg.errorCategory} />
                  </div>
                )}
                <FinaleChemText
                  text={msg.content}
                  className={msg.role === 'student' ? 'text-white' : 'text-neutral-900'}
                />
              </div>
            </div>
          ))}
          <div ref={scrollEndRef} />
        </div>

        {chatError && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800">
            {chatError}
          </div>
        )}

        {/* 四维错因快捷求助 */}
        <div className="border-t border-neutral-200 pt-3">
          <div className="mb-2 text-[length:var(--finale-meta-size)] font-medium text-neutral-600">
            卡壳了？选择最接近的错因向教练求助（不会剧透答案）：
          </div>
          <div className="flex flex-wrap gap-2">
            {ALL_ERROR_CATEGORIES.map((cat) => {
              const meta = ERROR_CATEGORY_META[cat]
              return (
                <button
                  key={cat}
                  type="button"
                  disabled={!canChat}
                  onClick={() =>
                    void submitTurn(`我在这步卡住了：${meta.label}`, cat)
                  }
                  className={`rounded-full border px-3 py-1 text-[length:var(--finale-meta-size)] font-medium transition disabled:opacity-50 ${meta.badgeClass}`}
                >
                  {meta.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* 输入框 */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            void submitTurn(input)
          }}
          className="flex flex-col gap-2 pt-2 sm:flex-row"
        >
          <input
            type="text"
            value={input}
            disabled={!canChat}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              canChat
                ? '写下你的第一步想法、关键方程式或疑问...'
                : '请先在上方配置并检测连通大模型接口'
            }
            className="flex-1 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-[length:var(--finale-sub-size)] text-neutral-900 disabled:bg-neutral-100"
          />
          <button
            type="submit"
            disabled={!canChat || !input.trim()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50"
          >
            {isSending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            发送
          </button>
        </form>
      </section>
    </div>
  )
}
