import { SCENE_COLORS, withAlpha, STROKE } from '@/theme'
import type { FontScaler } from '@/theme'
import { AlcoholLampApparatus } from './AlcoholLampApparatus'
import { IronSupportApparatus } from './IronSupportApparatus'
import { solveAlcoholLampPlacement } from './assembly/placementSolvers'

export interface SolidHeatingGeneratorApparatusProps {
  /** 发生装置基准左侧坐标 x (设计坐标) */
  x: number
  /** 发生装置基准桌面底线 y (baseY) */
  y: number
  /** 目标气体名称 (用于药粉颜色与警告: O₂ / NH₃ / Cl₂ / C₂H₄) */
  targetGas?: string
  /** 是否开启酒精灯加热 */
  lit?: boolean
  /** 是否显示顶部管口倾斜提示框（默认 true，向后兼容） */
  showNotice?: boolean
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * SolidHeatingGeneratorApparatus — 固-固加热试管发生装置 (高保真复合器材)
 *
 * 适用高中化学经典场景：
 * - 实验室制 NH₃ (2NH₄Cl + Ca(OH)₂ 固固加热)
 * - 实验室制 O₂ (KMnO₄ 固固加热)
 *
 * 严密物理与化学规范封存：
 * - 铁架立杆在左侧后方，立杆与酒精灯 0 穿透
 * - 酒精灯下方垫有高考标准防高差木垫块(高53px)，底座 100% 稳稳盘于桌面（y = baseY）
 * - 试管中上部 (距管口 1/3 处) 精准夹持，管口稍向下倾斜 6° 防冷凝水倒流炸裂
 * - 试管导出管口精准对齐全链条主水平天花板线 Y = baseY - 160
 * - 试管底部下壁 100% 精准相切酒精灯外焰顶端
 */
export function SolidHeatingGeneratorApparatus({
  x,
  y,
  targetGas = 'NH₃',
  lit = true,
  showNotice = true,
  font = (n) => n,
}: SolidHeatingGeneratorApparatusProps) {
  // 试管内平铺药粉颜色
  const powderColor =
    targetGas === 'O₂'
      ? SCENE_COLORS.reagentCharacteristic.kmno4 // 紫黑色 KMnO₄ 固体
      : targetGas === 'NH₃'
      ? SCENE_COLORS.materials.asbestos // 灰白色 NH₄Cl + Ca(OH)₂ 固体
      : targetGas === 'Cl₂' || targetGas === 'C₂H₄'
      ? SCENE_COLORS.heatingAndSupport.flame // 错选液体黄
      : SCENE_COLORS.materials.woodenBench // 其他固体

  const isWrongGenerator = targetGas === 'Cl₂' || targetGas === 'C₂H₄'

  // 几何协同常量（基准桌面 y）
  const supportW = 100
  const supportH = 220
  const supportX = x + 62
  const supportY = y - supportH

  // 目标夹持锚点 (x + 105, y - 166.37) — 试管旋转轴心，导出管对齐 Y = baseY - 160
  const targetClampPoint = { x: x + 105, y: y - 166.37 }

  // 计算倾斜 6° 后灯芯正上方 (x + 35) 处试管下外壁的精确 Y 坐标，求解木垫块与酒精灯高度
  const lampCenterRelX = 35
  const tubeBottomLocalY = -154.37
  const dxFromPivot = lampCenterRelX - 105
  const rad6 = (6 * Math.PI) / 180
  const tubeBottomWallY =
    y + -166.37 + dxFromPivot * Math.sin(rad6) + (tubeBottomLocalY - -166.37) * Math.cos(rad6)
  const lampH = 85
  const lampPlace = solveAlcoholLampPlacement(tubeBottomWallY, y, lampH)

  return (
    <g id="solid-heating-generator">
      {/* ── 1. 铁架台组件 (底座在 x+67 ~ x+157，立杆在 x+88，夹持试管中上部) ── */}
      <IronSupportApparatus
        x={supportX}
        y={supportY}
        width={supportW}
        height={supportH}
        hasClamp={true}
        targetClampPoint={targetClampPoint}
        clampAngle={6} // 跟随试管倾斜 6°
      />

      {/* ── 2. 木垫块 + 酒精灯 (通过 solveAlcoholLampPlacement 自动求解外焰接触) ── */}
      <g id="wooden-block-and-lamp">
        {lampPlace.blockHeight > 0 && (
          <>
            <rect
              x={x}
              y={lampPlace.blockY}
              width={70}
              height={lampPlace.blockHeight}
              rx={4}
              fill={SCENE_COLORS.materials.woodenBench}
              stroke={SCENE_COLORS.materials.woodenBenchBorder}
              strokeWidth={1.5}
            />
            <line
              x1={x + 5}
              y1={lampPlace.blockY + lampPlace.blockHeight * 0.35}
              x2={x + 65}
              y2={lampPlace.blockY + lampPlace.blockHeight * 0.35}
              stroke={SCENE_COLORS.materials.wood}
              strokeWidth={1}
              opacity={0.6}
            />
            <line
              x1={x + 5}
              y1={lampPlace.blockY + lampPlace.blockHeight * 0.7}
              x2={x + 65}
              y2={lampPlace.blockY + lampPlace.blockHeight * 0.7}
              stroke={SCENE_COLORS.materials.wood}
              strokeWidth={1}
              opacity={0.6}
            />
          </>
        )}

        {/* 酒精灯 (外焰顶端精准相切试管受热底部外壁) */}
        <AlcoholLampApparatus
          x={x + 5}
          y={lampPlace.lampY}
          width={60}
          height={lampH}
          lit={lit}
        />
      </g>

      {/* ── 3. 倾斜 6° 试管组合 (旋转轴心为铁夹夹持点 (x+105, y-166.37)) ── */}
      <g transform={`translate(${x}, ${y})`}>
        <g id="test-tube-assembly" transform="rotate(6, 105, -166.37)">
          {/* 3.1 试管玻璃主体 (管底在左 X=30，管口在右 X=140，管径 24) */}
          <path
            d="M 140,-178.37 L 42,-178.37 A 12 12 0 0 0 42,-154.37 L 140,-154.37 Z"
            fill={withAlpha(SCENE_COLORS.container.testTube, 0.4)}
            stroke={SCENE_COLORS.container.testTubeBorder}
            strokeWidth={STROKE.objectLine}
          />
          {/* 试管口翻边 Lip */}
          <rect
            x={139}
            y={-180.37}
            width={4}
            height={28}
            rx={1}
            fill={SCENE_COLORS.container.testTube}
            stroke={SCENE_COLORS.container.testTubeBorder}
            strokeWidth={STROKE.reference}
          />

          {/* 3.2 重力自然横向平铺药粉 (平铺于试管下壁 32~80 区域) */}
          <path
            d="M 32,-160.37 C 36,-155.37 42,-155.37 75,-155.37 L 75,-155.37 C 65,-158.37 45,-160.37 32,-160.37 Z"
            fill={powderColor}
            opacity={0.9}
          />

          {/* 3.2.1 高考经典必考考点：KMnO₄ 制 O₂ 试管口塞一团疏松棉花 (防粉末堵塞导管) */}
          {targetGas === 'O₂' && (
            <g id="cotton-plug">
              <ellipse
                cx={131}
                cy={-166.37}
                rx={7}
                ry={9}
                fill={withAlpha(SCENE_COLORS.materials.asbestos, 0.85)}
                stroke={SCENE_COLORS.materials.glassBorder}
                strokeWidth={0.8}
              />
              <circle cx={129} cy={-169} r={3} fill={SCENE_COLORS.materials.glassHighlight} opacity={0.7} />
              <circle cx={133} cy={-164} r={3.5} fill={SCENE_COLORS.materials.glassHighlight} opacity={0.7} />
              <circle cx={128} cy={-164} r={3} fill={SCENE_COLORS.materials.glassHighlight} opacity={0.7} />
            </g>
          )}

          {/* 3.3 单孔橡皮塞与水平出气玻璃导管 */}
          <g id="stopper-and-tube">
            <rect
              x={140}
              y={-177.37}
              width={12}
              height={22}
              rx={2}
              fill={SCENE_COLORS.stopper.rubberStopper}
              stroke={SCENE_COLORS.stopper.rubberStopperBorder}
              strokeWidth={1}
            />
            {/* 水平出气玻璃管：穿过塞子向右伸出，中心在 y=-166.37 */}
            <line
              x1={144}
              y1={-166.37}
              x2={166}
              y2={-166.37}
              stroke={SCENE_COLORS.tube.glass}
              strokeWidth={4}
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>

      {/* ── 4. 警告与提示标语 ── */}
      {showNotice && (
      <g transform={`translate(${x}, ${y})`}>
        {isWrongGenerator ? (
          <g transform="translate(25, -215)">
            <rect
              x={-15}
              y={-14}
              width={140}
              height={22}
              rx={4}
              fill={SCENE_COLORS.reagent.acid}
              stroke={SCENE_COLORS.titrationAndMeasurement.volumetricFlaskMark}
              strokeWidth={1.5}
            />
            <text
              x={55}
              y={2}
              textAnchor="middle"
              fill={SCENE_COLORS.titrationAndMeasurement.dropperCollarBorder}
              fontSize={font(10)}
              fontWeight="extrabold"
            >
              ⚠️ 错选装置: 液体流出暴沸!
            </text>
          </g>
        ) : (
          <g transform="translate(25, -215)">
            <rect
              x={-10}
              y={-12}
              width={130}
              height={18}
              rx={3}
              fill={SCENE_COLORS.heatingAndSupport.flameCore}
              stroke={SCENE_COLORS.materials.woodenBench}
              strokeWidth={1}
            />
            <text
              x={55}
              y={1}
              textAnchor="middle"
              fill={SCENE_COLORS.materials.wood}
              fontSize={font(10)}
              fontWeight="bold"
            >
              管口略向下倾斜 6° 防炸裂
            </text>
          </g>
        )}
      </g>
      )}
    </g>
  )
}
