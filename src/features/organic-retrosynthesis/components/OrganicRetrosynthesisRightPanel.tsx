import { ChemistryPanel } from '@/components/UI'
import { STEP_PHASE_LABEL } from '../types'
import type { RetrosynthesisModelData, RetrosynthesisStep } from '../types'

interface OrganicRetrosynthesisRightPanelProps {
  currentModel: RetrosynthesisModelData
  currentStep: RetrosynthesisStep
}

const STANDARD_ROUTE_FORMULA =
  '\\begin{aligned} &\\text{原料} \\xrightarrow{\\text{保护试剂}} \\text{保护态} \\\\[2pt] &\\quad \\xrightarrow{\\text{核心反应}} \\text{中间体} \\xrightarrow{\\text{脱保护/酸化}} \\text{目标产物} \\end{aligned}'

function formatAtomEconomy(val: number): string {
  return Number.isInteger(val) ? String(val) : val.toFixed(1)
}

export function OrganicRetrosynthesisRightPanel({
  currentModel,
  currentStep,
}: OrganicRetrosynthesisRightPanelProps) {
  const hasNumericAE = currentStep.atomEconomy !== null
  const atomEconomyQuantity = hasNumericAE
    ? {
        label: '本步理论原子经济性',
        value: formatAtomEconomy(currentStep.atomEconomy as number),
        unit: '%',
        highlight: ((currentStep.atomEconomy as number) >= 80 ? 'positive' : 'negative') as
          | 'positive'
          | 'negative',
      }
    : {
        label: '本步原子经济性',
        value: currentStep.atomEconomyLabel || '非 100%',
        unit: '',
        highlight: 'zero' as const,
      }

  const quantities = [
    {
      label: '目标分子',
      value: currentModel.targetMolecule,
      unit: currentModel.targetFormula,
    },
    {
      label: '当前步骤阶段',
      value: STEP_PHASE_LABEL[currentStep.stepPhase],
      unit: `第 ${currentStep.stepIndex} 步`,
    },
    atomEconomyQuantity,
    {
      label: '官能团保护状态',
      value: currentStep.protectionStatus.isProtected ? '已保护' : '未保护 / 已复原',
      unit: currentStep.protectionStatus.protectedGroup || '无',
      highlight: (currentStep.protectionStatus.isProtected ? 'equilibrium' : 'zero') as
        | 'equilibrium'
        | 'zero',
    },
  ]

  const formulas = [
    {
      name: currentStep.title,
      latex: currentStep.stepFormulaLatex,
      condition: currentStep.reagents,
      note: currentStep.atomEconomyNote || currentStep.description,
      level: 'core' as const,
    },
    ...currentModel.extraFormulas,
    {
      name: '高考合成路线书写规范',
      latex: STANDARD_ROUTE_FORMULA,
      condition: '单向箭头标全主试剂与反应条件',
      note: '若引入保护基，路线收尾必须写出对应的脱保护与酸化复原步骤。',
      level: 'supplementary' as const,
    },
  ]

  const gaokaoPoints = [
    {
      text: `核心策略：${currentModel.coreStrategy}`,
      importance: 'core' as const,
    },
    ...currentModel.gaokaoPoints,
  ]

  return (
    <div className="w-full max-w-full select-none p-1">
      <ChemistryPanel
        scrollable={false}
        quantities={quantities}
        formulas={formulas}
        gaokaoPoints={gaokaoPoints}
        warnings={currentModel.warnings}
        mnemonic={currentModel.mnemonic}
      />
    </div>
  )
}
