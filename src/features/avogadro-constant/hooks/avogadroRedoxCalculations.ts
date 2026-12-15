import type { AvogadroParams, AvogadroResult, RedoxTrapItem } from '../types'

const REDOX_MOLAR_MASS: Record<RedoxTrapItem, number> = {
  'Cl2-NaOH': 71,
  'Na2O2-H2O': 78,
  'NO2-H2O': 46,
  'NO2-N2O4-reversible': 46,
  'SO2-O2-reversible': 64,
  'Cu-S': 64,
  'Fe-HNO3': 56,
  'Cl2-H2O': 71,
  'MnO2-concHCl': 36.5, // 按 HCl 投料计
  'Fe-passivation': 56,
  'CH4-Cl2-sub': 16,
  'electrolysis-Cu': 64,
}

/**
 * 4. 氧化还原电子转移数 (nₑ)、可逆反应、钝化与浓酸变稀陷阱计算逻辑
 */
export function calculateRedoxElectronTrap(
  item: RedoxTrapItem,
  val: number,
  unit: 'mol' | 'L' | 'g',
  cond: 'standard' | 'ambient' = 'standard',
  vm = 22.4,
): AvogadroResult {
  const isStd = cond === 'standard'
  const envLabel = isStd ? '标况 (0℃, 101 kPa)' : '常温 (25℃, 101 kPa)'
  const molarMass = REDOX_MOLAR_MASS[item]
  const moles = unit === 'L' ? val / vm : unit === 'mol' ? val : val / molarMass

  switch (item) {
    case 'Cu-S': {
      const molesCu = unit === 'g' ? val / 64 : val
      const effectiveUnit = unit === 'L' ? 'mol' : unit
      const ne = molesCu * 1
      return {
        title: 'Cu + S 反应生成 Cu₂S 变价电子数陷阱',
        subtitle: '1 mol Cu 与足量单质 S 反应生成 Cu₂S，转移 1 mol 电子 (非 2 mol！)',
        isStateGas: false,
        physicalState: '固态',
        vmValue: vm,
        particleStats: [
          {
            label: '转移电子数 nₑ',
            theoreticalMoles: molesCu * 2,
            actualMoles: ne,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错把 Cu 氧化产物当成 Cu²⁺！S 氧化性较弱，仅能将 Cu 氧化为 +1 价 (Cu₂S)，1 mol Cu 转移 1 mol 电子！',
          },
        ],
        trapType: '弱氧化剂变价电子数陷阱',
        trapBadge: 'Cu + S 转移 1e⁻',
        trapLevel: 'high',
        keyPointAnalysis: [
          '单质 S 属于弱氧化剂，与变价金属反应只能生成低价态化合物：',
          '2Cu + S =Δ= Cu₂S（Cu 为 +1 价，1 mol Cu 转移 1 $N_{\\text{A}}$ 电子）；',
          'Fe + S =Δ= FeS（Fe 为 +2 价，1 mol Fe 转移 2 $N_{\\text{A}}$ 电子）。对比：2Fe + 3Cl₂ =Δ= 2FeCl₃（1 mol Fe 转移 3 $N_{\\text{A}}$ 电子）；1 mol Na 与 O₂ 反应无论生成 Na₂O 还是 Na₂O₂ 均转移 1 $N_{\\text{A}}$ 电子。',
        ],
        substanceWarnings: [
          {
            text: '【弱氧化剂变价】单质 S 氧化性弱，与 Cu 反应仅生成 Cu₂S（Cu 为 +1 价），1 mol Cu 反应转移 1 $N_{\\text{A}}$ 电子（非 2 $N_{\\text{A}}$！）。',
            level: 'danger',
          },
        ],
        formulaLatex: '2\\overset{0}{\\text{Cu}} + \\text{S} \\xlongequal{\\Delta} \\overset{+1}{\\text{Cu}}_2\\text{S} \\implies 1 \\text{ mol Cu } \\text{转移 1 mol } e^-',
        correctAnswerSummary: `${val} ${effectiveUnit} Cu (${molesCu.toFixed(2)} mol) 与足量 S 反应转移 ${ne.toFixed(2)} $N_{\\text{A}}$ 电子 (生成 Cu₂S)`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '加热反应环境', pass: true, finding: '加热反应' },
          { stepName: '二审状态', checkTarget: '固体反应', pass: true, finding: '固态产物 Cu₂S' },
          { stepName: '三审结构', checkTarget: '产物价态', pass: false, finding: '产物为 Cu₂S (+1 价 Cu)，非 CuS (+2价)！' },
          { stepName: '四审过程', checkTarget: '弱氧化剂氧化', pass: true, finding: 'S 只能氧化出 +1 价 Cu' },
          { stepName: '五审电子', checkTarget: '电子转移数', pass: true, finding: 'nₑ = n(Cu) × 1' },
        ],
      }
    }

    case 'NO2-N2O4-reversible': {
      // 定质量 (46 g) 或定投料 (1 mol) NO2 存在二聚平衡 2NO2 ⇌ N2O4
      // 严禁按 L 体积套用 22.4 L/mol，unit === 'L' 时兜底按 mol 计
      const effectiveUnit = unit === 'L' ? 'mol' : unit
      const maxMoles = effectiveUnit === 'g' ? val / 46 : val
      return {
        title: '2NO₂ ⇌ N₂O₄ (二聚可逆平衡) 气体分子数陷阱',
        subtitle: `定质量/投料 ${maxMoles.toFixed(2)} mol NO₂ 存在二聚平衡 2NO₂ ⇌ N₂O₄，分子总数小于 ${maxMoles.toFixed(2)} $N_{\\text{A}}$`,
        isStateGas: true,
        physicalState: '混合气态',
        vmValue: vm,
        particleStats: [
          {
            label: '气体分子总数',
            theoreticalMoles: maxMoles,
            actualMoles: maxMoles * 0.7,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: `NO₂ 与 N₂O₄ 存在二聚平衡 2NO₂ ⇌ N₂O₄！2 个 NO₂ 分子合为 1 个 N₂O₄，使分子总数小于 ${maxMoles.toFixed(2)} $N_{\\text{A}}$（按常见二聚平衡程度作数量级示意）！`,
          },
          {
            label: 'N 原子总数',
            theoreticalMoles: maxMoles,
            actualMoles: maxMoles,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
            trapExplanation: `根据原子守恒，N 原子总数恒为 ${maxMoles.toFixed(2)} $N_{\\text{A}}$ 保持不变！`,
          },
        ],
        trapType: '气体二聚平衡分子数陷阱',
        trapBadge: 'NO₂ 二聚分子数 < n',
        trapLevel: 'high',
        keyPointAnalysis: [
          '密闭容器中 NO₂ 发生二聚平衡：2NO₂ ⇌ N₂O₄，故 46 g (或 1 mol) NO₂ 体系中分子总数小于 1 $N_{\\text{A}}$。',
          '迁移：2NO + O₂ = 2NO₂ 虽能完全反应，但生成的 NO₂ 会继续二聚为 N₂O₄，故 2 mol NO 与 1 mol O₂ 充分混合后分子总数仍小于 2 $N_{\\text{A}}$！',
          '根据原子守恒：46 g NO₂/N₂O₄ 混合气中 N 原子恒为 1 $N_{\\text{A}}$，总原子数恒为 3 $N_{\\text{A}}$（最简式守恒）。',
          '特别注意：N₂O₄ 沸点 21.15℃，标况 (0℃) 下已液化，故标况 22.4 L NO₂ 不是气体摩尔体积标准情境！',
        ],
        substanceWarnings: [
          {
            text: '【气体二聚平衡】2NO₂ ⇌ N₂O₄ 使分子总数减少，46 g NO₂ 体系分子总数 < 1 $N_{\\text{A}}$；但 N 原子恒为 1 $N_{\\text{A}}$。',
            level: 'danger',
          },
          {
            text: 'N₂O₄ 沸点 21.15℃，标况 (0℃) 下会部分液化，不可按标况 22.4 L/mol 直接换算！',
            level: 'warning',
          },
        ],
        formulaLatex: '2\\text{NO}_2 \\rightleftharpoons \\text{N}_2\\text{O}_4 \\implies N(\\text{分子总数}) < n \\cdot N_{\\text{A}} \\quad | \\quad N(\\text{N原子}) = n \\cdot N_{\\text{A}}',
        correctAnswerSummary: `${val} ${effectiveUnit} NO₂ (${maxMoles.toFixed(2)} mol) 存在二聚平衡，气体分子总数小于 ${maxMoles.toFixed(2)} $N_{\\text{A}}$，N 原子数恒为 ${maxMoles.toFixed(2)} $N_{\\text{A}}$`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '定质量/密闭容器', pass: true, finding: `${val} ${effectiveUnit} 密闭体系` },
          { stepName: '二审状态', checkTarget: 'N₂O₄ 沸点 21.15℃', pass: false, finding: '0℃ 标况会液化，宜按质量/mol 考查' },
          { stepName: '三审结构', checkTarget: '二聚分子', pass: false, finding: '存在 2NO₂ ⇌ N₂O₄ 反应！' },
          { stepName: '四审过程', checkTarget: '平衡移动', pass: false, finding: '2 分子变 1 分子 ➔ 分子总数减少！' },
          { stepName: '五审守恒', checkTarget: '原子守恒', pass: true, finding: 'N 元素原子守恒成立！' },
        ],
      }
    }

    case 'Cl2-NaOH': {
      const transferredNe = moles * 1
      return {
        title: 'Cl₂ 通入冷 NaOH 溶液 (歧化反应) 电子转移陷阱',
        subtitle: '1 mol Cl₂ 发生歧化反应生成 NaCl 和 NaClO，转移 1 mol 电子 (非 2 mol！)',
        isStateGas: true,
        physicalState: '气态',
        vmValue: vm,
        particleStats: [
          {
            label: '转移电子数 nₑ',
            theoreticalMoles: moles * 2,
            actualMoles: transferredNe,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '错误认为 Cl₂ 含有 2 个 Cl，各自变价 1 就转移 2 e⁻！实际 1 个 Cl 升高到 +1，另 1 个降低到 -1，仅转移 1 e⁻。',
          },
        ],
        trapType: '歧化反应电子转移陷阱',
        trapBadge: '歧化转移 1e⁻',
        trapLevel: 'high',
        keyPointAnalysis: [
          'Cl₂ + 2NaOH = NaCl + NaClO + H₂O 为歧化反应：Cl(0) ➔ Cl(-1) + Cl(+1)。',
          '1 mol Cl₂ 完全反应时，转移的电子数为 1 $N_{\\text{A}}$（并非 2 $N_{\\text{A}}$！）。',
        ],
        substanceWarnings: [
          {
            text: '【歧化反应陷阱】Cl₂ + 2NaOH = NaCl + NaClO + H₂O 为歧化反应，1 mol Cl₂ 完全反应仅转移 1 $N_{\\text{A}}$ 电子（非 2 $N_{\\text{A}}$！）。',
            level: 'danger',
          },
        ],
        formulaLatex: '\\overset{0}{\\text{Cl}}_2 + 2\\text{NaOH} = \\text{Na}\\overset{-1}{\\text{Cl}} + \\text{Na}\\overset{+1}{\\text{Cl}}\\text{O} + \\text{H}_2\\text{O} \\implies 1 \\text{ mol Cl}_2 \\text{ 转移 1 mol } e^-',
        correctAnswerSummary: `${isStd ? '标况' : '常温'} ${val} ${unit} Cl₂ (${moles.toFixed(2)} mol) 与 NaOH 歧化反应转移 ${transferredNe.toFixed(2)} $N_{\\text{A}}$ 电子`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '温度压强', pass: true, finding: envLabel },
          { stepName: '二审状态', checkTarget: 'Cl₂ 状态', pass: true, finding: '气体' },
          { stepName: '三审结构', checkTarget: 'Cl₂ 分子', pass: true, finding: '双原子分子' },
          { stepName: '四审过程', checkTarget: '歧化反应', pass: false, finding: '1 个 Cl 升高，1 个 Cl 降低 ➔ 转移 1 个电子！' },
          { stepName: '五审电子', checkTarget: '电子转移数', pass: true, finding: 'nₑ = n(Cl₂) × 1' },
        ],
      }
    }

    case 'Cl2-H2O': {
      // Cl2 + H2O <=> HCl + HClO 为可逆反应！1 mol Cl2 溶于水转移电子数 << 1 NA
      const maxNe = moles * 1
      return {
        title: 'Cl₂ 溶于水（可逆歧化）电子转移与微粒陷阱',
        subtitle: 'Cl₂ + H₂O ⇌ HCl + HClO 为可逆反应，1 mol Cl₂ 溶于水转移电子数远小于 1 $N_{\\text{A}}$',
        isStateGas: true,
        physicalState: '气态',
        vmValue: vm,
        particleStats: [
          {
            label: '实际转移电子数 nₑ',
            theoreticalMoles: maxNe,
            actualMoles: maxNe * 0.3,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: `与 Cl₂ + 2NaOH 完全反应不同，Cl₂ 溶于水发生可逆歧化反应 Cl₂ + H₂O ⇌ HCl + HClO，仅有少部分 Cl₂ 参与反应，转移电子数远小于 ${maxNe.toFixed(2)} $N_{\\text{A}}$（作数量级示意）！`,
          },
          {
            label: '氯元素守恒 (Cl₂/Cl⁻/HClO)',
            theoreticalMoles: moles * 2,
            actualMoles: moles * 2,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
          },
        ],
        trapType: '可逆歧化电子转移陷阱',
        trapBadge: 'Cl₂ 溶于水 < 1e⁻',
        trapLevel: 'high',
        keyPointAnalysis: [
          'Cl₂ 通入水中发生可逆反应：Cl₂ + H₂O ⇌ HCl + HClO，绝大部分仍以 Cl₂ 分子形式存在。',
          '因此 1 mol Cl₂ 溶于水转移电子数远小于 1 $N_{\\text{A}}$；而通入足量 NaOH 溶液可反应完全，转移 1 $N_{\\text{A}}$ 电子。',
        ],
        substanceWarnings: [
          {
            text: '【与 NaOH 对比必考】Cl₂ + H₂O ⇌ HCl + HClO 为可逆反应，1 mol Cl₂ 溶于水转移电子数远小于 1 $N_{\\text{A}}$！',
            level: 'danger',
          },
        ],
        formulaLatex: '\\text{Cl}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{HCl} + \\text{HClO} \\implies n_e < n(\\text{Cl}_2) \\cdot N_{\\text{A}}',
        correctAnswerSummary: `${val} ${unit} Cl₂ (${moles.toFixed(2)} mol) 溶于水发生可逆反应，转移电子数远小于 ${maxNe.toFixed(2)} $N_{\\text{A}}$`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '氯水可逆体系', pass: true, finding: envLabel },
          { stepName: '二审状态', checkTarget: '气体溶解', pass: true, finding: '溶解后可逆歧化' },
          { stepName: '三审结构', checkTarget: '双原子 Cl₂', pass: true, finding: '部分 Cl₂ 仍保持分子态' },
          { stepName: '四审过程', checkTarget: '可逆反应 ⇌', pass: false, finding: '可逆歧化不能进行到底！' },
          { stepName: '五审电子', checkTarget: '转移电子', pass: false, finding: 'nₑ < n(Cl₂)' },
        ],
      }
    }

    case 'NO2-H2O': {
      const molesNO2 = moles
      const ne = molesNO2 * (2 / 3)
      return {
        title: 'NO₂ + H₂O 歧化反应电子转移陷阱',
        subtitle: '3 mol NO₂ 与水反应生成 2 mol HNO₃ 和 1 mol NO，转移 2 mol 电子 (1 mol NO₂ 转移 2/3 mol 电子)',
        isStateGas: true,
        physicalState: '气态',
        vmValue: vm,
        particleStats: [
          {
            label: '转移电子数 nₑ',
            theoreticalMoles: molesNO2 * 1,
            actualMoles: ne,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '3 mol NO₂ 反应中 2 个 N 升到 +5，1 个 N 降到 +2 ➔ 3 mol NO₂ 转移 2 mol 电子 (即 1 mol 转移 2/3 e⁻)！',
          },
          {
            label: '生成 NO 分子数',
            theoreticalMoles: molesNO2,
            actualMoles: molesNO2 / 3,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '3 mol NO₂ 生成 1 mol NO 气体！',
          },
        ],
        trapType: '非对称歧化反应电子转移陷阱',
        trapBadge: '3NO₂ 转移 2e⁻',
        trapLevel: 'high',
        keyPointAnalysis: [
          '3NO₂ + H₂O = 2HNO₃ + NO 为歧化反应。',
          '3 个 +4 价 N 原子中：2 个升高到 +5 价 (HNO₃)，1 个降低到 +2 价 (NO)。',
          '总计消耗 3 mol NO₂ 转移 2 mol 电子，因此 1 mol NO₂ 反应转移 2/3 $N_{\\text{A}}$ 电子。',
        ],
        substanceWarnings: [
          {
            text: '【非对称歧化陷阱】3NO₂ + H₂O = 2HNO₃ + NO 中 3 mol NO₂ 仅转移 2 mol 电子，故 1 mol NO₂ 转移 2/3 $N_{\\text{A}}$ 电子！',
            level: 'danger',
          },
        ],
        formulaLatex: '3\\overset{+4}{\\text{N}}\\text{O}_2 + \\text{H}_2\\text{O} = 2\\text{H}\\overset{+5}{\\text{N}}\\text{O}_3 + \\overset{+2}{\\text{N}}\\text{O} \\implies 1 \\text{ mol NO}_2 \\text{ 转移 } \\frac{2}{3} \\text{ mol } e^-',
        correctAnswerSummary: `${val} ${unit} NO₂ (${molesNO2.toFixed(2)} mol) 与水完全反应转移 ${ne.toFixed(2)} $N_{\\text{A}}$ 电子`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '气体/水反应', pass: true, finding: envLabel },
          { stepName: '二审状态', checkTarget: 'NO₂ 气体', pass: true, finding: '红棕色气体' },
          { stepName: '三审结构', checkTarget: 'N 化合价', pass: true, finding: '+4 价氮' },
          { stepName: '四审过程', checkTarget: '歧化化学计量', pass: false, finding: '3 分子 NO₂ 转移 2 个电子！' },
          { stepName: '五审电子', checkTarget: '电子计算', pass: true, finding: 'nₑ = (2/3) × n(NO₂)' },
        ],
      }
    }

    case 'SO2-O2-reversible': {
      const molesSO2 = moles
      const theoreticalNe = molesSO2 * 2
      return {
        title: '2SO₂ + O₂ ⇌ 2SO₃ 可逆反应电子转移与限度陷阱',
        subtitle: '可逆反应无法彻底进行，生成 SO₃ < n(SO₂) $N_{\\text{A}}$，转移电子数 < 2·n(SO₂) $N_{\\text{A}}$',
        isStateGas: true,
        physicalState: '气态',
        vmValue: vm,
        particleStats: [
          {
            label: '实际转移电子数 nₑ',
            theoreticalMoles: theoreticalNe,
            actualMoles: theoreticalNe * 0.85,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: '可逆反应不能进行彻底！实际转化率小于 100%，转移电子数小于理论上限（按转化限度作数量级示意）！',
          },
          {
            label: 'SO₃ 生成分子数',
            theoreticalMoles: molesSO2,
            actualMoles: molesSO2 * 0.85,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: '可逆反应有反应限度，生成 SO₃ 分子数小于理论完全转化量（按转化限度作数量级示意）！',
          },
        ],
        trapType: '可逆反应限度电子与微粒数陷阱',
        trapBadge: '可逆反应不可到底',
        trapLevel: 'high',
        keyPointAnalysis: [
          '2SO₂ + O₂ ⇌ 2SO₃ (催化剂、加热) 为工业制硫酸接触氧化反应，属于典型可逆反应。',
          '无论反应时间多长，反应物都不能 100% 转化为产物，故转移电子数小于理论上限。',
          '同类可逆反应陷阱：N₂ + 3H₂ ⇌ 2NH₃（生成 NH₃ < 2n(N₂)、转移电子 < 6n(N₂)）、H₂ + I₂ ⇌ 2HI、乙酸与乙醇的酯化反应均不能进行到底。',
        ],
        substanceWarnings: [
          {
            text: '【可逆反应限度】2SO₂ + O₂ ⇌ 2SO₃ 无法进行到底，生成 SO₃ 分子数与转移电子数均小于理论计算上限！',
            level: 'danger',
          },
        ],
        formulaLatex: '2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3 \\implies n_e < 2 \\cdot n(\\text{SO}_2) \\text{ mol}',
        correctAnswerSummary: `${val} ${unit} SO₂ (${molesSO2.toFixed(2)} mol) 发生可逆反应，生成 SO₃ 分子数 < ${molesSO2.toFixed(2)} $N_{\\text{A}}$，转移电子数 < ${theoreticalNe.toFixed(2)} $N_{\\text{A}}$`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '密闭容器催化反应', pass: true, finding: '密闭容器' },
          { stepName: '二审状态', checkTarget: '气体混合物', pass: true, finding: '反应体系' },
          { stepName: '三审结构', checkTarget: 'SO₂ 分子', pass: true, finding: '极性分子' },
          { stepName: '四审过程', checkTarget: '可逆反应符号 ⇌', pass: false, finding: '可逆反应不可进行到底！' },
          { stepName: '五审电子', checkTarget: '转化率限度', pass: false, finding: '转移电子数必然小于理论极值' },
        ],
      }
    }

    case 'Fe-HNO3': {
      const effectiveUnit = unit === 'L' ? 'mol' : unit
      const molesFe = effectiveUnit === 'g' ? val / 56 : val
      const ne = molesFe * 3
      return {
        title: 'Fe 与稀硝酸氧化还原电子转移陷阱',
        subtitle: 'Fe 与足量稀硝酸充分反应生成 Fe(NO₃)₃ 和 NO，1 mol Fe 转移 3 mol 电子',
        isStateGas: false,
        physicalState: '固态',
        vmValue: vm,
        particleStats: [
          {
            label: '转移电子数 nₑ (足量硝酸)',
            theoreticalMoles: molesFe * 2,
            actualMoles: ne,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '稀硝酸具有强氧化性，足量时将 Fe 氧化为 +3 价 Fe³⁺ (转移 3 $N_{\\text{A}}$ 电子)，非 +2 价！',
          },
          { label: '生成 NO 气体分子数', theoreticalMoles: molesFe, actualMoles: molesFe * 1, unit: '$N_{\\text{A}}$', isTrap: false },
        ],
        trapType: '强氧化性酸变价电子数陷阱',
        trapBadge: 'Fe + 足量 HNO₃ 转移 3e⁻',
        trapLevel: 'high',
        keyPointAnalysis: [
          '稀硝酸具有强氧化性：Fe + 4HNO₃(稀) = Fe(NO₃)₃ + NO↑ + 2H₂O。',
          '当硝酸足量时，Fe 被完全氧化为 +3 价，1 mol Fe 转移 3 $N_{\\text{A}}$ 电子；若 Fe 过量则生成 Fe²⁺，1 mol Fe 转移 2 $N_{\\text{A}}$ 电子。',
        ],
        substanceWarnings: [
          {
            text: '【变价金属完全氧化】足量稀硝酸具有强氧化性，将 Fe 完全氧化为 +3 价 Fe³⁺，1 mol Fe 转移 3 $N_{\\text{A}}$ 电子。',
            level: 'warning',
          },
        ],
        formulaLatex: '\\overset{0}{\\text{Fe}} + 4\\text{H}\\overset{+5}{\\text{N}}\\text{O}_3(\\text{稀}) = \\overset{+3}{\\text{Fe}}(\\text{NO}_3)_3 + \\overset{+2}{\\text{N}}\\text{O}\\uparrow + 2\\text{H}_2\\text{O} \\implies 1 \\text{ mol Fe } \\text{转移 3 mol } e^-',
        correctAnswerSummary: `${val} ${effectiveUnit} Fe (${molesFe.toFixed(2)} mol) 与足量稀硝酸反应转移 ${ne.toFixed(2)} $N_{\\text{A}}$ 电子 (生成 Fe³⁺)`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '足量稀硝酸', pass: true, finding: '稀硝酸强氧化剂' },
          { stepName: '二审状态', checkTarget: '固液反应', pass: true, finding: '固体溶解' },
          { stepName: '三审结构', checkTarget: 'Fe 原料', pass: true, finding: '金属晶体' },
          { stepName: '四审过程', checkTarget: '完全氧化产物', pass: false, finding: '硝酸足量生成 Fe³⁺ 转移 3 个电子！' },
          { stepName: '五审电子', checkTarget: '电子转移数', pass: true, finding: 'nₑ = n(Fe) × 3' },
        ],
      }
    }

    case 'MnO2-concHCl': {
      // MnO2 + 4HCl(浓) =Δ= MnCl2 + Cl2↑ + 2H2O：浓盐酸变稀后反应停止！
      // 以 HCl 的物质的量计：理论上 4 mol HCl 生成 1 mol Cl2、转移 2 mol 电子，实际小于理论值！
      const effectiveUnit = unit === 'L' ? 'mol' : unit
      const molesHCl = effectiveUnit === 'g' ? val / 36.5 : val
      const maxCl2 = molesHCl / 4
      const maxNe = molesHCl / 2
      return {
        title: 'MnO₂ + 浓盐酸（变稀停止）电子转移陷阱',
        subtitle: 'MnO₂ 只与浓盐酸反应，随反应进行浓盐酸变稀，反应停止，实际转移电子小于理论值',
        isStateGas: false,
        physicalState: '溶液',
        vmValue: vm,
        particleStats: [
          {
            label: '实际转移电子数 nₑ',
            theoreticalMoles: maxNe,
            actualMoles: maxNe * 0.65,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: `4 mol HCl 与足量 MnO₂ 共热理论上生成 1 mol Cl₂ 并转移 2 $N_{\\text{A}}$ 电子，但浓盐酸变稀后反应即停止，实际转移电子数 < ${maxNe.toFixed(2)} $N_{\\text{A}}$（作数量级示意）！`,
          },
          {
            label: '实际生成 Cl₂ 分子数',
            theoreticalMoles: maxCl2,
            actualMoles: maxCl2 * 0.65,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: `生成 Cl₂ 分子数 < ${maxCl2.toFixed(2)} $N_{\\text{A}}$（同理适用于 Cu + 浓硫酸变稀停止）。`,
          },
        ],
        trapType: '浓酸变稀反应停止陷阱',
        trapBadge: '浓酸变稀即停止',
        trapLevel: 'high',
        keyPointAnalysis: [
          'MnO₂ + 4HCl(浓) =Δ= MnCl₂ + Cl₂↑ + 2H₂O：随着反应进行，HCl 浓度下降至稀盐酸时反应停止。',
          '含 4 mol HCl 的浓盐酸与足量 MnO₂ 加热，生成 Cl₂ 分子数 < 1 $N_{\\text{A}}$，转移电子数 < 2 $N_{\\text{A}}$。',
          '同类考法：含 2 mol H₂SO₄ 的浓硫酸与足量 Cu 加热，生成 SO₂ < 1 $N_{\\text{A}}$。',
        ],
        substanceWarnings: [
          {
            text: '【浓酸变稀陷阱】MnO₂ 与稀盐酸不反应、Cu 与稀硫酸不反应，故浓酸用量永远无法 100% 耗尽！',
            level: 'danger',
          },
        ],
        formulaLatex: '\\text{MnO}_2 + 4\\text{HCl(浓)} \\xlongequal{\\Delta} \\text{MnCl}_2 + \\text{Cl}_2\\uparrow + 2\\text{H}_2\\text{O} \\quad (\\text{变稀停止} \\implies n_e < \\frac{1}{2}n(\\text{HCl}))',
        correctAnswerSummary: `${molesHCl.toFixed(2)} mol HCl(浓) 与足量 MnO₂ 共热，因浓酸变稀停止，生成 Cl₂ < ${maxCl2.toFixed(2)} $N_{\\text{A}}$，转移电子 < ${maxNe.toFixed(2)} $N_{\\text{A}}$`,
        teachingPrompt: {
          condition: `含 ${molesHCl.toFixed(2)} mol HCl 的浓盐酸与足量 MnO₂ 共热。`,
          question: '即使 MnO₂ 过量且加热充分，为什么 4 mol HCl 也无法制得 1 mol Cl₂？',
          observation: '观察左侧反应中浓酸浓度下降至阈值后气泡停止逸出的过程。',
        },
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '加热与浓酸', pass: true, finding: '加热条件，需浓盐酸' },
          { stepName: '二审状态', checkTarget: '浓酸浓度动态变化', pass: false, finding: '反应消耗 H⁺ 并生成水使酸变稀！' },
          { stepName: '三审结构', checkTarget: 'Cl⁻ 作用', pass: true, finding: '一半作还原剂，一半显酸性' },
          { stepName: '四审过程', checkTarget: '反应停止阈值', pass: false, finding: '变稀后反应停止，HCl 剩余！' },
          { stepName: '五审电子', checkTarget: '电子上限', pass: false, finding: 'nₑ < 0.5 n(HCl)' },
        ],
      }
    }

    case 'Fe-passivation': {
      // 常温下 Fe 遇冷浓硫酸/浓硝酸发生化学变化（钝化），表面生成致密氧化膜阻止反应继续进行
      const effectiveUnit = unit === 'L' ? 'mol' : unit
      const molesFe = effectiveUnit === 'g' ? val / 56 : val
      return {
        title: 'Fe 常温遇冷浓硫酸/浓硝酸钝化陷阱',
        subtitle: '常温下 Fe 在冷浓硫酸或冷浓硝酸中发生钝化（生成致密氧化膜），反应迅速停止',
        isStateGas: false,
        physicalState: '固态',
        vmValue: vm,
        particleStats: [
          {
            label: '实际转移电子数 nₑ',
            theoreticalMoles: molesFe * 3,
            actualMoles: molesFe * 0.02,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: `常温下 Fe 表面被强氧化性冷浓酸迅速氧化成致密氧化膜而发生钝化，阻止内部铁继续反应，转移电子数远小于 ${(molesFe * 3).toFixed(2)} $N_{\\text{A}}$（仅表层极少量氧化作示意）！`,
          },
        ],
        trapType: '常温钝化阻断陷阱',
        trapBadge: '常温钝化 · 膜阻继续',
        trapLevel: 'high',
        keyPointAnalysis: [
          '常温下，铁、铝遇到冷的浓硫酸或浓硝酸时发生钝化：这属于化学变化，在金属表面迅速生成一层致密的氧化膜，阻止反应继续进行。',
          '因此“常温下 56 g Fe 投入足量浓硝酸中转移 3 $N_{\\text{A}}$ 电子”为典型错误！若加热则氧化膜被破坏，反应得以剧烈进行。',
        ],
        substanceWarnings: [
          {
            text: '【钝化严谨表述】Fe/Al 常温遇冷浓 HNO₃ / 浓 H₂SO₄ 发生化学变化生成致密氧化膜而钝化，反应随之停止，转移电子远小于理论值！',
            level: 'danger',
          },
        ],
        formulaLatex: '\\text{Fe} \\xrightarrow{\\text{冷浓 H}_2\\text{SO}_4\\text{ / 浓 HNO}_3} \\text{表面生成致密氧化膜 (钝化)} \\implies n_e \\ll 3 n(\\text{Fe})',
        correctAnswerSummary: `常温下 ${val} ${effectiveUnit} Fe (${molesFe.toFixed(2)} mol) 遇冷浓酸发生钝化，转移电子数远小于 ${(molesFe * 3).toFixed(2)} $N_{\\text{A}}$`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '常温 vs 加热', pass: false, finding: '常温冷浓酸引发钝化！' },
          { stepName: '二审状态', checkTarget: '表面氧化膜', pass: false, finding: '表面生成致密氧化膜阻断反应' },
          { stepName: '三审结构', checkTarget: '金属 Fe', pass: true, finding: 'Al 同样在冷浓酸中钝化' },
          { stepName: '四审过程', checkTarget: '化学变化本质', pass: true, finding: '钝化属于化学变化，非无反应' },
          { stepName: '五审电子', checkTarget: '电子转移', pass: false, finding: '实际转移电子微乎其微' },
        ],
      }
    }

    case 'electrolysis-Cu': {
      // 粗铜电解精炼：阳极含 Zn/Fe/Ni 优先放电及 Ag/Au 阳极泥沉降，减重 64 g 转移电子不定；阴极只析出纯 Cu，增重 64 g 恒转移 2 NA
      const effectiveUnit = unit === 'L' ? 'mol' : unit
      const molesCu = effectiveUnit === 'g' ? val / 64 : val
      const cathodeNe = molesCu * 2
      return {
        title: '粗铜电解精炼：阳极减重 vs 阴极增重电子转移陷阱',
        subtitle: '阴极增重 64 g (纯 Cu) 恒转移 2 $N_{\\text{A}}$ 电子；粗铜阳极减重 64 g 转移电子数不定',
        isStateGas: false,
        physicalState: '固态',
        vmValue: vm,
        particleStats: [
          {
            label: '阳极减重转移电子数 nₑ',
            theoreticalMoles: cathodeNe,
            actualMoles: 0,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndeterminate: true,
            trapExplanation: '粗铜阳极含比 Cu 活泼的 Zn/Fe 杂质优先放电，且 Ag/Au 不放电沉降为阳极泥导致减重却不转移电子，故阳极减重 64 g 时电路转移电子数不一定为 2 $N_{\\text{A}}$！',
          },
          {
            label: '阴极增重纯 Cu 转移电子数 nₑ',
            theoreticalMoles: cathodeNe,
            actualMoles: cathodeNe,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
            trapExplanation: '阴极只发生 Cu²⁺ + 2e⁻ = Cu，析出纯 Cu 增重 64 g (1 mol) 时电路转移电子数恒为 2 $N_{\\text{A}}$！',
          },
        ],
        trapType: '电解精炼阴阳极质量-电子非对称陷阱',
        trapBadge: '阴极恒定 · 阳极不定',
        trapLevel: 'high',
        keyPointAnalysis: [
          '电解精炼铜时，粗铜作阳极：比 Cu 活泼的 Zn、Fe 等先失电子溶解，不活泼的 Ag、Au 等沉降形成阳极泥（减重但不贡献电子），故阳极减重 64 g 转移电子数无法确定。',
          '纯铜作阴极：溶液中只有 Cu²⁺ 放电（Cu²⁺ + 2e⁻ = Cu），故阴极增重 64 g (1 mol Cu) 恒转移 2 $N_{\\text{A}}$ 电子。',
          '原电池/电解池通用：需根据电极反应式严格配比电子数，如精炼铜或电镀铜阴极每析出 1 mol Cu 恒得 2 mol 电子。',
        ],
        substanceWarnings: [
          {
            text: '【电解精炼必考陷阱】“阳极减少 64 g 转移 2 $N_{\\text{A}}$ 电子”错误！只有阴极纯 Cu 增重 64 g 才恒转移 2 $N_{\\text{A}}$ 电子。',
            level: 'danger',
          },
        ],
        formulaLatex: '\\text{Cu}^{2+} + 2e^- = \\text{Cu} \\implies \\text{阴极增重 64 g 恒转移 } 2 N_{\\text{A}}\\text{，粗铜阳极减重 64 g 转移电子数不定}',
        correctAnswerSummary: `电解精炼铜阴极析出 ${molesCu.toFixed(2)} mol 纯 Cu 恒转移 ${cathodeNe.toFixed(2)} $N_{\\text{A}}$ 电子；粗铜阳极等质量减重转移电子数无法确定`,
        teachingPrompt: {
          condition: '以粗铜（含 Zn、Fe、Ag、Au）为阳极、纯铜为阴极、CuSO₄ 溶液为电解液进行电解精炼。',
          question: '为什么同样是“质量变化 64 g”，阴极增重能锁定 2 $N_{\\text{A}}$ 电子，阳极减重却不能？',
          observation: '观察左侧粗铜阳极 Zn/Fe 优先溶解与 Ag/Au 阳极泥脱落，对比右侧阴极纯 Cu 均匀析出。',
        },
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '电解精炼池', pass: true, finding: '粗铜阳极 / 纯铜阴极 / CuSO₄' },
          { stepName: '二审状态', checkTarget: '固液电极界面', pass: true, finding: '固态金属电极反应' },
          { stepName: '三审结构', checkTarget: '粗铜杂质组成', pass: false, finding: '阳极含 Zn/Fe 杂质及 Ag/Au 阳极泥！' },
          { stepName: '四审过程', checkTarget: '电极放电顺序', pass: false, finding: '阳极混杂放电，阴极仅 Cu²⁺ 还原' },
          { stepName: '五审电子', checkTarget: '电子转移定量', pass: true, finding: '阴极 64 g Cu 恒为 2e⁻，阳极不定' },
        ],
      }
    }

    case 'CH4-Cl2-sub': {
      // 1 mol CH4 与 1 mol Cl2 光照取代：产物为 CH3Cl、CH2Cl2、CHCl3、CCl4 混合物，故 CH3Cl < 1 mol！
      // 但若 Cl2 完全反应，每取代 1 个 H 消耗 1 mol Cl2 生成 1 mol HCl ➔ HCl 恒为 1 NA，转移电子恒为 1 NA！
      const effectiveUnit = unit === 'L' ? val / vm : unit === 'g' ? val / 16 : val
      return {
        title: 'CH₄ + Cl₂ 光照多步取代产物陷阱',
        subtitle: '烷烃卤代为连续多步取代：生成 CH₃Cl 分子数 < 1 $N_{\\text{A}}$，但耗尽 1 mol Cl₂ 恒生 1 $N_{\\text{A}}$ HCl',
        isStateGas: true,
        physicalState: '气态',
        vmValue: vm,
        particleStats: [
          {
            label: '生成 CH₃Cl 分子数',
            theoreticalMoles: effectiveUnit,
            actualMoles: effectiveUnit * 0.45,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            isIndicative: true,
            trapExplanation: `CH₄ 与 Cl₂ 的自由基取代是四步连续进行的（生成 CH₃Cl、CH₂Cl₂、CHCl₃、CCl₄ 四种氯代物混合物），故 CH₃Cl 分子数小于 ${effectiveUnit.toFixed(2)} $N_{\\text{A}}$（作分布示意）！`,
          },
          {
            label: '生成 HCl 分子数 (Cl₂ 耗尽)',
            theoreticalMoles: effectiveUnit,
            actualMoles: effectiveUnit,
            unit: '$N_{\\text{A}}$',
            isTrap: false,
            trapExplanation: '每消耗 1 mol Cl₂ 必然有 1 mol Cl 结合 H 生成 1 mol HCl（与取代深度无关）！',
          },
        ],
        trapType: '有机连续取代混合物陷阱',
        trapBadge: 'CH₃Cl < n · HCl = n',
        trapLevel: 'high',
        keyPointAnalysis: [
          'CH₄ 与 Cl₂ 在光照下发生连续取代，产物包含一氯甲烷、二氯甲烷、三氯甲烷、四氯化碳和 HCl 共五种物质。',
          '因此“1 mol CH₄ 与 1 mol Cl₂ 反应生成 1 $N_{\\text{A}}$ 个 CH₃Cl 分子”错误！',
          '正向结论：若 1 mol Cl₂ 完全参与取代反应，则生成的 HCl 分子数恒为 1 $N_{\\text{A}}$（转移电子 1 $N_{\\text{A}}$）。',
        ],
        substanceWarnings: [
          {
            text: '【有机多步取代】CH₄ + Cl₂ 光照反应不会停在 CH₃Cl 一步，各氯代物分子数均小于投料摩尔数！',
            level: 'danger',
          },
        ],
        formulaLatex: '\\text{CH}_4 + \\text{Cl}_2 \\xrightarrow{\\text{光照}} \\text{CH}_3\\text{Cl} + \\text{HCl} \\text{ (伴随多步取代 } \\implies N(\\text{CH}_3\\text{Cl}) < n \\cdot N_{\\text{A}})',
        correctAnswerSummary: `${effectiveUnit.toFixed(2)} mol CH₄ 与等物质的量 Cl₂ 光照取代，生成 CH₃Cl 分子数小于 ${effectiveUnit.toFixed(2)} $N_{\\text{A}}$`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '光照自由基条件', pass: true, finding: '光照条件下发生取代' },
          { stepName: '二审状态', checkTarget: '产物状态', pass: true, finding: 'CH₃Cl 为气态，其余氯代物为液态' },
          { stepName: '三审结构', checkTarget: '4 个等效 H', pass: false, finding: '可发生 1~4 步连续取代！' },
          { stepName: '四审过程', checkTarget: '平行竞争', pass: false, finding: '生成 4 种氯代物混合物' },
          { stepName: '五审电子', checkTarget: 'Cl₂ 守恒', pass: true, finding: '耗尽 1 mol Cl₂ 必生 1 mol HCl' },
        ],
      }
    }

    default: {
      const effectiveUnit = unit === 'L' ? 'mol' : unit
      const molesNa2O2 = effectiveUnit === 'g' ? val / 78 : val
      const ne = molesNa2O2 * 1
      return {
        title: 'Na₂O₂ + H₂O / CO₂ 歧化转移电子陷阱',
        subtitle: '1 mol Na₂O₂ 与足量水/CO₂ 反应生成 0.5 mol O₂，转移 1 mol 电子',
        isStateGas: false,
        physicalState: '固态',
        vmValue: vm,
        particleStats: [
          {
            label: '转移电子数 nₑ',
            theoreticalMoles: molesNa2O2 * 2,
            actualMoles: ne,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: 'Na₂O₂ 中 O 为 -1 价，歧化为 0 价 O₂ 和 -2 价 OH⁻/CO₃²⁻，1 mol Na₂O₂ 转移 1 mol 电子！',
          },
          {
            label: '生成 O₂ 分子数',
            theoreticalMoles: molesNa2O2,
            actualMoles: molesNa2O2 * 0.5,
            unit: '$N_{\\text{A}}$',
            isTrap: true,
            trapExplanation: '2 mol Na₂O₂ 才生成 1 mol O₂！故 1 mol Na₂O₂ 生成 0.5 mol O₂。',
          },
        ],
        trapType: '过氧化物歧化电子转移陷阱',
        trapBadge: 'Na₂O₂ 转移 1e⁻',
        trapLevel: 'high',
        keyPointAnalysis: [
          '2Na₂O₂ + 2H₂O = 4NaOH + O₂↑ 中：-1 价的 O 发生了歧化反应。',
          '1 mol Na₂O₂ 反应转移 1 mol 电子，生成 0.5 mol O₂。',
        ],
        substanceWarnings: [
          {
            text: '【过氧化物歧化】2Na₂O₂ + 2H₂O = 4NaOH + O₂↑ 中 -1 价氧歧化，1 mol Na₂O₂ 转移 1 $N_{\\text{A}}$ 电子，生成 0.5 $N_{\\text{A}}$ 个 O₂。',
            level: 'danger',
          },
        ],
        formulaLatex: '2\\text{Na}_2\\overset{-1}{\\text{O}}_2 + 2\\text{H}_2\\text{O} = 4\\text{Na}\\overset{-2}{\\text{O}}\\text{H} + \\overset{0}{\\text{O}}_2\\uparrow \\implies 1 \\text{ mol Na}_2\\text{O}_2 \\text{ 转移 1 mol } e^-',
        correctAnswerSummary: `${val} ${effectiveUnit} Na₂O₂ (${molesNa2O2.toFixed(2)} mol) 反应生成 ${(molesNa2O2 * 0.5).toFixed(2)} $N_{\\text{A}}$ 个 O₂，转移 ${ne.toFixed(2)} $N_{\\text{A}}$ 电子`,
        stepByStepMatrix: [
          { stepName: '一审环境', checkTarget: '环境', pass: true, finding: '固态 Na₂O₂ + 液体/气体' },
          { stepName: '二审状态', checkTarget: '状态', pass: true, finding: '固体反应' },
          { stepName: '三审结构', checkTarget: '过氧根价态', pass: true, finding: 'O 为 -1 价' },
          { stepName: '四审过程', checkTarget: '歧化归中', pass: false, finding: '转移 1 个电子！' },
          { stepName: '五审电子', checkTarget: '电子数', pass: true, finding: 'nₑ = n(Na₂O₂)' },
        ],
      }
    }
  }
}

