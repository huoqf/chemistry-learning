import React, { useLayoutEffect, useState } from 'react'
import type { ValenceSubstanceNode, ValenceTransformation } from '@/data/valence-matrix'
import { CANVAS_COLORS, CHEMISTRY_COLORS } from '@/theme'
import { matchesSubstance, computeEdgeCurveOffset } from './utils'

interface ValenceNetworkOverlayProps {
  containerRef: React.RefObject<HTMLDivElement | null>
  nodeElementsRef: React.RefObject<Map<string, HTMLElement>>
  items: ValenceSubstanceNode[]
  transformations: ValenceTransformation[]
  selectedSubstance: ValenceSubstanceNode | null
  targetSubstance: ValenceSubstanceNode | null
  activePairTransformation: ValenceTransformation | null
  multiStepPath: ValenceTransformation[] | null
  visible: boolean
}

interface NodeBox {
  x: number
  y: number
  w: number
  h: number
}

interface ComputedEdge {
  id: string
  pathD: string
  arrowPoints: string
  color: string
  strokeWidth: number
  opacity: number
  animated: boolean
}

function getEdgeColor(type: ValenceTransformation['type']): string {
  switch (type) {
    case 'oxidation':
      return CHEMISTRY_COLORS.oxidation
    case 'reduction':
      return CHEMISTRY_COLORS.reduction
    case 'disproportionation':
    case 'comproportionation':
      return CHEMISTRY_COLORS.electronTransfer
    default:
      return CHEMISTRY_COLORS.amount
  }
}

/**
 * 将线段裁剪至目标矩形框外边界，避免箭头被节点卡片遮挡
 */
function clipToRectEdge(
  fromX: number,
  fromY: number,
  target: NodeBox,
  padding = 4
): { x: number; y: number } {
  const dx = target.x - fromX
  const dy = target.y - fromY
  const len = Math.hypot(dx, dy)
  if (len < 1e-3) return { x: target.x, y: target.y }

  const hw = target.w / 2 + padding
  const hh = target.h / 2 + padding
  const tx = Math.abs(dx) > 1e-3 ? hw / Math.abs(dx) : Infinity
  const ty = Math.abs(dy) > 1e-3 ? hh / Math.abs(dy) : Infinity
  const t = Math.min(tx, ty, 0.95)
  return {
    x: target.x - dx * t,
    y: target.y - dy * t,
  }
}

/**
 * 依据终点及切线方向生成纯几何箭头三角形顶点（遵守铁律：不使用原生 SVG 标记箭头）
 */
function buildArrowPolygon(
  tipX: number,
  tipY: number,
  ctrlX: number,
  ctrlY: number,
  size = 7
): string {
  const dx = tipX - ctrlX
  const dy = tipY - ctrlY
  const len = Math.hypot(dx, dy)
  if (len < 1e-3) return ''
  const ux = dx / len
  const uy = dy / len
  const px = -uy
  const py = ux

  const baseX = tipX - ux * size
  const baseY = tipY - uy * size
  const halfW = size * 0.52

  const p1 = `${tipX.toFixed(1)},${tipY.toFixed(1)}`
  const p2 = `${(baseX + px * halfW).toFixed(1)},${(baseY + py * halfW).toFixed(1)}`
  const p3 = `${(baseX - px * halfW).toFixed(1)},${(baseY - py * halfW).toFixed(1)}`
  return `${p1} ${p2} ${p3}`
}

/**
 * ValenceNetworkOverlay — 价类二维矩阵 SVG 转化网可视化叠层
 *
 * - 基于真实 DOM 卡片坐标绘制二次贝塞尔有向转化连线与纯几何箭头；
 * - 平行双向转化自动向法线两侧错开，防止重合遮挡；
 * - 高亮当前焦点出/入转化或双选推演路径，并以 CSS stroke-dashoffset 呈现流向动画。
 */
