import React from 'react'
import {
  AdaptiveFormula,
  Card,
  Badge,
  GaokaoSection,
  TipCard,
} from '@/components/UI'
import type { VseprChemistryResult, DisplayMode } from '../types'
import { formatHybridization } from '../types'

interface VseprRightPanelProps {
  calcResult: VseprChemistryResult
  displayMode: DisplayMode
}

/**
 * VSEPR 3D 几何工具右屏面板组件
 */
export const VseprRightPanel: React.FC<VseprRightPanelProps> = ({ calcResult, displayMode }) => {
  const { currentMolecule, vseprFormulaText, vseprCalculationSteps, lonePairRepulsionDescription } = calcResult
  const hybridDisplay = formatHybridization(currentMolecule.hybridization)
  const isIon = currentMolecule.category === 'Ion'
  const isInfoMaterial = currentMolecule.syllabusTier === 'info-material'

  const chargeTag =
    currentMolecule.charge === 0
      ? ''
      : currentMolecule.charge < 0
        ? `, 带 ${Math.abs(currentMolecule.charge)}⁻ 电荷`
        : `, 带 ${currentMolecule.charge}⁺ 电荷`

  return (
    <div className="w-full p-4 bg-white font-sans flex flex-col gap-4">
      {/* 1. 顶部当前微粒元数据 Card */}
      <Card
        className={`p-3.5 border transition-all duration-300 ${
          displayMode === 'hybrid_orbital'
            ? 'bg-gradient-to-r from-indigo-100 to-blue-100 border-indigo-400 shadow-md ring-2 ring-indigo-300'
            : 'bg-gradient-to-r from-indigo-50/80 to-blue-50/80 border-indigo-100 shadow-xs'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-base text-slate-800">
                {currentMolecule.formula}
              </h3>
              <span className="text-xs text-slate-500 font-medium">({currentMolecule.name})</span>
              {isInfoMaterial && (
                <Badge variant="extend" className="text-[10px]">
                  【信息题素材】
                </Badge>
              )}
            </div>
            <div className="text-xs text-indigo-600 font-semibold mt-1 flex items-center gap-1.5 flex-wrap">
              <span>{currentMolecule.hybridization === 'none' ? '课标口径:' : '杂化类型:'}</span>
              <Badge variant="core" className="font-mono text-xs">
                {hybridDisplay}
              </Badge>
              {displayMode === 'hybrid_orbital' && currentMolecule.hybridization !== 'none' && (
                <span className="text-[11px] font-bold text-indigo-700">
                  正在观察 {hybridDisplay} 杂化轨道
                </span>
              )}
            </div>
          </div>
          <div className="text-right shrink-0">
            <Badge variant="gaokao" className="font-mono text-xs px-2.5 py-1">
              价层对数 = {currentMolecule.vseprPairs}
            </Badge>
          </div>
        </div>
      </Card>

      {/* 2. 关键定量参数 Card 网格 */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <Card className="p-2.5 bg-slate-50 border-slate-200 flex flex-col">
          <span className="text-slate-500 text-[11px]">
            {currentMolecule.isMultiCenter ? '单个中心原子价电子 (a)' : '中心原子价电子 (a)'}
          </span>
          <span className="font-bold text-slate-800 text-sm mt-0.5">
            {currentMolecule.centerAtomSymbol}{' '}
            <span className="text-xs font-normal text-slate-500">
              ({currentMolecule.centerValenceElectrons} e⁻{chargeTag})
            </span>
          </span>
        </Card>

        <Card className="p-2.5 bg-slate-50 border-slate-200 flex flex-col">
          <span className="text-slate-500 text-[11px]">
            {currentMolecule.isMultiCenter ? '单中心配位原子数 (x)' : '配位原子数 (x)'}
          </span>
          <span className="font-bold text-slate-800 text-sm mt-0.5">
            {currentMolecule.terminalAtomCount} 个
          </span>
        </Card>

        <Card
          className={`p-2.5 flex flex-col transition-all duration-300 ${
            displayMode === 'vsepr_cloud'
              ? 'bg-indigo-100 border-indigo-400 ring-2 ring-indigo-300 shadow-sm'
              : 'bg-indigo-50/60 border-indigo-200'
          }`}
        >
          <span className="text-indigo-600 text-[11px] font-semibold">价层电子对数 (x + n)</span>
          <span className="font-bold text-indigo-900 text-sm mt-0.5">
            {currentMolecule.vseprPairs} 对
          </span>
        </Card>

        <Card
          className={`p-2.5 flex flex-col transition-all duration-300 ${
            displayMode === 'repulsion_demo' || displayMode === 'vsepr_cloud'
              ? 'bg-amber-100 border-amber-400 ring-2 ring-amber-300 shadow-sm'
              : 'bg-amber-50/60 border-amber-200'
          }`}
        >
          <span className="text-amber-700 text-[11px] font-semibold">孤电子对数 (n)</span>
          <span className="font-bold text-amber-900 text-sm mt-0.5">
            {currentMolecule.lonePairs} 对
          </span>
        </Card>
      </div>

      {/* 3. 几何构型与实际键角对比 Card */}
      <Card className="p-3 bg-slate-50 border-slate-200 space-y-2 text-xs">
        <div
          className={`flex justify-between items-center p-1.5 rounded transition-all duration-300 ${
            displayMode === 'vsepr_cloud'
              ? 'bg-indigo-100 border border-indigo-300 font-bold'
              : 'border-b border-slate-200'
          }`}
        >
          <span className="text-slate-600 font-semibold">VSEPR 理想模型：</span>
          <Badge variant="basic" className="font-bold">
            {currentMolecule.vseprGeometryName}
          </Badge>
        </div>

        <div
          className={`flex justify-between items-center p-1.5 rounded transition-all duration-300 ${
            displayMode === 'ball_stick'
              ? 'bg-blue-100 border border-blue-300 font-bold ring-1 ring-blue-300'
              : 'border-b border-slate-200'
          }`}
        >
          <span className="text-slate-600 font-semibold">分子/离子空间构型：</span>
          <Badge variant="core" className="font-bold">
            {currentMolecule.molecularGeometryName}
          </Badge>
        </div>

        <div
          className={`flex justify-between items-center p-1.5 rounded transition-all duration-300 ${
            displayMode === 'repulsion_demo'
              ? 'bg-emerald-100 border border-emerald-300 font-bold'
              : 'border-b border-slate-200'
          }`}
        >
          <span className="text-slate-600 font-semibold">实际键角：</span>
          <span className="font-bold text-emerald-700 font-mono text-xs text-right">
            {currentMolecule.angleDisplay ? (
              currentMolecule.angleDisplay
            ) : (
              <>
                {currentMolecule.actualAngle}°{' '}
                {currentMolecule.lonePairs === 0
                  ? '(无孤对挤压)'
                  : currentMolecule.actualAngle !== currentMolecule.theoreticalAngle
                    ? `(理想:${currentMolecule.theoreticalAngle}°)`
                    : '(孤对占位，键角保持理想值)'}
              </>
            )}
          </span>
        </div>

        <div className="flex flex-col gap-1 p-1.5 border-b border-slate-200 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-slate-600 font-semibold">
              {currentMolecule.isMultiCenter ? '整分子共价键数目：' : '共价键类型与数目：'}
            </span>
            <div className="flex items-center gap-1.5 font-mono text-xs">
              <span className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold border border-indigo-200">
                σ 键: {currentMolecule.sigmaBonds} 个
              </span>
              <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-bold border border-amber-200">
                π 键: {currentMolecule.piBonds} 个
              </span>
            </div>
          </div>
          {currentMolecule.piBondNote && (
            <span className="text-[10px] text-amber-800 font-medium text-right">
              {currentMolecule.piBondNote}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1 p-1.5 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-slate-600 font-semibold">
              {isIon ? '空间对称性判定：' : '分子极性判定：'}
            </span>
            <span
              className={`px-2 py-0.5 rounded font-bold text-xs ${
                currentMolecule.polarity === 'nonpolar'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}
            >
              {isIon
                ? currentMolecule.polarity === 'nonpolar'
                  ? '高度对称离子'
                  : '非对称离子'
                : currentMolecule.polarity === 'nonpolar'
                  ? '非极性分子'
                  : '极性分子'}
            </span>
          </div>
          <span className="text-[10px] text-slate-500 leading-tight">
            {currentMolecule.polarityReason}
          </span>
        </div>
      </Card>

      {/* 4. VSEPR 推导公式 Section */}
      <div className="flex flex-col gap-2">
        <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
          <span>VSEPR 课标推导计算</span>
          {displayMode === 'vsepr_cloud' && (
            <span className="text-[10px] text-indigo-600 font-normal">〔理想模型推导〕</span>
          )}
        </h4>

        <div
          className={`p-3 rounded-xl transition-all duration-300 ${
            displayMode === 'vsepr_cloud'
              ? 'bg-indigo-100 border-2 border-indigo-400 shadow-md ring-2 ring-indigo-300'
              : 'bg-indigo-50/70 border border-indigo-200'
          }`}
        >
          <AdaptiveFormula formula={vseprFormulaText} />
        </div>

        <Card className="p-3 bg-slate-50 border-slate-200 text-xs space-y-1.5 text-slate-700">
          <div className="font-bold text-slate-800 text-xs mb-1">分步踩分推导步骤：</div>
          <div className="space-y-1 leading-relaxed text-xs text-slate-700">
            {vseprCalculationSteps
              .split('\n')
              .map((line) => line.trim())
              .filter(Boolean)
              .map((line, idx) => (
                <p key={idx} className={line.startsWith('•') ? 'pl-3 text-slate-600' : ''}>
                  {line}
                </p>
              ))}
          </div>
        </Card>

        <div
          className={`transition-all duration-300 ${
            displayMode === 'repulsion_demo'
              ? 'transform scale-[1.02] shadow-md ring-2 ring-amber-400 rounded-lg'
              : ''
          }`}
        >
          <TipCard variant={displayMode === 'repulsion_demo' ? 'warning' : 'primary'}>
            <div className="font-semibold mb-0.5 text-xs text-amber-900 flex items-center gap-1">
              <span>排斥作用与键角解析：</span>
              {displayMode === 'repulsion_demo' && (
                <span className="text-[10px] bg-amber-200 text-amber-800 px-1.5 py-0.5 rounded font-bold">
                  高亮透视中
                </span>
              )}
            </div>
            <div className="text-[11px] leading-relaxed">{lonePairRepulsionDescription}</div>
          </TipCard>
        </div>
      </div>

      {/* 5. 高考核心踩分切口 */}
      <GaokaoSection
        title="高考命题核心踩分点"
        points={[
          { text: currentMolecule.examNotes, importance: 'gaokao' },
          {
            text: '键角比较三维度：先看杂化类型 (sp > sp² > sp³)，再看孤对数（孤对越多键角越小），同构型再比中心/配位电负性。',
            importance: 'core',
          },
          {
            text: '构型与极性：VSEPR 模型含孤对；空间构型仅看原子核；极性看对称性与配位原子是否完全相同。',
            importance: 'core',
          },
        ]}
      />
    </div>
  )
}
