/**
 * src/features/industrial-flow/hooks/useIndustrialFlowChemistry.ts
 * 实验二：无机工艺流程与沉淀调 pH 工具 - 纯化学计算 Hook (增强动态响应)
 */

import { useMemo } from 'react'
import { CHART_COLORS } from '@/theme'
import type {
  IndustrialFlowParams,
  IndustrialFlowChemistry,
  IonConcentrationPoint,
  MassBalanceFlow,
  TgSummary,
} from '../types'
import { getElementFates, getReagentEvaluations } from './industrialFlowData'
import { getRecyclableMaterials } from './industrialFlowNodes'

/**
 * CrO₄²⁻ / Cr₂O₇²⁻ 酸碱平衡表观转折中点 pH（教学示意）
 * 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O，贴近高中教材/真题口径（约 pH 6.2~6.5）
 */
export const CHROMATE_MIDPOINT_PH = 6.3

/**
 * 25℃ 各金属氢氧化物溶度积常数统一采用高中化学（人教版选择性必修1附录/高考真题标准题设）：
 * - Fe(OH)₃: 4.0e-38 (对应完全沉淀 pH=3.20)
 * - Fe(OH)₂: 8.0e-16 (对应完全沉淀 pH=8.95)
 * - Al(OH)₃: 1.0e-33 (对应完全沉淀 pH=4.70)
 * - Mn(OH)₂: 1.9e-13 (对应开始沉淀 pH ≈ 8.1~8.3，与浸出率及 c₀ 动态关联)
 * - Cu(OH)₂: 2.2e-20
 * - Zn(OH)₂: 1.2e-17
 * - Mg(OH)₂: 5.6e-12
 * - Co(OH)₂: 1.0e-15
 * - Ni(OH)₂: 2.0e-15
 */
