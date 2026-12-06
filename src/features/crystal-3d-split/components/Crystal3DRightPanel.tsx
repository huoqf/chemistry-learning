import React, { useMemo } from 'react'
import { FormulaSection, WarningSection } from '@/components/UI'
import type {
  CrystalTypeData,
  CrystalCalculationResult,
  AtomLocationType,
  CrystalCategory,
} from '../types'

interface Crystal3DRightPanelProps {
  crystalData: CrystalTypeData
  calcResult: CrystalCalculationResult
  selectedLocationType?: AtomLocationType | null
}

const CATEGORY_BADGE_MAP: Record<CrystalCategory, { label: string; cls: string }> = {
  ionic: { label: '离子晶体', cls: 'bg-blue-100 text-blue-800 border-blue-200' },
  metallic: { label: '金属晶体', cls: 'bg-amber-100 text-amber-800 border-amber-200' },
  covalent: { label: '共价晶体', cls: 'bg-slate-200 text-slate-800 border-slate-300' },
  molecular: { label: '分子晶体', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
}

export const Crystal3DRightPanel: React.FC<Crystal3DRightPanelProps> = ({
  crystalData,
  calcResult,
  selectedLocationType,
}) => {
  const isCornerSelected = selectedLocationType === 'corner'
  const isEdgeSelected = selectedLocationType === 'edge'
  const isFaceSelected = selectedLocationType === 'face'
  const isBodyOrInternalSelected =
    selectedLocationType === 'body' || selectedLocationType === 'internal'

  const categoryBadge = CATEGORY_BADGE_MAP[crystalData.crystalCategory]
  const cornerHeaderUnit =
    crystalData.cellGeometryType === 'hexagonal-parallelepiped'
      ? '1/12, 1/6'
      : crystalData.cellGeometryType === 'hexagonal-prism'
        ? '1/6'
        : '1/8'

  const formulas = useMemo(() => {
    const unitScaleLabel = calcResult.lengthUnit === 'pm' ? '10⁻³⁰' : '10⁻²¹'
    const list: Array<{
      name: string
      latex: string
      condition?: string
      note?: string
      level: 'core' | 'important' | 'derived'
    }> = [
      {
        name:
          calcResult.calculationMode === 'algebraic'
            ? '晶胞密度 ρ 代数式'
            : '晶胞密度 ρ 数值代入',
        latex: calcResult.densityLatex,
        condition: `单位 g·cm⁻³；边长以 ${calcResult.lengthUnit} 计（换算系数 ${unitScaleLabel}）`,
        note:
          calcResult.calculationMode === 'numerical'
            ? `理论密度：$\\rho \\approx ${calcResult.densityValue.toFixed(3)}\\text{ g}\\cdot\\text{cm}^{-3}$`
            : undefined,
        level: 'core',
      },
    ]

    if (calcResult.calculationMode === 'algebraic') {
      list.push({
        name: '阿伏加德罗常数 Nₐ 反推式',
        latex: calcResult.naReverseFormulaLatex,
        condition: `由密度公式移项变形，边长以 ${calcResult.lengthUnit} 计`,
        level: 'derived',
      })
    }

    list.push(
      {
        name: '单晶胞质量 m',
        latex: calcResult.cellMassLatex,
        condition: `Z = ${calcResult.totalZ}，M = ${crystalData.molarMass} g/mol`,
        level: 'derived',
      },
      {
        name: '单晶胞体积 V',
        latex: calcResult.cellVolumeLatex,
        condition: calcResult.heightDisplay
          ? `a = ${calcResult.edgeLengthDisplay}，c = ${calcResult.heightDisplay}`
          : `a = ${calcResult.edgeLengthDisplay}`,
        level: 'derived',
      },
      {
        name: '几何相切与参数关系',
        latex: crystalData.tangentFormulaLatex,
        note: crystalData.tangentDescription,
        level: 'important',
      },
    )

    if (calcResult.spaceOccupancyLatex) {
      list.push({
        name: '空间利用率 η',
        latex: calcResult.spaceOccupancyLatex,
        condition: `η ≈ ${calcResult.spaceOccupancyPercent}%`,
        level: 'important',
      })
    }

    return list
  }, [crystalData, calcResult])

  const warnings = useMemo(
    () => [
      {
        text: '单位换算双口径：边长给 pm 时体积乘 $10^{-30}$，给 nm 时体积乘 $10^{-21}$（切勿混淆）。',
        level: 'danger' as const,
      },
      {
        text: '立方 vs 六方均摊：立方/四方顶点占 $1/8$；六方平行六面体 $60^\\circ$ 顶角占 $1/12$、$120^\\circ$ 顶角占 $1/6$；正六棱柱惯用图顶点占 $1/6$、侧棱占 $1/3$、底棱占 $1/4$、面心占 $1/2$。',
        level: 'warning' as const,
      },
      {
        text: '同种离子最近邻配位数：$\\text{NaCl}$ 中与 $\\text{Na}^+$ 最近且等距的 $\\text{Na}^+$ 为 $12$ 个（而非 $6$ 个）；$\\text{CsCl}$ 中同种离子最近邻为 $6$ 个。',
        level: 'info' as const,
      },
    ],
    [],
  )

  return (
    <div className="w-full p-3 bg-white overflow-x-hidden font-sans flex flex-col gap-3.5">
      {/* 标题与化学式卡片 */}
      <div className="p-3 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 shadow-sm flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="font-bold text-sm text-slate-800 truncate">{crystalData.name}</h3>
              <span
                className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${categoryBadge.cls}`}
              >
                {categoryBadge.label}
              </span>
            </div>
            <div className="text-xs text-blue-700 font-semibold mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span>化学式: {calcResult.formulaRatioStr}</span>
              <span className="text-slate-300">|</span>
              <span className="font-mono text-slate-600">a = {calcResult.edgeLengthDisplay}</span>
              {calcResult.heightDisplay && (
                <>
                  <span className="text-slate-300">|</span>
                  <span className="font-mono text-slate-600">c = {calcResult.heightDisplay}</span>
                </>
              )}
              <span className="text-slate-300">|</span>
              <span className="font-mono text-slate-600">M = {crystalData.molarMass} g/mol</span>
            </div>
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-mono text-xs font-bold shadow-xs shrink-0">
            Z = {calcResult.totalZ}
          </div>
        </div>

        {/* 晶胞点阵与构型特征解析 */}
        <div className="text-[11px] text-slate-600 leading-relaxed pt-2 border-t border-blue-100/80">
          <span className="font-semibold text-slate-700">点阵构型：</span>
          {crystalData.description}
        </div>
      </div>

      {/* 均摊切割数计算表 */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            均摊法计算单个晶胞内微粒净个数 (N)
          </h4>
          {selectedLocationType && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium shrink-0">
              聚焦位点:{' '}
              {selectedLocationType === 'corner'
                ? '顶点'
                : selectedLocationType === 'edge'
                  ? '棱心'
                  : selectedLocationType === 'face'
                    ? '面心'
                    : '体心/内部'}
            </span>
          )}
        </div>

        <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs text-xs bg-white">
          <table className="w-full table-fixed text-left border-collapse">
            <colgroup>
              <col className="w-[18%]" />
              <col className="w-[18%]" />
              <col className="w-[15%]" />
              <col className="w-[15%]" />
              <col className="w-[16%]" />
              <col className="w-[18%]" />
            </colgroup>
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200 text-[11px]">
                <th className="py-2 px-1 text-center">微粒</th>
                <th
                  className={`py-1.5 px-0.5 text-center transition-colors ${
                    isCornerSelected ? 'bg-blue-100/70 text-blue-900 font-bold' : ''
                  }`}
                >
                  <div>顶点</div>
                  <div className="text-[10px] text-slate-400 font-normal leading-none mt-0.5">
                    {cornerHeaderUnit}
                  </div>
                </th>
                <th
                  className={`py-1.5 px-0.5 text-center transition-colors ${
                    isEdgeSelected ? 'bg-blue-100/70 text-blue-900 font-bold' : ''
                  }`}
                >
                  <div>棱心</div>
                  <div className="text-[10px] text-slate-400 font-normal leading-none mt-0.5">1/4</div>
                </th>
                <th
                  className={`py-1.5 px-0.5 text-center transition-colors ${
                    isFaceSelected ? 'bg-blue-100/70 text-blue-900 font-bold' : ''
                  }`}
                >
                  <div>{crystalData.id === 'tio2-tetragonal' ? '面上' : '面心'}</div>
                  <div className="text-[10px] text-slate-400 font-normal leading-none mt-0.5">1/2</div>
                </th>
                <th
                  className={`py-1.5 px-0.5 text-center transition-colors ${
                    isBodyOrInternalSelected ? 'bg-blue-100/70 text-blue-900 font-bold' : ''
                  }`}
                >
                  <div>体心/内</div>
                  <div className="text-[10px] text-slate-400 font-normal leading-none mt-0.5">1</div>
                </th>
                <th className="py-2 px-1 text-center">
                  <div>净个数</div>
                  <div className="text-[10px] text-slate-400 font-normal leading-none mt-0.5">N</div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {calcResult.elementDetails.map((detail) => (
                <tr key={detail.element} className="hover:bg-slate-50/50">
                  <td className="py-2 px-1 font-semibold text-center flex items-center justify-center gap-1">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: detail.color }}
                    />
                    <span className="truncate">{detail.element}</span>
                  </td>
                  <td
                    className={`py-2 px-0.5 text-center font-mono text-[11px] transition-colors ${
                      isCornerSelected ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-500'
                    }`}
                  >
                    {detail.cornerDetailFormula ? (
                      detail.cornerDetailFormula.includes('+') ? (
                        <div className="leading-tight text-[10px]">
                          <div>4×1/12</div>
                          <div>+4×1/6</div>
                        </div>
                      ) : (
                        detail.cornerDetailFormula
                      )
                    ) : detail.cornerCount ? (
                      `${detail.cornerCount}×1/8`
                    ) : (
                      '-'
                    )}
                  </td>
                  <td
                    className={`py-2 px-0.5 text-center font-mono text-[11px] transition-colors ${
                      isEdgeSelected ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-500'
                    }`}
                  >
                    {detail.edgeCount ? `${detail.edgeCount}×1/4` : '-'}
                  </td>
                  <td
                    className={`py-2 px-0.5 text-center font-mono text-[11px] transition-colors ${
                      isFaceSelected ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-500'
                    }`}
                  >
                    {detail.faceCount ? `${detail.faceCount}×1/2` : '-'}
                  </td>
                  <td
                    className={`py-2 px-0.5 text-center font-mono text-[11px] transition-colors ${
                      isBodyOrInternalSelected ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-500'
                    }`}
                  >
                    {detail.bodyCount + detail.internalCount > 0
                      ? `${detail.bodyCount + detail.internalCount}×1`
                      : '-'}
                  </td>
                  <td className="py-2 px-1 text-center font-mono font-bold text-blue-600">
                    {detail.netCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 统一复用项目共享公式组件 (标准 14px 字号 + 智能分行，无缩小无滚动条) */}
      <FormulaSection formulas={formulas} />

      {/* 配位数、空隙填充与原子分数坐标测距指引 */}
      <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200/80 shadow-xs flex flex-col gap-1.5 text-xs text-indigo-950 leading-relaxed">
        <h4 className="font-bold text-indigo-900">
          配位数、空隙填充与分数坐标测距
        </h4>
        <div>
          <span className="font-semibold">异号/最近配位：</span>
          {crystalData.coordNumberDescription}
        </div>
        {crystalData.sameIonCoordDescription && (
          <div>
            <span className="font-semibold">同种微粒配位：</span>
            {crystalData.sameIonCoordDescription}
          </div>
        )}
        {crystalData.voidFillingDescription && (
          <div>
            <span className="font-semibold">空隙填充规律：</span>
            {crystalData.voidFillingDescription}
          </div>
        )}
        {crystalData.originShiftNote && (
          <div className="p-2 rounded-lg bg-white/85 border border-indigo-200/70 text-[11px] text-indigo-900">
            <strong>平移等价晶胞：</strong>
            {crystalData.originShiftNote}
          </div>
        )}
        <div className="p-2 rounded-lg bg-white/90 border border-indigo-100 text-[11px] text-indigo-800">
          <strong>分数坐标（[0, 1] 展示，[0, 1) 独立格点）：</strong>
          点击 3D 画布任意微粒即可读取坐标，点击左下角「测距」按钮并选第 2 个微粒即可即时计算空间距离。
        </div>
      </div>

      {/* 统一复用项目共享易错警示组件 */}
      <WarningSection warnings={warnings} />
    </div>
  )
}
