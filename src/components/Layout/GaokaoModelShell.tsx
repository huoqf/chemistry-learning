import React from 'react'
import {
  AnimationControls,
  GaokaoToolHeader,
  GaokaoVariantQuiz,
  ScoringCardSection,
  type AnimationStage,
} from '@/components/UI'
import type { ModelQuizData } from '@/data/quiz'
import { ThreePanel } from './ThreePanel'

export interface GaokaoPlaybackConfig {
  controlsMode: 'timed' | 'loop' | 'param' | 'pause-only'
  isPlaying: boolean
  speed: number
  time: number
  maxTime: number
  stages?: AnimationStage[]
  equilibriumReached?: boolean
  showStepButtons?: boolean
  onReplay?: () => void
  progressText?: string
  onPlayPause: () => void
  onReset: () => void
  onSpeedChange: (speed: number) => void
  onTimeChange: (time: number) => void
}

export interface GaokaoModelShellProps {
  modelId: string
  viewMode: number
  onViewModeChange: (mode: number) => void
  quizData?: ModelQuizData
  left: React.ReactNode
  center: React.ReactNode
  right: React.ReactNode
  /** 可选：顶栏右侧额外插槽（透传至 GaokaoToolHeader） */
  headerExtraRight?: React.ReactNode
  /**
   * 播控配置：过程动画必须传入完整播控对象；仅纯静态/纯 3D 交互母题才可显式传 'none'
   */
  playback: GaokaoPlaybackConfig | 'none'
}

/**
 * GaokaoModelShell — 高考母题统一三栏 + 视角页签 + 中屏播控外壳
 *
 * 统一封装 GaokaoToolHeader、ThreePanel、viewMode 踩分卡/变式演练切换与底部 AnimationControls 插槽，
 * 从架构层杜绝母题漏挂中屏播放控制组件。
 */
export const GaokaoModelShell: React.FC<GaokaoModelShellProps> = ({
  modelId,
  viewMode,
  onViewModeChange,
  quizData,
  left,
  center,
  right,
  headerExtraRight,
  playback,
}) => {
  return (
    <div className="w-full h-full flex flex-col font-sans text-slate-900 overflow-hidden select-none">
      <GaokaoToolHeader
        modelId={modelId}
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
        extraRight={headerExtraRight}
      />

      <div className="flex-1 overflow-hidden">
        <ThreePanel
          left={left}
          center={
            <div className="w-full h-full flex flex-col overflow-hidden relative">
              {viewMode === 0 && (
                <>
                  <div className="flex-1 min-h-0 overflow-hidden">{center}</div>
                  {playback !== 'none' && (
                    <div className="shrink-0 px-3 pb-2 pt-1">
                      <AnimationControls
                        controlsMode={playback.controlsMode}
                        isPlaying={playback.isPlaying}
                        speed={playback.speed}
                        time={playback.time}
                        maxTime={playback.maxTime}
                        stages={playback.stages}
                        equilibriumReached={playback.equilibriumReached}
                        showStepButtons={playback.showStepButtons}
                        onReplay={playback.onReplay}
                        progressText={playback.progressText}
                        onPlayPause={playback.onPlayPause}
                        onReset={playback.onReset}
                        onSpeedChange={playback.onSpeedChange}
                        onTimeChange={playback.onTimeChange}
                      />
                    </div>
                  )}
                </>
              )}

              {viewMode === 1 && quizData && (
                <div className="w-full max-w-4xl mx-auto py-6 px-4 overflow-y-auto">
                  <ScoringCardSection steps={quizData.scoringSteps} />
                </div>
              )}

              {viewMode === 2 && quizData && (
                <div className="w-full max-w-4xl mx-auto py-6 px-4 overflow-y-auto">
                  <GaokaoVariantQuiz quizzes={quizData.variantQuizzes} />
                </div>
              )}
            </div>
          }
          right={right}
        />
      </div>
    </div>
  )
}
