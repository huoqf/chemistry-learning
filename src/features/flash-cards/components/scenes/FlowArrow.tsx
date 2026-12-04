interface FlowArrowProps {
  x1: number
  y1: number
  x2: number
  y2: number
  color: string
  strokeWidth?: number
  label?: string
  labelOffset?: { dx?: number; dy?: number; anchor?: 'start' | 'middle' | 'end' }
  font?: (n: number) => number
}

export function FlowArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.5,
  label,
  labelOffset,
  font = (n: number) => n,
}: FlowArrowProps) {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const headLen = 11
  const headW = 5.5
  const tipX = x2
  const tipY = y2
  const baseX = x2 - ux * headLen
  const baseY = y2 - uy * headLen
  const leftX = baseX - uy * headW
  const leftY = baseY + ux * headW
  const rightX = baseX + uy * headW
  const rightY = baseY - ux * headW
  const midX = (x1 + x2) / 2
  const midY = (y1 + y2) / 2
  const isVertical = Math.abs(dy) > Math.abs(dx) * 1.5
  const labelX = midX + (labelOffset?.dx ?? (isVertical ? 12 : 0))
  const labelY = midY + (labelOffset?.dy ?? (isVertical ? 5 : -12))
  const labelAnchor = labelOffset?.anchor ?? (isVertical ? 'start' : 'middle')

  return (
    <g>
      <line x1={x1} y1={y1} x2={baseX} y2={baseY} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <polygon points={`${tipX},${tipY} ${leftX},${leftY} ${rightX},${rightY}`} fill={color} />
      {label && (
        <text x={labelX} y={labelY} textAnchor={labelAnchor} fill={color} fontSize={font(15)} fontWeight="bold">
          {label}
        </text>
      )}
    </g>
  )
}
