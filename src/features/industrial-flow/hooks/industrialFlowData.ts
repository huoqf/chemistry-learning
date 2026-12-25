/**
 * src/features/industrial-flow/hooks/industrialFlowData.ts
 * 实验二：无机工艺流程各工业体系静态知识数据 (元素走向与试剂评估)
 * 遵循《AGENTS.md》铁律 10 领域内聚准则，分离静态知识矩阵与动态化学计算
 */

import type { ElementFate, ReagentRecommendation, IndustrialFlowSystemId } from '../types'

/**
 * 依据体系 ID 与氧化状态，生成元素走向追踪矩阵
 */
export function getElementFates(systemId: IndustrialFlowSystemId, isOxidized: boolean): ElementFate[] {
  if (systemId === 'fe-al-mn') {
    return [
      {
        element: 'Mn (主产物)',
        rawState: 'MnO₂ (软锰矿)',
        leachState: 'Mn²⁺ (经还原浸出)',
        separationStep: '调 pH=4.7~8.1 保留在滤液',
        finalState: 'MnSO₄·H₂O 晶体',
        isTarget: true,
      },
      {
        element: 'Fe (主要杂质)',
        rawState: 'Fe₂O₃ / FeSO₄ 还原剂',
        leachState: isOxidized ? 'Fe³⁺ (已充分氧化)' : 'Fe²⁺ (氧化不足)',
        separationStep: isOxidized ? '调 pH≥3.2 完全沉淀' : '需 pH≥9.0 才沉淀(无法分离)',
        finalState: isOxidized ? 'Fe(OH)₃ 沉淀 (中和渣)' : '残留溶液污染 MnSO₄',
        isTarget: false,
      },
      {
        element: 'Al (伴生杂质)',
        rawState: 'Al₂O₃ (泥质脉石)',
        leachState: 'Al³⁺ 铝离子',
        separationStep: '调 pH≥4.7 完全沉淀 (防强碱再溶解)',
        finalState: 'Al(OH)₃ 沉淀 (中和渣)',
        isTarget: false,
      },
      {
        element: 'Si (不溶脉石)',
        rawState: 'SiO₂ 石英砂',
        leachState: '不溶于稀硫酸',
        separationStep: '酸浸后过滤直接分离',
        finalState: '滤渣 I (浸出渣)',
        isTarget: false,
      },
    ]
  } else if (systemId === 'fe-cu-zn') {
    return [
      {
        element: 'Zn (主产物)',
        rawState: 'ZnO / ZnS 烟道灰',
        leachState: 'Zn²⁺ 锌离子',
        separationStep: '调 pH=5.2 保留在滤液',
        finalState: 'ZnSO₄·7H₂O 晶体',
        isTarget: true,
      },
      {
        element: 'Cu (重金属杂质)',
        rawState: 'CuO 铜杂质',
        leachState: 'Cu²⁺ 铜离子',
        separationStep: '调 pH≈4.8 除尽 Fe³⁺/Al³⁺ 时 Cu²⁺ 开始起沉但完全沉淀需 pH≈6.7（高于 Zn²⁺ 析出点 6.1），滤液仍残留 Cu²⁺，故工序四加过量锌粉置换深度除铜',
        finalState: 'Cu 单质沉淀渣 (回收铜)',
        isTarget: false,
      },
      {
        element: 'Fe (主要杂质)',
        rawState: 'Fe₂O₃ / FeO',
        leachState: isOxidized ? 'Fe³⁺' : 'Fe²⁺',
        separationStep: '调 pH≥3.2 水解沉淀',
        finalState: 'Fe(OH)₃ 沉淀 (中和渣)',
        isTarget: false,
      },
      {
        element: 'Al (伴生杂质)',
        rawState: 'Al₂O₃',
        leachState: 'Al³⁺',
        separationStep: '调 pH≥4.7 水解沉淀',
        finalState: 'Al(OH)₃ 沉淀 (中和渣)',
        isTarget: false,
      },
    ]
  } else if (systemId === 'ti-fe') {
    return [
      {
        element: 'Ti (主产物)',
        rawState: 'FeTiO₃ (钛铁矿)',
        leachState: 'TiOSO₄ (钛酰硫酸盐)',
        separationStep: '工序三：加热稀释水解制偏钛酸（pH 1.0~2.5）',
        finalState: '工序四煅烧生成高纯 TiO₂ (钛白粉)',
        isTarget: true,
      },
      {
        element: 'Fe (伴生回收)',
        rawState: 'Fe²⁺ / Fe³⁺ 氧化物',
        leachState: '加铁屑还原为 Fe²⁺ (防水解)',
        separationStep: '工序四：冷冻结晶副产绿矾',
        finalState: 'FeSO₄·7H₂O 副产晶体',
        isTarget: false,
      },
      {
        element: 'Mg (伴生杂质)',
        rawState: 'MgO 脉石',
        leachState: 'Mg²⁺ (水解弱，留在母液)',
        separationStep: '多次结晶后母液外排处理',
        finalState: '母液废渣',
        isTarget: false,
      },
    ]
  } else if (systemId === 'ni-co-li') {
    return [
      {
        element: 'Co/Ni/Li (主产品)',
        rawState: 'LiCoO₂ / LiNiO₂ 正极废料',
        leachState: 'Co²⁺ / Ni²⁺ / Li⁺ (H₂O₂还原浸出)',
        separationStep: '除杂后萃取分离或分步沉淀',
        finalState: 'CoSO₄ / NiSO₄ 电池级盐',
        isTarget: true,
      },
      {
        element: 'Fe/Al (集流体杂质)',
        rawState: '铝箔 / 铁外壳杂质',
        leachState: 'Fe³⁺ / Al³⁺',
        separationStep: '调 pH=4.7~5.0 沉淀去除',
        finalState: 'Fe(OH)₃ / Al(OH)₃ 混合滤渣',
        isTarget: false,
      },
      {
        element: 'Ca/Mg (水质杂质)',
        rawState: '工艺水引入杂质',
        leachState: 'Ca²⁺ / Mg²⁺',
        separationStep: '加入 NaF 深度沉淀',
        finalState: 'CaF₂ / MgF₂ 难溶氟化物渣',
        isTarget: false,
      },
    ]
  } else if (systemId === 'mg-ca') {
    return [
      {
        element: 'Mg (主产物)',
        rawState: 'Mg²⁺ 盐湖卤水 / 白云石',
        leachState: 'Mg²⁺ 镁离子',
        separationStep: '调 pH 去铁铝后加碱沉淀',
        finalState: 'Mg(OH)₂ 煅烧得高纯 MgO',
        isTarget: true,
      },
      {
        element: 'Fe/Al (微量杂质)',
        rawState: '黏土伴生泥',
        leachState: 'Fe³⁺ / Al³⁺',
        separationStep: '用 MgO 调 pH=5.0 沉淀',
        finalState: 'Fe(OH)₃ / Al(OH)₃ 滤渣',
        isTarget: false,
      },
      {
        element: 'Ca (主要共生离子)',
        rawState: 'Ca²⁺ 卤水伴生',
        leachState: 'Ca²⁺ 钙离子',
        separationStep: '加入草酸铵或硫酸根沉淀',
        finalState: 'CaC₂O₄ 沉淀分离',
        isTarget: false,
      },
    ]
  } else if (systemId === 'al-fe-si') {
    return [
      {
        element: 'Al (主产物)',
        rawState: 'Al₂O₃ (一水硬铝石/三水铝石)',
        leachState: '[Al(OH)₄]⁻ 四羟基合铝酸根(旧称偏铝酸根)',
        separationStep: '通入过量 CO₂ 酸化至 pH 7.0~8.5 完全沉淀',
        finalState: '高纯 Al₂O₃ (高温煅烧产物)',
        isTarget: true,
      },
      {
        element: 'Fe (主要赤泥成分)',
        rawState: 'Fe₂O₃ 赤铁矿伴生',
        leachState: '强碱中极难溶解',
        separationStep: '碱浸后第一道固液过滤分离',
        finalState: '赤泥滤渣 (高炉炼铁副产原料)',
        isTarget: false,
      },
      {
        element: 'Si (泥质脉石杂质)',
        rawState: 'SiO₂ / 高岭石脉石',
        leachState: '与碱反应溶为硅酸根',
        separationStep: '【信息题素材】加热与四羟基合铝酸钠反应生成水合铝硅酸钠沉淀',
        finalState: '脱硅渣 NaAlSiO₄·2H₂O (进入赤泥固相)',
        isTarget: false,
      },
    ]
  } else if (systemId === 'li-fe-p') {
    return [
      {
        element: 'Li (核心主产品)',
        rawState: 'LiFePO₄ 废旧电池黑粉',
        leachState: '选择性氧化酸浸得 Li⁺ 溶液',
        separationStep: '加饱和纯碱加热至90℃趁热过滤',
        finalState: '电池级 Li₂CO₃ 晶体',
        isTarget: true,
      },
      {
        element: 'Fe (高附加值副产)',
        rawState: 'LiFePO₄ (+2 价铁)',
        leachState: 'H₂O₂ 氧化为 Fe³⁺',
        separationStep: '选择性氧化酸浸 + pH 2.0~2.5 控沉分离 FePO₄',
        finalState: '高纯电池级 FePO₄ 前驱体',
        isTarget: false,
      },
      {
        element: 'P (磷酸根成分)',
        rawState: 'LiFePO₄ 晶格骨架',
        leachState: '酸性下主要以 H₃PO₄/H₂PO₄⁻ 存在',
        separationStep: 'pH 2.0~2.5 控沉结合进入固相',
        finalState: 'FePO₄ 沉淀产品',
        isTarget: false,
      },
      {
        element: 'C (导电剂杂质)',
        rawState: '导电炭黑 / 乙炔黑',
        leachState: '不溶于酸性氧化液',
        separationStep: '酸浸后第一道精密过滤',
        finalState: '炭黑滤渣 (外排或焚烧回收)',
        isTarget: false,
      },
    ]
  } else if (systemId === 'cr-fe') {
    return [
      {
        element: 'Cr (主产物)',
        rawState: 'FeCr₂O₄ (铬铁矿，+3 价)',
        leachState: 'Na₂CO₃+O₂ 高温碱熔氧化为 CrO₄²⁻',
        separationStep: '加稀硫酸酸化转化为 Cr₂O₇²⁻，再加 KCl 复分解结晶',
        finalState: 'K₂Cr₂O₇ 橙红色晶体',
        isTarget: true,
      },
      {
        element: 'Fe (主要杂质)',
        rawState: 'FeCr₂O₄ (+2 价铁)',
        leachState: '高温焙烧氧化为不溶 Fe₂O₃',
        separationStep: '水浸后直接过滤分离',
        finalState: '滤渣 I (Fe₂O₃，可作炼铁原料)',
        isTarget: false,
      },
      {
        element: 'Al/Si (伴生脉石)',
        rawState: 'Al₂O₃ / SiO₂',
        leachState: '碱熔溶为 [Al(OH)₄]⁻ / SiO₃²⁻',
        separationStep: '微调 pH 7~8 水解沉淀除去',
        finalState: '滤渣 II (Al(OH)₃、H₂SiO₃)',
        isTarget: false,
      },
    ]
  } else if (systemId === 'cu-ni-ext') {
    return [
      {
        element: 'Cu (分离回收)',
        rawState: 'CuS / 含铜镍矿渣',
        leachState: '氧化焙烧脱硫后酸浸得 Cu²⁺',
        separationStep: '加 MnS 沉淀转化或【信息题素材】HR 有机萃取分离',
        finalState: 'CuS 沉淀 / 硫酸铜反萃液',
        isTarget: false,
      },
      {
        element: 'Ni (主产物)',
        rawState: 'NiO / 含镍废渣',
        leachState: '酸浸得 Ni²⁺ 溶液',
        separationStep: '保留在水相，HCl 气流加热脱水防 Ni²⁺ 水解',
        finalState: '无水 NiCl₂ 晶体',
        isTarget: true,
      },
      {
        element: 'Fe (伴生杂质)',
        rawState: 'Fe₂O₃ / FeO',
        leachState: isOxidized ? 'Fe³⁺ (已氧化)' : 'Fe²⁺ (未充分氧化)',
        separationStep: '调 pH 3.2~4.4 完全沉淀除铁',
        finalState: 'Fe(OH)₃ 沉淀渣',
        isTarget: false,
      },
    ]
  } else {
    // cu-fe 孔雀石/废铜制备胆矾
    return [
      {
        element: 'Cu (主产物)',
        rawState: 'Cu₂(OH)₂CO₃ / 废铜粉',
        leachState: 'Cu²⁺ 硫酸铜溶液',
        separationStep: '调 pH=3.2~4.4 保留在滤液结晶',
        finalState: 'CuSO₄·5H₂O 胆矾晶体',
        isTarget: true,
      },
      {
        element: 'Fe (主要杂质)',
        rawState: 'Fe₂O₃ / FeO 伴生杂质',
        leachState: isOxidized ? 'Fe³⁺ (已氧化)' : 'Fe²⁺ (氧化不足)',
        separationStep: isOxidized ? '加 CuO 调 pH≥3.2 完全沉淀' : '需 pH≥9.0 无法与铜分离',
        finalState: isOxidized ? 'Fe(OH)₃ 中和渣' : '残留污染硫酸铜晶体',
        isTarget: false,
      },
      {
        element: 'Si (不溶脉石)',
        rawState: 'SiO₂ 脉石泥沙',
        leachState: '不溶于稀硫酸',
        separationStep: '酸浸后过滤直接分离',
        finalState: '滤渣 I (浸出脉石渣)',
        isTarget: false,
      },
    ]
  }
}

