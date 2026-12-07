import React from 'react'
import type { DisplayMode, HybridizationType } from '../types'
import { CHEMISTRY_COLORS } from '@/theme'

interface VseprCenterLegendProps {
  displayMode: DisplayMode
  showAngleAnnotation: boolean
  hasLonePairs: boolean
  isAngleCompressed: boolean
  hasUnhybridizedP: boolean
  hasPiBonds: boolean
  hybridization: HybridizationType
}

/**
 * 中屏右下角 3D 图例说明组件 (全中文高中课标术语)
 */
export const VseprCenterLegend: React.FC<VseprCenterLegendProps> = ({
  displayMode,
  showAngleAnnotation,
  hasLonePairs,
  isAngleCompressed,
  hasUnhybridizedP,
  hasPiBonds,
  hybridization,
}) => {
  const isDomainOnly = hybridization === 'none'

  return (
    <div className="absolute bottom-3 right-3 z-10 bg-white/95 backdrop-blur-md border border-slate-300 shadow-lg rounded-xl p-3 text-[11px] text-slate-800 space-y-2 pointer-events-none select-none min-w-[220px]">
      {/* 头部标题与模式标识 */}
      <div className="font-bold text-slate-900 text-xs pb-1.5 border-b border-slate-200 flex items-center justify-between gap-2">
        <span>3D 图例与图元说明</span>
        <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-semibold border border-indigo-200">
          {displayMode === 'ball_stick' && '分子构型模式'}
          {displayMode === 'vsepr_cloud' && 'VSEPR 模型模式'}
          {displayMode === 'hybrid_orbital' && (isDomainOnly ? '电子域示意' : '杂化轨道模式')}
          {displayMode === 'repulsion_demo' && '静电排斥演示'}
        </span>
      </div>

      <div className="space-y-1.5 font-medium">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700 shadow-xs" />
            <span className="w-3 h-0.5 bg-slate-400" />
          </div>
          <span className="text-slate-700">原子核与共价键 (球棍)</span>
        </div>

        {displayMode === 'vsepr_cloud' && (
          <div className="flex items-center gap-2">
            <div className="w-5 h-0.5 border-t-2 border-dashed shrink-0" style={{ borderColor: CHEMISTRY_COLORS.concentration }} />
            <span className="text-indigo-900 font-semibold">蓝色虚线: VSEPR 理想外框</span>
          </div>
        )}

        {hasLonePairs && (displayMode === 'vsepr_cloud' || displayMode === 'repulsion_demo') && (
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full shrink-0 shadow-xs border border-amber-300"
              style={{ backgroundColor: CHEMISTRY_COLORS.pressure }}
            />
            <span className="text-amber-900 font-semibold">琥珀球体: 孤电子对电子云</span>
          </div>
        )}

        {displayMode === 'hybrid_orbital' && (
          <>
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full shrink-0 shadow-xs border border-blue-300"
                style={{ backgroundColor: CHEMISTRY_COLORS.electron }}
              />
              <span className="text-blue-900 font-semibold">
                {isDomainOnly ? '青蓝包络: 成键电子域' : '青蓝水滴: 成键杂化轨道'}
              </span>
            </div>
            {hasLonePairs && (
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full shrink-0 shadow-xs border border-amber-300"
                  style={{ backgroundColor: CHEMISTRY_COLORS.pressure }}
                />
                <span className="text-amber-900 font-semibold">
                  {isDomainOnly ? '琥珀包络: 孤对电子域' : '琥珀宽瓣: 孤对杂化轨道'}
                </span>
              </div>
            )}
            {hasUnhybridizedP && (
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full shrink-0 shadow-xs border border-purple-300"
                  style={{ backgroundColor: CHEMISTRY_COLORS.volume }}
                />
                <span className="text-purple-900 font-semibold">
                  {hasPiBonds ? '紫色哑铃: 未杂化 p 轨道 (形成 π 键)' : '紫色哑铃: 未杂化空 p 轨道 (缺电子)'}
                </span>
              </div>
            )}
            {isDomainOnly && (
              <div className="text-[10px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-1.5 py-1">
                【信息题素材】课标不作杂化要求，仅示电子域分布
              </div>
            )}
          </>
        )}

        {displayMode === 'repulsion_demo' && (
          <>
            {hasLonePairs && isAngleCompressed && (
              <div className="flex items-center gap-2">
                <div className="w-5 h-0.5 border-t-2 border-dashed shrink-0" style={{ borderColor: CHEMISTRY_COLORS.temperature }} />
                <span className="text-rose-700 font-semibold">红色虚弧+箭头: 孤对挤压方向</span>
              </div>
            )}
            {!hasLonePairs && isAngleCompressed && (
              <div className="text-[10px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-1.5 py-1">
                无孤电子对，多重键或异种配位原子引起键角轻微畸变
              </div>
            )}
            {!hasLonePairs && !isAngleCompressed && (
              <div className="text-[10px] text-slate-600 bg-slate-50 border border-slate-200 rounded px-1.5 py-1">
                无孤电子对，成键电子对按理想几何排布（可切换 H₂O / NH₃ / SO₂ 观看挤压动画）
              </div>
            )}
            {hasLonePairs && !isAngleCompressed && (
              <div className="text-[10px] text-slate-600 bg-slate-50 border border-slate-200 rounded px-1.5 py-1">
                孤电子对对称抵消，无净键角挤压（可切换 H₂O / NH₃ / SO₂ 观看挤压动画）
              </div>
            )}
          </>
        )}

        {showAngleAnnotation && (
          <div className="flex items-center gap-2">
            <div className="w-5 h-0.5 shrink-0" style={{ backgroundColor: CHEMISTRY_COLORS.volume }} />
            <span className="text-purple-900 font-semibold">紫色弧线: 成键夹角 (∠)</span>
          </div>
        )}
      </div>
    </div>
  )
}
