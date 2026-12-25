import React, { useCallback } from 'react'
import { Play, Pause, RotateCcw, RefreshCw, ChevronLeft, ChevronRight, Scale } from 'lucide-react'
import { colors, duration } from '@/theme'
import { useRadioGroup } from '@/hooks/useRadioGroup'

export interface AnimationStage {
  label: string
  time: number
  hint?: string
}

interface AnimationControlsProps {
  isPlaying: boolean
  speed: number
  time: number
  maxTime: number
  onPlayPause: () => void
  onReset: () => void
  onSpeedChange: (speed: number) => void
  onTimeChange: (time: number) => void
  controlsMode?: 'timed' | 'loop' | 'param' | 'pause-only'
  equilibriumReached?: boolean
  stages?: AnimationStage[]
  showStepButtons?: boolean
  /** 可选：从头重播回调（不传则不显示独立重播按钮） */
  onReplay?: () => void
  /** 可选：进度条右侧语义化化学进度文本（替代纯秒数总时长） */
  progressText?: string
}

// 速度选择器：互斥单选，已接入 useRadioGroup（radiogroup + roving tabindex + 方向键导航）
const SPEED_OPTIONS = [0.25, 0.5, 1, 2]

const SpeedSelector: React.FC<{
  speed: number
  onSpeedChange: (s: number) => void
  labelMinWidth?: string
}> = ({ speed, onSpeedChange, labelMinWidth = '30px' }) => {
  const keys = SPEED_OPTIONS.map(String)
  const { getItemProps, registerRef } = useRadioGroup({
    value: String(speed),
    keys,
    onChange: (key) => onSpeedChange(Number(key)),
    direction: 'linear',
  })
  const setRef = useCallback(
    (key: string) => (el: HTMLButtonElement | null) => registerRef(key, el),
    [registerRef],
  )

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-neutral-600" style={{ minWidth: labelMinWidth }}>速度：</span>
      <div className="flex gap-1" role="radiogroup" aria-label="播放速度">
        {SPEED_OPTIONS.map((s) => {
          const isActive = s === speed
          const itemProps = getItemProps(String(s))
          return (
            <button
              key={s}
              ref={setRef(String(s))}
              {...itemProps}
              onClick={() => {
                if (!isActive) onSpeedChange(s)
              }}
              className={[
                'px-3 py-1 rounded text-sm font-medium active:scale-[0.97] transition-all',
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200',
              ].join(' ')}
              style={{
                transitionProperty: 'all',
                transitionDuration: `${duration.fast}ms`,
                transitionTimingFunction: 'ease-out',
              }}
            >
              {s}x
            </button>
          )
        })}
      </div>
    </div>
  )
}