/**
 * 5. 五步秒杀盲盒矩阵模式计算
 */
export function calculate5StepMatrix(params: AvogadroParams, vm: number): AvogadroResult {
  const stepDetails = [
    { name: '审环境条件', target: '标况 0℃ / 常温 25℃ / 缺体积 V', finding: '环境与体积条件是公式适用的前提' },
    { name: '审聚集状态', target: 'SO₃ / CCl₄ / H₂O / HF / 新戊烷 / He', finding: '标况非气体禁用 22.4；He 为单原子分子 (0 键)' },
    { name: '审结构键数', target: 'SiO₂(4) / P₄(6) / NaCl(无分子) / 苯(12σ) / 烷烃(3n+1)', finding: '晶体均摊与 σ/π 键数、离子晶体无分子不可混用' },
    { name: '审反应限度', target: '弱酸 / NH₄⁺·ClO⁻ 水解 / 合成氨·酯化可逆 / 钝化 / 变稀', finding: '弱离子水解、可逆反应与钝化/变稀均无法 100% 转化' },
    { name: '审电子转移', target: 'Cl₂/Na₂O₂ 歧化 / Cu+S / Na+O₂ / 粗铜电解精炼', finding: '歧化不重复累加；粗铜阳极减重电子不定，阴极纯 Cu 恒定' },
  ]
  const cur = stepDetails[params.matrixStepIndex] ?? stepDetails[0]

  return {
    title: '阿伏加德罗常数 ($N_{\\text{A}}$) 五步秒杀排查矩阵',
    subtitle: '审环境 ➔ 审状态 ➔ 审结构 ➔ 审限度 ➔ 审电子',
    isStateGas: true,
    physicalState: '气态',
    vmValue: vm,
    particleStats: [
      { label: '当前聚焦排查维度', theoreticalMoles: 1, actualMoles: params.matrixStepIndex + 1, unit: '步', isTrap: false },
      { label: '高频考域覆盖率', theoreticalMoles: 5, actualMoles: 5, unit: '维', isTrap: false },
    ],
    trapType: '全方位盲盒诊断矩阵',
    trapBadge: `第 ${params.matrixStepIndex + 1} 步 · ${cur.name}`,
    trapLevel: 'high',
    keyPointAnalysis: [
      '【步骤一 · 审环境条件】：看是否为标况 (0℃, 101 kPa) 以及溶液是否给定体积 V 与溶剂水。',
      '【步骤二 · 审聚集状态】：防 SO₃/CCl₄/H₂O/CH₃OH/HF/新戊烷非气态陷阱；识别 He 单原子分子及 O₂/O₃、CO/N₂ 最简式守恒。',
      '【步骤三 · 审结构键数】：区分晶体均摊 (SiO₂/金刚石/石墨/冰)、离子晶体无分子 (NaCl)、σ/π 键 (苯 12σ/乙烯/烷烃 3n+1/配合物)、基团 (-OH)。',
      '【步骤四 · 审反应限度】：防弱电解质电离、盐类水解 (NH₄⁺/ClO⁻/CO₃²⁻)、胶体聚集、可逆反应 (SO₂/NH₃/酯化)、浓酸变稀、常温钝化与取代。',
      '【步骤五 · 审电子转移】：Cl₂/Na₂O₂/NO₂ 歧化只算单边；Cu+S 转移 1e⁻；Na+O₂ 恒失 1e⁻；粗铜电解精炼看阴极纯 Cu 增重。',
    ],
    substanceWarnings: [
      { text: `【当前排查：${cur.name}】重点核查：${cur.target}。`, level: 'info' },
      { text: `【必杀结论】${cur.finding}。`, level: 'warning' },
    ],
    formulaLatex: '\\text{审环境} \\to \\text{审状态} \\to \\text{审结构} \\to \\text{审限度} \\to \\text{审电子}',
    correctAnswerSummary: `当前聚焦「${cur.name}」：${cur.finding}`,
    stepByStepMatrix: stepDetails.map((s) => ({
      stepName: s.name,
      checkTarget: s.target,
      pass: true,
      finding: s.finding,
    })),
  }
}
