import { useState, useMemo, useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Line } from '@react-three/drei'
import {
  AtomMesh,
  BondMesh,
  WebGLFallback,
  isWebGLAvailable,
} from '@/components/Chemistry3D'
import { KatexFormula } from '@/components/UI'
import { CANVAS_COLORS, CHEMISTRY_COLORS, SCENE_COLORS } from '@/theme'
import type {
  CrystalTypeData,
  AtomSpec,
  DisplayMode,
  ModelStyle,
  AtomLocationType,
  LengthUnit,
} from '../types'
import {
  fracToSceneWorld,
  buildCellWireframeSegments,
  buildCellClippingPlanes,
  computeRealDistance,
} from '../utils/cellGeometry'

interface Crystal3DSceneProps {
  crystalData: CrystalTypeData
  displayMode: DisplayMode
  modelStyle?: ModelStyle
  highlightElement?: string | null
  edgeLengthPm: number
  lengthUnit?: LengthUnit
  onSelectLocationType?: (loc: AtomLocationType | null) => void
  className?: string
}

function formatFrac(n: number): string {
  if (Math.abs(n - 0) < 1e-4) return '0'
  if (Math.abs(n - 1) < 1e-4) return '1'
  if (Math.abs(n + 1) < 1e-4) return '-1'
  if (Math.abs(n - 0.5) < 1e-4) return '1/2'
  if (Math.abs(n - 0.25) < 1e-4) return '1/4'
  if (Math.abs(n - 0.75) < 1e-4) return '3/4'
  if (Math.abs(n - 1 / 3) < 1e-4) return '1/3'
  if (Math.abs(n + 1 / 3) < 1e-4) return '-1/3'
  if (Math.abs(n - 2 / 3) < 1e-4) return '2/3'
  if (Math.abs(n + 2 / 3) < 1e-4) return '-2/3'
  return n.toFixed(2).replace(/\.?0+$/, '')
}

function formatLengthValue(pm: number, unit: LengthUnit): string {
  if (unit === 'pm') return `${pm} pm`
  return `${Number((pm / 1000).toFixed(4)).toString()} nm`
}