export const AnimationControls: React.FC<AnimationControlsProps> = ({
  isPlaying,
  speed,
  time,
  maxTime,
  onPlayPause,
  onReset,
  onSpeedChange,
  onTimeChange,
  controlsMode = 'timed',
  equilibriumReached = false,
  stages,
  showStepButtons = true,
  onReplay,
  progressText,
}) => {
  const safeMaxTime = Math.max(0, maxTime)
  const clampedTime = safeMaxTime > 0 ? Math.min(safeMaxTime, Math.max(0, time)) : 0
  const percentage = safeMaxTime > 0 ? (clampedTime / safeMaxTime) * 100 : 0
  const hasStages = Boolean(stages && stages.length > 0)
  const activeStageIndex = hasStages
    ? stages!.reduce((acc, st, idx) => (clampedTime >= st.time - 0.05 ? idx : acc), 0)
    : -1
  const activeStage = activeStageIndex >= 0 && stages ? stages[activeStageIndex] : undefined

  const getSpeedColor = () => {
    if (speed < 1) return colors.secondary[400]
    if (speed > 1) return colors.accent[500]
    return colors.primary[500]
  }

  const speedColor = getSpeedColor()

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onTimeChange(parseFloat(e.target.value))
  }

  if (controlsMode === 'param') {
    return null
  }

  if (controlsMode === 'pause-only') {
    const hasStarted = isPlaying || time > 0
    if (!hasStarted) return null

    return (
      <div className="w-full bg-white rounded-lg shadow-sm border border-neutral-200 px-4 py-3">
        <div className="flex items-center justify-center">
          <button
            onClick={onPlayPause}
            className="w-10 h-10 rounded-full bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 active:scale-[0.97] flex items-center justify-center transition-all"
            style={{
              transitionProperty: 'all',
              transitionDuration: `${duration.fast}ms`,
              transitionTimingFunction: 'ease-out',
            }}
            aria-label={isPlaying ? '暂停' : '继续播放'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>
        </div>
      </div>
    )
  }

  if (controlsMode === 'loop') {
    return (
      <div className="w-full bg-white rounded-lg shadow-sm border border-neutral-200 px-4 py-3">
        <div className="flex items-center gap-4">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium shrink-0"
            style={{ backgroundColor: `${colors.secondary[100]}`, color: colors.secondary[700] }}
          >
            <RefreshCw className="w-3 h-3 animate-spin" style={{ animationDuration: '2s' }} />
            循环运行中
          </div>

          <SpeedSelector speed={speed} onSpeedChange={onSpeedChange} />
        </div>
      </div>
    )
  }

  return (
    <div className="w-full bg-white rounded-lg shadow-sm border border-neutral-200 p-3 flex flex-col gap-2.5">
      {hasStages && stages && (
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-neutral-100">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="化学过程阶段">
            {stages.map((st, idx) => {
              const isActive = idx === activeStageIndex
              return (
                <button
                  key={`${st.label}-${st.time}`}
                  type="button"
                  onClick={() => onTimeChange(st.time)}
                  className={[
                    'px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer active:scale-[0.97]',
                    isActive
                      ? 'bg-primary-600 text-white shadow-2xs'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200',
                  ].join(' ')}
                  style={{
                    transitionProperty: 'all',
                    transitionDuration: `${duration.fast}ms`,
                    transitionTimingFunction: 'ease-out',
                  }}
                >
                  {st.label}
                </button>
              )
            })}
          </div>
          {activeStage?.hint && (
            <span className="text-xs text-neutral-600 font-medium truncate max-w-full">
              {activeStage.hint}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onPlayPause}
            className="w-9 h-9 rounded-full bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800 active:scale-[0.97] flex items-center justify-center transition-all cursor-pointer"
            style={{
              transitionProperty: 'all',
              transitionDuration: `${duration.fast}ms`,
              transitionTimingFunction: 'ease-out',
            }}
            aria-label={isPlaying ? '暂停' : '播放'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" />
            )}
          </button>

          {onReplay ? (
            <button
              type="button"
              onClick={onReplay}
              className="px-2.5 h-8 rounded-lg bg-primary-50 text-primary-700 border border-primary-200 hover:bg-primary-100 active:scale-[0.97] text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer"
              aria-label="从头重播"
              title="从头重播"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              重播
            </button>
          ) : (
            <button
              type="button"
              onClick={onReset}
              className="w-9 h-9 rounded-full bg-neutral-100 text-neutral-700 hover:bg-neutral-200 active:bg-neutral-300 active:scale-[0.97] flex items-center justify-center transition-all cursor-pointer"
              style={{
                transitionProperty: 'all',
                transitionDuration: `${duration.fast}ms`,
                transitionTimingFunction: 'ease-out',
              }}
              aria-label="重置"
              title="重置"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          {hasStages && stages && showStepButtons && (
            <>
              <button
                type="button"
                disabled={activeStageIndex <= 0}
                onClick={() => {
                  if (activeStageIndex > 0) {
                    onTimeChange(stages[activeStageIndex - 1].time)
                  }
                }}
                className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-700 hover:bg-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
                aria-label="上一阶段"
                title="上一阶段"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={activeStageIndex >= stages.length - 1}
                onClick={() => {
                  if (activeStageIndex < stages.length - 1) {
                    onTimeChange(stages[activeStageIndex + 1].time)
                  }
                }}
                className="w-8 h-8 rounded-lg bg-neutral-100 text-neutral-700 hover:bg-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
                aria-label="下一阶段"
                title="下一阶段"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <SpeedSelector speed={speed} onSpeedChange={onSpeedChange} labelMinWidth="44px" />

        <div className="flex-1 min-w-[200px] flex items-center gap-2.5">
          <span className="text-xs text-neutral-600 min-w-[36px] shrink-0 text-right font-mono tabular-nums">
            {clampedTime.toFixed(1)}s
          </span>
          <div className="flex-1 mx-2 relative h-2 bg-neutral-200 rounded-full flex items-center">
            <input
              type="range"
              min={0}
              max={safeMaxTime}
              step="any"
              value={clampedTime}
              onChange={handleSliderChange}
              aria-label="动画时间进度"
              className="peer absolute -inset-y-2 left-0 w-full h-6 opacity-0 cursor-pointer z-30"
            />
            <div
              className="absolute left-0 top-0 h-full rounded-full pointer-events-none transition-colors duration-150"
              style={{
                width: `${percentage}%`,
                backgroundColor: speedColor,
              }}
            />
            {hasStages && stages && safeMaxTime > 0 && stages.map((st) => {
              const markerPct = Math.min(100, Math.max(0, (st.time / safeMaxTime) * 100))
              if (markerPct <= 0 || markerPct >= 100) return null
              const isPassed = clampedTime >= st.time - 0.05
              return (
                <span
                  key={`marker-${st.label}-${st.time}`}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white pointer-events-none z-10"
                  style={{
                    left: `${markerPct}%`,
                    borderWidth: '1.5px',
                    borderStyle: 'solid',
                    borderColor: isPassed ? speedColor : colors.neutral[400],
                  }}
                />
              )
            })}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-sm pointer-events-none transition-[transform,border-color] duration-150 z-20 peer-hover:scale-115 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-300 peer-focus-visible:ring-offset-1 peer-active:scale-95"
              style={{
                left: `calc(${percentage}% - 8px)`,
                borderColor: speedColor,
                borderWidth: '2px',
                borderStyle: 'solid',
              }}
            />
          </div>
          <span className="text-xs text-neutral-600 min-w-[36px] shrink-0 font-mono tabular-nums">
            {progressText ?? `${safeMaxTime.toFixed(1)}s`}
          </span>
        </div>

        {equilibriumReached && (
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold shrink-0"
            style={{
              backgroundColor: colors.accent[50],
              color: colors.accent[700],
              border: `1px solid ${colors.accent[200]}`,
            }}
          >
            <Scale className="w-3 h-3" />
            已达平衡
          </span>
        )}
      </div>
    </div>
  )
}
