import React from 'react'
import {
  MATRIX_CATIONS,
  MATRIX_ANIONS,
  getIonPairCell,
} from '../data/coexistenceMatrixData'
import type { MatrixConflictCategory, IonPairCell } from '../types'
import { IonChemEquation } from './IonChemEquation'
import { IonFormula } from './IonFormula'
import { Beaker, Crosshair, Minimize2 } from 'lucide-react'

export interface BadgeConfig {
  symbol: string
  text: string
  bg: string
  textCol: string
  border: string
}

interface MatrixFullscreenModalProps {
  currentPair: { cationId: string; anionId: string }
  currentCell: IonPairCell
  hoveredPair: { cationId: string; anionId: string } | null
  activeFilter: 'all' | MatrixConflictCategory
  focusedCation: string
  focusedAnion: string
  badgeMap: Record<MatrixConflictCategory, BadgeConfig>
  onHoverPair: (pair: { cationId: string; anionId: string } | null) => void
  onSelectPair: (cationId: string, anionId: string) => void
  onClose: () => void
  onNavigateToBeaker?: (cationId: string, anionId: string) => void
}

export const MatrixFullscreenModal: React.FC<MatrixFullscreenModalProps> = ({
  currentPair,
  currentCell,
  hoveredPair,
  activeFilter,
  focusedCation,
  focusedAnion,
  badgeMap,
  onHoverPair,
  onSelectPair,
  onClose,
  onNavigateToBeaker,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex flex-col p-3 md:p-5 animate-in fade-in duration-150">
      <div className="w-full h-full bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 p-2 gap-2">
        {/* 顶栏控制栏 */}
        <div className="shrink-0 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
            <h2 className="text-sm md:text-base font-extrabold text-slate-900">
              离子共存互斥全景矩阵 (15 阳 × 25 阴宽屏视窗)
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-900 font-bold">
              <Crosshair className="w-3.5 h-3.5 text-blue-600" />
              <span>当前聚焦：</span>
              <span className="text-blue-700">
                <IonFormula id={currentPair.cationId} /> × <IonFormula id={currentPair.anionId} />
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>退出全屏 [Esc]</span>
            </button>
          </div>
        </div>

        {/* 全屏全景自适应矩阵 */}
        <div className="flex-1 min-h-0 w-full overflow-x-auto overflow-y-hidden rounded-xl border border-slate-200 bg-white p-1 flex flex-col">
          <div className="w-full min-w-[960px] h-full grid grid-cols-[54px_repeat(25,_minmax(0,_1fr))] grid-rows-[28px_repeat(15,_minmax(0,_1fr))] gap-0.5">
            <div className="bg-slate-100 border border-slate-200 rounded text-xs font-black text-slate-500 flex items-center justify-center">
              阳 \ 阴
            </div>

            {MATRIX_ANIONS.map((anion) => {
              const isColFocused = focusedAnion === anion.id
              return (
                <div
                  key={anion.id}
                  className={`rounded border text-center flex flex-col items-center justify-center transition-colors ${
                    isColFocused
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs z-10'
                      : 'bg-slate-50 text-slate-800 border-slate-200'
                  }`}
                  title={`${anion.id} (${anion.name})`}
                >
                  <IonFormula
                    id={anion.id}
                    className="text-[10.5px] font-black leading-none tracking-tight"
                  />
                </div>
              )
            })}

            {MATRIX_CATIONS.map((cation) => {
              const isRowFocused = focusedCation === cation.id
              return (
                <React.Fragment key={cation.id}>
                  <div
                    className={`rounded border text-center flex flex-col items-center justify-center transition-colors ${
                      isRowFocused
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs z-10'
                        : 'bg-slate-50 text-slate-800 border-slate-200'
                    }`}
                    title={`${cation.id} (${cation.name})`}
                  >
                    <IonFormula
                      id={cation.id}
                      className="text-xs font-black leading-none tracking-tight"
                    />
                  </div>

                  {MATRIX_ANIONS.map((anion) => {
                    const cell = getIonPairCell(cation.id, anion.id)
                    const isSelected =
                      currentPair.cationId === cation.id && currentPair.anionId === anion.id
                    const isCrosshairAxis =
                      hoveredPair &&
                      (hoveredPair.cationId === cation.id || hoveredPair.anionId === anion.id)
                    const isCategoryMatch =
                      activeFilter === 'all' || cell.category === activeFilter
                    const isDimmed = !isCategoryMatch
                    const badgeCfg = badgeMap[cell.category]

                    return (
                      <div
                        key={`fs-${cation.id}-${anion.id}`}
                        onClick={() => onSelectPair(cation.id, anion.id)}
                        onMouseEnter={() =>
                          onHoverPair({ cationId: cation.id, anionId: anion.id })
                        }
                        onMouseLeave={() => onHoverPair(null)}
                        className={`h-full w-full rounded border transition-all cursor-pointer flex items-center justify-center relative overflow-hidden ${
                          isSelected
                            ? 'ring-2 ring-blue-600 z-20 scale-[1.03] shadow-md ' +
                              badgeCfg.bg +
                              ' ' +
                              badgeCfg.border
                            : isCrosshairAxis
                            ? 'bg-blue-50/60 ' + badgeCfg.border
                            : isDimmed
                            ? 'opacity-15 bg-slate-50/40 border-slate-100'
                            : badgeCfg.bg + ' ' + badgeCfg.border
                        }`}
                      >
                        {cell.category === 'none' ? (
                          <span className="text-slate-300 text-sm select-none">·</span>
                        ) : (
                          <div
                            className={`flex items-center justify-center gap-0.5 font-black leading-none ${badgeCfg.textCol}`}
                          >
                            <span className="text-[11px]">{badgeCfg.symbol}</span>
                            <span className="text-[10px] hidden 2xl:inline">{badgeCfg.text}</span>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </React.Fragment>
              )
            })}
          </div>
        </div>

        {/* 全屏底栏深度解析（规范 KaTeX 正体渲染，严禁暴露原始 LaTeX 源码） */}
        <div className="shrink-0 p-2.5 bg-white border border-slate-200 rounded-xl">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap min-w-0 flex-1">
              <span
                className={`px-2 py-0.5 rounded text-xs font-bold shrink-0 ${
                  currentCell.status === 'coexist'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {currentCell.status === 'coexist' ? '大量共存' : '互斥反应'}
              </span>
              <span className="text-sm font-black text-slate-900 shrink-0">
                【<IonFormula id={currentCell.cationId} /> +{' '}
                <IonFormula id={currentCell.anionId} />】深度解析
              </span>
              {currentCell.equation ? (
                <div className="min-w-0 max-w-2xl">
                  <IonChemEquation equation={currentCell.equation} compact />
                </div>
              ) : (
                <span className="text-xs text-slate-500">不发生化学反应，无离子方程式</span>
              )}
            </div>

            {onNavigateToBeaker && (
              <button
                type="button"
                onClick={() => {
                  onClose()
                  onNavigateToBeaker(currentCell.cationId, currentCell.anionId)
                }}
                className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1 shadow-2xs transition-colors cursor-pointer shrink-0"
              >
                <Beaker className="w-3.5 h-3.5" />
                导入烧杯微观模拟
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
