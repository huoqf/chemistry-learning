/**
 * src/features/electrochemical-twin/hooks/useElectrochemicalTwin.ts
 * 纯化学逻辑 Hook：根据输入的电化学参数，计算电极反应、离子迁移方向及定量守恒数据
 */

import { useMemo } from 'react'
import type { ElectrochemicalParams, CellDetails, QuantResult } from '../types'

/** 法拉第常数 F = 96485 C/mol（【信息题素材】若题给 I·t 则用 F 换算转移电子数） */
const FARADAY_CONST = 96485

export function useElectrochemicalTwin(params: ElectrochemicalParams) {
  const {
    mode,
    batteryState,
    membraneType,
    currentAmp,
    timeSec,
    electrolyteConc,
    classicSubtype = 0,
    batteryType = 0,
    fuelType = 0,
    fuelMedium = 0,
    corrosionSubtype = 0,
  } = params

  /**
   * 定量守恒计算（依模式分支精准计算）
   * n(e-) = (I * t) / F
   */
  const quantResult = useMemo<QuantResult>(() => {
    const chargeC = currentAmp * timeSec
    const molesElectron = chargeC / FARADAY_CONST

    let molesProductLeft = 0
    let molesProductRight = 0
    let massChangeLeft = 0
    let massChangeRight = 0
    let gasVolumeLeft = 0
    let gasVolumeRight = 0
    let molesMembraneIon = 0
    let netAcidMoles = 0
    let solutionPHApprox: number | undefined
    let restorationReagent: string | undefined
    let seriesCl2Volume: number | undefined
    let seriesH2Volume: number | undefined
    let fuelVolume: number | undefined
    let oxygenVolume: number | undefined

    if (mode === 0) {
      if (classicSubtype === 1) {
        // Mg-Al-NaOH 原电池：负极 Al - 3e- + 4OH- = [Al(OH)4]-，正极 2H2O + 2e- = H2↑ + 2OH-
        molesProductLeft = molesElectron / 3
        molesProductRight = molesElectron / 2
        massChangeLeft = -(molesProductLeft * 26.98)
        massChangeRight = 0
        gasVolumeLeft = 0
        gasVolumeRight = molesProductRight * 22.4
        molesMembraneIon = molesElectron
      } else {
        // 经典 Cu-Zn 原电池：负极 Zn 溶解，正极 Cu 析出
        molesProductLeft = molesElectron / 2
        molesProductRight = molesElectron / 2
        massChangeLeft = -(molesProductLeft * 65.38)
        massChangeRight = molesProductRight * 63.55
        gasVolumeLeft = 0
        gasVolumeRight = 0
        molesMembraneIon = molesElectron
      }
    } else if (mode === 1) {
      if (batteryType === 1) {
        // 铅蓄电池：
        // 放电：负极 Pb -> PbSO4 (+SO4^2-, +96.06 g/2mol e-)，正极 PbO2 -> PbSO4 (+64.06 g/2mol e-)
        // 充电：逆反应，质量变化符号反转
        const sign = batteryState === 0 ? 1 : -1
        molesProductLeft = molesElectron / 2
        molesProductRight = molesElectron / 2
        massChangeLeft = sign * molesProductLeft * 96.06
        massChangeRight = sign * molesProductRight * 64.06
        gasVolumeLeft = 0
        gasVolumeRight = 0
        molesMembraneIon = molesElectron
      } else {
        // 全钒液流电池（均在溶液中转化，无电极固相增减与产气）
        molesProductLeft = molesElectron
        molesProductRight = molesElectron
        massChangeLeft = 0
        massChangeRight = 0
        gasVolumeLeft = 0
        gasVolumeRight = 0
        molesMembraneIon = molesElectron
      }
    } else if (mode === 2) {
      if (membraneType === 3) {
        // 四室双极膜 (BPM) 电渗析制高纯酸碱
        molesProductLeft = molesElectron / 4
        molesProductRight = molesElectron / 2
        massChangeLeft = 0
        massChangeRight = 0
        gasVolumeLeft = (molesElectron / 4) * 22.4
        gasVolumeRight = (molesElectron / 2) * 22.4
        molesMembraneIon = molesElectron
      } else {
        // 氯碱工业两室电解池
        molesProductLeft = molesElectron / 2
        molesProductRight = molesElectron / 2
        massChangeLeft = 0
        massChangeRight = 0
        gasVolumeLeft = (molesElectron / 2) * 22.4
        gasVolumeRight = (molesElectron / 2) * 22.4
        molesMembraneIon = molesElectron
      }
    } else if (mode === 3) {
      // 串联 A 池（惰性电极电解 CuSO4，按 1 L 溶液计） + B 池（饱和 NaCl）
      const maxCuElectrons = Math.max(0, electrolyteConc * 2)
      const cuElectrons = Math.min(molesElectron, maxCuElectrons)
      const h2Electrons = Math.max(0, molesElectron - cuElectrons)
      molesProductLeft = molesElectron / 4
      molesProductRight = cuElectrons / 2
      massChangeLeft = 0
      massChangeRight = molesProductRight * 63.55
      gasVolumeLeft = (molesElectron / 4) * 22.4
      gasVolumeRight = (h2Electrons / 2) * 22.4
      molesMembraneIon = molesElectron
      netAcidMoles = cuElectrons
      solutionPHApprox = netAcidMoles > 0 ? +Math.max(0, -Math.log10(netAcidMoles)).toFixed(2) : 7
      restorationReagent = h2Electrons > 0 ? 'Cu(OH)₂ 或 Cu₂(OH)₂CO₃' : 'CuO 或 CuCO₃'
      seriesCl2Volume = +((molesElectron / 2) * 22.4).toFixed(3)
      seriesH2Volume = +((molesElectron / 2) * 22.4).toFixed(3)
    } else if (mode === 4) {
      // 燃料电池：H2 (2e-/mol) 或 CH4 (8e-/mol)
      const electronsPerFuel = fuelType === 1 ? 8 : 2
      molesProductLeft = molesElectron / electronsPerFuel
      molesProductRight = molesElectron / 4
      massChangeLeft = 0
      massChangeRight = 0
      fuelVolume = +(molesProductLeft * 22.4).toFixed(3)
      oxygenVolume = +(molesProductRight * 22.4).toFixed(3)
      gasVolumeLeft = fuelVolume
      gasVolumeRight = oxygenVolume
      molesMembraneIon = molesElectron
    } else {
      // mode === 5：金属电化学腐蚀与防护
      if (corrosionSubtype === 1) {
        // 牺牲阳极法 (Zn 溶解保护 Fe) vs 外加电流法 (Fe 作阴极零损耗)
        molesProductLeft = molesElectron / 2
        molesProductRight = molesElectron / 4
        massChangeLeft = -(molesProductLeft * 65.38)
        massChangeRight = 0
        gasVolumeLeft = 0
        gasVolumeRight = 0
        oxygenVolume = +(molesProductRight * 22.4).toFixed(3)
        molesMembraneIon = molesElectron
      } else {
        // 析氢腐蚀 vs 吸氧腐蚀
        molesProductLeft = molesElectron / 2
        molesProductRight = molesElectron / 4
        massChangeLeft = -(molesProductLeft * 55.85)
        massChangeRight = 0
        gasVolumeLeft = (molesElectron / 2) * 22.4 // 析氢 H2
        gasVolumeRight = 0
        oxygenVolume = +(molesProductRight * 22.4).toFixed(3) // 吸氧耗 O2
        molesMembraneIon = molesElectron
      }
    }

    const deltaPH =
      mode === 3 && netAcidMoles > 0
        ? +Math.min(7, Math.max(0, 7 + Math.log10(Math.max(netAcidMoles, 1e-14)))).toFixed(2)
        : 0

    return {
      molesElectron: +molesElectron.toFixed(5),
      molesProductLeft: +molesProductLeft.toFixed(5),
      molesProductRight: +molesProductRight.toFixed(5),
      massChangeLeft: +massChangeLeft.toFixed(3),
      massChangeRight: +massChangeRight.toFixed(3),
      gasVolumeLeft: +gasVolumeLeft.toFixed(3),
      gasVolumeRight: +gasVolumeRight.toFixed(3),
      molesMembraneIon: +molesMembraneIon.toFixed(5),
      netAcidMoles: +netAcidMoles.toFixed(5),
      deltaPH,
      solutionPHApprox,
      restorationReagent,
      seriesCl2Volume,
      seriesH2Volume,
      fuelVolume,
      oxygenVolume,
    }
  }, [
    currentAmp,
    timeSec,
    mode,
    membraneType,
    electrolyteConc,
    classicSubtype,
    batteryType,
    batteryState,
    fuelType,
    corrosionSubtype,
  ])

  /**
   * 反应与电极元数据构建
   */
  const cellDetails = useMemo<CellDetails>(() => {
    if (mode === 0) {
      if (classicSubtype === 1) {
        return {
          title: '电极反转与活性阳极：Mg-Al-NaOH 原电池 vs 粗铜电解精炼',
          subtitle: '电解质介质决定原电池真实负极；活性阳极自身失电子溶解',
          cellType: 'galvanic',
          leftElectrode: {
            name: '原电池负极 (Al) - 氧化反应',
            poleType: 'negative',
            reactionFormula: '\\text{Al} + 4\\text{OH}^- - 3e^- = [\\text{Al(OH)}_4]^-',
            electronChange: '失去 3e⁻',
            phenomenon: 'Al 片与 NaOH 反应作负极不断溶解（Mg 不与碱反应作正极）',
          },
          rightElectrode: {
            name: '原电池正极 (Mg) - 还原反应',
            poleType: 'positive',
            reactionFormula: '2\\text{H}_2\\text{O} + 2e^- = \\text{H}_2\\uparrow + 2\\text{OH}^-',
            electronChange: '得到 2e⁻',
            phenomenon: 'Mg 极表面产生无色气体 H₂',
          },
          overallReaction: '2\\text{Al} + 2\\text{OH}^- + 6\\text{H}_2\\text{O} = 2[\\text{Al(OH)}_4]^- + 3\\text{H}_2\\uparrow',
          energyConversion: '化学能 → 电能 (介质反转负极)',
          electrolyteInfo: '左池：NaOH 溶液（Mg-Al 电极）；右池：CuSO₄ 溶液（粗铜-纯铜电极）',
          membraneFunction: '右池粗铜含 Zn、Fe（先于 Cu 溶解）及 Ag、Au（沉降为阳极泥）',
          secondaryTitle: '粗铜电解精炼 (粗铜活性阳极 - 纯铜阴极)',
          secondaryLeftElectrode: {
            name: '电解池阳极 (粗铜) - 氧化反应',
            poleType: 'anode',
            reactionFormula: '\\text{Cu} - 2e^- = \\text{Cu}^{2+}',
            electronChange: '失去 2e⁻',
            phenomenon: '粗铜溶解，Zn/Fe 杂质先溶入溶液，Ag/Au 形成阳极泥',
          },
          secondaryRightElectrode: {
            name: '电解池阴极 (纯铜) - 还原反应',
            poleType: 'cathode',
            reactionFormula: '\\text{Cu}^{2+} + 2e^- = \\text{Cu}',
            electronChange: '得到 2e⁻',
            phenomenon: '纯铜表面均匀析出红亮纯铜，溶液中 c(Cu²⁺) 略微减小',
          },
          secondaryOverallReaction: '\\text{Cu(粗铜)} \\xrightarrow{\\text{电解精炼}} \\text{Cu(纯铜)}',
          secondaryEnergyConversion: '电能 → 化学能 (活性阳极参与放电)',
        }
      }

      return {
        title: '经典双池基准：原电池 (Cu-Zn) vs 电解池 (C-Cu)',
        subtitle: '左池自发化学能转化为电能，右池外接电源电能转化为化学能',
        cellType: 'galvanic',
        leftElectrode: {
          name: '原电池负极 (Zn) - 氧化反应',
          poleType: 'negative',
          reactionFormula: '\\text{Zn} - 2e^- = \\text{Zn}^{2+}',
          electronChange: '失去 2e⁻',
          phenomenon: '锌片逐渐溶解变薄，溶液中 Zn²⁺ 浓度升高',
        },
        rightElectrode: {
          name: '原电池正极 (Cu) - 还原反应',
          poleType: 'positive',
          reactionFormula: '\\text{Cu}^{2+} + 2e^- = \\text{Cu}',
          electronChange: '得到 2e⁻',
          phenomenon: '铜片表面析出红色固体，溶液蓝色逐渐变浅',
        },
        overallReaction: '\\text{Zn} + \\text{Cu}^{2+} = \\text{Zn}^{2+} + \\text{Cu}',
        energyConversion: '化学能 → 电能 (ΔG < 0)',
        electrolyteInfo: '左烧杯 ZnSO₄ 溶液（负极），右烧杯 CuSO₄ 溶液（正极），两烧杯由盐桥连通',
        membraneFunction: '盐桥中的 K⁺ 移向正极(Cu)，Cl⁻ 移向负极(Zn)，形成闭合回路并维持电荷平衡',
        secondaryTitle: '外接电解池 (石墨C阳极 - 铜Cu阴极 电解CuSO₄)',
        secondaryLeftElectrode: {
          name: '电解池阳极 (C) - 氧化反应',
          poleType: 'anode',
          reactionFormula: '2\\text{H}_2\\text{O} - 4e^- = \\text{O}_2\\uparrow + 4\\text{H}^+',
          electronChange: '失去 4e⁻',
          phenomenon: '阳极碳棒表面产生无色气泡 (O₂ 气体)',
        },
        secondaryRightElectrode: {
          name: '电解池阴极 (Cu) - 还原反应',
          poleType: 'cathode',
          reactionFormula: '\\text{Cu}^{2+} + 2e^- = \\text{Cu}',
          electronChange: '得到 2e⁻',
          phenomenon: '阴极铜棒表面析出红亮金属铜，厚度增加',
        },
        secondaryOverallReaction: '2\\text{CuSO}_4 + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{电解}} 2\\text{Cu} + 2\\text{H}_2\\text{SO}_4 + \\text{O}_2\\uparrow',
        secondaryEnergyConversion: '电能 → 化学能 (强迫非自发反应)',
      }
    }

    if (mode === 1) {
      const isDischarge = batteryState === 0
      if (batteryType === 1) {
        const dischargeLeft = {
          name: '放电负极 (Pb) - 氧化反应',
          poleType: 'negative' as const,
          reactionFormula: '\\text{Pb} + \\text{SO}_4^{2-} - 2e^- = \\text{PbSO}_4\\downarrow',
          electronChange: '失去 2e⁻',
          phenomenon: '负极表面生成白色 PbSO₄ 固体，极板质量增加',
        }
        const dischargeRight = {
          name: '放电正极 (PbO₂) - 还原反应',
          poleType: 'positive' as const,
          reactionFormula: '\\text{PbO}_2 + 4\\text{H}^+ + \\text{SO}_4^{2-} + 2e^- = \\text{PbSO}_4\\downarrow + 2\\text{H}_2\\text{O}',
          electronChange: '得到 2e⁻',
          phenomenon: '正极表面同样生成白色 PbSO₄，极板质量增加，消耗 H₂SO₄',
        }
        const chargeLeft = {
          name: '充电阴极 (接电源负极) - 还原反应',
          poleType: 'cathode' as const,
          reactionFormula: '\\text{PbSO}_4 + 2e^- = \\text{Pb} + \\text{SO}_4^{2-}',
          electronChange: '得到 2e⁻',
          phenomenon: '白色 PbSO₄ 还原为海绵状 Pb，极板质量减小',
        }
        const chargeRight = {
          name: '充电阳极 (接电源正极) - 氧化反应',
          poleType: 'anode' as const,
          reactionFormula: '\\text{PbSO}_4 + 2\\text{H}_2\\text{O} - 2e^- = \\text{PbO}_2 + 4\\text{H}^+ + \\text{SO}_4^{2-}',
          electronChange: '失去 2e⁻',
          phenomenon: '白色 PbSO₄ 氧化再生为 PbO₂，硫酸浓度恢复',
        }
        return {
          title: isDischarge
            ? '【教材主线】铅蓄电池 - 放电模式 (原电池·化学能→电能)'
            : '【教材主线】铅蓄电池 - 充电模式 (电解池·电能→化学能)',
          subtitle: isDischarge
            ? '放电：Pb 与 PbO₂ 均转化为 PbSO₄，两极均增重，溶液 pH 升高'
            : '充电：PbSO₄ 分别再生为 Pb 与 PbO₂，硫酸浓度增大',
          cellType: isDischarge ? 'galvanic' : 'electrolytic',
          leftElectrode: isDischarge ? dischargeLeft : chargeLeft,
          rightElectrode: isDischarge ? dischargeRight : chargeRight,
          overallReaction: isDischarge
            ? '\\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 = 2\\text{PbSO}_4\\downarrow + 2\\text{H}_2\\text{O}'
            : '2\\text{PbSO}_4 + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{充电}} \\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4',
          energyConversion: isDischarge ? '化学能 → 电能' : '电能 → 化学能',
          electrolyteInfo: '稀硫酸电解质溶液（放电消耗 H₂SO₄，充电再生 H₂SO₄）',
          membraneFunction: isDischarge
            ? '放电时 H⁺ 向正极移动，SO₄²⁻ 向负极移动'
            : '充电时 H⁺ 向阴极移动，SO₄²⁻ 向阳极移动',
          secondaryTitle: isDischarge ? '充电态对照 (电解池)' : '放电态对照 (原电池)',
          secondaryLeftElectrode: isDischarge ? chargeLeft : dischargeLeft,
          secondaryRightElectrode: isDischarge ? chargeRight : dischargeRight,
          secondaryOverallReaction: isDischarge
            ? '2\\text{PbSO}_4 + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{充电}} \\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4'
            : '\\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 = 2\\text{PbSO}_4\\downarrow + 2\\text{H}_2\\text{O}',
          secondaryEnergyConversion: isDischarge ? '电能 → 化学能' : '化学能 → 电能',
        }
      }

      const dischargeLeft = {
        name: '放电负极 (氧化反应)',
        poleType: 'negative' as const,
        reactionFormula: '\\text{V}^{2+} - e^- = \\text{V}^{3+}',
        electronChange: '失去 1e⁻',
        phenomenon: '溶液由紫色变为绿色 (V²⁺ → V³⁺)',
      }
      const dischargeRight = {
        name: '放电正极 (还原反应)',
        poleType: 'positive' as const,
        reactionFormula: '\\text{VO}_2^+ + 2\\text{H}^+ + e^- = \\text{VO}^{2+} + \\text{H}_2\\text{O}',
        electronChange: '得到 1e⁻',
        phenomenon: '溶液由黄色变为蓝色 (VO₂⁺ → VO²⁺)',
      }
      const chargeLeft = {
        name: '充电阴极 (接电源负极·还原反应)',
        poleType: 'cathode' as const,
        reactionFormula: '\\text{V}^{3+} + e^- = \\text{V}^{2+}',
        electronChange: '得到 1e⁻',
        phenomenon: '溶液由绿色恢复为紫色 (V³⁺ → V²⁺)',
      }
      const chargeRight = {
        name: '充电阳极 (接电源正极·氧化反应)',
        poleType: 'anode' as const,
        reactionFormula: '\\text{VO}^{2+} + \\text{H}_2\\text{O} - e^- = \\text{VO}_2^+ + 2\\text{H}^+',
        electronChange: '失去 1e⁻',
        phenomenon: '溶液由蓝色恢复为黄色 (VO²⁺ → VO₂⁺)',
      }

      return {
        title: isDischarge
          ? '【信息题素材】全钒液流电池 - 放电模式 (原电池·化学能→电能)'
          : '【信息题素材】全钒液流电池 - 充电模式 (电解池·电能→化学能)',
        subtitle: isDischarge
          ? '放电自发进行：V²⁺ 氧化为 V³⁺，VO₂⁺ 还原为 VO²⁺'
          : '充电强迫逆转：V³⁺ 还原为 V²⁺，VO²⁺ 氧化为 VO₂⁺',
        cellType: isDischarge ? 'galvanic' : 'electrolytic',
        leftElectrode: isDischarge ? dischargeLeft : chargeLeft,
        rightElectrode: isDischarge ? dischargeRight : chargeRight,
        overallReaction: isDischarge
          ? '\\text{V}^{2+} + \\text{VO}_2^+ + 2\\text{H}^+ = \\text{V}^{3+} + \\text{VO}^{2+} + \\text{H}_2\\text{O}'
          : '\\text{V}^{3+} + \\text{VO}^{2+} + \\text{H}_2\\text{O} \\xrightarrow{\\text{充电}} \\text{V}^{2+} + \\text{VO}_2^+ + 2\\text{H}^+',
        energyConversion: isDischarge ? '化学能 → 电能' : '电能 → 化学能',
        electrolyteInfo: '酸性钒盐溶液 (H₂SO₄ 介质)',
        membraneFunction: isDischarge
          ? '质子交换膜：H⁺ 向正极区移动（放电“阳往正”）'
          : '质子交换膜：H⁺ 向阴极区移动（充电“阳往阴”）',
        secondaryTitle: isDischarge
          ? '全钒液流电池 - 充电态 (电解池·接直流电源)'
          : '全钒液流电池 - 放电态 (原电池·接电流表/负载)',
        secondaryLeftElectrode: isDischarge ? chargeLeft : dischargeLeft,
        secondaryRightElectrode: isDischarge ? chargeRight : dischargeRight,
        secondaryOverallReaction: isDischarge
          ? '\\text{V}^{3+} + \\text{VO}^{2+} + \\text{H}_2\\text{O} \\xrightarrow{\\text{充电}} \\text{V}^{2+} + \\text{VO}_2^+ + 2\\text{H}^+'
          : '\\text{V}^{2+} + \\text{VO}_2^+ + 2\\text{H}^+ = \\text{V}^{3+} + \\text{VO}^{2+} + \\text{H}_2\\text{O}',
        secondaryEnergyConversion: isDischarge ? '电能 → 化学能' : '化学能 → 电能',
      }
    }

    if (mode === 2) {
      if (membraneType === 3) {
        return {
          title: '【信息题素材】双极膜 (BPM) 四室电渗析制高纯酸碱模型',
          subtitle: '当前隔膜：双极膜 BPM（催化 H₂O → H⁺ + OH⁻，BPM|酸室|AEM|原料室|CEM|碱室 独立分盐防反迁）',
          cellType: 'electrolytic',
          leftElectrode: {
            name: '阳极 (NaOH 室·接正极) - 氧化反应',
            poleType: 'anode',
            reactionFormula: '4\\text{OH}^- - 4e^- = \\text{O}_2\\uparrow + 2\\text{H}_2\\text{O}',
            electronChange: '失去 4e⁻',
            phenomenon: '阳极析出 O₂；BPM 左侧向阳极室补充 OH⁻，不与 Cl⁻ 接触故无 Cl₂ 生成',
          },
          rightElectrode: {
            name: '阴极 (NaOH 碱室·接负极) - 还原反应',
            poleType: 'cathode',
            reactionFormula: '2\\text{H}_2\\text{O} + 2e^- = \\text{H}_2\\uparrow + 2\\text{OH}^-',
            electronChange: '得到 2e⁻',
            phenomenon: '阴极析出 H₂ 并接收穿阳膜 (CEM) 迁入的 Na⁺ 得高纯 NaOH；原料室 Cl⁻ 穿阴膜 (AEM) 入酸室得高纯 HCl',
          },
          overallReaction: '4\\text{NaCl} + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{BPM+AEM+CEM}} 4\\text{HCl} + 4\\text{NaOH} + 2\\text{H}_2\\uparrow + \\text{O}_2\\uparrow',
          energyConversion: '电能 → 化学能',
          electrolyteInfo: '四室串联：阳极室(O₂) | BPM | 酸室(HCl) | AEM | 原料室(NaCl) | CEM | 阴极碱室(NaOH)',
          membraneFunction: '双极膜 BPM 解离水供 H⁺/OH⁻；原料室两侧由 AEM 挡 Na⁺ 引 Cl⁻ 入酸室、CEM 挡 OH⁻ 反迁并引 Na⁺ 入阴极室，避免 NaCl 混杂与酸碱中和',
        }
      }

      let membraneDesc = '多孔隔膜（无选择性透膜，易发生产物串流）'
      if (membraneType === 1) membraneDesc = '阳离子交换膜（仅允许 Na⁺、H⁺ 等阳离子通过）'
      if (membraneType === 2) membraneDesc = '阴离子交换膜（允许 Cl⁻、OH⁻ 等阴离子通过；氯碱工业单用会引起 Cl₂ 与 OH⁻ 副反应）'

      return {
        title: '【教材主线】离子交换膜与多室电解池探究（氯碱工业）',
        subtitle: `当前隔膜：${membraneDesc}`,
        cellType: 'electrolytic',
        leftElectrode: {
          name: '阳极 (接电源正极) - 氧化反应',
          poleType: 'anode',
          reactionFormula: '2\\text{Cl}^- - 2e^- = \\text{Cl}_2\\uparrow',
          electronChange: '失去 2e⁻',
          phenomenon: '阳极产生黄绿色气体，刺激性气味 (工业氯碱)',
        },
        rightElectrode: {
          name: '阴极 (接电源负极) - 还原反应',
          poleType: 'cathode',
          reactionFormula: '2\\text{H}_2\\text{O} + 2e^- = \\text{H}_2\\uparrow + 2\\text{OH}^-',
          electronChange: '得到 2e⁻',
          phenomenon: '阴极产生无色气体，pH 显著升高生成烧碱 NaOH',
        },
        overallReaction: '2\\text{NaCl} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{电解}} 2\\text{NaOH} + \\text{H}_2\\uparrow + \\text{Cl}_2\\uparrow',
        energyConversion: '电能 → 化学能',
        electrolyteInfo: '饱和食盐水 (NaCl 溶液)',
        membraneFunction: `隔膜阻隔 Cl₂ 与 NaOH 反应，${membraneDesc}`,
      }
    }

    if (mode === 3) {
      return {
        title: '串联电解池与电子转移守恒定量模型',
        subtitle: `当前调控：I = ${currentAmp} A, t = ${timeSec} s（n(e⁻) 串联相等）`,
        cellType: 'electrolytic',
        leftElectrode: {
          name: 'A 池阳极 (Pt 惰性) - 氧化反应',
          poleType: 'anode',
          reactionFormula: '2\\text{H}_2\\text{O} - 4e^- = \\text{O}_2\\uparrow + 4\\text{H}^+',
          electronChange: `转移 ${quantResult.molesElectron} mol 电子`,
          phenomenon: `析出 O₂ 体积 (标况)：${quantResult.gasVolumeLeft} L`,
        },
        rightElectrode: {
          name: 'A 池阴极 (Cu) - 还原反应',
          poleType: 'cathode',
          reactionFormula:
            quantResult.gasVolumeRight > 0
              ? '2\\text{H}^+ + 2e^- = \\text{H}_2\\uparrow'
              : '\\text{Cu}^{2+} + 2e^- = \\text{Cu}',
          electronChange: `转移 ${quantResult.molesElectron} mol 电子`,
          phenomenon:
            quantResult.gasVolumeRight > 0
              ? `Cu²⁺ 已耗尽！析出 Cu ${quantResult.massChangeRight} g 并续析 H₂ ${quantResult.gasVolumeRight} L`
              : `析出 Cu 质量：${quantResult.massChangeRight} g`,
        },
        overallReaction:
          quantResult.gasVolumeRight > 0
            ? '2\\text{H}_2\\text{O} \\xrightarrow{\\text{电解}} 2\\text{H}_2\\uparrow + \\text{O}_2\\uparrow'
            : '2\\text{CuSO}_4 + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{电解}} 2\\text{Cu} + 2\\text{H}_2\\text{SO}_4 + \\text{O}_2\\uparrow',
        energyConversion: '电能 → 化学能（A 池 CuSO₄ 串联 B 池 NaCl）',
        electrolyteInfo: `A 池 CuSO₄ 溶液 (1 L, c₀ = ${electrolyteConc} mol/L)，串联 B 池饱和食盐水`,
        membraneFunction: '串联电子守恒：n(e⁻) = 2n(Cu) + 2n(H₂,A阴) = 4n(O₂) = 2n(Cl₂,B阳) = 2n(H₂,B阴)',
      }
    }

    if (mode === 4) {
      const isCH4 = fuelType === 1
      const fuelName = isCH4 ? '甲烷 (CH₄)' : '氢气 (H₂)'
      const mediumNames = ['酸性介质 (H⁺)', '碱性介质 (OH⁻)', '【信息题素材】熔融碳酸盐 (CO₃²⁻)', '【信息题素材】固体氧化物 (O²⁻)']
      const mediumName = mediumNames[fuelMedium] ?? mediumNames[0]

      const negFormulas: Record<string, string> = {
        '0-0': '\\text{H}_2 - 2e^- = 2\\text{H}^+',
        '0-1': '\\text{H}_2 + 2\\text{OH}^- - 2e^- = 2\\text{H}_2\\text{O}',
        '0-2': '\\text{H}_2 + \\text{CO}_3^{2-} - 2e^- = \\text{H}_2\\text{O} + \\text{CO}_2',
        '0-3': '\\text{H}_2 + \\text{O}^{2-} - 2e^- = \\text{H}_2\\text{O}',
        '1-0': '\\text{CH}_4 + 2\\text{H}_2\\text{O} - 8e^- = \\text{CO}_2 + 8\\text{H}^+',
        '1-1': '\\text{CH}_4 + 10\\text{OH}^- - 8e^- = \\text{CO}_3^{2-} + 7\\text{H}_2\\text{O}',
        '1-2': '\\text{CH}_4 + 4\\text{CO}_3^{2-} - 8e^- = 5\\text{CO}_2 + 2\\text{H}_2\\text{O}',
        '1-3': '\\text{CH}_4 + 4\\text{O}^{2-} - 8e^- = \\text{CO}_2 + 2\\text{H}_2\\text{O}',
      }
      const posFormulas: Record<number, string> = {
        0: '\\text{O}_2 + 4\\text{H}^+ + 4e^- = 2\\text{H}_2\\text{O}',
        1: '\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- = 4\\text{OH}^-',
        2: '\\text{O}_2 + 2\\text{CO}_2 + 4e^- = 2\\text{CO}_3^{2-}',
        3: '\\text{O}_2 + 4e^- = 2\\text{O}^{2-}',
      }
      const overallMap: Record<string, string> = {
        '0-0': '2\\text{H}_2 + \\text{O}_2 = 2\\text{H}_2\\text{O}',
        '0-1': '2\\text{H}_2 + \\text{O}_2 = 2\\text{H}_2\\text{O}',
        '0-2': '2\\text{H}_2 + \\text{O}_2 = 2\\text{H}_2\\text{O}',
        '0-3': '2\\text{H}_2 + \\text{O}_2 = 2\\text{H}_2\\text{O}',
        '1-0': '\\text{CH}_4 + 2\\text{O}_2 = \\text{CO}_2 + 2\\text{H}_2\\text{O}',
        '1-1': '\\text{CH}_4 + 2\\text{O}_2 + 2\\text{OH}^- = \\text{CO}_3^{2-} + 3\\text{H}_2\\text{O}',
        '1-2': '\\text{CH}_4 + 2\\text{O}_2 = \\text{CO}_2 + 2\\text{H}_2\\text{O}',
        '1-3': '\\text{CH}_4 + 2\\text{O}_2 = \\text{CO}_2 + 2\\text{H}_2\\text{O}',
      }
      const ionFlowMap: Record<number, string> = {
        0: '酸性介质：阳离子 H⁺ 由负极移向正极（“阳往正”）',
        1: '碱性介质：阴离子 OH⁻ 由正极移向负极（“阴往负”）',
        2: '熔融碳酸盐：阴离子 CO₃²⁻ 由正极移向负极（“阴往负”）',
        3: '固体氧化物：阴离子 O²⁻ 由正极移向负极（“阴往负”）',
      }

      const key = `${fuelType}-${fuelMedium}`
      return {
        title: `燃料电池四介质对比：${fuelName} · ${mediumName}`,
        subtitle: '燃料通入负极失电子氧化，氧气通入正极得电子还原',
        cellType: 'galvanic',
        leftElectrode: {
          name: `燃料负极 (${isCH4 ? 'CH₄' : 'H₂'}) - 氧化反应`,
          poleType: 'negative',
          reactionFormula: negFormulas[key] ?? negFormulas['0-0'],
          electronChange: isCH4 ? '失去 8e⁻' : '失去 2e⁻',
          phenomenon: `燃料气体持续氧化，消耗体积 ${quantResult.fuelVolume ?? 0} L (标况)`,
        },
        rightElectrode: {
          name: '氧气正极 (O₂) - 还原反应',
          poleType: 'positive',
          reactionFormula: posFormulas[fuelMedium] ?? posFormulas[0],
          electronChange: '得到 4e⁻',
          phenomenon: `O₂ 得电子还原，消耗体积 ${quantResult.oxygenVolume ?? 0} L (标况)`,
        },
        overallReaction: overallMap[key] ?? overallMap['0-0'],
        energyConversion: '化学能 → 电能 (高效原电池)',
        electrolyteInfo: mediumName,
        membraneFunction: ionFlowMap[fuelMedium] ?? ionFlowMap[0],
      }
    }

    // mode === 5：金属电化学腐蚀与防护双池对比
    if (corrosionSubtype === 1) {
      return {
        title: '【教材主线】金属电化学防护：牺牲阳极法 vs 外加电流法',
        subtitle: '左池利用原电池原理（Zn 作负极牺牲保护 Fe）；右池利用电解池原理（Fe 作阴极受保护）',
        cellType: 'galvanic',
        leftElectrode: {
          name: '牺牲阳极 (Zn 负极) - 氧化损耗',
          poleType: 'negative',
          reactionFormula: '\\text{Zn} - 2e^- = \\text{Zn}^{2+}',
          electronChange: '失去 2e⁻',
          phenomenon: 'Zn 块不断腐蚀损耗（需定期更换），被保护钢铁作正极不溶解',
        },
        rightElectrode: {
          name: '被保护钢铁 (Fe 正极) - 还原反应',
          poleType: 'positive',
          reactionFormula: '\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- = 4\\text{OH}^-',
          electronChange: '得到 4e⁻',
          phenomenon: '水中溶解氧在钢铁表面还原，钢铁自身不失电子',
        },
        overallReaction: '2\\text{Zn} + \\text{O}_2 + 2\\text{H}_2\\text{O} = 2\\text{Zn(OH)}_2\\downarrow',
        energyConversion: '左：原电池自发牺牲负极 | 右：电解池强迫阴极受保护',
        electrolyteInfo: '海水 / 潮湿土壤电解质环境',
        membraneFunction: '防护速率排序：外加电流阴极保护 > 牺牲阳极保护 > 未保护金属',
        secondaryTitle: '外加电流法 (辅助阳极 - 钢铁阴极 电解池)',
        secondaryLeftElectrode: {
          name: '辅助阳极 (接电源正极·惰性) - 氧化反应',
          poleType: 'anode',
          reactionFormula: '2\\text{H}_2\\text{O} - 4e^- = \\text{O}_2\\uparrow + 4\\text{H}^+',
          electronChange: '失去 4e⁻',
          phenomenon: '辅助阳极失电子，海水中可能伴生少量 Cl₂',
        },
        secondaryRightElectrode: {
          name: '被保护钢铁 (接电源负极·阴极) - 还原反应',
          poleType: 'cathode',
          reactionFormula: '\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- = 4\\text{OH}^-',
          electronChange: '得到 4e⁻',
          phenomenon: '电子持续输入钢铁，Fe 原子无法失电子，实现高效防护',
        },
        secondaryOverallReaction: '\\text{外接电源强迫电子流入钢铁阴极，抑制 }\\text{Fe} - 2e^- = \\text{Fe}^{2+}',
        secondaryEnergyConversion: '电能强迫保护（比牺牲阳极法更彻底）',
      }
    }

    return {
      title: '【教材主线】钢铁电化学腐蚀：析氢腐蚀 vs 吸氧腐蚀',
      subtitle: '酸性较强水膜发生析氢腐蚀；中性或弱酸性水膜发生更普遍的吸氧腐蚀',
      cellType: 'galvanic',
      leftElectrode: {
        name: '微电池负极 (Fe) - 氧化溶解',
        poleType: 'negative',
        reactionFormula: '\\text{Fe} - 2e^- = \\text{Fe}^{2+}',
        electronChange: '失去 2e⁻',
        phenomenon: '铁基体失电子被腐蚀生成 Fe²⁺',
      },
      rightElectrode: {
        name: '微电池正极 (C 杂质·酸性析氢) - 还原反应',
        poleType: 'positive',
        reactionFormula: '2\\text{H}^+ + 2e^- = \\text{H}_2\\uparrow',
        electronChange: '得到 2e⁻',
        phenomenon: '碳杂质表面析出 H₂ 气泡，溶液 pH 逐渐升高',
      },
      overallReaction: '\\text{Fe} + 2\\text{H}^+ = \\text{Fe}^{2+} + \\text{H}_2\\uparrow',
      energyConversion: '自发微原电池（析氢腐蚀）',
      electrolyteInfo: '左池：酸性水膜（pH 较低）；右池：中性/弱酸性水膜（含溶解氧）',
      membraneFunction: '吸氧后续生锈：4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃，脱水成 Fe₂O₃·xH₂O 铁锈',
      secondaryTitle: '右池：中性/弱酸性水膜吸氧腐蚀（更普遍）',
      secondaryLeftElectrode: {
        name: '微电池负极 (Fe) - 氧化溶解',
        poleType: 'negative',
        reactionFormula: '\\text{Fe} - 2e^- = \\text{Fe}^{2+}',
        electronChange: '失去 2e⁻',
        phenomenon: 'Fe²⁺ 遇 OH⁻ 生成白色 Fe(OH)₂，迅速氧化为红褐色 Fe(OH)₃',
      },
      secondaryRightElectrode: {
        name: '微电池正极 (C 杂质·吸氧) - 还原反应',
        poleType: 'positive',
        reactionFormula: '\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- = 4\\text{OH}^-',
        electronChange: '得到 4e⁻',
        phenomenon: '消耗溶解氧，密闭容器内气压下降（液面上升）',
      },
      secondaryOverallReaction: '2\\text{Fe} + \\text{O}_2 + 2\\text{H}_2\\text{O} = 2\\text{Fe(OH)}_2\\downarrow',
      secondaryEnergyConversion: '自发微原电池（吸氧腐蚀）',
    }
  }, [
    mode,
    batteryState,
    membraneType,
    currentAmp,
    timeSec,
    electrolyteConc,
    classicSubtype,
    batteryType,
    fuelType,
    fuelMedium,
    corrosionSubtype,
    quantResult,
  ])

  return {
    cellDetails,
    quantResult,
  }
}
