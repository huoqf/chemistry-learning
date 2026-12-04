import { useState, useMemo, useCallback } from 'react'
import { FLASH_CARDS } from '../constants'
import type {
  FlashCardParams,
  FlashCardCategory,
  FlashCard,
  FlashCardStudyMode,
} from '../types'
import { useAnimationFrame } from '@/utils/animation'

export interface FlashCardQuizStats {
  answered: number
  correct: number
}

export function useFlashCardChemistry() {
  const [params, setParamsState] = useState<FlashCardParams>({
    viewMode: 0,
    studyMode: 'study',
    category: 'all',
    cardIndex: 0,
    isRevealed: true,
    selectedOption: null,
  })
  const [quizStats, setQuizStats] = useState<FlashCardQuizStats>({
    answered: 0,
    correct: 0,
  })

  const [time, setTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)

  const filteredCards = useMemo(() => {
    if (params.category === 'all') return FLASH_CARDS
    return FLASH_CARDS.filter((card) => card.category === params.category)
  }, [params.category])

  const safeIndex = useMemo(() => {
    if (params.cardIndex >= filteredCards.length) return 0
    return params.cardIndex
  }, [params.cardIndex, filteredCards.length])

  const currentCard: FlashCard = filteredCards[safeIndex] || FLASH_CARDS[0]
  const maxTime = currentCard.maxTime ?? 9

  useAnimationFrame(
    (deltaMs) => {
      setTime((prev) => {
        const next = prev + deltaMs / 1000
        if (next >= maxTime) {
          setIsPlaying(false)
          return maxTime
        }
        return next
      })
    },
    { playing: isPlaying && params.viewMode === 0, speed },
  )

  const resetPlayback = useCallback(() => {
    setIsPlaying(false)
    setTime(0)
  }, [])

  const updateParam = <K extends keyof FlashCardParams>(key: K, value: FlashCardParams[K]) => {
    if (key === 'viewMode' && value !== 0) {
      setIsPlaying(false)
    }
    setParamsState((prev) => ({ ...prev, [key]: value }))
  }

  const setParams = (newParams: Partial<FlashCardParams>) => {
    setParamsState((prev) => ({ ...prev, ...newParams }))
  }

  const changeStudyMode = (mode: FlashCardStudyMode) => {
    resetPlayback()
    setParamsState((prev) => ({
      ...prev,
      studyMode: mode,
      isRevealed: mode === 'study',
      selectedOption: null,
    }))
  }

  const resetQuizStats = () => {
    setQuizStats({ answered: 0, correct: 0 })
  }

  const changeCategory = (cat: FlashCardCategory) => {
    resetPlayback()
    setParamsState((prev) => ({
      ...prev,
      category: cat,
      cardIndex: 0,
      isRevealed: prev.studyMode === 'study',
      selectedOption: null,
    }))
  }

  const selectCard = (index: number) => {
    if (index < 0 || index >= filteredCards.length) return
    resetPlayback()
    setParamsState((prev) => ({
      ...prev,
      cardIndex: index,
      isRevealed: prev.studyMode === 'study',
      selectedOption: null,
    }))
  }

  const nextCard = () => {
    if (filteredCards.length === 0) return
    resetPlayback()
    setParamsState((prev) => ({
      ...prev,
      cardIndex: (safeIndex + 1) % filteredCards.length,
      isRevealed: prev.studyMode === 'study',
      selectedOption: null,
    }))
  }

  const prevCard = () => {
    if (filteredCards.length === 0) return
    resetPlayback()
    setParamsState((prev) => ({
      ...prev,
      cardIndex: (safeIndex - 1 + filteredCards.length) % filteredCards.length,
      isRevealed: prev.studyMode === 'study',
      selectedOption: null,
    }))
  }

  const randomCard = () => {
    if (filteredCards.length === 0) return
    let randomIndex = 0
    if (filteredCards.length > 1) {
      const candidates = filteredCards
        .map((_, idx) => idx)
        .filter((idx) => idx !== safeIndex)
      randomIndex = candidates[Math.floor(Math.random() * candidates.length)]
    }
    resetPlayback()
    setParamsState((prev) => ({
      ...prev,
      cardIndex: randomIndex,
      isRevealed: prev.studyMode === 'study',
      selectedOption: null,
    }))
  }

  const selectOption = (opt: 'A' | 'B') => {
    if (params.studyMode === 'quiz' && params.selectedOption === null) {
      const isCorrect = opt === currentCard.correctOption
      setQuizStats((prev) => ({
        answered: prev.answered + 1,
        correct: prev.correct + (isCorrect ? 1 : 0),
      }))
    }
    setParamsState((prev) => ({
      ...prev,
      selectedOption: opt,
      isRevealed: true,
    }))
  }

  const toggleReveal = () => {
    setParamsState((prev) => ({
      ...prev,
      isRevealed: !prev.isRevealed,
    }))
  }

  const handlePlayPause = () => {
    if (!isPlaying && time >= maxTime - 0.05) {
      setTime(0)
    }
    setIsPlaying((prev) => !prev)
  }

  const handleTimeChange = (nextTime: number) => {
    setIsPlaying(false)
    setTime(Math.min(maxTime, Math.max(0, nextTime)))
  }

  return {
    params,
    quizStats,
    filteredCards,
    currentCard,
    totalCards: filteredCards.length,
    currentIndex: safeIndex,
    time,
    maxTime,
    isPlaying,
    speed,
    setSpeed,
    handlePlayPause,
    handleReset: resetPlayback,
    handleTimeChange,
    updateParam,
    setParams,
    changeStudyMode,
    resetQuizStats,
    changeCategory,
    selectCard,
    nextCard,
    prevCard,
    randomCard,
    selectOption,
    toggleReveal,
  }
}
