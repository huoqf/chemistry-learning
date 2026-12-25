import { useCallback, useEffect, useRef, useState } from 'react'
import { useSimulationFrame } from '@/utils/animation'
import type { AnimationStage } from '@/components/UI'
import type { GaokaoPlaybackConfig } from '@/components/Layout/GaokaoModelShell'

export interface UseGaokaoTimelineOptions {
  /** 时间轴总时长（秒），默认 20 */
  maxTime?: number
  /** 初始时间（秒），默认 0 */
  initialTime?: number
  /** 初始是否自动播放，默认 true */
  autoPlay?: boolean
  /** 当前是否处于探究视图（非探究视图时自动暂停帧循环），默认 true */
  active?: boolean
  /** 是否循环播放（达到终点后从 0 重播），默认 false */
  loop?: boolean
  /** tick 归一化相位速率，默认 0.35 */
  phaseRate?: number
  /** 契约化重播键：当值变化时自动归零并从头播放 */
  resetKey?: string | number
}

export interface GaokaoTimelineResult {
  animTime: number
  maxTime: number
  isPlaying: boolean
  /** 是否处于工作态（正在播放或已推进时间），用于首帧不断电防闪烁 */
  isWorking: boolean
  speed: number
  /** 归一化动画相位 [0, 1) */
  tick: number
  setSpeed: (speed: number) => void
  handlePlayPause: () => void
  /** 归零并暂停（供播放栏“重置”按钮使用） */
  handleReset: () => void
  /** 归零并立即播放（供切换模型或子模式使用） */
  restartFromZero: () => void
  /** 倍速恢复 1x 并从 0 播放（供左屏“重置参数”使用） */
  resetAllPlayback: () => void
  handleTimeChange: (nextTime: number) => void
}

/**
 * useGaokaoTimeline — 高考母题统一时间轴与播控状态 Hook
 *
 * 封装 `useSimulationFrame` 帧驱动、播放/暂停、倍速、阶段拖动、切模型归零重播与首帧不断电 `isWorking` 判定。
 */
export function useGaokaoTimeline(options: UseGaokaoTimelineOptions = {}): GaokaoTimelineResult {
  const {
    maxTime = 20,
    initialTime = 0,
    autoPlay = true,
    active = true,
    loop = false,
    phaseRate = 0.35,
    resetKey,
  } = options

  const [animTime, setAnimTime] = useState<number>(initialTime)
  const [isPlaying, setIsPlaying] = useState<boolean>(autoPlay)
  const [speed, setSpeed] = useState<number>(1)

  const timeRef = useRef<number>(initialTime)
  const isPlayingRef = useRef<boolean>(autoPlay)
  const prevResetKeyRef = useRef<string | number | undefined>(resetKey)

  useEffect(() => {
    isPlayingRef.current = isPlaying
  }, [isPlaying])

  // 当 resetKey 变化时自动归零并从头播放
  useEffect(() => {
    if (prevResetKeyRef.current === resetKey) return
    prevResetKeyRef.current = resetKey
    timeRef.current = 0
    setAnimTime(0)
    isPlayingRef.current = autoPlay
    setIsPlaying(autoPlay)
  }, [resetKey, autoPlay])

  // 当 maxTime 动态缩小时钳位当前时间，防止跨模式切换出现越界
  useEffect(() => {
    if (timeRef.current > maxTime) {
      timeRef.current = maxTime
      setAnimTime(maxTime)
    }
  }, [maxTime])

  useSimulationFrame(
    (dt) => {
      if (!isPlayingRef.current) return
      const next = timeRef.current + (dt / 1000) * speed
      if (next >= maxTime) {
        if (loop && maxTime > 0) {
          const wrapped = next % maxTime
          timeRef.current = wrapped
          setAnimTime(wrapped)
        } else {
          timeRef.current = maxTime
          setAnimTime(maxTime)
          isPlayingRef.current = false
          setIsPlaying(false)
        }
      } else {
        timeRef.current = next
        setAnimTime(next)
      }
    },
    { active: active && isPlaying },
  )

  const handlePlayPause = useCallback(() => {
    if (isPlayingRef.current) {
      isPlayingRef.current = false
      setIsPlaying(false)
      return
    }
    if (timeRef.current >= maxTime - 0.05) {
      timeRef.current = 0
      setAnimTime(0)
    }
    isPlayingRef.current = true
    setIsPlaying(true)
  }, [maxTime])

  const handleReset = useCallback(() => {
    isPlayingRef.current = false
    timeRef.current = 0
    setIsPlaying(false)
    setAnimTime(0)
  }, [])

  const restartFromZero = useCallback(() => {
    timeRef.current = 0
    isPlayingRef.current = true
    setAnimTime(0)
    setIsPlaying(true)
  }, [])

  const resetAllPlayback = useCallback(() => {
    timeRef.current = 0
    isPlayingRef.current = true
    setAnimTime(0)
    setSpeed(1)
    setIsPlaying(true)
  }, [])

  const handleTimeChange = useCallback(
    (nextTime: number) => {
      const clamped = Math.min(maxTime, Math.max(0, nextTime))
      timeRef.current = clamped
      setAnimTime(clamped)
    },
    [maxTime],
  )

  const tick = (animTime * phaseRate) % 1
  const isWorking = isPlaying || animTime > 0

  return {
    animTime,
    maxTime,
    isPlaying,
    isWorking,
    speed,
    tick,
    setSpeed,
    handlePlayPause,
    handleReset,
    restartFromZero,
    resetAllPlayback,
    handleTimeChange,
  }
}

export interface BuildGaokaoPlaybackOptions {
  controlsMode?: GaokaoPlaybackConfig['controlsMode']
  stages?: AnimationStage[]
  equilibriumReached?: boolean
  showStepButtons?: boolean
  progressText?: string
  /**
   * 复位按钮语义（互斥，杜绝同时出现“重置”与“重播”双按钮）：
   * - `'reset'`（默认）：归零并暂停
   * - `'replay'`：归零并立即重播
   */
  resetAction?: 'reset' | 'replay'
  onReset?: () => void
}

/**
 * buildGaokaoPlayback — 高考母题播控配置标准工厂函数
 *
 * 将 `useGaokaoTimeline` 一行映射为 `GaokaoModelShell` 所需的 `playback` 对象，
 * 从源头保证全站母题播控行为与按钮语义一致。
 */
export function buildGaokaoPlayback(
  timeline: GaokaoTimelineResult,
  options: BuildGaokaoPlaybackOptions = {},
): GaokaoPlaybackConfig {
  const {
    controlsMode = 'timed',
    stages,
    equilibriumReached,
    showStepButtons = Boolean(stages && stages.length > 0),
    progressText,
    resetAction = 'reset',
    onReset = timeline.handleReset,
  } = options

  return {
    controlsMode,
    isPlaying: timeline.isPlaying,
    speed: timeline.speed,
    time: timeline.animTime,
    maxTime: timeline.maxTime,
    stages,
    equilibriumReached,
    showStepButtons,
    progressText,
    onPlayPause: timeline.handlePlayPause,
    onReset,
    ...(resetAction === 'replay' ? { onReplay: timeline.restartFromZero } : {}),
    onSpeedChange: timeline.setSpeed,
    onTimeChange: timeline.handleTimeChange,
  }
}
