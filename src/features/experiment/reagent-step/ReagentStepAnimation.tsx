import { ThreePanel } from '@/components/Layout'
import { GaokaoToolHeader } from '@/components/UI'
import { useReagentChemistry } from './hooks/useReagentChemistry'
import { ReagentStepLeftPanel } from './components/ReagentStepLeftPanel'
import { ReagentStepCenterView } from './components/ReagentStepCenterView'
import { ReagentStepRightPanel } from './components/ReagentStepRightPanel'

export function ReagentStepAnimation() {
  const {
    sceneId,
    currentScene,
    progress,
    setProgress,
    isAutoPlaying,
    setIsAutoPlaying,
    viewMode,
    setViewMode,

    isAirIsolated,
    isReverseTitration,
    isWeakBase,
    alMode,
    carbonateMode,
    redoxMode,
    precipMode,
    feTestOrderMode,
    handleToggleAirIsolated,
    handleAlModeChange,
    handleCarbonateModeChange,
    handleRedoxModeChange,
    handlePrecipModeChange,
    handleFeTestOrderChange,

    stepIndex,
    currentStep,
    interpolatedPptLevel,

    currentPptMass,
    currentPh,
    currentGasIntensity,

    chartMetric,
    modeStepsForControls,
    activeGuidance,
    chartData,
    handleSceneChange,
    handleSingleDrop,
    handleBulkAdd,
    handleReset,
  } = useReagentChemistry()

  return (
    <div className="w-full h-full flex flex-col font-sans text-slate-900 overflow-hidden select-none">
      <GaokaoToolHeader
        modelId="model-reagent-step"
        viewMode={viewMode === 'animation' ? 0 : viewMode === 'scoring' ? 1 : 2}
        onViewModeChange={(m) => {
          setViewMode(m === 0 ? 'animation' : m === 1 ? 'scoring' : 'quiz')
        }}
      />
      <div className="flex-1 overflow-hidden">
        <ThreePanel
          left={
            <ReagentStepLeftPanel
              sceneId={sceneId}
              currentScene={currentScene}
              isAirIsolated={isAirIsolated}
              alMode={alMode}
              carbonateMode={carbonateMode}
              redoxMode={redoxMode}
              precipMode={precipMode}
              feTestOrderMode={feTestOrderMode}
              activeGuidance={activeGuidance}
              handleSceneChange={handleSceneChange}
              handleToggleAirIsolated={handleToggleAirIsolated}
              handleAlModeChange={handleAlModeChange}
              handleCarbonateModeChange={handleCarbonateModeChange}
              handleRedoxModeChange={handleRedoxModeChange}
              handlePrecipModeChange={handlePrecipModeChange}
              handleFeTestOrderChange={handleFeTestOrderChange}
            />
          }
          center={
            <ReagentStepCenterView
              viewMode={viewMode}
              currentScene={currentScene}
              progress={progress}
              setProgress={setProgress}
              isAutoPlaying={isAutoPlaying}
              setIsAutoPlaying={setIsAutoPlaying}
              handleSingleDrop={handleSingleDrop}
              handleBulkAdd={handleBulkAdd}
              handleReset={handleReset}
              currentStep={currentStep}
              interpolatedPptLevel={interpolatedPptLevel}
              isAirIsolated={isAirIsolated}
              alMode={alMode}
              carbonateMode={carbonateMode}
              redoxMode={redoxMode}
              precipMode={precipMode}
              feTestOrderMode={feTestOrderMode}
              isReverseTitration={isReverseTitration}
              isWeakBase={isWeakBase}
              currentPptMass={currentPptMass}
              currentPh={currentPh}
              currentGasIntensity={currentGasIntensity}
              chartMetric={chartMetric}
              modeStepsForControls={modeStepsForControls}
              chartData={chartData}
            />
          }
          right={
            <ReagentStepRightPanel
              currentScene={currentScene}
              stepIndex={stepIndex}
              currentStep={currentStep}
              progress={progress}
              interpolatedPptLevel={interpolatedPptLevel}
              currentMetricValue={currentPptMass}
              chartMetric={chartMetric}
              isAirIsolated={isAirIsolated}
              alMode={alMode}
              carbonateMode={carbonateMode}
              redoxMode={redoxMode}
              precipMode={precipMode}
              feTestOrderMode={feTestOrderMode}
              isReverseTitration={isReverseTitration}
              isWeakBase={isWeakBase}
            />
          }
        />
      </div>
    </div>
  )
}