export function Crystal3DScene({
  crystalData,
  displayMode,
  modelStyle = 'ball-stick',
  highlightElement,
  edgeLengthPm,
  lengthUnit = 'pm',
  onSelectLocationType,
  className = '',
}: Crystal3DSceneProps) {
  const [selectedAtomId, setSelectedAtomId] = useState<string | null>(null)
  const [secondAtomId, setSecondAtomId] = useState<string | null>(null)
  const [measureMode, setMeasureMode] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [viewMode, setViewMode] = useState<'3d' | 'top'>('3d')

  // 切换晶胞体系时重置原子选中与测距状态，防止旧 ID 与新模型脱节
  useEffect(() => {
    setSelectedAtomId(null)
    setSecondAtomId(null)
    setMeasureMode(false)
  }, [crystalData.id])

  const selectedAtom = useMemo(
    () => (selectedAtomId ? crystalData.atoms.find((a) => a.id === selectedAtomId) || null : null),
    [selectedAtomId, crystalData],
  )
  const secondAtom = useMemo(
    () => (secondAtomId ? crystalData.atoms.find((a) => a.id === secondAtomId) || null : null),
    [secondAtomId, crystalData],
  )

  const handleSelectAtom = (id: string | null) => {
    if (!id) {
      setSelectedAtomId(null)
      setSecondAtomId(null)
      setMeasureMode(false)
      onSelectLocationType?.(null)
      return
    }

    if (measureMode && selectedAtomId && id !== selectedAtomId) {
      setSecondAtomId(id)
      setMeasureMode(false)
      return
    }

    setSelectedAtomId(id)
    setSecondAtomId(null)
    setMeasureMode(false)
    const atom = crystalData.atoms.find((a) => a.id === id)
    onSelectLocationType?.(atom?.locationType ?? null)
  }

  const distanceResult = useMemo(() => {
    if (!selectedAtom || !secondAtom) return null
    return computeRealDistance(selectedAtom.fracPos, secondAtom.fracPos, crystalData, lengthUnit)
  }, [selectedAtom, secondAtom, crystalData, lengthUnit])

  const tangentLegends = useMemo(() => {
    if (displayMode !== 'geometry' || !crystalData.tangentLines) return []
    return crystalData.tangentLines.filter((line) => Boolean(line.label))
  }, [displayMode, crystalData.tangentLines])

  const baseZoom =
    crystalData.cellGeometryType === 'hexagonal-prism'
      ? 105
      : crystalData.cellGeometryType === 'hexagonal-parallelepiped'
        ? 122
        : 140

  if (!isWebGLAvailable()) {
    return (
      <WebGLFallback
        framed
        description="当前环境未开启 WebGL 硬件加速，无法渲染 3D 晶胞场景。请检查浏览器设置。"
      />
    )
  }

  return (
    <div
      className={`w-full h-full relative overflow-hidden rounded-xl border border-slate-200/80 shadow-inner ${className}`}
      style={{
        touchAction: 'none',
        cursor: isHovered ? 'pointer' : 'grab',
      }}
    >
      <Canvas
        orthographic
        frameloop="demand"
        dpr={[1, 2]}
        gl={{ localClippingEnabled: true }}
        onCreated={({ gl }) => {
          gl.localClippingEnabled = true
        }}
        camera={{
          zoom: baseZoom,
          position: [3.2, 2.5, 3.4],
          near: -100,
          far: 100,
        }}
        style={{ background: CANVAS_COLORS.objectFillNeutral }}
      >
        <SceneContent
          crystalData={crystalData}
          displayMode={displayMode}
          modelStyle={modelStyle}
          viewMode={viewMode}
          baseZoom={baseZoom}
          highlightElement={highlightElement}
          selectedAtomId={selectedAtomId}
          secondAtomId={secondAtomId}
          onSelectAtom={handleSelectAtom}
          onHoverChange={setIsHovered}
        />
      </Canvas>

      {/* 左上角高考投影视角切换器 */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
        <div className="flex items-center bg-white/95 backdrop-blur border border-slate-200 rounded-lg p-0.5 shadow-sm text-xs font-medium">
          <button
            onClick={() => setViewMode('3d')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              viewMode === '3d'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            3D 透视
          </button>
          <button
            onClick={() => setViewMode('top')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              viewMode === 'top'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="高考常见解题视角：沿 c 轴向底面正交投影"
          >
            沿 c 轴正交投影
          </button>
        </div>

        {/* 几何相切辅助线图例 */}
        {tangentLegends.length > 0 && (
          <div className="px-2.5 py-1.5 rounded-lg bg-white/95 backdrop-blur border border-slate-200 shadow-sm flex flex-col gap-1 text-[11px] font-medium text-slate-700 pointer-events-none">
            {tangentLegends.map((line, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span
                  className="inline-block w-4 border-t-2 border-dashed shrink-0"
                  style={{ borderColor: line.color || CANVAS_COLORS.diagonalFace }}
                />
                <span>{line.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* 均摊切割与相切模式状态提示 */}
        {displayMode === 'cutting' && (
          <div className="px-2.5 py-1 rounded-lg bg-blue-50/95 border border-blue-200 text-[11px] font-medium text-blue-800 pointer-events-none">
            立体剖切生效：边界微粒已沿晶胞面裁切出真实均摊份额
          </div>
        )}
        {displayMode === 'geometry' && (
          <div className="px-2.5 py-1 rounded-lg bg-amber-50/95 border border-amber-200 text-[11px] font-medium text-amber-900 pointer-events-none">
            半透明刚球相切视图：内部虚线展示真实相切几何路径
          </div>
        )}
      </div>

      {/* 右上角 2D 晶胞边长参数标注 */}
      <div className="absolute top-3 right-3 pointer-events-none px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur border border-slate-200 shadow-sm flex items-center gap-2 font-mono text-xs font-semibold text-slate-700">
        <div>
          <span style={{ color: CHEMISTRY_COLORS.concentration }}>a</span> ={' '}
          {formatLengthValue(edgeLengthPm, lengthUnit)}
        </div>
        {crystalData.defaultHeightPm !== undefined && (
          <div>
            <span style={{ color: CHEMISTRY_COLORS.temperature }}>c</span> ={' '}
            {formatLengthValue(crystalData.defaultHeightPm, lengthUnit)}
          </div>
        )}
      </div>

      {/* 左下角选中原子均摊算式 & 双微粒测距浮窗 */}
      {selectedAtom && (
        <div className="absolute bottom-12 left-3 z-10 p-3 rounded-xl bg-white/95 backdrop-blur border border-blue-200 shadow-md text-xs text-slate-800 flex flex-col gap-2 max-w-[330px]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-bold flex items-center gap-1.5">
                <span>{selectedAtom.element}</span>
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 font-normal">
                  {selectedAtom.sharingLabel}
                </span>
              </div>
              <div className="text-slate-700 font-mono text-[11px] mt-0.5">
                坐标 P₁: ({selectedAtom.fracPos.map(formatFrac).join(', ')})
              </div>
              <div className="text-blue-600 font-semibold mt-0.5">
                均摊贡献:{' '}
                {Math.abs(selectedAtom.sharingRatio - 1 / 8) < 0.001
                  ? '1/8 个 (0.125)'
                  : Math.abs(selectedAtom.sharingRatio - 1 / 4) < 0.001
                    ? '1/4 个 (0.25)'
                    : Math.abs(selectedAtom.sharingRatio - 1 / 2) < 0.001
                      ? '1/2 个 (0.5)'
                      : Math.abs(selectedAtom.sharingRatio - 1 / 12) < 0.001
                        ? '1/12 个 (约 0.083)'
                        : Math.abs(selectedAtom.sharingRatio - 1 / 6) < 0.001
                          ? '1/6 个 (约 0.167)'
                          : '1 个 (晶胞独占)'}
              </div>
            </div>
            <button
              onClick={() => handleSelectAtom(null)}
              className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-500 text-[11px] font-medium transition-colors shrink-0"
            >
              取消
            </button>
          </div>

          {/* 双微粒测距交互区 */}
          <div className="pt-1.5 border-t border-slate-100 flex flex-col gap-1.5">
            {!secondAtom ? (
              <button
                onClick={() => setMeasureMode((v) => !v)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors text-left ${
                  measureMode
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                }`}
              >
                {measureMode ? '请在 3D 场景中点击第 2 个微粒 P₂...' : '测距：选第 2 个微粒求空间距离'}
              </button>
            ) : (
              distanceResult && (
                <div className="p-2 rounded-lg bg-indigo-50/80 border border-indigo-200 text-[11px] space-y-1">
                  <div className="font-mono text-indigo-900">
                    坐标 P₂ ({secondAtom.element}): ({secondAtom.fracPos.map(formatFrac).join(', ')})
                  </div>
                  <div className="text-indigo-950 font-semibold flex items-center justify-between gap-2">
                    <KatexFormula formula={distanceResult.formulaLatex} mode="inline" className="!mx-0" />
                    <span className="font-mono font-bold text-indigo-700 shrink-0">
                      ≈ {distanceResult.displayValue}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setSecondAtomId(null)
                      setMeasureMode(true)
                    }}
                    className="text-[10px] text-indigo-600 hover:underline font-medium"
                  >
                    重选第 2 个微粒
                  </button>
                </div>
              )
            )}
          </div>
        </div>
      )}

      {/* 底部 3D 操作提示 */}
      <div className="absolute bottom-3 left-3 pointer-events-none px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur border border-slate-200 text-[11px] text-slate-600 shadow-sm flex items-center gap-2">
        <span>拖拽旋转 | 滚轮缩放 | 点击微粒查分数坐标/测距/联动高亮均摊表</span>
      </div>
    </div>
  )
}

function SceneContent({
  crystalData,
  displayMode,
  modelStyle = 'ball-stick',
  viewMode,
  baseZoom,
  highlightElement,
  selectedAtomId,
  secondAtomId,
  onSelectAtom,
  onHoverChange,
}: {
  crystalData: CrystalTypeData
  displayMode: DisplayMode
  modelStyle?: ModelStyle
  viewMode: '3d' | 'top'
  baseZoom: number
  highlightElement?: string | null
  selectedAtomId: string | null
  secondAtomId: string | null
  onSelectAtom: (id: string | null) => void
  onHoverChange: (isHovered: boolean) => void
}) {
  const { invalidate } = useThree()
  const isExplodedTarget = displayMode === 'exploded' ? 1 : 0
  const isCuttingTarget = displayMode === 'cutting' ? 1 : 0

  const [explodeProgress, setExplodeProgress] = useState(isExplodedTarget)
  const [cutProgress, setCutProgress] = useState(isCuttingTarget)
  const explodeRef = useRef(isExplodedTarget)
  const cutRef = useRef(isCuttingTarget)

  // 当目标模式改变时唤醒一帧驱动平滑过渡
  useEffect(() => {
    invalidate()
  }, [isExplodedTarget, isCuttingTarget, invalidate])

  useFrame((_, delta) => {
    const step = Math.min(1, delta * 7.5)
    let needsMore = false

    const nextExplode = explodeRef.current + (isExplodedTarget - explodeRef.current) * step
    if (Math.abs(isExplodedTarget - nextExplode) > 0.008) {
      explodeRef.current = nextExplode
      setExplodeProgress(nextExplode)
      needsMore = true
    } else if (explodeRef.current !== isExplodedTarget) {
      explodeRef.current = isExplodedTarget
      setExplodeProgress(isExplodedTarget)
    }

    const nextCut = cutRef.current + (isCuttingTarget - cutRef.current) * step
    if (Math.abs(isCuttingTarget - nextCut) > 0.008) {
      cutRef.current = nextCut
      setCutProgress(nextCut)
      needsMore = true
    } else if (cutRef.current !== isCuttingTarget) {
      cutRef.current = isCuttingTarget
      setCutProgress(isCuttingTarget)
    }

    if (needsMore) invalidate()
  })

  const isSpaceFilling = modelStyle === 'space-filling'
  const isGeometryMode = displayMode === 'geometry'
  const isCuttingActive = displayMode === 'cutting' || cutProgress > 0.01

  // 1. 计算竖直居中世界坐标（爆炸时沿世界空间径向对称散开，修复六方晶系畸变）
  const atomPositions = useMemo(() => {
    const scaleFactor = 1 + 0.42 * explodeProgress
    return crystalData.atoms.map((atom: AtomSpec) => {
      const worldPos = fracToSceneWorld(atom.fracPos, crystalData)
      if (explodeProgress < 0.001) return { atom, pos: worldPos }

      const offsetPos: [number, number, number] = [
        worldPos[0] * scaleFactor,
        worldPos[1] * scaleFactor,
        worldPos[2] * scaleFactor,
      ]
      return { atom, pos: offsetPos }
    })
  }, [crystalData, explodeProgress])

  // 2. 晶胞线框棱边（竖直 c 轴，支持平行六面体与正六棱柱）
  const wireframeSegments = useMemo(
    () => buildCellWireframeSegments(crystalData),
    [crystalData],
  )

  // 3. 世界空间真实立体剖切平面组（随 cutProgress 从外向晶胞面推进）
  const clippingPlanes = useMemo(() => {
    if (!isCuttingActive) return undefined
    const outwardMargin = (1 - cutProgress) * 0.75
    return buildCellClippingPlanes(crystalData, outwardMargin)
  }, [crystalData, isCuttingActive, cutProgress])

  // 4. 几何相切辅助线
  const diagonalLines = useMemo(() => {
    if (!isGeometryMode) return null

    if (crystalData.tangentLines && crystalData.tangentLines.length > 0) {
      return (
        <group>
          {crystalData.tangentLines.map((line, idx) => {
            const pFrom = fracToSceneWorld(line.startFrac, crystalData)
            const pTo = fracToSceneWorld(line.endFrac, crystalData)
            return (
              <Line
                key={`tangent-line-${idx}`}
                points={[pFrom, pTo]}
                color={line.color || CANVAS_COLORS.diagonalFace}
                lineWidth={2.5}
                dashed
                dashSize={0.08}
                gapSize={0.04}
              />
            )
          })}
        </group>
      )
    }

    const p000 = fracToSceneWorld([0, 0, 0], crystalData)
    const p111 = fracToSceneWorld([1, 1, 1], crystalData)
    const p110 = fracToSceneWorld([1, 1, 0], crystalData)

    return (
      <group>
        <Line
          points={[p000, p111]}
          color={CANVAS_COLORS.diagonalBody}
          lineWidth={2.5}
          dashed
          dashSize={0.08}
          gapSize={0.04}
        />
        <Line
          points={[p000, p110]}
          color={CANVAS_COLORS.diagonalFace}
          lineWidth={2}
          dashed
          dashSize={0.08}
          gapSize={0.04}
        />
      </group>
    )
  }, [isGeometryMode, crystalData])

  // 5. 双微粒测距连线
  const measureLinePoints = useMemo(() => {
    if (!selectedAtomId || !secondAtomId) return null
    const a = atomPositions.find((p) => p.atom.id === selectedAtomId)
    const b = atomPositions.find((p) => p.atom.id === secondAtomId)
    if (!a || !b) return null
    return [a.pos, b.pos] as [[number, number, number], [number, number, number]]
  }, [atomPositions, selectedAtomId, secondAtomId])

  const controlsRef = useRef<any>(null)

  useEffect(() => {
    if (controlsRef.current) {
      const cam = controlsRef.current.object
      cam.zoom = baseZoom
      if (viewMode === 'top') {
        cam.position.set(0, 8, 0.001)
      } else {
        cam.position.set(3.2, 2.5, 3.4)
      }
      cam.updateProjectionMatrix()
      controlsRef.current.target.set(0, 0, 0)
      controlsRef.current.update()
      invalidate()
    }
  }, [viewMode, baseZoom, crystalData.id, invalidate])

  return (
    <>
      <ambientLight intensity={0.78} />
      <directionalLight position={[6, 9, 6]} intensity={1.15} castShadow />
      <directionalLight position={[-6, -4, -6]} intensity={0.35} />

      {/* 晶胞线框（支持立方 / 四方 / 六方平行六面体 / 正六棱柱） */}
      <group>
        {wireframeSegments.map((seg, i) => (
          <Line
            key={`cell-edge-${i}`}
            points={seg}
            color={CANVAS_COLORS.strokeDark}
            lineWidth={2.2}
            dashed
            dashScale={12}
            dashSize={0.4}
            gapSize={0.3}
          />
        ))}
      </group>

      {/* 相切对角线 */}
      {diagonalLines}

      {/* 双微粒测距连线 */}
      {measureLinePoints && (
        <Line
          points={measureLinePoints}
          color={CHEMISTRY_COLORS.concentration}
          lineWidth={3}
        />
      )}

      {/* 晶格与配位键连线（爆炸、密堆积、相切透明、立体切割模式下隐藏以避免穿模或键杆悬空） */}
      {explodeProgress < 0.05 &&
        !isSpaceFilling &&
        !isGeometryMode &&
        !isCuttingActive &&
        crystalData.bonds.map((bond, i) => {
          const fromPos = atomPositions[bond.fromIndex]?.pos
          const toPos = atomPositions[bond.toIndex]?.pos
          if (!fromPos || !toPos) return null

          const fromAtom = crystalData.atoms[bond.fromIndex]
          const toAtom = crystalData.atoms[bond.toIndex]

          return (
            <BondMesh
              key={`bond-${i}`}
              start={fromPos}
              end={toPos}
              color={bond.color || CANVAS_COLORS.trackHistory}
              startInset={fromAtom?.radius ?? 0.18}
              endInset={toAtom?.radius ?? 0.18}
            />
          )
        })}

      {/* 原子球体 */}
      {atomPositions.map(({ atom, pos }) => {
        const isSelected = selectedAtomId === atom.id || secondAtomId === atom.id
        const isFiltered = highlightElement
          ? atom.element === highlightElement || atom.parentElement === highlightElement
          : true

        const tangentR =
          crystalData.tangentRadii?.[atom.element] ?? atom.tangentRadius ?? atom.radius * 1.6
        const baseRadius = isSpaceFilling || isGeometryMode ? tangentR : atom.radius

        // 立体剖切时适度放大边界球体，使切出的 1/8、1/4、1/2 球瓣边缘清晰
        const finalRadius = isCuttingActive
          ? baseRadius + cutProgress * Math.max(0.04, tangentR * 0.62 - baseRadius)
          : baseRadius

        const isBoundaryAtom =
          atom.locationType === 'corner' ||
          atom.locationType === 'edge' ||
          atom.locationType === 'face'
        const atomClipping = isCuttingActive && isBoundaryAtom ? clippingPlanes : undefined

        const displayColor = isFiltered ? atom.color : SCENE_COLORS.materials.metal

        return (
          <AtomMesh
            key={atom.id}
            position={pos}
            element={atom.element}
            color={displayColor}
            radius={finalRadius}
            isSelected={isSelected}
            transparent={isGeometryMode}
            opacity={isGeometryMode ? 0.34 : 1}
            clippingPlanes={atomClipping}
            doubleSided={Boolean(atomClipping)}
            onSelect={() => onSelectAtom(selectedAtomId === atom.id ? null : atom.id)}
            onHoverChange={onHoverChange}
          />
        )
      })}

      <OrbitControls ref={controlsRef} enableDamping={false} makeDefault />
    </>
  )
}
