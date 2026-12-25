/**
 * src/features/industrial-flow/components/IndustrialFlowSvgFlowchart.tsx
 * 实验二：无机工艺流程与沉淀调 pH 工具 - 高考标准方框工艺流程图 (SVG 矢量流向图)
 */

import React from 'react'
import { CANVAS_COLORS, colors, identityFontScaler, withAlpha } from '@/theme'
import type { IndustrialFlowSystemId, IndustrialFlowChemistry } from '../types'
import { getFlowTopology } from '../hooks/industrialFlowNodes'

const font = identityFontScaler

interface IndustrialFlowSvgFlowchartProps {
  systemId: IndustrialFlowSystemId
  activeStep: number // 1: 浸出, 2: 氧化/预处理, 3: 调pH除杂, 4: 固液分离/结晶
  onSelectStep: (step: number) => void
  chemistry: IndustrialFlowChemistry
  pH: number
  flowPhase?: number
}

export const IndustrialFlowSvgFlowchart: React.FC<IndustrialFlowSvgFlowchartProps> = ({
  systemId,
  activeStep,
  onSelectStep,
  chemistry,
  pH,
  flowPhase = 0,
}) => {
  const { nodes, linkLabels } = getFlowTopology(systemId, chemistry, pH)
  const { massBalance, recyclableMaterials } = chemistry
  const {
    targetElement,
    leachLossRatio,
    leachSolutionRatio,
    precipitateLossRatio,
    purifiedSolutionRatio,
    crystallizeYieldRatio,
    motherLiquorRatio,
  } = massBalance || {
    targetElement: 'Mn',
    leachLossRatio: 8.8,
    leachSolutionRatio: 91.2,
    precipitateLossRatio: 1.8,
    purifiedSolutionRatio: 89.4,
    crystallizeYieldRatio: 82.5,
    motherLiquorRatio: 6.9,
  }

  // SVG 布局拓扑常数 (980 x 232 网格，设计字号 13~15，合并双标题栏后在 1366 宽中屏清晰可读)
  const nodeWidth = 160
  const nodeHeight = 100
  const startX = 64
  const gapX = 56
  const nodeY = 54

  return (
    <div className="w-full h-full flex flex-col select-none relative">
      {/* 顶部标题栏与当前状态 HUD */}
      <div className="flex items-center justify-between px-3.5 py-1.5 border-b border-slate-100 bg-slate-50/70 shrink-0 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-bold text-xs text-slate-800 flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-indigo-600 inline-block animate-pulse" />
            高考工艺流程图与质量守恒 (基准 100% {targetElement})
          </span>
          {recyclableMaterials.length > 0 && (
            <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded truncate hidden md:inline">
              循环利用：{recyclableMaterials.join(' / ')}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs shrink-0">
          <span className="font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded text-[11px]">
            工序 {activeStep}：{nodes[activeStep - 1]?.title}
          </span>
          <span className="font-mono text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-bold">
            收率: {crystallizeYieldRatio}%
          </span>
        </div>
      </div>

      {/* SVG 画布主体 */}
      <div className="flex-1 w-full relative overflow-hidden flex items-center justify-center px-2 py-1">
        <svg
          viewBox="0 0 980 232"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* 选中高亮呼吸阴影 Filter */}
            <filter id="node-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="3.5" floodColor={colors.primary[600]} floodOpacity="0.28" />
            </filter>
          </defs>

          {/* 1. 原料进料箭头 */}
          <line
            x1="4"
            y1={nodeY + nodeHeight / 2}
            x2={startX - 8}
            y2={nodeY + nodeHeight / 2}
            stroke={CANVAS_COLORS.axis}
            strokeWidth="2.4"
          />
          <polygon
            points={`${startX - 10},${nodeY + nodeHeight / 2 - 5} ${startX - 2},${nodeY + nodeHeight / 2} ${startX - 10},${nodeY + nodeHeight / 2 + 5}`}
            fill={CANVAS_COLORS.axis}
          />
          <text
            x={30}
            y={nodeY + nodeHeight / 2 - 21}
            fontSize={font(13)}
            fill={colors.neutral[700]}
            fontWeight="bold"
            textAnchor="middle"
          >
            原料矿粉
          </text>
          <text
            x={30}
            y={nodeY + nodeHeight / 2 - 6}
            fontSize={font(13)}
            fill={colors.primary[600]}
            fontWeight="bold"
            textAnchor="middle"
          >
            100% {targetElement}
          </text>

          {/* 2. 循环各反应槽节点 */}
          {nodes.map((node, idx) => {
            const x = startX + idx * (nodeWidth + gapX)
            const isActive = activeStep === node.step

            return (
              <g
                key={node.step}
                className="cursor-pointer transition-all"
                onClick={() => onSelectStep(node.step)}
              >
                {/* 进药/投料上方支路箭头 */}
                {node.reagentIn && (
                  <g>
                    <rect
                      x={x + nodeWidth / 2 - 78}
                      y={nodeY - 40}
                      width="156"
                      height="24"
                      rx="5"
                      fill={colors.primary[50]}
                      stroke={colors.primary[300]}
                      strokeWidth="1.2"
                    />
                    <text
                      x={x + nodeWidth / 2}
                      y={nodeY - 23}
                      fontSize={font(13)}
                      fill={colors.primary[700]}
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {node.reagentIn}
                    </text>
                    <line
                      x1={x + nodeWidth / 2}
                      y1={nodeY - 16}
                      x2={x + nodeWidth / 2}
                      y2={nodeY - 5}
                      stroke={colors.primary[600]}
                      strokeWidth="2.2"
                    />
                    <polygon
                      points={`${x + nodeWidth / 2 - 4},${nodeY - 6} ${x + nodeWidth / 2 + 4},${nodeY - 6} ${x + nodeWidth / 2},${nodeY - 1}`}
                      fill={colors.primary[600]}
                    />
                  </g>
                )}

                {/* 反应槽矩形方框 */}
                <rect
                  x={x}
                  y={nodeY}
                  width={nodeWidth}
                  height={nodeHeight}
                  rx="8"
                  fill={isActive ? CANVAS_COLORS.white : colors.neutral[50]}
                  stroke={isActive ? colors.primary[600] : colors.neutral[300]}
                  strokeWidth={isActive ? (2.2 + 0.8 * Math.sin(flowPhase * Math.PI * 2)).toFixed(2) : '1.4'}
                  filter={isActive ? 'url(#node-glow)' : undefined}
                />

                {/* 槽体序号圆标 */}
                <circle
                  cx={x + 19}
                  cy={nodeY + 21}
                  r="10.5"
                  fill={isActive ? colors.primary[600] : colors.neutral[200]}
                />
                <text
                  x={x + 19}
                  y={nodeY + 25.5}
                  fontSize={font(13)}
                  fill={isActive ? CANVAS_COLORS.white : colors.neutral[700]}
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {node.step}
                </text>

                {/* 槽体核心大标题 (清晰醒目) */}
                <text
                  x={x + 35}
                  y={nodeY + 26}
                  fontSize={font(15)}
                  fill={isActive ? colors.neutral[900] : colors.neutral[800]}
                  fontWeight="bold"
                >
                  {node.title}
                </text>

                {/* 槽体副标题 (任务定位) */}
                <text
                  x={x + 12}
                  y={nodeY + 50}
                  fontSize={font(13.5)}
                  fill={colors.neutral[500]}
                >
                  {node.subTitle}
                </text>

                {/* 状态徽标 Pill (舒展大气) */}
                {node.statusTag && (
                  <g>
                    <rect
                      x={x + 8}
                      y={nodeY + 62}
                      width={nodeWidth - 16}
                      height="27"
                      rx="5"
                      fill={withAlpha(node.statusColor || colors.primary[600], 0.12)}
                      stroke={withAlpha(node.statusColor || colors.primary[600], 0.35)}
                      strokeWidth="1"
                    />
                    <text
                      x={x + nodeWidth / 2}
                      y={nodeY + 80}
                      fontSize={font(13.5)}
                      fill={node.statusColor || colors.primary[600]}
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {node.statusTag}
                    </text>
                  </g>
                )}

                {/* 滤渣/固相下方分离支路箭头与质量损失百分比 */}
                {node.wasteOut && (
                  <g>
                    <line
                      x1={x + nodeWidth / 2}
                      y1={nodeY + nodeHeight}
                      x2={x + nodeWidth / 2}
                      y2={nodeY + nodeHeight + 16}
                      stroke={colors.warning[600]}
                      strokeWidth="2.2"
                    />
                    <polygon
                      points={`${x + nodeWidth / 2 - 4},${nodeY + nodeHeight + 15} ${x + nodeWidth / 2 + 4},${nodeY + nodeHeight + 15} ${x + nodeWidth / 2},${nodeY + nodeHeight + 20}`}
                      fill={colors.warning[600]}
                    />
                    <rect
                      x={x + nodeWidth / 2 - 88}
                      y={nodeY + nodeHeight + 22}
                      width="176"
                      height="26"
                      rx="5"
                      fill={colors.warning[50]}
                      stroke={colors.warning[300]}
                      strokeWidth="1.2"
                    />
                    <text
                      x={x + nodeWidth / 2}
                      y={nodeY + nodeHeight + 40}
                      fontSize={font(13)}
                      fill={colors.warning[800]}
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {node.wasteOut}
                      {node.step === 1
                        ? ` (${leachLossRatio}%)`
                        : node.step === 3
                        ? ` (${precipitateLossRatio}%)`
                        : node.step === 4
                        ? ` (${motherLiquorRatio}%)`
                        : ''}
                    </text>
                  </g>
                )}

                {/* 连接下一个槽体的水平流向箭头与滤液质量守恒百分比 */}
                {idx < nodes.length - 1 && (
                  <g>
                    <line
                      x1={x + nodeWidth + 4}
                      y1={nodeY + nodeHeight / 2}
                      x2={x + nodeWidth + gapX - 8}
                      y2={nodeY + nodeHeight / 2}
                      stroke={CANVAS_COLORS.axis}
                      strokeWidth="2.4"
                    />
                    <line
                      x1={x + nodeWidth + 4}
                      y1={nodeY + nodeHeight / 2}
                      x2={x + nodeWidth + gapX - 8}
                      y2={nodeY + nodeHeight / 2}
                      stroke={colors.primary[600]}
                      strokeWidth="2.4"
                      strokeDasharray="6 7"
                      strokeDashoffset={-(flowPhase * 26)}
                      opacity={0.75}
                    />
                    <polygon
                      points={`${x + nodeWidth + gapX - 10},${nodeY + nodeHeight / 2 - 5} ${x + nodeWidth + gapX - 2},${nodeY + nodeHeight / 2} ${x + nodeWidth + gapX - 10},${nodeY + nodeHeight / 2 + 5}`}
                      fill={CANVAS_COLORS.axis}
                    />
                    {/* 流向中间文本标注 (滤液流与元素保留百分比) */}
                    <text
                      x={x + nodeWidth + gapX / 2}
                      y={nodeY + nodeHeight / 2 - 21}
                      fontSize={font(13)}
                      fill={colors.neutral[600]}
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {linkLabels[idx] ?? '流向'}
                    </text>
                    <text
                      x={x + nodeWidth + gapX / 2}
                      y={nodeY + nodeHeight / 2 - 6}
                      fontSize={font(13)}
                      fill={colors.primary[600]}
                      fontWeight="bold"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {idx === 0
                        ? `${leachSolutionRatio}%`
                        : idx === 1
                        ? `${leachSolutionRatio}%`
                        : `${purifiedSolutionRatio}%`}
                    </text>
                  </g>
                )}

                {/* 最终产物引出箭头与综合收率 */}
                {idx === nodes.length - 1 && (
                  <g>
                    <line
                      x1={x + nodeWidth + 4}
                      y1={nodeY + nodeHeight / 2}
                      x2={x + nodeWidth + 18}
                      y2={nodeY + nodeHeight / 2}
                      stroke={colors.primary[600]}
                      strokeWidth="2.6"
                    />
                    <polygon
                      points={`${x + nodeWidth + 16},${nodeY + nodeHeight / 2 - 5} ${x + nodeWidth + 23},${nodeY + nodeHeight / 2} ${x + nodeWidth + 16},${nodeY + nodeHeight / 2 + 5}`}
                      fill={colors.primary[600]}
                    />
                    <rect
                      x={x + nodeWidth + 24}
                      y={nodeY + nodeHeight / 2 - 24}
                      width="82"
                      height="48"
                      rx="6"
                      fill={colors.primary[50]}
                      stroke={colors.primary[400]}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + nodeWidth + 65}
                      y={nodeY + nodeHeight / 2 - 4}
                      fontSize={font(13.5)}
                      fill={colors.primary[800]}
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      高纯产物
                    </text>
                    <text
                      x={x + nodeWidth + 65}
                      y={nodeY + nodeHeight / 2 + 15}
                      fontSize={font(13)}
                      fill={colors.success[600]}
                      fontWeight="bold"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {crystallizeYieldRatio}%
                    </text>
                  </g>
                )}
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
