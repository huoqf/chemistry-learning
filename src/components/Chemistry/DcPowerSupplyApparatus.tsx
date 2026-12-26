import { CANVAS_COLORS, SCENE_COLORS, CHEMISTRY_COLORS } from '@/theme'
import type { FontScaler } from '@/theme'

export interface DcPowerSupplyApparatusProps {
  /** 放置点 x 坐标 */
  x: number
  /** 放置点 y 坐标 */
  y: number
  /** 宽度，默认 140 */
  width?: number
  /** 高度，默认 65 */
  height?: number
  /** 输出电压 (V)，默认 2.0 */
  voltage?: number
  /** 输出电流 (A)，默认 1.5 */
  current?: number
  /** 是否工作状态，默认 true */
  isWorking?: boolean
  /** 接线柱左右顺序：'pos-left' 左正右负（默认） | 'neg-left' 左负右正（充电反接） */
  polarityOrder?: 'pos-left' | 'neg-left'
  /** 面板标题（默认 '直流电源 (DC Power)'） */
  title?: string
  /** 字体缩放函数 */
  font?: FontScaler
}

/**
 * DcPowerSupplyApparatus — 直流电源器材组件
 *
 * 适用高考化学场景：
 * - 电解池（氯碱工业、粗铜精炼、电镀、熔融盐电解）
 * - 原电池与电解池串联组合、二次蓄电池充电反接
 *
 * 视觉特征：
 * - LCD 金属面板外观、工作指示灯、明显标识的正极 (+) 与负极 (-) 红色/蓝色接线柱
 * - 实时显示电流数值 I (A) 与电压 U (V)
 */
export function DcPowerSupplyApparatus({
  x,
  y,
  width = 140,
  height = 65,
  voltage = 2.0,
  current = 1.5,
  isWorking = true,
  polarityOrder = 'pos-left',
  title = '直流电源 (DC Power)',
  font = (n) => n,
}: DcPowerSupplyApparatusProps) {
  const isPosLeft = polarityOrder === 'pos-left'
  const leftPole = isPosLeft
    ? { sign: '+', label: '正极', color: CHEMISTRY_COLORS.positivePole }
    : { sign: '-', label: '负极', color: CHEMISTRY_COLORS.negativePole }
  const rightPole = isPosLeft
    ? { sign: '-', label: '负极', color: CHEMISTRY_COLORS.negativePole }
    : { sign: '+', label: '正极', color: CHEMISTRY_COLORS.positivePole }

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* 外壳主体 */}
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={8}
        fill={SCENE_COLORS.materials.iron}
        stroke={SCENE_COLORS.materials.metalBorder}
        strokeWidth={2}
      />

      {/* 顶部控制面板边框与暗区 */}
      <rect
        x={6}
        y={5}
        width={width - 12}
        height={19}
        rx={4}
        fill={CANVAS_COLORS.labelText}
      />

      {/* 面板标题 */}
      <text
        x={width / 2}
        y={18}
        textAnchor="middle"
        fontSize={font(11)}
        fill={CANVAS_COLORS.white}
        fontWeight="bold"
      >
        {title}
      </text>

      {/* 电源工作状态小指示灯 */}
      <circle
        cx={16}
        cy={14.5}
        r={3}
        fill={isWorking ? SCENE_COLORS.valve.open : SCENE_COLORS.materials.metalBorder}
      />

      {/* 左侧端子 */}
      <g transform="translate(20, 36)">
        <circle cx={0} cy={0} r={9} fill={leftPole.color} />
        <text
          x={0}
          y={4}
          textAnchor="middle"
          fontSize={font(11.5)}
          fill={CANVAS_COLORS.white}
          fontWeight="bold"
        >
          {leftPole.sign}
        </text>
        <text
          x={0}
          y={22}
          textAnchor="middle"
          fontSize={font(11)}
          fill={leftPole.color}
          fontWeight="bold"
        >
          {leftPole.label}
        </text>
      </g>

      {/* 中央实时电流与电压读数 LCD 风格显示屏 */}
      <g transform={`translate(${width / 2}, 40)`}>
        <rect
          x={-35}
          y={-11}
          width={70}
          height={22}
          rx={3}
          fill={CANVAS_COLORS.labelText}
          stroke={SCENE_COLORS.materials.metalBorder}
          strokeWidth={1}
        />
        <text
          x={0}
          y={3.5}
          textAnchor="middle"
          fontSize={font(11)}
          fill={CHEMISTRY_COLORS.current}
          fontWeight="bold"
          fontFamily="monospace"
        >
          {isWorking ? `${voltage.toFixed(0)}V ${current.toFixed(1)}A` : '0V 0.0A'}
        </text>
      </g>

      {/* 右侧端子 */}
      <g transform={`translate(${width - 20}, 36)`}>
        <circle cx={0} cy={0} r={9} fill={rightPole.color} />
        <text
          x={0}
          y={4}
          textAnchor="middle"
          fontSize={font(11.5)}
          fill={CANVAS_COLORS.white}
          fontWeight="bold"
        >
          {rightPole.sign}
        </text>
        <text
          x={0}
          y={22}
          textAnchor="middle"
          fontSize={font(11)}
          fill={rightPole.color}
          fontWeight="bold"
        >
          {rightPole.label}
        </text>
      </g>
      <title>{`${title} ${isWorking ? `${current.toFixed(1)}A ${voltage.toFixed(1)}V` : '0.0A 0.0V'}`}</title>
    </g>
  )
}
