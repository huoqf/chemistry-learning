import { ThreePanel } from '@/components/Layout'
import { GaokaoToolHeader } from '@/components/UI'
import { useAnimationViewport } from '@/hooks/useAnimationViewport'
import { CANVAS_PRESETS } from '@/theme'
import { getModelQuizData } from '@/data/quiz'
import { useFlashCardChemistry } from './hooks/useFlashCardChemistry'
import { FlashCardLeftPanel } from './components/FlashCardLeftPanel'
import { FlashCardCenterView } from './components/FlashCardCenterView'
import { FlashCardRightPanel } from './components/FlashCardRightPanel'

export function FlashCardCanvas() {
  const quizData = getModelQuizData('model-flash-cards')

  const {
    params,
    quizStats,
    filteredCards,
    currentCard,
    totalCards,
    currentIndex,
    time,
    maxTime,
    isPlaying,
    speed,
    setSpeed,
    handlePlayPause,
    handleReset,
    handleTimeChange,
    updateParam,
    changeStudyMode,
    changeCategory,
    selectCard,
    nextCard,
    prevCard,
    randomCard,
    selectOption,
    toggleReveal,
  } = useFlashCardChemistry()

  const isSplitVScene =
    currentCard.sceneType === 'no2-compress' || currentCard.sceneType === 'ionization-energy'
  const activePreset = isSplitVScene ? CANVAS_PRESETS.splitV : CANVAS_PRESETS.full

  const { containerRef, vp } = useAnimationViewport({
    preset: activePreset,
  })

  const scale = vp.scale > 0 ? vp.scale : 1
  const font = (n: number) => {
    const factor = scale < 0.85 ? Math.min(1.25, 0.85 / scale) : 1
    return Math.round(n * factor * 10) / 10
  }

  const leftContent = (
    <FlashCardLeftPanel
      studyMode={params.studyMode}
      quizStats={quizStats}
      category={params.category}
      cards={filteredCards}
      currentIndex={currentIndex}
      totalCards={totalCards}
      onChangeStudyMode={changeStudyMode}
      onChangeCategory={changeCategory}
      onSelectCard={selectCard}
      onRandomCard={randomCard}
    />
  )

  const centerContent = (
    <FlashCardCenterView
      containerRef={containerRef}
      vp={vp}
      card={currentCard}
      params={params}
      studyMode={params.studyMode}
      currentIndex={currentIndex}
      totalCards={totalCards}
      time={time}
      maxTime={maxTime}
      isPlaying={isPlaying}
      speed={speed}
      quizData={quizData}
      font={font}
      onSelectOption={selectOption}
      onToggleReveal={toggleReveal}
      onPrevCard={prevCard}
      onNextCard={nextCard}
      onPlayPause={handlePlayPause}
      onReset={handleReset}
      onSpeedChange={setSpeed}
      onTimeChange={handleTimeChange}
    />
  )

  const rightContent = (
    <FlashCardRightPanel
      card={currentCard}
      isRevealed={params.isRevealed}
      onToggleReveal={toggleReveal}
    />
  )

  return (
    <div className="w-full h-full flex flex-col font-sans text-slate-900 bg-slate-100 overflow-hidden">
      <GaokaoToolHeader
        modelId="model-flash-cards"
        viewMode={params.viewMode}
        onViewModeChange={(m) => updateParam('viewMode', m)}
      />

      <div className="flex-1 overflow-hidden">
        <ThreePanel left={leftContent} center={centerContent} right={rightContent} />
      </div>
    </div>
  )
}