/**
 * 依据体系 ID，生成调 pH 试剂不增杂智能评估列表
 */
export function getReagentEvaluations(systemId: IndustrialFlowSystemId): ReagentRecommendation[] {
  if (systemId === 'fe-al-mn') {
    return [
      {
        reagent: 'MnO',
        isRecommended: true,
        label: 'MnO (氧化锰)',
        tag: '首选氧化物',
        category: 'target-compound',
        reaction: 'MnO + 2H⁺ = Mn²⁺ + H₂O',
      },
      {
        reagent: 'MnCO3',
        isRecommended: true,
        label: 'MnCO₃ (碳酸锰)',
        tag: '首选碳酸盐',
        category: 'target-compound',
        reaction: 'MnCO₃ + 2H⁺ = Mn²⁺ + CO₂↑ + H₂O',
      },
      {
        reagent: 'NaOH',
        isRecommended: false,
        label: 'NaOH (烧碱)',
        tag: '易局部过碱',
        category: 'external',
        reaction: 'OH⁻ + H⁺ = H₂O',
        warning: '强碱无自限性，极易局部过碱造成 Al(OH)₃ 两性溶解并引入 Na⁺',
      },
      {
        reagent: 'CaCO3',
        isRecommended: false,
        label: 'CaCO₃ (石灰石)',
        tag: '副产微溶物',
        category: 'external',
        reaction: 'CaCO₃ + 2H⁺ + SO₄²⁻ = CaSO₄↓ + CO₂↑ + H₂O',
        warning: '生成微溶 CaSO₄ 包裹矿粉且污染滤渣，引入 Ca²⁺ 杂质',
      },
    ]
  } else if (systemId === 'fe-cu-zn') {
    return [
      {
        reagent: 'ZnO',
        isRecommended: true,
        label: 'ZnO (氧化锌)',
        tag: '首选氧化物',
        category: 'target-compound',
        reaction: 'ZnO + 2H⁺ = Zn²⁺ + H₂O',
      },
      {
        reagent: 'ZnCO3',
        isRecommended: true,
        label: 'ZnCO₃ (碳酸锌)',
        tag: '首选碳酸盐',
        category: 'target-compound',
        reaction: 'ZnCO₃ + 2H⁺ = Zn²⁺ + CO₂↑ + H₂O',
      },
      {
        reagent: 'CuO',
        isRecommended: false,
        label: 'CuO (氧化铜)',
        tag: '非主产物化合物',
        category: 'external',
        reaction: 'CuO + 2H⁺ = Cu²⁺ + H₂O',
        warning: '引入重金属 Cu²⁺ 杂质，加大后续置换锌粉消耗量',
      },
      {
        reagent: 'NaOH',
        isRecommended: false,
        label: 'NaOH (烧碱)',
        tag: '易局部过碱',
        category: 'external',
        reaction: 'OH⁻ + H⁺ = H₂O',
        warning: '引入难除 Na⁺，且极易导致 Zn(OH)₂ 与 Al(OH)₃ 两性反溶',
      },
    ]
  } else if (systemId === 'ti-fe') {
    return [
      {
        reagent: 'NH3·H2O',
        isRecommended: true,
        label: '稀氨水 (温和微调)',
        tag: '防局部过碱',
        category: 'external',
        reaction: 'H⁺ + NH₃·H₂O = NH₄⁺ + H₂O',
        recommendReason: '弱碱温和微调酸度，可防止局部过碱引起 TiO²⁺ 提前无序水解或 Fe²⁺ 局部沉淀（引入 NH₄⁺，不污染最终煅烧 TiO₂）。',
      },
      {
        reagent: 'NaOH',
        isRecommended: false,
        label: 'NaOH (强碱慎用)',
        tag: '易局部过碱',
        category: 'external',
        reaction: 'H⁺ + OH⁻ = H₂O',
        warning: '强碱 NaOH 易造成局部过碱，导致 TiO²⁺ 提前水解沉淀损失或 Fe²⁺ 局部沉淀',
      },
      {
        reagent: 'CaCO3',
        isRecommended: false,
        label: 'CaCO₃ (石灰石)',
        tag: '包裹板结',
        category: 'external',
        reaction: 'CaCO₃ + 2H⁺ + SO₄²⁻ = CaSO₄↓ + CO₂↑ + H₂O',
        warning: '硫酸介质生成 CaSO₄ 微溶沉淀包裹电极与设备，严禁在钛白水解中加入',
      },
    ]
  } else if (systemId === 'ni-co-li') {
    return [
      {
        reagent: 'Na2CO3',
        isRecommended: true,
        label: 'Na₂CO₃ (纯碱)',
        tag: '温和沉淀剂',
        category: 'external',
        reaction: 'CO₃²⁻ + 2H⁺ = CO₂↑ + H₂O',
        recommendReason: '纯碱碱性温和，可平稳除尽 Fe³⁺/Al³⁺ 并避免局部过碱导致 Al(OH)₃ 反溶与 Co²⁺/Ni²⁺ 共沉淀（少量 Na⁺ 可在后续萃取分离阶段脱除）。',
      },
      {
        reagent: 'NaOH',
        isRecommended: false,
        label: 'NaOH (强碱慎用)',
        tag: '易局部过碱',
        category: 'external',
        reaction: 'OH⁻ + H⁺ = H₂O',
        warning: '强碱 NaOH 易局部过碱导致 Al(OH)₃ 反溶及 Co²⁺/Ni²⁺ 提前共沉淀损失，宜用 Na₂CO₃ 温和调 pH',
      },
      {
        reagent: 'CaCO3',
        isRecommended: false,
        label: 'CaCO₃ (石灰石)',
        tag: '混入难除钙',
        category: 'external',
        reaction: 'CaCO₃ + 2H⁺ = Ca²⁺ + CO₂↑ + H₂O',
        warning: '电池级化学品严防 Ca²⁺ 污染，后续极难通过萃取彻底脱钙',
      },
    ]
  } else if (systemId === 'mg-ca') {
    return [
      {
        reagent: 'MgO',
        isRecommended: true,
        label: 'MgO (氧化镁)',
        tag: '首选推荐',
        category: 'target-compound',
        reaction: 'MgO + 2H⁺ = Mg²⁺ + H₂O',
      },
      {
        reagent: 'MgCO3',
        isRecommended: true,
        label: 'MgCO₃ (碳酸镁)',
        tag: '首选碳酸盐',
        category: 'target-compound',
        reaction: 'MgCO₃ + 2H⁺ = Mg²⁺ + CO₂↑ + H₂O',
      },
      {
        reagent: 'CaCO3',
        isRecommended: false,
        label: 'CaCO₃ (石灰石)',
        tag: '共生钙杂质',
        category: 'external',
        reaction: 'CaCO₃ + 2H⁺ = Ca²⁺ + CO₂↑ + H₂O',
        warning: '引入 Ca²⁺ 杂质，直接降低高纯 MgO 纯度',
      },
      {
        reagent: 'NaOH',
        isRecommended: false,
        label: 'NaOH (烧碱)',
        tag: '易局部沉淀镁',
        category: 'external',
        reaction: 'OH⁻ + H⁺ = H₂O',
        warning: '强碱造成局部过碱，导致 Mg(OH)₂ 提前过早沉淀损失',
      },
    ]
  } else if (systemId === 'al-fe-si') {
    return [
      {
        reagent: 'CO2',
        isRecommended: true,
        label: '通入过量 CO₂ 气流',
        tag: '拜耳法首选',
        category: 'external',
        reaction: '[Al(OH)₄]⁻ + CO₂ = Al(OH)₃↓ + HCO₃⁻',
        recommendReason: '弱酸酸化温和降 pH 至 7.0~8.5，使四羟基合铝酸根彻底转化为 Al(OH)₃ 沉淀且过量不反溶，副产 NaHCO₃ 溶液。',
      },
      {
        reagent: 'NaOH',
        isRecommended: false,
        label: 'NaOH 强碱',
        tag: '抑制水解析出',
        category: 'external',
        reaction: '无水解反应',
        warning: '强碱抑制四羟基合铝酸根分解水解，无法析出 Al(OH)₃ 沉淀',
      },
      {
        reagent: 'CaCO3',
        isRecommended: false,
        label: 'CaCO₃ 石灰石',
        tag: '无法酸解中和',
        category: 'external',
        warning: '难溶弱碱性盐无法分解四羟基合铝酸根，且引入微溶钙盐杂质',
      },
    ]
  } else if (systemId === 'li-fe-p') {
    return [
      {
        reagent: 'Na2CO3',
        isRecommended: true,
        label: '饱和 Na₂CO₃ 溶液',
        tag: '沉锂标准试剂',
        category: 'external',
        reaction: '2Li⁺ + CO₃²⁻ = Li₂CO₃↓',
        recommendReason: '提供高浓度 CO₃²⁻ 与 Li⁺ 在 90℃ 高温下反常析出难溶 Li₂CO₃，副产物 Na₂SO₄ 溶解度随温陡增便于趁热过滤分离。',
      },
      {
        reagent: 'NaOH',
        isRecommended: false,
        label: 'NaOH (烧碱)',
        tag: '生成极易溶 LiOH',
        category: 'external',
        reaction: 'Li⁺ + OH⁻ = LiOH(极易溶)',
        warning: '氢氧化锂为强碱极易溶于水，不能实现锂元素固液沉淀分离',
      },
      {
        reagent: 'CaCO3',
        isRecommended: false,
        label: 'CaCO₃ (石灰石)',
        tag: '引入电池死敌钙',
        category: 'external',
        reaction: '无有效沉锂反应',
        warning: '电池级化学品严防 Ca²⁺ 杂质，难溶碳酸盐无法沉锂',
      },
    ]
  } else if (systemId === 'cr-fe') {
    return [
      {
        reagent: 'H2SO4',
        isRecommended: true,
        label: '稀 H₂SO₄ (酸化)',
        tag: '首选酸化剂',
        category: 'external',
        reaction: '2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O',
        recommendReason: '稀硫酸具有非还原性，可安全酸化促使 CrO₄²⁻ 向 Cr₂O₇²⁻ 平衡正移，不会与重铬酸根发生氧化还原副反应。',
      },
      {
        reagent: 'HCl',
        isRecommended: false,
        label: '盐酸 HCl',
        tag: '产生有毒 Cl₂',
        category: 'external',
        reaction: 'Cr₂O₇²⁻ + 6Cl⁻ + 14H⁺ = 2Cr³⁺ + 3Cl₂↑ + 7H₂O',
        warning: '酸性条件下 Cr₂O₇²⁻ 具有强氧化性，会将 Cl⁻ 氧化生成有毒 Cl₂ 并使主产物损失为 Cr³⁺！',
      },
      {
        reagent: 'NaOH',
        isRecommended: false,
        label: 'NaOH (强碱)',
        tag: '平衡逆向移动',
        category: 'external',
        reaction: 'Cr₂O₇²⁻ + 2OH⁻ ⇌ 2CrO₄²⁻ + H₂O',
        warning: '强碱消耗 H⁺ 使转化平衡逆移，无法制得 Cr₂O₇²⁻。',
      },
    ]
  } else if (systemId === 'cu-ni-ext') {
    return [
      {
        reagent: 'MnS',
        isRecommended: true,
        label: 'MnS (沉淀转化)',
        tag: '首选硫化转化',
        category: 'external',
        reaction: 'Cu²⁺ + MnS = CuS↓ + Mn²⁺',
        recommendReason: '利用 Ksp(CuS) ≪ Ksp(MnS)，发生极彻底的沉淀转化 (K≈4.0×10²²)，避免过量 S²⁻ 产生有毒 H₂S 并防止 Ni²⁺ 共沉淀。',
      },
      {
        reagent: 'HR',
        isRecommended: true,
        label: 'HR 有机萃取剂',
        tag: '【信息题素材】',
        category: 'external',
        reaction: 'Cu²⁺ + 2HR ⇌ CuR₂ + 2H⁺',
        recommendReason: '【信息题素材】有机萃取剂 HR：调高 pH 萃取 Cu²⁺、加酸反萃取，有机相可循环使用，实现铜镍高效分离。',
      },
      {
        reagent: 'Na2S',
        isRecommended: false,
        label: 'Na₂S (易溶硫化物)',
        tag: '易共沉且产毒气',
        category: 'external',
        reaction: 'Cu²⁺ + S²⁻ = CuS↓',
        warning: '引入 Na⁺ 杂质，局部过量 S²⁻ 会使 Ni²⁺ 共沉淀为 NiS 且在酸性下释放有毒 H₂S 气体！',
      },
      {
        reagent: 'NaOH',
        isRecommended: false,
        label: 'NaOH (烧碱)',
        tag: '铜镍共沉淀',
        category: 'external',
        reaction: 'OH⁻ + H⁺ = H₂O',
        warning: 'Cu²⁺ 与 Ni²⁺ 氢氧化物沉淀区间接近，强碱易导致两者共沉淀损失。',
      },
    ]
  } else {
    // cu-fe
    return [
      {
        reagent: 'CuO',
        isRecommended: true,
        label: 'CuO (氧化铜粉)',
        tag: '首选氧化物',
        category: 'target-compound',
        reaction: 'CuO + 2H⁺ = Cu²⁺ + H₂O',
      },
      {
        reagent: 'Cu2(OH)2CO3',
        isRecommended: true,
        label: '碱式碳酸铜',
        tag: '推荐碳酸盐',
        category: 'target-compound',
        reaction: 'Cu₂(OH)₂CO₃ + 4H⁺ = 2Cu²⁺ + CO₂↑ + 3H₂O',
      },
      {
        reagent: 'NaOH',
        isRecommended: false,
        label: 'NaOH (烧碱)',
        tag: '局部沉淀铜损耗',
        category: 'external',
        reaction: 'OH⁻ + H⁺ = H₂O',
        warning: '强碱极易造成局部过碱析出 Cu(OH)₂ 蓝色沉淀，损失产物并引入 Na⁺',
      },
      {
        reagent: 'CaCO3',
        isRecommended: false,
        label: 'CaCO₃ (石灰石)',
        tag: '副产石膏微溶物',
        category: 'external',
        reaction: 'CaCO₃ + 2H⁺ + SO₄²⁻ = CaSO₄↓ + CO₂↑ + H₂O',
        warning: '硫酸体系生成微溶 CaSO₄ 包裹并严重污染胆矾晶体',
      },
    ]
  }
}