export function useIndustrialFlowChemistry(
  params: IndustrialFlowParams
): IndustrialFlowChemistry {
  const { systemId, pH, leachTemp, crushSize, oxidantAmount } = params
  const roastTemp = params.roastTemp ?? 800

  return useMemo(() => {
    // 1. 浸出率 / 高温焙烧转化率计算 (%)
    const calcRoastConversion = (t: number, size: typeof crushSize) => {
      const sizeBonus = size === 'fine' ? 8 : size === 'medium' ? 4 : 0
      // 500~860℃ 随温升高至 ~95%；超过 900℃ 因物料烧结接触变差而回落
      const base = t <= 860 ? 52 + (t - 500) * 0.1 : 88 - (t - 860) * 0.12
      return Math.min(97.5, Math.max(35, Math.round((base + sizeBonus) * 10) / 10))
    }

    let baseLeach = 55 + (leachTemp - 20) * 0.35
    if (crushSize === 'fine') baseLeach += 15
    else if (crushSize === 'medium') baseLeach += 8
    const leachRate =
      systemId === 'cr-fe'
        ? calcRoastConversion(roastTemp, crushSize)
        : Math.min(98.5, Math.max(30, Math.round(baseLeach * 10) / 10))

    // 浸出率对初始浓度的真实物理影响因子
    const leachFactor = leachRate / 80.0

    // 2. 判断氧化状态 (对含铁体系)
    const isOxidized = oxidantAmount === 'sufficient'

    // 3. 根据 systemId 确定离子的物理化学常数
    let systemName = ''
    let targetIon = ''
    let impurityIons: string[] = []
    let rawIons: Array<{
      symbol: string
      name: string
      charge: number
      ksp: number
      baseC0: number
      color: string
      precipitateFormula: string
      isTarget?: boolean
      isPhRemoval?: boolean // 是否为调 pH 水解沉淀去除的杂质 (如 Cu2+ 是后续锌置换去除，不参与调 pH 范围计算)
      isSchematic?: boolean // 是否为教学示意模型（非严格 Ksp 计算值）
    }> = []

    if (systemId === 'fe-al-mn') {
      systemName = '软锰矿还原酸浸提纯高纯 MnSO₄ 工艺 (Fe-Al-Mn 系统)'
      targetIon = 'Mn²⁺'
      impurityIons = isOxidized ? ['Fe³⁺', 'Al³⁺'] : ['Fe²⁺', 'Al³⁺']

      rawIons = [
        isOxidized
          ? {
              symbol: 'Fe³⁺',
              name: '铁离子',
              charge: 3,
              ksp: 4.0e-38,
              baseC0: 0.05,
              color: CHART_COLORS.compareA, // 橘红色
              precipitateFormula: 'Fe(OH)₃',
              isPhRemoval: true,
            }
          : {
              symbol: 'Fe²⁺',
              name: '亚铁离子',
              charge: 2,
              ksp: 8.0e-16,
              baseC0: 0.05,
              color: CHART_COLORS.compareA,
              precipitateFormula: 'Fe(OH)₂',
              isPhRemoval: true,
            },
        {
          symbol: 'Al³⁺',
          name: '铝离子',
          charge: 3,
          ksp: 1.0e-33,
          baseC0: 0.04,
          color: CHART_COLORS.compareB, // 对比色 B
          precipitateFormula: 'Al(OH)₃',
          isPhRemoval: true,
        },
        {
          symbol: 'Mn²⁺',
          name: '锰离子',
          charge: 2,
          ksp: 1.9e-13,
          baseC0: 0.1,
          color: CHART_COLORS.primary, // 主色
          precipitateFormula: 'Mn(OH)₂',
          isTarget: true,
        },
      ]
    } else if (systemId === 'fe-cu-zn') {
      systemName = '铜锌废渣回收高纯 ZnSO₄ 工艺 (Fe-Cu-Zn 系统)'
      targetIon = 'Zn²⁺'
      impurityIons = isOxidized ? ['Fe³⁺', 'Al³⁺', 'Cu²⁺'] : ['Fe²⁺', 'Al³⁺', 'Cu²⁺']

      rawIons = [
        isOxidized
          ? {
              symbol: 'Fe³⁺',
              name: '铁离子',
              charge: 3,
              ksp: 4.0e-38,
              baseC0: 0.06,
              color: CHART_COLORS.compareA,
              precipitateFormula: 'Fe(OH)₃',
              isPhRemoval: true,
            }
          : {
              symbol: 'Fe²⁺',
              name: '亚铁离子',
              charge: 2,
              ksp: 8.0e-16,
              baseC0: 0.06,
              color: CHART_COLORS.compareA,
              precipitateFormula: 'Fe(OH)₂',
              isPhRemoval: true,
            },
        {
          symbol: 'Al³⁺',
          name: '铝离子',
          charge: 3,
          ksp: 1.0e-33,
          baseC0: 0.04,
          color: CHART_COLORS.compareB,
          precipitateFormula: 'Al(OH)₃',
          isPhRemoval: true,
        },
        {
          symbol: 'Cu²⁺',
          name: '铜离子 (后续锌置换)',
          charge: 2,
          ksp: 2.2e-20,
          baseC0: 0.05,
          color: CHART_COLORS.compareC,
          precipitateFormula: 'Cu(OH)₂',
          isPhRemoval: false, // 调 pH 阶段不要求沉淀 Cu2+，后续加 Zn 粉置换除铜
        },
        {
          symbol: 'Zn²⁺',
          name: '锌离子',
          charge: 2,
          ksp: 1.2e-17,
          baseC0: 0.08,
          color: CHART_COLORS.primary,
          precipitateFormula: 'Zn(OH)₂',
          isTarget: true,
        },
      ]
    } else if (systemId === 'ti-fe') {
      systemName = '钛铁矿加铁屑还原制备 TiO₂/绿矾 (Ti-Fe 系统)'
      targetIon = 'TiO²⁺'
      impurityIons = ['Fe²⁺', 'Mg²⁺']

      rawIons = [
        {
          symbol: 'TiO²⁺',
          name: '钛酰离子 (示意)',
          charge: 2,
          ksp: 1.0e-29,
          baseC0: 0.1,
          color: CHART_COLORS.primary,
          precipitateFormula: 'H₂TiO₃',
          isTarget: true,
          isPhRemoval: false, // 钛酰离子主要通过加热稀释水解分离，不属于常规碱调控沉淀
          isSchematic: true,
        },
        {
          symbol: 'Fe²⁺',
          name: '亚铁离子',
          charge: 2,
          ksp: 8.0e-16,
          baseC0: 0.08,
          color: CHART_COLORS.compareA,
          precipitateFormula: 'Fe(OH)₂',
          isPhRemoval: true,
        },
        {
          symbol: 'Mg²⁺',
          name: '镁离子',
          charge: 2,
          ksp: 5.6e-12,
          baseC0: 0.03,
          color: CHART_COLORS.compareC,
          precipitateFormula: 'Mg(OH)₂',
          isPhRemoval: true,
        },
      ]
    } else if (systemId === 'ni-co-li') {
      systemName = '废旧三元锂电池回收高纯 Co/Ni 盐 (Ni-Co-Li 系统)'
      targetIon = 'Ni²⁺/Co²⁺/Li⁺'
      impurityIons = ['Fe³⁺', 'Al³⁺']

      rawIons = [
        {
          symbol: 'Fe³⁺',
          name: '铁离子',
          charge: 3,
          ksp: 4.0e-38,
          baseC0: 0.05,
          color: CHART_COLORS.compareA,
          precipitateFormula: 'Fe(OH)₃',
        },
        {
          symbol: 'Al³⁺',
          name: '铝离子',
          charge: 3,
          ksp: 1.0e-33,
          baseC0: 0.04,
          color: CHART_COLORS.compareB,
          precipitateFormula: 'Al(OH)₃',
        },
        {
          symbol: 'Co²⁺',
          name: '钴离子',
          charge: 2,
          ksp: 1.0e-15,
          baseC0: 0.06,
          color: CHART_COLORS.primary,
          precipitateFormula: 'Co(OH)₂',
          isTarget: true,
        },
        {
          symbol: 'Ni²⁺',
          name: '镍离子',
          charge: 2,
          ksp: 2.0e-15,
          baseC0: 0.06,
          color: CHART_COLORS.compareC,
          precipitateFormula: 'Ni(OH)₂',
          isTarget: true,
        },
      ]
    } else if (systemId === 'mg-ca') {
      systemName = '盐湖卤水/白云石提纯高纯 MgO 工艺 (Mg-Ca 系统)'
      targetIon = 'Mg²⁺'
      impurityIons = isOxidized ? ['Fe³⁺', 'Al³⁺'] : ['Fe²⁺', 'Al³⁺']

      rawIons = [
        isOxidized
          ? {
              symbol: 'Fe³⁺',
              name: '铁离子',
              charge: 3,
              ksp: 4.0e-38,
              baseC0: 0.05,
              color: CHART_COLORS.compareA,
              precipitateFormula: 'Fe(OH)₃',
            }
          : {
              symbol: 'Fe²⁺',
              name: '亚铁离子',
              charge: 2,
              ksp: 8.0e-16,
              baseC0: 0.05,
              color: CHART_COLORS.compareD,
              precipitateFormula: 'Fe(OH)₂',
            },
        {
          symbol: 'Al³⁺',
          name: '铝离子',
          charge: 3,
          ksp: 1.0e-33,
          baseC0: 0.04,
          color: CHART_COLORS.compareB,
          precipitateFormula: 'Al(OH)₃',
        },
        {
          symbol: 'Mg²⁺',
          name: '镁离子',
          charge: 2,
          ksp: 5.6e-12,
          baseC0: 0.1,
          color: CHART_COLORS.primary,
          precipitateFormula: 'Mg(OH)₂',
          isTarget: true,
        },
        {
          symbol: 'Ca²⁺',
          name: '钙离子 (草酸铵沉淀)',
          charge: 2,
          ksp: 5.5e-6,
          baseC0: 0.05,
          color: CHART_COLORS.compareC,
          precipitateFormula: 'Ca(OH)₂',
          isTarget: false,
          isPhRemoval: false, // Ca2+ 主要通过草酸铵沉淀分离
        },
      ]
    } else if (systemId === 'al-fe-si') {
      systemName = '铝土矿拜耳法碱浸制高纯 Al₂O₃ 工艺 (Al-Fe-Si 系统)'
      targetIon = '[Al(OH)₄]⁻ / Al³⁺'
      impurityIons = ['Fe³⁺', 'SiO₃²⁻']

      rawIons = [
        {
          symbol: 'Fe³⁺',
          name: '铁离子 (赤泥)',
          charge: 3,
          ksp: 4.0e-38,
          baseC0: 0.05,
          color: CHART_COLORS.compareA,
          precipitateFormula: 'Fe(OH)₃',
          isPhRemoval: false, // 强碱中不溶，直接在碱浸第一步过滤成赤泥渣
        },
        {
          symbol: 'Al³⁺',
          name: '铝水解形态',
          charge: 3,
          ksp: 1.0e-33,
          baseC0: 0.1,
          color: CHART_COLORS.primary,
          precipitateFormula: 'Al(OH)₃',
          isTarget: true,
        },
      ]
    } else if (systemId === 'li-fe-p') {
      systemName = '废旧磷酸铁锂电池回收电池级 Li₂CO₃ 与 FePO₄ (Li-Fe-P 系统)'
      targetIon = 'Li⁺'
      impurityIons = ['Fe³⁺', 'PO₄³⁻']

      rawIons = [
        {
          symbol: 'Fe³⁺',
          name: '铁离子 (示意)',
          charge: 3,
          ksp: 1.3e-22,
          baseC0: 0.08,
          color: CHART_COLORS.compareA,
          precipitateFormula: 'FePO₄',
          isPhRemoval: true,
          isSchematic: true,
        },
        {
          symbol: 'Li⁺',
          name: '锂离子',
          charge: 1,
          ksp: 1.6e-3,
          baseC0: 0.1,
          color: CHART_COLORS.primary,
          precipitateFormula: 'Li₂CO₃',
          isTarget: true,
        },
      ]
    } else if (systemId === 'cr-fe') {
      systemName = '铬铁矿碱熔氧化制重铬酸钾 K₂Cr₂O₇ 工艺 (Cr-Fe 系统)'
      targetIon = 'Cr₂O₇²⁻'
      impurityIons = ['Fe³⁺', 'Al³⁺']

      // CrO₄²⁻ / Cr₂O₇²⁻ 为酸碱平衡转化而非沉淀，单独走 chromateCurveData 渲染，不再混入沉淀离子列表
      rawIons = [
        {
          symbol: 'Al³⁺',
          name: '铝杂质 (pH 7~8 去除)',
          charge: 3,
          ksp: 1.0e-33,
          baseC0: 0.04,
          color: CHART_COLORS.compareB,
          precipitateFormula: 'Al(OH)₃',
          isPhRemoval: false,
        },
      ]
    } else if (systemId === 'cu-ni-ext') {
      systemName = '铜镍废液沉淀转化与萃取分离工艺 (Cu-Ni 系统)'
      targetIon = 'Ni²⁺'
      impurityIons = isOxidized ? ['Fe³⁺', 'Cu²⁺'] : ['Fe²⁺', 'Cu²⁺']

      rawIons = [
        isOxidized
          ? {
              symbol: 'Fe³⁺',
              name: '铁离子',
              charge: 3,
              ksp: 4.0e-38,
              baseC0: 0.05,
              color: CHART_COLORS.compareA,
              precipitateFormula: 'Fe(OH)₃',
              isPhRemoval: true,
            }
          : {
              symbol: 'Fe²⁺',
              name: '亚铁离子',
              charge: 2,
              ksp: 8.0e-16,
              baseC0: 0.05,
              color: CHART_COLORS.compareA,
              precipitateFormula: 'Fe(OH)₂',
              isPhRemoval: true,
            },
        {
          symbol: 'Cu²⁺',
          name: '铜离子 (MnS转化/萃取)',
          charge: 2,
          ksp: 2.2e-20,
          baseC0: 0.06,
          color: CHART_COLORS.compareC,
          precipitateFormula: 'Cu(OH)₂',
          isPhRemoval: false,
        },
        {
          symbol: 'Ni²⁺',
          name: '镍离子',
          charge: 2,
          ksp: 2.0e-15,
          baseC0: 0.1,
          color: CHART_COLORS.primary,
          precipitateFormula: 'Ni(OH)₂',
          isTarget: true,
        },
      ]
    } else {
      // cu-fe 孔雀石/废铜制备高纯胆矾
      systemName = '孔雀石/废铜制备高纯胆矾 CuSO₄·5H₂O 工艺 (Cu-Fe 系统)'
      targetIon = 'Cu²⁺'
      impurityIons = isOxidized ? ['Fe³⁺'] : ['Fe²⁺']

      rawIons = [
        isOxidized
          ? {
              symbol: 'Fe³⁺',
              name: '铁离子',
              charge: 3,
              ksp: 4.0e-38,
              baseC0: 0.05,
              color: CHART_COLORS.compareA,
              precipitateFormula: 'Fe(OH)₃',
              isPhRemoval: true,
            }
          : {
              symbol: 'Fe²⁺',
              name: '亚铁离子',
              charge: 2,
              ksp: 8.0e-16,
              baseC0: 0.05,
              color: CHART_COLORS.compareA,
              precipitateFormula: 'Fe(OH)₂',
              isPhRemoval: true,
            },
        {
          symbol: 'Cu²⁺',
          name: '铜离子',
          charge: 2,
          ksp: 2.2e-20,
          baseC0: 0.1,
          color: CHART_COLORS.primary,
          precipitateFormula: 'Cu(OH)₂',
          isTarget: true,
        },
      ]
    }

    // 4. 计算各离子在当前 pH 下的余量浓度与沉淀百分比 (c0 受浸出率联动)
    const calcSolubleAtPh = (item: typeof rawIons[number], targetPh: number, curC0: number) => {
      if (item.precipitateFormula === 'FePO₄') {
        // FePO₄ 非氢氧化物，受磷酸分步电离影响，pH≈1.0 起沉、pH≈2.2 完全沉淀 (c≤1e-5)
        if (targetPh <= 1.0) return curC0
        const expDrop = curC0 * Math.pow(10, -(targetPh - 1.0) * 3.5)
        return Math.max(1e-12, Math.min(curC0, expDrop))
      }
      if (systemId === 'li-fe-p' && item.symbol === 'Li⁺') {
        // Li⁺ 在调 pH 除铁阶段不沉淀（于工序四高温加碳酸钠沉锂）
        return curC0
      }
      const cOHVal = Math.pow(10, -(14 - targetPh))
      return cOHVal > 0 ? Math.min(curC0, item.ksp / Math.pow(cOHVal, item.charge)) : curC0
    }

    const ions: IonConcentrationPoint[] = rawIons.map((item) => {
      const { charge, ksp, baseC0 } = item
      const c0 = Math.round(baseC0 * leachFactor * 1000) / 1000

      let pHStart: number
      let pHEnd: number
      if (item.precipitateFormula === 'FePO₄') {
        pHStart = 1.0
        pHEnd = 2.2
      } else if (systemId === 'li-fe-p' && item.symbol === 'Li⁺') {
        pHStart = 14.0
        pHEnd = 14.0
      } else {
        const cOH_start = Math.pow(ksp / c0, 1 / charge)
        pHStart = Math.round((14 + Math.log10(cOH_start)) * 100) / 100
        const cOH_end = Math.pow(ksp / 1e-5, 1 / charge)
        pHEnd = Math.round((14 + Math.log10(cOH_end)) * 100) / 100
      }

      let cCurrent = calcSolubleAtPh(item, pH, c0)

      // Al(OH)₃ 两性溶解修正 (pH > 10.5)。【示意模型】10^((pH-10.5)×1.5) 为经验拟合，
      // 仅表达高 pH 下 Al(OH)₃ 重新溶解、lg c 回升的趋势，非 Ksp 严格解，不可用于精确读数。
      if (item.symbol === 'Al³⁺' && pH > 10.5) {
        const amphotericFactor = Math.pow(10, (pH - 10.5) * 1.5)
        cCurrent = Math.min(c0, cCurrent + 1e-5 * amphotericFactor)
      }

      const precipitateRatio = Math.max(
        0,
        Math.min(100, Math.round(((c0 - cCurrent) / c0) * 1000) / 10)
      )

      return {
        symbol: item.symbol,
        name: item.name,
        charge,
        ksp,
        c0,
        cCurrent,
        pHStart,
        pHEnd,
        precipitateRatio,
        color: item.color,
        precipitateFormula: item.precipitateFormula,
        isTarget: Boolean(item.isTarget),
        isSchematic: Boolean(item.isSchematic),
      }
    })

    // 5. 安全 pH 区间计算 (仅考量调 pH 步骤需沉淀去除的杂质)
    let safePhRange: [number, number]
    let hasSafeRange: boolean
    let isPhInSafeRange: boolean
    let safeRangeDescription = ''

    if (systemId === 'ti-fe') {
      // 钛铁矿体系核心依靠加热稀释水解（pH 约 1.0~2.5）促使 TiO²⁺ 水解生成 H₂TiO₃
      safePhRange = [1.0, 2.5]
      hasSafeRange = true
      isPhInSafeRange = pH >= safePhRange[0] && pH <= safePhRange[1]
      if (isPhInSafeRange) {
        safeRangeDescription = `处于钛酰离子稀释水解最佳酸度区间 [1.0 ~ 2.5]：TiO²⁺ 彻底水解析出偏钛酸，Fe²⁺ 稳定保留在溶液中不水解。`
      } else if (pH < 1.0) {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 酸度过高：酸度过大抑制 TiOSO₄ 水解平衡正向移动，TiO₂ 沉淀析出率下降。`
      } else {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 偏高：酸度偏低易引起 Fe²⁺ 局部水解混入沉淀，降低钛白粉纯度与白度。`
      }
    } else if (systemId === 'al-fe-si') {
      // 铝土矿拜耳法：通入过量 CO2 将强碱性溶液酸化至 pH 7.0~8.5 析出 Al(OH)3（纯 NaHCO3 溶液 pH ≈ 8.3，远低于 pKa2=10.33）
      safePhRange = [7.0, 8.5]
      hasSafeRange = true
      isPhInSafeRange = pH >= safePhRange[0] && pH <= safePhRange[1]
      if (isPhInSafeRange) {
        safeRangeDescription = `处于过量 CO₂ 酸化最佳区间 [7.0 ~ 8.5]：四羟基合铝酸根彻底转化为 Al(OH)₃ 沉淀和 HCO₃⁻（纯 NaHCO₃ 溶液 pH≈8.3），产率达峰！`
      } else if (pH > 8.5) {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 碱度偏高：CO₂ 通入不足，溶液中易残留 CO₃²⁻ 甚至 [Al(OH)₄]⁻ 导致沉淀不完全。`
      } else if (pH < 4.7) {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 酸度过高：若误用强酸替代 CO₂ 会引起两性 Al(OH)₃ 反溶为 Al³⁺；单纯通入过量 CO₂ 不会使沉淀溶解。`
      } else {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 略低于碳酸氢钠缓冲区间：通入过量 CO₂ 下 Al(OH)₃ 依然稳定存在不会溶解。`
      }
    } else if (systemId === 'cr-fe') {
      // 铬铁矿：稀硫酸酸化至 pH 1.5~4.5 使 CrO₄²⁻ 充分转化为 Cr₂O₇²⁻
      safePhRange = [1.5, 4.5]
      hasSafeRange = true
      isPhInSafeRange = pH >= safePhRange[0] && pH <= safePhRange[1]
      if (isPhInSafeRange) {
        safeRangeDescription = `处于重铬酸根酸化转化最佳区间 [1.5 ~ 4.5]：2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O 平衡大幅正移，溶液由黄变橙红！`
      } else if (pH > 4.5) {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 偏高：H⁺ 浓度不足，溶液中主要仍以黄色 CrO₄²⁻ 存在，不利于后续结晶 K₂Cr₂O₇。`
      } else {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 酸度极高：注意严禁改用盐酸酸化，否则 Cr₂O₇²⁻ 会将 Cl⁻ 氧化生成有毒 Cl₂！`
      }
    } else if (systemId === 'cu-ni-ext') {
      // 铜镍废液：先控 pH 3.2~4.4 沉除 Fe³⁺，再以 MnS 沉淀转化或 HR 萃取分离 Cu²⁺ 与 Ni²⁺
      safePhRange = isOxidized ? [3.2, 4.4] : [0, 0]
      hasSafeRange = isOxidized
      isPhInSafeRange = hasSafeRange && pH >= safePhRange[0] && pH <= safePhRange[1]
      if (!hasSafeRange) {
        safeRangeDescription = `未充分氧化！Fe²⁺ 沉淀需 pH≥8.95，远高于 Cu²⁺/Ni²⁺ 析出点，必须先加 H₂O₂ 氧化为 Fe³⁺。`
      } else if (isPhInSafeRange) {
        safeRangeDescription = `处于除铁最佳区间 [3.2 ~ 4.4]：Fe³⁺ 完全沉淀为 Fe(OH)₃，Cu²⁺ 与 Ni²⁺ 保留在滤液中待 MnS 转化或 HR 萃取分离。`
      } else if (pH < 3.2) {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 偏低：Fe³⁺ 除杂不完全。`
      } else {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 偏高：Cu²⁺ 易开始水解生成 Cu(OH)₂，降低后续铜镍分离选择性。`
      }
    } else if (systemId === 'li-fe-p') {
      // 磷酸铁锂回收：第一步调 pH 2.0~2.5 析出 FePO4 沉淀，Li+ 留在溶液中
      safePhRange = [2.0, 2.5]
      hasSafeRange = true
      isPhInSafeRange = pH >= safePhRange[0] && pH <= safePhRange[1]
      if (isPhInSafeRange) {
        safeRangeDescription = `处于 FePO₄ 沉淀最佳酸度区间 [2.0 ~ 2.5]：Fe³⁺ 与 PO₄³⁻ 彻底结合沉淀，Li⁺ 完全保留在溶液中！`
      } else if (pH < 2.0) {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 偏低：酸度过高导致 FePO₄ 溶解度增加，铁去除不彻底。`
      } else {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 偏高：易造成后续杂质微溶共沉，加大沉淀胶体吸附夹带锂损失。`
      }
    } else {
      const impurityItems = ions.filter((i) => {
        const raw = rawIons.find((r) => r.symbol === i.symbol)
        return !raw?.isTarget && raw?.isPhRemoval !== false
      })
      const targetItems = ions.filter((i) => {
        const raw = rawIons.find((r) => r.symbol === i.symbol)
        return raw?.isTarget && raw?.isPhRemoval !== false
      })

      const minSafePh = impurityItems.length > 0 ? Math.max(...impurityItems.map((i) => i.pHEnd)) : 3.5
      const maxSafePh = targetItems.length > 0 ? Math.min(...targetItems.map((i) => i.pHStart)) : 9.0

      const roundedMin = Math.round(minSafePh * 10) / 10
      const roundedMax = Math.round(maxSafePh * 10) / 10
      hasSafeRange = roundedMin <= roundedMax

      safePhRange = [roundedMin, roundedMax]
      isPhInSafeRange = hasSafeRange && pH >= safePhRange[0] && pH <= safePhRange[1]

      if (!hasSafeRange) {
        safeRangeDescription = `无安全分离区间！杂质离子完全沉淀所需 pH (≥${roundedMin}) 高于目标离子析出 pH (≤${roundedMax})，发生严重共沉淀！必须先加氧化剂。`
      } else if (isPhInSafeRange) {
        safeRangeDescription = `处于理论最佳区间 [${roundedMin} ~ ${roundedMax}]：杂质已降至 10⁻⁵ mol/L 以下，主产物无损失！`
      } else if (pH < roundedMin) {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 偏低：杂质未完全沉淀 (c > 10⁻⁵ mol/L)，产品纯度受影响。`
      } else {
        safeRangeDescription = `当前 pH=${pH.toFixed(1)} 偏高：已超过目标离子析出阈值 (${roundedMax})，造成产品沉淀损失！`
      }
    }

    // 6. 生成 lg c - pH 沉淀分布拟合曲线数据 (pH 从 0.0 到 14.0，步长 0.2)
    const curveData: Array<{ pH: number; [key: string]: number }> = []
    for (let p = 0; p <= 14; p += 0.2) {
      const curPh = Math.round(p * 100) / 100
      const curPoh = 14 - curPh
      const curCoh = Math.pow(10, -curPoh)

      const point: { pH: number; [key: string]: number } = { pH: curPh }

      ions.forEach((ion) => {
        const rawMatch = rawIons.find((r) => r.symbol === ion.symbol)
        let conc = rawMatch ? calcSolubleAtPh(rawMatch, curPh, ion.c0) : kspCalculated(ion.ksp, ion.charge, curCoh, ion.c0)
        // 同第 5 步：Al³⁺ 高 pH 段为【示意】经验拟合（见上方 amphotericFactor 说明）
        if (ion.symbol === 'Al³⁺' && curPh > 10.5) {
          const amphotericFactor = Math.pow(10, (curPh - 10.5) * 1.5)
          conc = Math.min(ion.c0, conc + 1e-5 * amphotericFactor)
        }
        // lg c 限制在 [-12, 0] 区间
        const lgC = Math.max(-12, Math.min(0, Math.log10(conc)))
        point[ion.symbol] = Math.round(lgC * 100) / 100
      })

      curveData.push(point)
    }

    // 7. 生成元素走向追踪矩阵 (Element Fate Matrix)
    const elementFates = getElementFates(systemId, isOxidized)

    // 8. 调 pH 试剂不增杂智能评估 (动态按工业体系分层)
    const reagentEvaluations = getReagentEvaluations(systemId)

    // 9. 生成滤渣与滤液成分描述
    const precipitates = ions
      .filter((i) => i.precipitateRatio > 10)
      .map((i) => i.precipitateFormula)
    const filtrateIons = ions
      .filter((i) => i.precipitateRatio < 95)
      .map((i) => i.symbol)

    const precipitateSummary = precipitates.length > 0 ? precipitates.join('、') : '无沉淀'
    const filtrateSummary = filtrateIons.length > 0 ? filtrateIons.join('、') : '无游离离子'

    // 10. 生成浸出动力学曲线数据 (浸出率随温度变化) & 高温焙烧转化率数据
    const leachCurveData: Array<{ temp: number; leachRate: number }> = []
    for (let t = 20; t <= 90; t += 5) {
      let lr = 55 + (t - 20) * 0.35
      if (crushSize === 'fine') lr += 15
      else if (crushSize === 'medium') lr += 8
      leachCurveData.push({
        temp: t,
        leachRate: Math.min(98.5, Math.max(30, Math.round(lr * 10) / 10)),
      })
    }

    let roastCurveData: Array<{ temp: number; conversionRate: number }> | undefined
    let chromateCurveData: Array<{ pH: number; chromatePct: number; dichromatePct: number }> | undefined
    let chromateCurrent: { chromatePct: number; dichromatePct: number } | undefined
    if (systemId === 'cr-fe') {
      roastCurveData = []
      for (let t = 500; t <= 1000; t += 25) {
        roastCurveData.push({ temp: t, conversionRate: calcRoastConversion(t, crushSize) })
      }
      // 【教学示意】CrO₄²⁻ / Cr₂O₇²⁻ 酸碱平衡物种占比曲线（非沉淀反应，两物种之和恒为 100%）
      chromateCurveData = []
      for (let p = 0; p <= 14; p += 0.25) {
        const curPh = Math.round(p * 100) / 100
        const diPct = Math.round((100 / (1 + Math.pow(10, curPh - CHROMATE_MIDPOINT_PH))) * 10) / 10
        const chPct = Math.round((100 - diPct) * 10) / 10
        chromateCurveData.push({ pH: curPh, chromatePct: chPct, dichromatePct: diPct })
      }
      const diCur = Math.round((100 / (1 + Math.pow(10, pH - CHROMATE_MIDPOINT_PH))) * 10) / 10
      chromateCurrent = { dichromatePct: diCur, chromatePct: Math.round((100 - diCur) * 10) / 10 }
    }

    // 11. 生成结晶溶解度分离曲线数据 (Li₂CO₃ 全程逆溶解；MnSO₄·H₂O >40℃ 转晶溶解度显著下降；K₂Cr₂O₇ 随温陡增；其余硫酸盐随温升高至 105 g)
    const solubilityCurveData: Array<{ temp: number; main: number; impurity: number }> = []
    for (let t = 0; t <= 100; t += 10) {
      if (systemId === 'li-fe-p') {
        // Li2CO3 反常溶解度：0℃ 1.54g, 20℃ 1.33g, 60℃ 1.01g, 100℃ 0.72g
        const mainSol = Math.round((1.54 - 0.0082 * t) * 100) / 100
        // Na2SO4 伴生杂质正常溶解度：高温极大 (副轴 0~50 g)
        const impSol = Math.round((4.5 + 0.42 * t) * 10) / 10
        solubilityCurveData.push({ temp: t, main: mainSol, impurity: impSol })
      } else if (systemId === 'fe-al-mn') {
        // MnSO4·H2O (>40℃ 稳定)：0~40℃ 四水/五水盐升高至 ~64 g，>40℃ 转化为 MnSO4·H2O 后溶解度随温降低，80~100℃ 蒸发结晶趁热过滤
        const mainSol =
          t <= 40
            ? Math.round((52 + 0.3 * t) * 10) / 10
            : Math.round((64 - 0.45 * (t - 40)) * 10) / 10
        const impSol = Math.round((34 + 0.08 * t) * 10) / 10
        solubilityCurveData.push({ temp: t, main: mainSol, impurity: impSol })
      } else if (systemId === 'cr-fe') {
        // K2Cr2O7 溶解度随温度陡增 (0℃ 4.7g → 100℃ 102g)；NaCl 平缓 (35.7 → 39.8g)
        const mainSol = Math.round((4.7 + 0.42 * t + 0.0055 * t * t) * 10) / 10
        const impSol = Math.round((35.7 + 0.04 * t) * 10) / 10
        solubilityCurveData.push({ temp: t, main: mainSol, impurity: impSol })
      } else {
        const mainSol = Math.round((20 + 0.55 * t + 0.003 * t * t) * 10) / 10
        const impSol = Math.round((34 + 0.08 * t) * 10) / 10
        solubilityCurveData.push({ temp: t, main: mainSol, impurity: impSol })
      }
    }

    // 11B. 热重失重 (TG) 曲线数据 (al-fe-si 与 mg-ca 工序四高温煅烧)
    let tgCurveData: Array<{ temp: number; massRatio: number }> | undefined
    let tgSummary: TgSummary | undefined
    if (systemId === 'al-fe-si') {
      // 2Al(OH)3 (156) -> Al2O3 (102) + 3H2O (54)，理论残留 65.4%
      tgCurveData = [
        { temp: 100, massRatio: 100.0 },
        { temp: 200, massRatio: 99.6 },
        { temp: 280, massRatio: 95.0 },
        { temp: 350, massRatio: 78.2 },
        { temp: 450, massRatio: 69.5 },
        { temp: 550, massRatio: 66.2 },
        { temp: 700, massRatio: 65.5 },
        { temp: 900, massRatio: 65.4 },
        { temp: 1200, massRatio: 65.4 },
      ]
      tgSummary = {
        reactant: '2Al(OH)₃',
        product: 'Al₂O₃',
        theoreticalResidual: 65.4,
        lossDesc: '脱去 3 mol H₂O，失重 34.6% (102 / 156 = 65.4%)',
      }
    } else if (systemId === 'mg-ca') {
      // Mg(OH)2 (58.3) -> MgO (40.3) + H2O (18.0)，理论残留 69.1%
      tgCurveData = [
        { temp: 100, massRatio: 100.0 },
        { temp: 250, massRatio: 99.5 },
        { temp: 340, massRatio: 94.2 },
        { temp: 420, massRatio: 76.5 },
        { temp: 500, massRatio: 70.1 },
        { temp: 650, massRatio: 69.2 },
        { temp: 900, massRatio: 69.1 },
        { temp: 1200, massRatio: 69.1 },
      ]
      tgSummary = {
        reactant: 'Mg(OH)₂',
        product: 'MgO',
        theoreticalResidual: 69.1,
        lossDesc: '脱去 1 mol H₂O，失重 30.9% (40.3 / 58.3 = 69.1%)',
      }
    }

    // 12. 生成当前工序专属高考考点与设问信息 (与 activeStep 强联动)
    const currentStep = params.activeStep || 3
    let activeStepInfo = {
      title:
        systemId === 'cr-fe'
          ? '工序三：稀硫酸酸化转化槽 (CrO₄²⁻ → Cr₂O₇²⁻)'
          : systemId === 'cu-ni-ext'
          ? '工序三：沉淀转化与萃取分离槽 (Cu²⁺ / Ni²⁺)'
          : '工序三：调 pH 水解沉淀槽 (核心探究)',
      focusSubject:
        systemId === 'cr-fe'
          ? '化学平衡移动与防氧化副反应'
          : systemId === 'cu-ni-ext'
          ? '沉淀转化 K = Ksp1/Ksp2 与萃取酸度平衡'
          : '沉淀溶解平衡 Ksp 计算与不增杂原则',
      coreReaction:
        systemId === 'al-fe-si'
          ? '[Al(OH)₄]⁻ + CO₂ = Al(OH)₃↓ + HCO₃⁻'
          : systemId === 'li-fe-p'
          ? 'Fe³⁺ + H₃PO₄ = FePO₄↓ + 3H⁺'
          : systemId === 'cu-fe'
          ? 'CuO + 2H⁺ = Cu²⁺ + H₂O'
          : systemId === 'fe-cu-zn'
          ? 'ZnO + 2H⁺ = Zn²⁺ + H₂O'
          : systemId === 'ti-fe'
          ? 'TiOSO₄ + 2H₂O =(Δ)= H₂TiO₃↓ + H₂SO₄'
          : systemId === 'ni-co-li'
          ? 'CO₃²⁻ + 2H⁺ = CO₂↑ + H₂O'
          : systemId === 'mg-ca'
          ? 'MgO + 2H⁺ = Mg²⁺ + H₂O'
          : systemId === 'cr-fe'
          ? '2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O'
          : systemId === 'cu-ni-ext'
          ? 'Cu²⁺ + MnS = CuS↓ + Mn²⁺'
          : 'MnO + 2H⁺ = Mn²⁺ + H₂O',
      coreQuestion:
        systemId === 'al-fe-si'
          ? '【高考必考】：为什么通入过量 CO₂ 产生沉淀而不是加盐酸？反应离子方程式是什么？'
          : systemId === 'li-fe-p'
          ? '【高考题眼】：调节 pH 至 2.0~2.5 的目的是什么？酸性下离子方程式如何书写？'
          : systemId === 'cr-fe'
          ? '【高考必考】：酸化时为什么选用稀硫酸而不能选用盐酸？'
          : systemId === 'cu-ni-ext'
          ? '【高考定量】：如何用溶度积判断 Cu²⁺ + MnS = CuS↓ + Mn²⁺ 能否彻底转化？'
          : systemId === 'ti-fe'
          ? '【高考必考】：为什么通过加热和稀释就能促进 TiOSO₄ 水解生成偏钛酸沉淀？'
          : '调节溶液 pH 时选择试剂的原则是什么？安全 pH 区间如何确定？',
      scoringAnswer:
        systemId === 'al-fe-si'
          ? '① 四羟基合铝酸根与过量 CO₂ 反应只生成 Al(OH)₃ 沉淀而不会继续溶解（终点 pH 约 7.0~8.5），盐酸过量会导致 Al(OH)₃ 两性反溶；② [Al(OH)₄]⁻ + CO₂ = Al(OH)₃↓ + HCO₃⁻。'
          : systemId === 'li-fe-p'
          ? '使 Fe³⁺ 和含磷微粒彻底形成难溶的 FePO₄ 沉淀除去，而 Li⁺ 留在滤液中实现铁与锂彻底分离；Fe³⁺ + H₃PO₄ = FePO₄↓ + 3H⁺。'
          : systemId === 'cr-fe'
          ? '酸性条件下 Cr₂O₇²⁻ 具有强氧化性，会将 HCl 中的 Cl⁻ 氧化生成有毒 Cl₂ 并使主产物损失为 Cr³⁺，故必须用非还原性稀硫酸酸化。'
          : systemId === 'cu-ni-ext'
          ? '平衡常数 K = Ksp(MnS)/Ksp(CuS) = 2.5×10⁻¹³ / 6.3×10⁻³⁶ ≈ 4.0×10²² ≫ 10⁵，反应极彻底，且避免过量 S²⁻ 生成有毒 H₂S 或共沉 Ni²⁺。'
          : systemId === 'ti-fe'
          ? 'TiOSO₄ 水解为吸热反应且生成 H₂SO₄，加热与稀释均促进水解平衡正向移动，析出偏钛酸 H₂TiO₃ 沉淀。'
          : '① 消耗 H⁺ 提高 pH，使杂质完全转化为沉淀；② 引入阳离子恰好为主产品阳离子，不增难除杂质；③ 下限保证杂质 c≤10⁻⁵ mol/L，上限防止目标离子沉淀损失。',
    }

    if (currentStep === 1) {
      activeStepInfo = {
        title:
          systemId === 'al-fe-si'
            ? '工序一：铝土矿强碱浸出槽'
            : systemId === 'li-fe-p'
            ? '工序一：正极废粉氧化浸出'
            : systemId === 'cr-fe'
            ? '工序一：铬铁矿碱熔氧化焙烧'
            : systemId === 'cu-ni-ext'
            ? '工序一：氧化焙烧脱硫与酸浸'
            : '工序一：矿石粉碎与酸浸动力学',
        focusSubject:
          systemId === 'cr-fe'
            ? '火法碱熔氧化与焙烧温度控制'
            : '固液非均相反应速率与浸出率影响因素',
        coreReaction:
          systemId === 'fe-al-mn'
            ? 'MnO₂ + 2Fe²⁺ + 4H⁺ = Mn²⁺ + 2Fe³⁺ + 2H₂O'
            : systemId === 'al-fe-si'
            ? 'Al₂O₃ + 2OH⁻ + 3H₂O = 2[Al(OH)₄]⁻'
            : systemId === 'li-fe-p'
            ? '2LiFePO₄ + H₂O₂ + H₂SO₄ = 2FePO₄↓ + Li₂SO₄ + 2H₂O'
            : systemId === 'ni-co-li'
            ? '2LiCoO₂ + H₂O₂ + 3H₂SO₄ = 2CoSO₄ + Li₂SO₄ + O₂↑ + 4H₂O'
            : systemId === 'cu-fe'
            ? 'Cu₂(OH)₂CO₃ + 4H⁺ = 2Cu²⁺ + CO₂↑ + 3H₂O'
            : systemId === 'cr-fe'
            ? '4FeCr₂O₄ + 8Na₂CO₃ + 7O₂ =(高温)= 8Na₂CrO₄ + 2Fe₂O₃ + 8CO₂↑'
            : systemId === 'cu-ni-ext'
            ? '2CuS + 3O₂ =(高温)= 2CuO + 2SO₂↑'
            : 'MO + 2H⁺ = M²⁺ + H₂O',
        coreQuestion:
          systemId === 'al-fe-si'
            ? '【拜耳法考点】：为什么采用 NaOH 碱浸而不是酸浸？滤渣（赤泥）的主要成分是什么？'
            : systemId === 'cr-fe'
            ? '【火法焙烧考点】：焙烧时将矿石粉碎、通入过量空气的作用是什么？温度过高有何弊端？'
            : '【高考必考】：工业上为了提高矿石中金属的浸出率，可采取哪些措施？',
        scoringAnswer:
          systemId === 'al-fe-si'
          ? '① 利用 Al₂O₃ 的两性溶于强碱生成四羟基合铝酸钠，而杂质 Fe₂O₃ 不溶于强碱，从而实现铝与铁的第一步分离；② 赤泥主要成分为 Fe₂O₃、水合铝硅酸钠等。'
          : systemId === 'cr-fe'
          ? '粉碎增大接触面积加快焙烧氧化速率，过量空气提供充足 O₂ 使 Cr(III) 充分氧化为 Cr(VI)；温度过高会导致物料烧结并加剧能耗与设备腐蚀。'
          : '① 矿石预先粉碎研磨（增大固液反应接触面积）；② 适当提高反应温度；③ 充分搅拌反应液；④ 适当提高浸出液的浓度。',
      }
    } else if (currentStep === 2) {
      activeStepInfo = {
        title:
          systemId === 'ti-fe'
            ? '工序二：铁屑还原防钛水解'
            : systemId === 'al-fe-si'
            ? '工序二：赤泥分离与精细脱硅'
            : systemId === 'li-fe-p'
            ? '工序二：铁磷沉淀分离槽'
            : systemId === 'ni-co-li'
            ? '工序二：还原酸浸与价态调控'
            : systemId === 'cr-fe'
            ? '工序二：水浸除铁与除铝硅槽'
            : '工序二：氧化反应预处理',
        focusSubject:
          systemId === 'ti-fe'
            ? '逆向还原防止 Fe³⁺ 混杂发黄'
            : systemId === 'al-fe-si'
            ? '赤泥分离与水合铝硅酸钠析出'
            : systemId === 'li-fe-p'
            ? '生成电池级 FePO₄ 前驱体'
            : systemId === 'ni-co-li'
            ? 'H₂O₂ 还原高价钴，提高浸出率'
            : systemId === 'cr-fe'
            ? '水浸去 Fe₂O₃ 与调 pH 除 Al/Si'
            : '氧化还原价态调控',
        coreReaction:
          systemId === 'ti-fe'
            ? '2Fe³⁺ + Fe = 3Fe²⁺'
            : systemId === 'al-fe-si'
            ? 'Na⁺ + [Al(OH)₄]⁻ + SiO₃²⁻ + H₂O = NaAlSiO₄·2H₂O↓ + 2OH⁻'
            : systemId === 'li-fe-p'
            ? 'Fe³⁺ + H₃PO₄ = FePO₄↓ + 3H⁺'
            : systemId === 'ni-co-li'
            ? '2LiCoO₂ + H₂O₂ + 3H₂SO₄ = 2CoSO₄ + Li₂SO₄ + O₂↑ + 4H₂O'
            : systemId === 'cr-fe'
            ? '[Al(OH)₄]⁻ + H⁺ = Al(OH)₃↓ + H₂O'
            : '2Fe²⁺ + H₂O₂ + 2H⁺ = 2Fe³⁺ + 2H₂O',
        coreQuestion:
          systemId === 'ti-fe'
            ? '【逆向思维考点】：为什么加入铁屑将 Fe³⁺ 还原为 Fe²⁺？'
            : systemId === 'li-fe-p'
            ? '【固液分离考点】：如何证明铁元素与锂元素在此工序实现彻底分离？'
            : systemId === 'ni-co-li'
            ? '【高考必考】：三元锂电池正极酸浸时为什么要加入 H₂O₂？它在此作氧化剂还是还原剂？'
            : systemId === 'cr-fe'
            ? '【碱熔后处理】：水浸液中微调 pH 7~8 的目的是什么？'
            : '【高考必考】：为什么沉淀除铁前必须加入 H₂O₂ 将 Fe²⁺ 氧化为 Fe³⁺？',
        scoringAnswer:
          systemId === 'ti-fe'
            ? 'Fe³⁺ 极易水解生成 Fe(OH)₃ 沉淀混入钛酸中降低钛白粉白度，加 Fe 还原为 Fe²⁺ 便于留在母液结晶绿矾。'
            : systemId === 'ni-co-li'
            ? 'H₂O₂ 在此反应中作还原剂，将难溶的 +3 价钴还原为可溶的 +2 价 Co²⁺ 溶出。'
            : systemId === 'li-fe-p'
            ? 'FePO₄ 溶度积极小呈白色沉淀析出，滤液中取样滴加 KSCN 溶液不变红说明铁已除净，锂留在滤液中。'
            : systemId === 'cr-fe'
            ? '使水浸溶出的 [Al(OH)₄]⁻ 和 SiO₃²⁻ 分别转化为 Al(OH)₃ 和 H₂SiO₃ 沉淀除去，同时不使 CrO₄²⁻ 损失。'
            : 'Fe³⁺ 在低 pH (约3.2) 即可完全沉淀，而 Fe²⁺ 需在 pH 9.0 沉淀，与目标离子共沉淀导致严重损失。',
      }
    } else if (currentStep === 4) {
      activeStepInfo = {
        title:
          systemId === 'al-fe-si'
            ? '工序四：氢氧化铝煅烧制高纯氧化铝 (TG热重)'
            : systemId === 'li-fe-p'
            ? '工序四：高温加热沉锂与趁热过滤'
            : systemId === 'cu-fe'
            ? '工序四：胆矾蒸发浓缩冷却结晶'
            : systemId === 'mg-ca'
            ? '工序四：加碱沉镁与高温煅烧 (TG热重)'
            : systemId === 'ti-fe'
            ? '工序四：冷冻结晶绿矾与偏钛酸煅烧'
            : systemId === 'cr-fe'
            ? '工序四：复分解结晶制 K₂Cr₂O₇'
            : systemId === 'cu-ni-ext'
            ? '工序四：HCl 气流中加热脱水制无水 NiCl₂'
            : '工序四：产品结晶分离与晶体洗涤',
        focusSubject:
          systemId === 'li-fe-p'
            ? '反常溶解度、趁热过滤与热水洗涤'
            : systemId === 'al-fe-si' || systemId === 'mg-ca'
            ? '热重失重 (TG) 曲线分析与煅烧脱水'
            : systemId === 'cu-ni-ext'
            ? '抑制盐类水解的 HCl 气流脱水'
            : '结晶方法判定、趁热过滤与洗涤答题规范',
        coreReaction:
          systemId === 'al-fe-si'
            ? '2Al(OH)₃ =(高温煅烧)= Al₂O₃ + 3H₂O'
            : systemId === 'li-fe-p'
            ? '2Li⁺ + CO₃²⁻ =(加热90℃)= Li₂CO₃↓'
            : systemId === 'fe-al-mn'
            ? 'Mn²⁺ + SO₄²⁻ + H₂O =(蒸发浓缩·>80℃结晶)= MnSO₄·H₂O'
            : systemId === 'fe-cu-zn'
            ? 'Zn + Cu²⁺ = Zn²⁺ + Cu↓'
            : systemId === 'ti-fe'
            ? 'H₂TiO₃ =(高温煅烧)= TiO₂ + H₂O'
            : systemId === 'ni-co-li'
            ? 'Co²⁺ + SO₄²⁻ + 7H₂O =(蒸发浓缩·冷却结晶)= CoSO₄·7H₂O'
            : systemId === 'mg-ca'
            ? 'Mg(OH)₂ =(高温煅烧)= MgO + H₂O'
            : systemId === 'cr-fe'
            ? 'Na₂Cr₂O₇ + 2KCl = K₂Cr₂O₇↓ + 2NaCl'
            : systemId === 'cu-ni-ext'
            ? 'NiCl₂·6H₂O =(HCl气流·Δ)= NiCl₂ + 6H₂O'
            : 'Cu²⁺ + SO₄²⁻ + 5H₂O =(冷却结晶)= CuSO₄·5H₂O',
        coreQuestion:
          systemId === 'li-fe-p'
            ? '【绝杀考点】：为什么沉淀 Li₂CO₃ 必须加热至 90℃ 并采用“趁热过滤”和“热水洗涤”？'
            : systemId === 'fe-al-mn'
            ? '【高考真题考点】：为什么制取 MnSO₄·H₂O 需蒸发结晶并“趁热过滤”？为什么用无水乙醇洗涤？'
            : systemId === 'al-fe-si'
            ? '【热重考点】：Al(OH)₃ 煅烧完全后理论固体残留质量分数是多少？'
            : systemId === 'mg-ca'
            ? '【热重考点】：Mg(OH)₂ 煅烧完全后理论固体残留质量分数是多少？'
            : systemId === 'cr-fe'
            ? '【复分解结晶】：加入 KCl 后如何分离 K₂Cr₂O₇ 与 NaCl？'
            : systemId === 'cu-ni-ext'
            ? '【水解应用】：为什么由 NiCl₂·6H₂O 制备无水 NiCl₂ 必须在 HCl 气流中加热？'
            : '【高考答题规范】：在结晶操作中为什么采用趁热过滤？采用无水乙醇洗涤晶体的目的是什么？',
        scoringAnswer:
          systemId === 'li-fe-p'
            ? '① Li₂CO₃ 具有反常溶解度（温度越高溶解度越小），高温沉淀析出率最高；② 趁热过滤防止降温溶解损失；③ 热水洗涤既能洗去表面可溶性 Na₂SO₄，又最大程度减少 Li₂CO₃ 溶解损耗！'
            : systemId === 'fe-al-mn'
            ? '① MnSO₄·H₂O 在 >40℃（80~100℃）溶解度随温度升高降低且稳定存在，蒸发浓缩结晶后趁热过滤可防止温度降低转化为多水合物 MnSO₄·4H₂O/5H₂O 或回溶损失；② 无水乙醇洗涤可洗去表面杂质、降低溶解损耗并加速干燥。'
            : systemId === 'al-fe-si'
            ? '2Al(OH)₃ → Al₂O₃ + 3H₂O，M(Al₂O₃)/[2M(Al(OH)₃)] = 102/156 ≈ 65.4%，失重 34.6%。'
            : systemId === 'mg-ca'
            ? 'Mg(OH)₂ → MgO + H₂O，M(MgO)/M(Mg(OH)₂) = 40.3/58.3 ≈ 69.1%，失重 30.9%。'
            : systemId === 'cr-fe'
            ? 'K₂Cr₂O₇ 溶解度随温度升高陡增而 NaCl 平缓；蒸发浓缩、趁热过滤除去 NaCl，再冷却结晶析出橙红色 K₂Cr₂O₇。'
            : systemId === 'cu-ni-ext'
            ? 'Ni²⁺ 易水解：NiCl₂ + 2H₂O ⇌ Ni(OH)₂ + 2HCl；通入干燥 HCl 气流可抑制 Ni²⁺ 水解并及时带走生成的水蒸气，防止得到碱式盐或氧化物。'
            : '① 趁热过滤：防止目标产物随温度降低结晶析出损失，或防止杂质结晶析出；② 无水乙醇洗涤：洗去表面杂质；降低晶体溶解损失；无水乙醇易挥发便于快速干燥。',
      }
    }

    // 13. 计算全流程元素质量守恒流 (Mass Balance Flow，基准 100% 目标金属)
    const targetElement =
      systemId === 'fe-al-mn'
        ? 'Mn'
        : systemId === 'fe-cu-zn'
        ? 'Zn'
        : systemId === 'ti-fe'
        ? 'Ti'
        : systemId === 'ni-co-li'
        ? 'Co'
        : systemId === 'al-fe-si'
        ? 'Al'
        : systemId === 'li-fe-p'
        ? 'Li'
        : systemId === 'cu-fe'
        ? 'Cu'
        : systemId === 'cr-fe'
        ? 'Cr'
        : systemId === 'cu-ni-ext'
        ? 'Ni'
        : 'Mg'

    const feedInRatio = 100.0
    const leachSolutionRatio = Math.round(leachRate * 10) / 10
    const leachLossRatio = Math.round((100.0 - leachSolutionRatio) * 10) / 10

    // 沉淀除杂夹带损失：正常为 1.8%；若 pH 超过安全上限则沉淀损失激增
    let precipitateLossRatio = 1.8
    if (hasSafeRange && pH > safePhRange[1]) {
      const overPh = pH - safePhRange[1]
      precipitateLossRatio = Math.min(
        leachSolutionRatio - 5.0,
        Math.round((1.8 + overPh * 16.0) * 10) / 10
      )
    }
    precipitateLossRatio = Math.round(precipitateLossRatio * 10) / 10

    const purifiedSolutionRatio = Math.max(
      0,
      Math.round((leachSolutionRatio - precipitateLossRatio) * 10) / 10
    )

    // 母液保留约 7.5% 循环回流至酸浸
    const motherLiquorRatio = Math.round((purifiedSolutionRatio * 0.08) * 10) / 10
    // 最终高纯晶体综合收率 (闭环守恒)
    let crystallizeYieldRatio = Math.round((purifiedSolutionRatio - motherLiquorRatio) * 10) / 10
    const diff =
      feedInRatio -
      (leachLossRatio + precipitateLossRatio + motherLiquorRatio + crystallizeYieldRatio)
    if (Math.abs(diff) > 0.01) {
      crystallizeYieldRatio = Math.round((crystallizeYieldRatio + diff) * 10) / 10
    }

    const massBalance: MassBalanceFlow = {
      targetElement,
      feedInRatio,
      leachLossRatio,
      leachSolutionRatio,
      precipitateLossRatio,
      purifiedSolutionRatio,
      crystallizeYieldRatio,
      motherLiquorRatio,
    }

    return {
      systemName,
      targetIon,
      impurityIons,
      ions,
      safePhRange,
      hasSafeRange,
      isPhInSafeRange,
      safeRangeDescription,
      leachRate,
      isOxidized,
      precipitateSummary,
      filtrateSummary,
      curveData,
      elementFates,
      reagentEvaluations,
      leachCurveData,
      roastCurveData,
      chromateCurveData,
      chromateCurrent,
      solubilityCurveData,
      tgCurveData,
      tgSummary,
      recyclableMaterials: getRecyclableMaterials(systemId),
      step3Mode:
        systemId === 'cr-fe'
          ? 'chromate-ph'
          : systemId === 'cu-ni-ext'
          ? 'conversion-extraction'
          : 'hydroxide-ph',
      massBalance,
      activeStepInfo,
    }
  }, [systemId, pH, leachTemp, roastTemp, crushSize, oxidantAmount, params.activeStep])
}

function kspCalculated(ksp: number, charge: number, cOH: number, c0: number): number {
  if (cOH <= 0) return c0
  const cMaxSoluble = ksp / Math.pow(cOH, charge)
  return Math.min(c0, cMaxSoluble)
}