export const ValenceNetworkOverlay: React.FC<ValenceNetworkOverlayProps> = ({
  containerRef,
  nodeElementsRef,
  items,
  transformations,
  selectedSubstance,
  targetSubstance,
  activePairTransformation,
  multiStepPath,
  visible,
}) => {
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 })
  const [edges, setEdges] = useState<ComputedEdge[]>([])

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!visible || !container) {
      setEdges([])
      return
    }

    const computeLayout = () => {
      const cRect = container.getBoundingClientRect()
      if (cRect.width === 0 || cRect.height === 0) {
        setEdges([])
        return
      }
      setSize({ w: cRect.width, h: cRect.height })

      const boxMap = new Map<string, NodeBox>()
      const elMap = nodeElementsRef.current
      if (!elMap) return

      items.forEach(item => {
        const el = elMap.get(item.substance)
        if (!el) return
        const r = el.getBoundingClientRect()
        if (r.width === 0 || r.height === 0) return
        boxMap.set(item.substance, {
          x: r.left - cRect.left + r.width / 2,
          y: r.top - cRect.top + r.height / 2,
          w: r.width,
          h: r.height,
        })
      })

      // 按有向键 (from -> to) 统计同向多边与是否存在反向边，确保双向边分居两侧不重合
      const directedCounts = new Map<string, number>()
      const resolvedList: {
        trans: ValenceTransformation
        fromSub: string
        toSub: string
        dirKey: string
        revKey: string
      }[] = []

      for (const trans of transformations) {
        const fromItem = items.find(i => matchesSubstance(trans.fromSubstance, i.substance))
        const toItem = items.find(i => matchesSubstance(trans.toSubstance, i.substance))
        if (!fromItem || !toItem || fromItem.substance === toItem.substance) continue
        if (!boxMap.has(fromItem.substance) || !boxMap.has(toItem.substance)) continue
        const dirKey = `${fromItem.substance}-->${toItem.substance}`
        const revKey = `${toItem.substance}-->${fromItem.substance}`
        directedCounts.set(dirKey, (directedCounts.get(dirKey) || 0) + 1)
        resolvedList.push({
          trans,
          fromSub: fromItem.substance,
          toSub: toItem.substance,
          dirKey,
          revKey,
        })
      }

      const directedUsed = new Map<string, number>()
      const multiStepIds = new Set((multiStepPath || []).map(t => t.id))
      const hasPairFocus = Boolean(activePairTransformation || (multiStepPath && multiStepPath.length > 0))

      const computed: ComputedEdge[] = []

      for (const entry of resolvedList) {
        const { trans, fromSub, toSub, dirKey, revKey } = entry
        const fromBox = boxMap.get(fromSub)!
        const toBox = boxMap.get(toSub)!

        const totalSameDir = directedCounts.get(dirKey) || 1
        const idxInSameDir = directedUsed.get(dirKey) || 0
        directedUsed.set(dirKey, idxInSameDir + 1)
        const hasReverseEdge = (directedCounts.get(revKey) || 0) > 0

        const dx = toBox.x - fromBox.x
        const dy = toBox.y - fromBox.y
        const dist = Math.hypot(dx, dy)
        if (dist < 4) continue

        // 法线方向：反向边法线已取反，沿各自正向偏移即可自然分居连线两侧
        const nx = -dy / dist
        const ny = dx / dist
        let spreadOffset = computeEdgeCurveOffset(totalSameDir, idxInSameDir, hasReverseEdge)
        if (Math.abs(dy) < 24 && Math.abs(dx) > 200) {
          spreadOffset = Math.max(spreadOffset, 42 + idxInSameDir * 16)
        }

        const midX = (fromBox.x + toBox.x) / 2 + nx * spreadOffset
        const midY = (fromBox.y + toBox.y) / 2 + ny * spreadOffset

        const startPt = clipToRectEdge(midX, midY, fromBox, 2)
        const endPt = clipToRectEdge(midX, midY, toBox, 4)

        const isActivePair = activePairTransformation?.id === trans.id
        const isInMultiPath = multiStepIds.has(trans.id)
        const isFromSelected = Boolean(
          selectedSubstance && matchesSubstance(trans.fromSubstance, selectedSubstance.substance)
        )
        const isToSelected = Boolean(
          selectedSubstance && matchesSubstance(trans.toSubstance, selectedSubstance.substance)
        )

        let color = getEdgeColor(trans.type)
        let strokeWidth = 1.4
        let opacity = 0.14
        let animated = false

        if (hasPairFocus) {
          if (isActivePair || isInMultiPath) {
            strokeWidth = 2.6
            opacity = 0.95
            animated = true
          } else {
            color = CANVAS_COLORS.trackHistory
            strokeWidth = 1.1
            opacity = 0.1
          }
        } else if (selectedSubstance) {
          if (isFromSelected) {
            strokeWidth = 2.2
            opacity = 0.88
            animated = true
          } else if (isToSelected) {
            strokeWidth = 1.7
            opacity = 0.55
            animated = false
          } else {
            color = CANVAS_COLORS.trackHistory
            strokeWidth = 1.1
            opacity = 0.14
          }
        } else {
          opacity = 0.42
        }

        const pathD = `M ${startPt.x.toFixed(1)} ${startPt.y.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${endPt.x.toFixed(1)} ${endPt.y.toFixed(1)}`
        const arrowPoints = buildArrowPolygon(endPt.x, endPt.y, midX, midY, strokeWidth > 2 ? 8 : 6.5)

        computed.push({
          id: trans.id,
          pathD,
          arrowPoints,
          color,
          strokeWidth,
          opacity,
          animated,
        })
      }

      // 确保高亮边在 SVG 最上层渲染
      computed.sort((a, b) => a.opacity - b.opacity)
      setEdges(computed)
    }

    computeLayout()

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => computeLayout()) : null
    if (observer) {
      observer.observe(container)
    }
    window.addEventListener('resize', computeLayout)

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', computeLayout)
    }
  }, [
    containerRef,
    nodeElementsRef,
    items,
    transformations,
    selectedSubstance,
    targetSubstance,
    activePairTransformation,
    multiStepPath,
    visible,
  ])

  if (!visible || edges.length === 0 || size.w === 0 || size.h === 0) {
    return null
  }

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-visible"
      width={size.w}
      height={size.h}
      viewBox={`0 0 ${size.w} ${size.h}`}
    >
      {edges.map(edge => (
        <g key={edge.id} style={{ opacity: edge.opacity }}>
          <path
            d={edge.pathD}
            fill="none"
            stroke={edge.color}
            strokeWidth={edge.strokeWidth}
            strokeLinecap="round"
            className={edge.animated ? 'valence-flow-edge' : undefined}
          />
          {edge.arrowPoints && (
            <polygon points={edge.arrowPoints} fill={edge.color} />
          )}
        </g>
      ))}
    </svg>
  )
}
