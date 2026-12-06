/**
 * src/features/electrochemical-twin/components/ElectrochemicalTwinRightPanel.tsx
 * 右屏三段式：化学量监控 + 公式与原理 + 高考要点卡片 (基于 ChemistryPanel)
 * - 使用 fmtQty 字符串格式化避免 ChemistryPanel.toFixed(2) 截断为 0.00
 * - 严格遵守三层归属标注与 KaTeX 纯净方程排版规范
 */

import React, { useMemo } from 'react'
import { ChemistryPanel } from '@/components/UI'
import type { CellDetails, QuantResult, ElectrochemicalParams } from '../types'

interface Props {
  params: ElectrochemicalParams
  cellDetails: CellDetails
  quantResult: QuantResult
}

function fmtQty(value: number, maxDecimals = 3): string {
  if (Math.abs(value) < 1e-9) return '0'
  if (Math.abs(value) < 0.01) return value.toFixed(4)
  return Number(value.toFixed(maxDecimals)).toString()
}

export const ElectrochemicalTwinRightPanel: React.FC<Props> = ({ params, cellDetails, quantResult }) => {
  const {
    mode,
    membraneType,
    classicSubtype = 0,
    batteryType = 0,
    fuelType = 0,
    fuelMedium = 0,
    corrosionSubtype = 0,
  } = params

  // 1. 动态化学量定义
  const quantities = useMemo(() => {
    const isMicroCorrosion = mode === 5 && corrosionSubtype === 0
    const baseQuantities = isMicroCorrosion
      ? [
          { label: '持续时间 t', value: fmtQty(params.timeSec, 0), unit: 's' },
          { label: '转移电子量 n(e⁻)', value: fmtQty(quantResult.molesElectron, 4), unit: 'mol (等效模拟)' },
        ]
      : [
          { label: '回路电流强度 I', value: fmtQty(params.currentAmp, 1), unit: 'A' },
          { label: '持续时间 t', value: fmtQty(params.timeSec, 0), unit: 's' },
          { label: '转移电子量 n(e⁻)', value: fmtQty(quantResult.molesElectron, 4), unit: 'mol' },
        ]

    if (mode === 0) {
      if (classicSubtype === 1) {
        return [
          ...baseQuantities,
          { label: 'Al 负极质量变化 Δm', value: fmtQty(quantResult.massChangeLeft, 3), unit: 'g (溶解)' },
          { label: 'Mg 正极析出 H₂ 体积', value: fmtQty(quantResult.gasVolumeRight, 3), unit: 'L (标况)' },
        ]
      }
      return [
        ...baseQuantities,
        { label: 'Zn 负极质量变化 Δm', value: fmtQty(quantResult.massChangeLeft, 3), unit: 'g (溶解)' },
        { label: 'Cu 正极质量变化 Δm', value: fmtQty(quantResult.massChangeRight, 3), unit: 'g (析出)' },
        { label: '盐桥转移电荷当量', value: fmtQty(quantResult.molesMembraneIon ?? 0, 4), unit: 'mol' },
      ]
    }

    if (mode === 1) {
      if (batteryType === 1) {
        return [
          ...baseQuantities,
          { label: 'Pb 极板质量变化 Δm', value: fmtQty(quantResult.massChangeLeft, 3), unit: 'g' },
          { label: 'PbO₂ 极板质量变化 Δm', value: fmtQty(quantResult.massChangeRight, 3), unit: 'g' },
          { label: params.batteryState === 0 ? '消耗 H₂SO₄ 物质的量' : '再生 H₂SO₄ 物质的量', value: fmtQty(quantResult.molesElectron, 4), unit: 'mol' },
        ]
      }
      return [
        ...baseQuantities,
        { label: 'V²⁺/V³⁺ 转化量', value: fmtQty(quantResult.molesProductLeft, 4), unit: 'mol' },
        { label: 'VO₂⁺/VO²⁺ 转化量', value: fmtQty(quantResult.molesProductRight, 4), unit: 'mol' },
        { label: '质子膜穿透 n(H⁺)', value: fmtQty(quantResult.molesMembraneIon ?? 0, 4), unit: 'mol' },
      ]
    }

    if (mode === 2) {
      if (membraneType === 3) {
        return [
          ...baseQuantities,
          { label: '阳极析出 O₂ 体积 V', value: fmtQty(quantResult.gasVolumeLeft ?? 0, 3), unit: 'L (标况)' },
          { label: '阴极析出 H₂ 体积 V', value: fmtQty(quantResult.gasVolumeRight, 3), unit: 'L (标况)' },
          { label: '酸室制得 HCl 量', value: fmtQty(quantResult.molesElectron, 4), unit: 'mol' },
          { label: '阴极室制得 NaOH 量', value: fmtQty(quantResult.molesElectron, 4), unit: 'mol' },
        ]
      }
      const lossNote = membraneType === 2 ? ' (理论值·含歧化损耗)' : membraneType === 0 ? ' (理论值·易混杂)' : ''
      return [
        ...baseQuantities,
        { label: '阳极生成 Cl₂ 体积 V', value: fmtQty(quantResult.gasVolumeLeft ?? 0, 3), unit: `L${lossNote}` },
        { label: '阴极生成 H₂ 体积 V', value: fmtQty(quantResult.gasVolumeRight, 3), unit: 'L (标况)' },
        { label: '阴极生成 NaOH 量', value: fmtQty(quantResult.molesElectron, 4), unit: `mol${lossNote}` },
      ]
    }

    if (mode === 3) {
      return [
        ...baseQuantities,
        { label: 'A 池阳极 O₂ 体积 V', value: fmtQty(quantResult.gasVolumeLeft ?? 0, 3), unit: 'L (标况)' },
        { label: 'A 池阴极析出 Cu Δm', value: fmtQty(quantResult.massChangeRight, 3), unit: 'g' },
        ...(quantResult.gasVolumeRight > 0
          ? [{ label: 'A 池阴极续析 H₂ 体积', value: fmtQty(quantResult.gasVolumeRight, 3), unit: 'L (Cu²⁺耗尽后)' }]
          : []),
        { label: 'A 池电解净增 n(H⁺)', value: fmtQty(quantResult.netAcidMoles ?? 0, 4), unit: 'mol' },
        { label: 'A 池估算 pH (忽略水解)', value: fmtQty(quantResult.solutionPHApprox ?? 7, 2), unit: '(按 1 L)' },
        { label: 'B 池阳极 Cl₂ / 阴极 H₂', value: fmtQty(quantResult.seriesCl2Volume ?? 0, 3), unit: 'L (各)' },
        { label: 'A 池复原所加试剂', value: quantResult.restorationReagent ?? 'CuO 或 CuCO₃', unit: '' },
      ]
    }

    if (mode === 4) {
      return [
        ...baseQuantities,
        { label: `消耗${fuelType === 1 ? 'CH₄' : 'H₂'} 体积 V`, value: fmtQty(quantResult.fuelVolume ?? 0, 3), unit: 'L (标况)' },
        { label: '消耗 O₂ 体积 V', value: fmtQty(quantResult.oxygenVolume ?? 0, 3), unit: 'L (标况)' },
        { label: '内电路离子迁移当量', value: fmtQty(quantResult.molesMembraneIon ?? 0, 4), unit: 'mol' },
      ]
    }

    // mode === 5
    if (corrosionSubtype === 1) {
      return [
        ...baseQuantities,
        { label: '牺牲阳极 Zn 损耗 Δm', value: fmtQty(quantResult.massChangeLeft, 3), unit: 'g' },
        { label: '被保护钢铁 Fe 损耗 Δm', value: '0', unit: 'g (受保护)' },
      ]
    }
    return [
      ...baseQuantities,
      { label: 'Fe 负极腐蚀损耗 Δm', value: fmtQty(quantResult.massChangeLeft, 3), unit: 'g' },
      { label: '析氢腐蚀产生 H₂ 体积', value: fmtQty(quantResult.gasVolumeLeft ?? 0, 3), unit: 'L (标况)' },
      { label: '吸氧腐蚀消耗 O₂ 体积', value: fmtQty(quantResult.oxygenVolume ?? 0, 3), unit: 'L (标况)' },
    ]
  }, [
    mode,
    membraneType,
    classicSubtype,
    batteryType,
    params.batteryState,
    fuelType,
    corrosionSubtype,
    params.currentAmp,
    params.timeSec,
    quantResult,
  ])

  // 2. 动态公式定义（全部方程使用 =，口诀放 note 避免窄屏溢出）
  const formulas = useMemo(() => {
    if (mode === 0) {
      if (classicSubtype === 1) {
        return [
          {
            name: 'Mg-Al-NaOH 原电池总反应',
            latex: '2\\text{Al} + 2\\text{OH}^- + 6\\text{H}_2\\text{O} = 2[\\text{Al(OH)}_4]^- + 3\\text{H}_2\\uparrow',
            note: '负极: Al + 4OH⁻ - 3e⁻ = [Al(OH)₄]⁻ | 正极: 2H₂O + 2e⁻ = H₂↑ + 2OH⁻',
            level: 'core' as const,
          },
          {
            name: '粗铜电解精炼主电极反应',
            latex: '\\text{Cu(粗铜)} \\xrightarrow{\\text{电解}} \\text{Cu(纯铜)}',
            note: '阳极先失电子序: Zn > Fe > Cu (Ag/Au 沉降为阳极泥)；阴极: Cu²⁺ + 2e⁻ = Cu',
            level: 'core' as const,
          },
        ]
      }
      return [
        {
          name: '原电池总反应式',
          latex: '\\text{Zn} + \\text{Cu}^{2+} = \\text{Zn}^{2+} + \\text{Cu}',
          note: '负极: Zn - 2e⁻ = Zn²⁺ | 正极: Cu²⁺ + 2e⁻ = Cu',
          level: 'core' as const,
        },
        {
          name: '电解池总反应式',
          latex: '2\\text{CuSO}_4 + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{电解}} 2\\text{Cu} + 2\\text{H}_2\\text{SO}_4 + \\text{O}_2\\uparrow',
          note: '阳极: 2H₂O - 4e⁻ = O₂↑ + 4H⁺ | 阴极: Cu²⁺ + 2e⁻ = Cu',
          level: 'core' as const,
        },
        {
          name: '盐桥离子定向迁移规律',
          latex: '\\text{K}^+ \\rightarrow \\text{正极室}, \\quad \\text{Cl}^- \\rightarrow \\text{负极室}',
          note: '口诀：负失氧、正得还；阳失氧、阴得还；盐桥平衡两烧杯电荷。',
          level: 'important' as const,
        },
      ]
    }

    if (mode === 1) {
      if (batteryType === 1) {
        return [
          {
            name: '【教材主线】铅蓄电池充放电总反应',
            latex: '\\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 \\xrightleftharpoons[\\text{充电}]{\\text{放电}} 2\\text{PbSO}_4\\downarrow + 2\\text{H}_2\\text{O}',
            note: '放电负极: Pb + SO₄²⁻ - 2e⁻ = PbSO₄↓ | 放电正极: PbO₂ + 4H⁺ + SO₄²⁻ + 2e⁻ = PbSO₄↓ + 2H₂O',
            level: 'core' as const,
          },
          {
            name: '充电阴极 / 阳极反应式',
            latex: '\\text{PbSO}_4 + 2e^- = \\text{Pb} + \\text{SO}_4^{2-}',
            note: '充电阳极: PbSO₄ + 2H₂O - 2e⁻ = PbO₂ + 4H⁺ + SO₄²⁻（放电负极接充电负极作阴极）',
            level: 'important' as const,
          },
        ]
      }
      return [
        {
          name: '【信息题素材】全钒液流电池放电总反应',
          latex: '\\text{V}^{2+} + \\text{VO}_2^+ + 2\\text{H}^+ = \\text{V}^{3+} + \\text{VO}^{2+} + \\text{H}_2\\text{O}',
          note: '负极: V²⁺ - e⁻ = V³⁺ | 正极: VO₂⁺ + 2H⁺ + e⁻ = VO²⁺ + H₂O',
          level: 'core' as const,
        },
        {
          name: '【信息题素材】全钒液流电池充电总反应',
          latex: '\\text{V}^{3+} + \\text{VO}^{2+} + \\text{H}_2\\text{O} \\xrightarrow{\\text{充电}} \\text{V}^{2+} + \\text{VO}_2^+ + 2\\text{H}^+',
          note: '阴极: V³⁺ + e⁻ = V²⁺ | 阳极: VO²⁺ + H₂O - e⁻ = VO₂⁺ + 2H⁺',
          level: 'important' as const,
        },
        {
          name: '二次电池充放电对应规律',
          latex: '\\text{放电负极} \\leftrightarrow \\text{充电阴极}',
          note: '放电正极 ↔ 充电阳极（接电源正极）；放电 H⁺ 往正极，充电 H⁺ 往阴极。',
          level: 'derived' as const,
        },
      ]
    }

    if (mode === 2) {
      if (membraneType === 3) {
        return [
          {
            name: '【信息题素材】四室双极膜 (BPM) 制酸碱总反应',
            latex: '4\\text{NaCl} + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{BPM+AEM+CEM}} 4\\text{HCl} + 4\\text{NaOH} + 2\\text{H}_2\\uparrow + \\text{O}_2\\uparrow',
            note: '左阳极: 4OH⁻ - 4e⁻ = O₂↑ + 2H₂O | 右阴极: 2H₂O + 2e⁻ = H₂↑ + 2OH⁻',
            level: 'core' as const,
          },
          {
            name: '双极膜 (BPM) 催化水分子解离',
            latex: '\\text{H}_2\\text{O} \\xrightarrow{\\text{BPM}} \\text{H}^+ + \\text{OH}^-',
            note: cellDetails.membraneFunction,
            level: 'important' as const,
          },
        ]
      }
      return [
        {
          name: '【教材主线】工业氯碱电解总反应式',
          latex: '2\\text{NaCl} + 2\\text{H}_2\\text{O} \\xrightarrow{\\text{电解}} 2\\text{NaOH} + \\text{H}_2\\uparrow + \\text{Cl}_2\\uparrow',
          note: '阳极: 2Cl⁻ - 2e⁻ = Cl₂↑ | 阴极: 2H₂O + 2e⁻ = H₂↑ + 2OH⁻',
          level: 'core' as const,
        },
        {
          name: membraneType === 2 ? '阴离子膜反例副反应' : '阳离子膜选择性透膜',
          latex:
            membraneType === 2
              ? '\\text{Cl}_2 + 2\\text{OH}^- = \\text{Cl}^- + \\text{ClO}^- + \\text{H}_2\\text{O}'
              : '\\text{Na}^+(\\text{阳极室}) \\xrightarrow{\\text{CEM}} \\text{Na}^+(\\text{阴极室})',
          note: cellDetails.membraneFunction,
          level: 'important' as const,
        },
      ]
    }

    if (mode === 3) {
      return [
        {
          name: '【教材主线】串联电路电子守恒比例链',
          latex: 'n(e^-) = 2n(\\text{Cu}) + 2n(\\text{H}_2,\\text{A阴}) = 4n(\\text{O}_2) = 2n(\\text{Cl}_2)',
          note: 'A 池 Cu²⁺ 耗尽前阴极析 Cu，耗尽后转为电解水析 H₂；B 池阳极 Cl₂、阴极 H₂ 等量生成。',
          level: 'core' as const,
        },
        {
          name: '产物质量与标况体积关系（Cu²⁺ 未耗尽前）',
          latex: 'm(\\text{Cu}) = \\frac{n(e^-)}{2} \\times 63.55\\text{ g}\\cdot\\text{mol}^{-1}',
          note: '标况气体体积 V = n(气体) × 22.4 L·mol⁻¹（如 V(O₂) = n(e⁻)/4 × 22.4 L·mol⁻¹）。',
          level: 'important' as const,
        },
        {
          name: '【信息题素材】电量与电流时间换算',
          latex: 'n(e^-) = \\frac{I \\cdot t}{F}',
          note: '高考仅在题干给出 F = 96485 C·mol⁻¹ 或电量 Q 时使用本式换算 n(e⁻)。',
          level: 'supplementary' as const,
        },
      ]
    }

    if (mode === 4) {
      return [
        {
          name: '燃料电池负极反应式',
          latex: cellDetails.leftElectrode.reactionFormula,
          note: '负极通入燃料气失电子氧化，按介质电荷守恒配平（酸性补 H⁺，碱性补 OH⁻）。',
          level: 'core' as const,
        },
        {
          name: '氧气正极反应式',
          latex: cellDetails.rightElectrode.reactionFormula,
          note: cellDetails.membraneFunction,
          level: 'core' as const,
        },
        {
          name: '电池总反应式',
          latex: cellDetails.overallReaction,
          note: fuelMedium >= 2 ? '【信息题素材】熔融碳酸盐需用 CO₂ 结合 O²⁻ 得 CO₃²⁻。' : '【教材主线】总反应相当于燃料在对应介质中燃烧。',
          level: 'important' as const,
        },
      ]
    }

    // mode === 5
    if (corrosionSubtype === 1) {
      return [
        {
          name: '【教材主线】牺牲阳极法（原电池原理）',
          latex: '2\\text{Zn} + \\text{O}_2 + 2\\text{H}_2\\text{O} = 2\\text{Zn(OH)}_2\\downarrow',
          note: '负极 Zn - 2e⁻ = Zn²⁺（损耗）；正极 Fe 表面 O₂ + 2H₂O + 4e⁻ = 4OH⁻（受保护）。',
          level: 'core' as const,
        },
        {
          name: '【教材主线】外加电流法（电解池原理）',
          latex: '\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- = 4\\text{OH}^-',
          note: '钢铁接直流电源负极作阴极受保护；辅助阳极接电源正极发生氧化反应。',
          level: 'important' as const,
        },
      ]
    }
    return [
      {
        name: '【教材主线】析氢腐蚀总反应（酸性水膜）',
        latex: '\\text{Fe} + 2\\text{H}^+ = \\text{Fe}^{2+} + \\text{H}_2\\uparrow',
        note: '负极: Fe - 2e⁻ = Fe²⁺ | 正极: 2H⁺ + 2e⁻ = H₂↑',
        level: 'core' as const,
      },
      {
        name: '【教材主线】吸氧腐蚀与铁锈生成（更普遍）',
        latex: '2\\text{Fe} + \\text{O}_2 + 2\\text{H}_2\\text{O} = 2\\text{Fe(OH)}_2\\downarrow',
        note: '继发反应: 4Fe(OH)₂ + O₂ + 2H₂O = 4Fe(OH)₃，脱水后生成 Fe₂O₃·xH₂O。',
        level: 'core' as const,
      },
    ]
  }, [mode, membraneType, classicSubtype, batteryType, fuelMedium, corrosionSubtype, cellDetails])

  // 3. 动态高考要点
  const gaokaoPoints = useMemo(() => {
    if (mode === 0) {
      return [
        { text: '装置性质判定：无外接电源且能自发氧化还原为原电池；有外接直流电源为电解池。', importance: 'gaokao' as const },
        { text: '盐桥三大作用：形成闭合回路、平衡两烧杯电荷（维持电中性）、避免两极溶液直接接触发生副反应。', importance: 'core' as const },
        { text: '介质反转与活性阳极：Mg-Al-NaOH 中 Al 作负极；粗铜精炼时粗铜作阳极（Zn/Fe 先溶，Ag/Au 成阳极泥）。', importance: 'hard' as const },
      ]
    }
    if (mode === 1) {
      return [
        { text: '二次电池转化逻辑：放电=原电池（化学能→电能），充电=电解池（电能→化学能）。', importance: 'gaokao' as const },
        { text: '充放电对应铁律：放电负极 ↔ 充电阴极（接电源负极）；放电正极 ↔ 充电阳极（接电源正极）。', importance: 'core' as const },
        { text: '铅蓄电池两极均生成难溶 PbSO₄ 导致极板均增重；全钒液流电池【信息题素材】通过 H⁺ 穿质子膜维持电中性。', importance: 'hard' as const },
      ]
    }
    if (mode === 2) {
      return [
        { text: '阳离子交换膜仅允许 Na⁺/H⁺ 等阳离子通过，阻隔 Cl₂ 与 OH⁻ 接触避免歧化生成 NaClO。', importance: 'gaokao' as const },
        { text: '【信息题素材】四室双极膜 (BPM) 靠 AEM 挡 Na⁺ 引 Cl⁻ 入酸室、CEM 挡 OH⁻ 反迁并引 Na⁺ 入碱室，兼得高纯 HCl 与 NaOH。', importance: 'hard' as const },
      ]
    }
    if (mode === 3) {
      return [
        { text: '串联电路电子守恒：同一串联回路各电极上转移电子总物质的量 n(e⁻) 严格相等。', importance: 'gaokao' as const },
        { text: '“出什么加什么”复原原则：电解 CuSO₄ 未耗尽时加 CuO 或 CuCO₃ 复原；已电解水时须加 Cu(OH)₂ 或 Cu₂(OH)₂CO₃。', importance: 'hard' as const },
      ]
    }
    if (mode === 4) {
      return [
        { text: '电极判定铁律：燃料通入负极失电子氧化，O₂ 通入正极得电子还原。', importance: 'gaokao' as const },
        { text: '氧元素归宿口诀：酸性 H⁺ 配水、碱性 H₂O 配 OH⁻、熔融 CO₃²⁻ 配 CO₂、固体 O²⁻ 直接成 O²⁻。', importance: 'hard' as const },
      ]
    }
    return [
      { text: '金属腐蚀速率排序：电解池阳极 > 原电池负极 > 化学腐蚀 > 原电池正极（牺牲阳极） > 电解池阴极（外加电流）。', importance: 'gaokao' as const },
      { text: '防护方法判定：无需电源接更活泼金属为牺牲阳极法（原电池）；接直流电源负极为外加电流法（电解池）。', importance: 'core' as const },
    ]
  }, [mode])

  // 4. 动态易错警示
  const warnings = useMemo(() => {
    if (mode === 0) {
      return [
        { text: '电子绝不进入电解质溶液或盐桥！外电路靠电子移动导电，内电路靠阴阳离子定向移动导电。', level: 'danger' as const },
        { text: '不可直接用金属活动性顺序替代介质实际反应，如 Mg-Al-NaOH、Fe-Cu-浓HNO₃ 均发生极性反转。', level: 'warning' as const },
      ]
    }
    if (mode === 1) {
      return [
        { text: '充电接线切勿接反：充电阳极必须接电源正极，充电阴极必须接电源负极！', level: 'danger' as const },
        { text: '充放电微粒流向反转：放电时阳离子移向正极，充电时阳离子移向阴极。', level: 'warning' as const },
      ]
    }
    if (mode === 2) {
      return [
        { text: '氯碱工业阳极必须用惰性电极（石墨/钛网），若用 Fe/Cu 作阳极则金属本身优先失电子溶解。', level: 'danger' as const },
        { text: '若采用阴离子交换膜，阴极生成的 OH⁻ 会迁入阳极室与 Cl₂ 反应生成 NaClO 导致减产。', level: 'warning' as const },
      ]
    }
    if (mode === 3) {
      return [
        { text: 'V = n × 22.4 L·mol⁻¹ 仅适用于标准状况（0℃, 101 kPa）下的气体，非标况不可直接套用！', level: 'danger' as const },
        { text: 'CuSO₄ 溶液因 Cu²⁺ 水解初始即显酸性（pH < 7），定量计算 pH 时需注意题干是否忽略水解。', level: 'warning' as const },
      ]
    }
    if (mode === 4) {
      return [
        { text: '酸性燃料电池正极不可写 OH⁻，碱性燃料电池负极不可写 H⁺，必须严格遵守介质电荷守恒。', level: 'danger' as const },
        { text: '熔融碳酸盐与固体氧化物电解质均为【信息题素材】，解题时须按题给载流子配平。', level: 'warning' as const },
      ]
    }
    return [
      { text: '钢铁在空气中主要发生吸氧腐蚀而非析氢腐蚀，生锈最终产物为 Fe₂O₃·xH₂O。', level: 'danger' as const },
      { text: '外加电流阴极保护法中，被保护钢铁必须接直流电源负极作阴极，接正极会加速腐蚀！', level: 'warning' as const },
    ]
  }, [mode])

  return (
    <div className="w-full p-2">
      <ChemistryPanel
        scrollable={false}
        title={cellDetails.title}
        quantities={quantities}
        formulas={formulas}
        gaokaoPoints={gaokaoPoints}
        warnings={warnings}
        mnemonic="负失氧、正得还；阳失氧、阴得还；阳离子往正极/阴极，阴离子往负极/阳极。"
      />
    </div>
  )
}
