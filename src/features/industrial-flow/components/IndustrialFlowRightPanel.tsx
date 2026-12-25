import React, { useState } from 'react'
import { ChemistryPanel } from '@/components/UI'
import { Layers, CheckCircle, Award, HelpCircle, BookOpen, ChevronDown, ChevronUp } from 'lucide-react'
import type { IndustrialFlowChemistry, IndustrialFlowParams } from '../types'
import type { GaokaoModelNode } from '@/data/gaokaoModels'

interface IndustrialFlowRightPanelProps {
  chemistry: IndustrialFlowChemistry
  params: IndustrialFlowParams
  model?: GaokaoModelNode
}

export const IndustrialFlowRightPanel: React.FC<IndustrialFlowRightPanelProps> = ({
  chemistry,
  params,
}) => {
  const [showMatrix, setShowMatrix] = useState(false)
  const { pH, reagent } = params
  const {
    ions,
    safePhRange,
    isPhInSafeRange,
    isOxidized,
    elementFates,
    activeStepInfo,
  } = chemistry

  const currentStep = params.activeStep || 3

  // 1. 动态生成化学量列表 (随工序 activeStep 精准同步)
  const quantities = [
    ...(currentStep === 1
      ? [
          {
            label:
              params.systemId === 'al-fe-si'
                ? '主金属碱浸出率'
                : params.systemId === 'cr-fe'
                ? '高温碱熔转化率'
                : '主金属酸浸出率',
            value: `${chemistry.leachRate.toFixed(1)}`,
            unit: '%',
            color: chemistry.leachRate > 80 ? 'emerald' : 'amber',
            description: `当前温度 ${params.leachTemp}℃，粒度：${
              params.crushSize === 'fine' ? '细粉' : params.crushSize === 'medium' ? '中等' : '粗粒'
            }`,
          },
          {
            label: params.systemId === 'cr-fe' ? '高温焙烧温度' : '反应釜温度',
            value: `${params.systemId === 'cr-fe' ? params.roastTemp ?? 800 : params.leachTemp}`,
            unit: '℃',
            color: 'blue',
            description:
              params.systemId === 'cr-fe'
                ? '铬铁矿碱熔焙烧通常控制在 800~860℃，过高 (>900℃) 会引起物料烧结'
                : '升高温度可加快非均相反应速率，但过高可能导致酸挥发或氧化剂分解',
          },
        ]
      : currentStep === 2
      ? [
          {
            label: '氧化剂 / 还原剂当量',
            value: params.oxidantAmount === 'sufficient' ? '100% 充分' : '不足 (约 40%)',
            unit: '',
            color: params.oxidantAmount === 'sufficient' ? 'emerald' : 'rose',
            description:
              params.oxidantAmount === 'sufficient'
                ? '杂质离子价态已完全调控，完全杜绝共沉淀隐患'
                : '反应物料不足，残留大量低价/高价杂质离子',
          },
          {
            label: '价态调控完成度',
            value: isOxidized ? '已完成转化' : '未充分转化',
            unit: '',
            color: isOxidized ? 'emerald' : 'amber',
            description: 'Fe²⁺ 氧化为 Fe³⁺，或 Fe³⁺ 还原为 Fe²⁺',
          },
        ]
      : currentStep === 3 && params.systemId === 'cr-fe' && chemistry.chromateCurrent
      ? [
          {
            label: '当前酸化 pH',
            value: `${pH.toFixed(1)}`,
            unit: '',
            color: isPhInSafeRange ? 'emerald' : 'amber',
            description: isPhInSafeRange
              ? `处于重铬酸根转化区间 [${safePhRange[0]} ~ ${safePhRange[1]}]`
              : `建议酸化至 [${safePhRange[0]} ~ ${safePhRange[1]}]`,
          },
          {
            label: 'Cr₂O₇²⁻ 平衡占比 (橙红)',
            value: `${chemistry.chromateCurrent.dichromatePct.toFixed(1)}`,
            unit: '%',
            color: 'amber',
            description: '教学示意分布（酸碱平衡转化，非沉淀反应）',
          },
          {
            label: 'CrO₄²⁻ 平衡占比 (黄)',
            value: `${chemistry.chromateCurrent.chromatePct.toFixed(1)}`,
            unit: '%',
            color: 'blue',
            description: '教学示意分布（与 Cr₂O₇²⁻ 占比之和恒为 100%）',
          },
        ]
      : currentStep === 3
      ? [
          {
            label: '沉淀槽当前 pH',
            value: `${pH.toFixed(1)}`,
            unit: '',
            color: isPhInSafeRange ? 'emerald' : 'amber',
            description: isPhInSafeRange
              ? `处于最佳分离区间 [${safePhRange[0]} ~ ${safePhRange[1]}]`
              : `理论安全区间为 [${safePhRange[0]} ~ ${safePhRange[1]}]`,
          },
          ...ions.map((ion) => ({
            label: `${ion.name} (${ion.symbol})`,
            value:
              ion.cCurrent < 1e-4 ? ion.cCurrent.toExponential(2) : `${ion.cCurrent.toFixed(3)}`,
            unit: 'mol/L',
            color: ion.precipitateRatio > 95 ? 'amber' : 'blue',
            description: `沉淀率: ${ion.precipitateRatio}% (完全沉淀 pH=${ion.pHEnd})`,
          })),
        ]
      : params.systemId === 'cu-ni-ext'
      ? [
          {
            label: '目标金属全流程综合收率 η',
            value: `${chemistry.massBalance?.crystallizeYieldRatio ?? 82.5}%`,
            unit: '',
            color: 'emerald',
            description: '投入基准 100% Ni，扣除焙烧/浸出渣、除杂夹带与母液后的净收率',
          },
          {
            label: '脱水气氛与产物',
            value:
              (params.dehydrationAtmosphere ?? 'hcl') === 'hcl'
                ? '干燥 HCl 气流 → 无水 NiCl₂'
                : '空气直接加热 → 水解变质',
            unit: '',
            color: (params.dehydrationAtmosphere ?? 'hcl') === 'hcl' ? 'emerald' : 'rose',
            description:
              (params.dehydrationAtmosphere ?? 'hcl') === 'hcl'
                ? 'HCl 气流抑制 Ni²⁺ 水解并带走水蒸气'
                : 'HCl 逸出导致 NiCl₂ + 2H₂O ⇌ Ni(OH)₂ + 2HCl 右移',
          },
        ]
      : [
          {
            label: '目标金属全流程综合收率 η',
            value: `${chemistry.massBalance?.crystallizeYieldRatio ?? 82.5}%`,
            unit: '',
            color: 'emerald',
            description: `投入基准 100% ${
              chemistry.massBalance?.targetElement ?? '主金属'
            }，扣除酸浸渣、中和渣夹带与母液循环后的最终净回收率`,
          },
          {
            label: '结晶工艺路径',
            value:
              params.crystallizeMethod === 'heating'
                ? '高温加热沉锂 (90℃)'
                : params.crystallizeMethod === 'cooling'
                ? '降温结晶'
                : '蒸发浓缩结晶',
            unit: '',
            color: 'blue',
            description:
              params.crystallizeMethod === 'heating'
                ? 'Li₂CO₃ 溶解度随温度升高而减小，高温沉锂析出率最高'
                : params.crystallizeMethod === 'cooling'
                ? '依据主产品溶解度随温度陡增特性，优选降温结晶'
                : '蒸发浓缩结晶并配合趁热过滤分离高溶杂质',
          },
          {
            label: '洗涤纯化介质',
            value:
              params.washSolvent === 'hot-water'
                ? '热水洗涤'
                : params.washSolvent === 'ethanol'
                ? '无水乙醇'
                : '冰水/冷水',
            unit: '',
            color: 'emerald',
            description:
              params.washSolvent === 'hot-water'
                ? '洗去表面 Na₂SO₄ 杂质，并降低 Li₂CO₃ 高温溶解损耗'
                : params.washSolvent === 'ethanol'
                ? '减少晶体在水中的溶解损耗，且易挥发速干'
                : '洗涤去除晶体表面附着的可溶性杂质离子',
          },
        ]),
  ]

  // 2. 动态生成 Katex 公式列表 (随工序 activeStep 精准同步聚焦)
  const formulas = [
    ...(currentStep === 1
      ? [
          params.systemId === 'fe-al-mn'
            ? {
                name: '软锰矿还原酸浸反应式 (Fe²⁺ 还原剂)',
                latex: 'MnO_2 + 2Fe^{2+} + 4H^+ = Mn^{2+} + 2Fe^{3+} + 2H_2O',
                note: 'MnO₂ 不溶于稀硫酸，必须加入 Fe²⁺/草酸/H₂O₂ 将 +4 价 Mn 还原为可溶的 Mn²⁺ 溶出。',
              }
            : params.systemId === 'al-fe-si'
            ? {
                name: '铝土矿拜耳法强碱浸出反应式',
                latex: 'Al_2O_3 + 2OH^- + 3H_2O = 2[Al(OH)_4]^-',
                note: '利用氧化铝的两性溶于强碱，杂质 Fe₂O₃ 不溶成为赤泥，实现铝铁分离。',
              }
            : params.systemId === 'li-fe-p'
            ? {
                name: '正极废粉氧化浸出反应式',
                latex: '2LiFePO_4 + H_2O_2 + H_2SO_4 = 2FePO_4\\downarrow + Li_2SO_4 + 2H_2O',
                note: '双氧水将难溶的 +2 价铁氧化为 +3 价，生成难溶 FePO₄ 沉淀并将 Li⁺ 溶出至溶液。',
              }
            : params.systemId === 'cu-fe'
            ? {
                name: '孔雀石稀硫酸酸浸反应式',
                latex: 'Cu_2(OH)_2CO_3 + 4H^+ = 2Cu^{2+} + CO_2\\uparrow + 3H_2O',
                note: '碱式碳酸盐与酸反应快速溶解，不溶石英脉石留在滤渣中。',
              }
            : params.systemId === 'ni-co-li'
            ? {
                name: '三元正极 H₂O₂ 还原酸浸反应式',
                latex: '2LiCoO_2 + H_2O_2 + 3H_2SO_4 = 2CoSO_4 + Li_2SO_4 + O_2\\uparrow + 4H_2O',
                note: '高价 Co(III) 强氧化性，H₂O₂ 在此反应中作还原剂，生成易溶的 Co²⁺ 离子。',
              }
            : params.systemId === 'cr-fe'
            ? {
                name: '铬铁矿高温碱熔氧化反应式',
                latex: '4FeCr_2O_4 + 8Na_2CO_3 + 7O_2 \\xlongequal{\\text{高温}} 8Na_2CrO_4 + 2Fe_2O_3 + 8CO_2\\uparrow',
                note: '高温下 O₂ 将 Fe(II) 氧化为 Fe₂O₃，将 Cr(III) 氧化为可溶的 CrO₄²⁻。',
              }
            : params.systemId === 'cu-ni-ext'
            ? {
                name: '硫化铜矿氧化焙烧脱硫反应式',
                latex: '2CuS + 3O_2 \\xlongequal{\\text{高温}} 2CuO + 2SO_2\\uparrow',
                note: '氧化焙烧将难溶硫化物转为可酸溶氧化物，SO₂ 尾气可吸收制酸。',
              }
            : params.systemId === 'ti-fe'
            ? {
                name: '钛铁矿浓硫酸酸解反应式',
                latex: 'FeTiO_3 + 2H_2SO_4 = TiOSO_4 + FeSO_4 + 2H_2O',
                note: '利用浓硫酸与钛铁矿反应，钛元素以 TiOSO₄ 形式进入溶液。',
              }
            : params.systemId === 'mg-ca'
            ? {
                name: '白云石稀盐酸酸溶反应式',
                latex: 'CaCO_3\\cdot MgCO_3 + 4H^+ = Ca^{2+} + Mg^{2+} + 2CO_2\\uparrow + 2H_2O',
                note: '必须使用稀盐酸而非硫酸，避免生成微溶 CaSO₄ 包裹矿粉。',
              }
            : {
                name: '矿石金属氧化物酸溶反应通式',
                latex: 'MO + 2H^+ = M^{2+} + H_2O',
                note: '利用稀硫酸与碱性氧化物反应，使金属元素进入溶液，难溶脉石留在滤渣中。',
              },
        ]
      : currentStep === 2
      ? [
          params.systemId === 'ti-fe'
            ? {
                name: '钛铁矿加铁屑还原反应式',
                latex: '2Fe^{3+} + Fe = 3Fe^{2+}',
                note: '逆向还原防止易水解的 Fe³⁺ 水解污染钛酸，Fe²⁺ 留在溶液中后续冷却结晶析出绿矾。',
              }
            : params.systemId === 'al-fe-si'
            ? {
                name: '【信息题素材】赤泥粗脱硅反应式',
                latex: 'Na^+ + [Al(OH)_4]^- + SiO_3^{2-} + H_2O = NaAlSiO_4\\cdot 2H_2O\\downarrow + 2OH^-',
                note: '【信息题素材】硅酸钠与四羟基合铝酸钠反应生成难溶水合铝硅酸钠沉淀，固液分离随赤泥去除。',
              }
            : params.systemId === 'li-fe-p'
            ? {
                name: '酸性介质下铁磷结合沉淀反应式',
                latex: 'Fe^{3+} + H_3PO_4 = FePO_4\\downarrow + 3H^+',
                note: '在 pH 2.0~2.5 下磷酸主要以 H₃PO₄/H₂PO₄⁻ 存在，形成高纯 FePO₄ 沉淀与 Li⁺ 彻底分离。',
              }
            : params.systemId === 'ni-co-li'
            ? {
                name: 'H₂O₂ 还原高价钴 (Co³⁺ → Co²⁺) 反应式',
                latex: '2LiCoO_2 + H_2O_2 + 3H_2SO_4 = 2CoSO_4 + Li_2SO_4 + O_2\\uparrow + 4H_2O',
                note: '此处 H₂O₂ 充当还原剂将难溶 Co(III) 还原为可溶 Co²⁺ 提高浸出率（O 元素被氧化为 O₂ 逸出）。',
              }
            : params.systemId === 'cr-fe'
            ? {
                name: '水浸液微调 pH 7~8 除铝硅反应式',
                latex: '[Al(OH)_4]^- + H^+ = Al(OH)_3\\downarrow + H_2O',
                note: 'Fe₂O₃ 在水浸第一步已过滤除去；微调 pH 7~8 同步沉除 [Al(OH)₄]⁻ 与 SiO₃²⁻。',
              }
            : {
                name: 'H₂O₂ 氧化 Fe²⁺ 离子方程式',
                latex: '2Fe^{2+} + H_2O_2 + 2H^+ = 2Fe^{3+} + 2H_2O',
                note: '将难沉淀的 Fe²⁺ 氧化为低 pH 即可沉淀完全的 Fe³⁺；还原产物为 H₂O，不增杂质。',
              },
        ]
      : currentStep === 3
      ? [
          params.systemId === 'al-fe-si'
            ? {
                name: '通过量 CO₂ 酸化沉淀四羟基合铝酸钠',
                latex: '[Al(OH)_4]^- + CO_2 = Al(OH)_3\\downarrow + HCO_3^-',
                note: '高考题眼：CO₂ 过量产物必然是 HCO₃⁻ 而非 CO₃²⁻；弱酸不会导致两性 Al(OH)₃ 重新溶解（终点 pH 约 7.0~8.5）。',
              }
            : params.systemId === 'cr-fe'
            ? {
                name: '重铬酸根酸化平衡转化反应式',
                latex: '2CrO_4^{2-} + 2H^+ \\rightleftharpoons Cr_2O_7^{2-} + H_2O',
                note: '加稀硫酸使平衡正移（黄→橙红）；严禁改用盐酸，防止 Cr₂O₇²⁻ 氧化 Cl⁻ 生成有毒 Cl₂。',
              }
            : params.systemId === 'cu-ni-ext'
            ? {
                name: '沉淀转化常数定量计算',
                latex: 'K = \\frac{K_{sp}(MnS)}{K_{sp}(CuS)} = \\frac{2.5 \\times 10^{-13}}{6.3 \\times 10^{-36}} \\approx 4.0 \\times 10^{22}',
                note: 'K ≫ 10⁵，转化极彻底；也可配合【信息题素材】HR 萃取平衡 Cu²⁺ + 2HR ⇌ CuR₂ + 2H⁺ 分离。',
              }
            : {
                name: '沉淀完全 pH 理论推导公式',
                latex: 'c(OH^-) = \\sqrt[n]{\\frac{K_{sp}}{10^{-5}}}, \\quad pH = 14 - pOH',
                note: '高考规定离子残余浓度 c ≤ 10⁻⁵ mol/L 即认为沉淀完全，由 Ksp 算出所需最小 pH。',
              },
          ...(!['al-fe-si', 'li-fe-p', 'ti-fe', 'cr-fe'].includes(params.systemId)
            ? [
                {
                  name: '高考答题规范：Fe³⁺ 完全沉淀 pH 演算步骤',
                  latex: 'c(OH^-) = \\sqrt[3]{\\frac{4.0 \\times 10^{-38}}{10^{-5}}} \\approx 1.59 \\times 10^{-11}\\text{ mol}\\cdot\\text{L}^{-1} \\implies pH = 14 - 10.80 = 3.20',
                  note: '标准采分规范：必须先写 c(OH⁻) 开方表达式与单位，再求 pOH，最后由 14 - pOH 得 pH=3.20。',
                },
              ]
            : []),
          {
            name: reagent === 'CO2' ? 'CO₂ 通入酸化沉淀反应' : `调控试剂反应 (${reagent})`,
            latex:
              reagent === 'MnO'
                ? 'MnO + 2H^+ = Mn^{2+} + H_2O'
                : reagent === 'ZnO'
                ? 'ZnO + 2H^+ = Zn^{2+} + H_2O'
                : reagent === 'CuO'
                ? 'CuO + 2H^+ = Cu^{2+} + H_2O'
                : reagent === 'MgO'
                ? 'MgO + 2H^+ = Mg^{2+} + H_2O'
                : reagent === 'CaCO3'
                ? ['mg-ca', 'ni-co-li'].includes(params.systemId)
                  ? 'CaCO_3 + 2H^+ = Ca^{2+} + CO_2\\uparrow + H_2O'
                  : 'CaCO_3 + 2H^+ + SO_4^{2-} = CaSO_4\\downarrow + CO_2\\uparrow + H_2O'
                : reagent === 'MnCO3'
                ? 'MnCO_3 + 2H^+ = Mn^{2+} + CO_2\\uparrow + H_2O'
                : reagent === 'ZnCO3'
                ? 'ZnCO_3 + 2H^+ = Zn^{2+} + CO_2\\uparrow + H_2O'
                : reagent === 'MgCO3'
                ? 'MgCO_3 + 2H^+ = Mg^{2+} + CO_2\\uparrow + H_2O'
                : reagent === 'Cu2(OH)2CO3'
                ? 'Cu_2(OH)_2CO_3 + 4H^+ = 2Cu^{2+} + CO_2\\uparrow + 3H_2O'
                : reagent === 'Na2CO3'
                ? 'CO_3^{2-} + 2H^+ = CO_2\\uparrow + H_2O'
                : reagent === 'NH3·H2O'
                ? 'NH_3\\cdot H_2O + H^+ = NH_4^+ + H_2O'
                : reagent === 'NaOH'
                ? 'OH^- + H^+ = H_2O'
                : reagent === 'CO2'
                ? '[Al(OH)_4]^- + CO_2 = Al(OH)_3\\downarrow + HCO_3^-'
                : reagent === 'H2SO4'
                ? '2CrO_4^{2-} + 2H^+ \\rightleftharpoons Cr_2O_7^{2-} + H_2O'
                : reagent === 'HCl'
                ? 'Cr_2O_7^{2-} + 6Cl^- + 14H^+ = 2Cr^{3+} + 3Cl_2\\uparrow + 7H_2O'
                : reagent === 'MnS'
                ? 'Cu^{2+} + MnS = CuS\\downarrow + Mn^{2+}'
                : reagent === 'HR'
                ? 'Cu^{2+} + 2HR \\rightleftharpoons CuR_2 + 2H^+'
                : reagent === 'Na2S'
                ? 'Cu^{2+} + S^{2-} = CuS\\downarrow'
                : `${reagent} + 2H^+ = \\text{阳离子} + H_2O`,
            note:
              reagent === 'CO2'
                ? '拜耳法碱液通入过量 CO₂ 酸化，生成高纯 Al(OH)₃ 沉淀而不会回溶。'
                : reagent === 'HR'
                ? '【信息题素材】有机萃取剂 HR：调高 pH 萃取 Cu²⁺，加酸反萃取回收，有机相循环。'
                : '选用与主产品匹配的试剂实现分离转化，严控不引入难除新杂质。',
          },
        ]
      : [
          params.systemId === 'li-fe-p'
            ? {
                name: '90℃ 高温反常加热沉锂反应式',
                latex: '2Li^+ + CO_3^{2-} \\xlongequal{90^\\circ C} Li_2CO_3\\downarrow',
                note: '反常溶解度：Li₂CO₃ 溶解度随温度升高而减小，90℃ 加热沉淀析出率最高，趁热过滤防降温回溶！',
              }
            : params.systemId === 'al-fe-si'
            ? {
                name: '氢氧化铝高温煅烧脱水 (TG 残留 65.4%)',
                latex: '2Al(OH)_3 \\xlongequal{\\text{高温}} Al_2O_3 + 3H_2O',
                note: '高温热分解脱水，理论残留质量分数 102/156 ≈ 65.4%，失重 34.6%。',
              }
            : params.systemId === 'mg-ca'
            ? {
                name: '氢氧化镁高温煅烧脱水 (TG 残留 69.1%)',
                latex: 'Mg(OH)_2 \\xlongequal{\\text{高温}} MgO + H_2O',
                note: '高温热分解脱水，理论残留质量分数 40.3/58.3 ≈ 69.1%，失重 30.9%。',
              }
            : params.systemId === 'fe-cu-zn'
            ? {
                name: '过量锌粉置换深度除铜反应式',
                latex: 'Zn + Cu^{2+} = Zn^{2+} + Cu\\downarrow',
                note: 'Cu²⁺ 完全沉淀 pH(≈6.7) 高于 Zn²⁺ 起沉点(≈6.1)，无法靠调 pH 分离，故加 Zn 置换除去 Cu。',
              }
            : params.systemId === 'ti-fe'
            ? {
                name: '偏钛酸煅烧制备钛白粉反应式',
                latex: 'H_2TiO_3 \\xlongequal{\\text{高温}} TiO_2 + H_2O',
                note: '工序三析出的偏钛酸沉淀洗涤后高温煅烧得高纯 TiO₂；母液冷却结晶副产绿矾 FeSO₄·7H₂O。',
              }
            : params.systemId === 'fe-al-mn'
            ? {
                name: '一水硫酸锰高温蒸发结晶 (物理相变)',
                latex: 'MnSO_4\\text{(aq)} + H_2O \\xrightarrow{>80^\\circ C\\text{ 蒸发浓缩}} MnSO_4\\cdot H_2O\\text{(s)}',
                note: 'MnSO₄·H₂O 在 >40℃ 溶解度随温升高降低，趁热过滤防止降温回溶或转晶为多水合物。',
              }
            : params.systemId === 'cr-fe'
            ? {
                name: '复分解结晶制备重铬酸钾反应式',
                latex: 'Na_2Cr_2O_7 + 2KCl = K_2Cr_2O_7\\downarrow + 2NaCl',
                note: 'K₂Cr₂O₇ 溶解度随温度陡增而 NaCl 平缓：蒸发浓缩、趁热过滤除 NaCl，再冷却结晶得 K₂Cr₂O₇。',
              }
            : params.systemId === 'cu-ni-ext'
            ? {
                name: 'HCl 气流中加热脱水抑制 Ni²⁺ 水解',
                latex: 'NiCl_2\\cdot 6H_2O \\xlongequal{\\text{HCl 气流·}\\Delta} NiCl_2 + 6H_2O',
                note: '干燥 HCl 气流可抑制 NiCl₂ + 2H₂O ⇌ Ni(OH)₂ + 2HCl 水解平衡正移并带走水蒸气。',
              }
            : {
                name: '硫酸盐晶体冷却结晶析出 (物理相变)',
                latex: 'CuSO_4\\text{(aq)} + 5H_2O \\xrightarrow{\\text{冷却结晶}} CuSO_4\\cdot 5H_2O\\text{(s)}',
                note: '易溶盐结晶析出属物理相变，不标注沉淀符号 ↓，通过控制降温速率获得大颗粒晶体。',
              },
        ]),
  ]

  // 3. 高考要点总结与标准答题模板 (随工序 activeStep 精准同步聚焦)
  const gaokaoPoints = [
    ...(currentStep === 1
      ? [
          {
            text: '【提高浸出率的四项高考满分措施】：① 矿石粉碎研磨（增大固液接触面积，加快反应速率）；② 适当提高酸浸温度；③ 充分搅拌反应液；④ 适当提高酸的浓度。',
            importance: 'gaokao' as const,
          },
          {
            text: '【浸出温度选择原则】：温度过低反应速率慢、浸出率低；温度过高会导致酸挥发损耗、能耗增大或特定试剂（如 H₂O₂）受热分解。',
            importance: 'basic' as const,
          },
        ]
      : currentStep === 2
      ? [
          {
            text: '【为什么除杂前必须氧化 Fe²⁺】：Fe²⁺ 完全沉淀需 pH≥8.95，已超过许多金属析出点，直接调碱会造成严重共沉淀；氧化成 Fe³⁺ 后在 pH 3.2 即可完全沉淀，拉开纯净分离窗口。',
            importance: 'gaokao' as const,
          },
          {
            text: '【绿色氧化剂 H₂O₂ 的高考满分评价】：还原产物为 H₂O，绿色环保且不引入任何难除的新杂质离子。',
            importance: 'basic' as const,
          },
        ]
      : currentStep === 3
      ? [
          {
            text: '【调 pH 不增杂原则】：选用主产品金属的氧化物、氢氧化物或碳酸盐（如 MnO、ZnO、MgO），消耗 H⁺ 提高 pH，同时不引入难除的新杂质。',
            importance: 'gaokao' as const,
          },
          {
            text: '【安全 pH 区间确定原则】：下限保证杂质离子完全沉淀（残余 c ≤ 10⁻⁵ mol/L），上限防止主目标产物发生沉淀析出损失，或防止 Al(OH)₃ 发生两性反溶。',
            importance: 'gaokao' as const,
          },
        ]
      : [
          params.systemId === 'li-fe-p'
            ? {
                text: '【磷酸铁锂反常溶解度趁热过滤绝杀考点】：Li₂CO₃ 具有特殊的负温度溶解度系数（温度越高溶解度越小）。故采用 80~90℃ 高温加纯碱沉锂，并必须“趁热过滤”和“热水洗涤”，既可除去可溶性硫酸钠杂质，又最大程度减少产物溶解损耗！',
                importance: 'gaokao' as const,
              }
            : params.systemId === 'al-fe-si'
            ? {
                text: '【拜耳法通入 CO₂ 酸化标准答题语】：通入过量 CO₂ 产物为 Al(OH)₃ 沉淀和可溶性碳酸氢钠；因碳酸酸性弱，过量也不会导致两性 Al(OH)₃ 重新溶解，沉淀完全且产率高。',
                importance: 'gaokao' as const,
              }
            : {
                text: '【蒸发浓缩与趁热过滤两大核心目的】：① 溶解度随温度升高显著增大的物质采用降温结晶；② 趁热过滤能防止目标产物随温度降低析出损失，或防止高温下未析出的杂质混入晶体。',
                importance: 'gaokao' as const,
              },
          {
            text: '【无水乙醇洗涤晶体的三大目的】：① 洗去晶体表面附着的可溶性杂质；② 减少晶体在洗涤剂中的溶解损耗（醇溶性低）；③ 无水乙醇易挥发，便于晶体快速干燥。',
            importance: 'hard' as const,
          },
          {
            text: '【检验沉淀洗涤干净的标准四步法】：① 取少许最后一次洗涤滤液于试管中；② 滴加指示剂试剂（如硝酸酸化的 BaCl₂ 或 AgNO₃）；③ 若无白色沉淀生成；④ 说明沉淀已洗涤干净。',
            importance: 'gaokao' as const,
          },
        ]),
  ]

  // 4. 易错警示 (全面联动试剂选择、氧化状态与 pH 偏离)
  const currentReagentEval = chemistry.reagentEvaluations.find((r) => r.reagent === reagent)

  const hasFeOxidationStep = ['fe-al-mn', 'fe-cu-zn', 'mg-ca', 'cu-fe', 'cu-ni-ext'].includes(params.systemId)

  const warnings = [
    ...(!isOxidized && hasFeOxidationStep
      ? [
          {
            text: '【严重共沉淀隐患】：未加充分 H₂O₂，Fe²⁺ 沉淀完全需 pH≥8.95，已高于目标离子开始沉淀点，两者严重共沉淀！必须先氧化为 Fe³⁺。',
            level: 'danger' as const,
          },
        ]
      : []),
    ...(!isOxidized && params.systemId === 'ni-co-li'
      ? [
          {
            text: '【还原浸出不足】：H₂O₂ 投料不足，难溶 Co(III) 无法充分还原为可溶 Co²⁺，正极浸出率显著降低！',
            level: 'warning' as const,
          },
        ]
      : []),
    ...(!chemistry.hasSafeRange
      ? [
          {
            text: '【无可行分离窗口】：杂质完全沉淀所需 pH 已高于目标离子耐受上限，直接调 pH 必导致产物损失！',
            level: 'danger' as const,
          },
        ]
      : !isPhInSafeRange
      ? [
          {
            text:
              pH < safePhRange[0]
                ? `【沉淀除杂不完全】：当前 pH=${pH.toFixed(1)} < ${safePhRange[0]}，杂质 Fe³⁺/Al³⁺ 余量浓度 > 10⁻⁵ mol/L！`
                : `【产物沉淀损失 / 两性反溶】：当前 pH=${pH.toFixed(1)} > ${safePhRange[1]}，主产物已发生沉淀析出，或 Al(OH)₃ 两性反溶！`,
            level: 'warning' as const,
          },
        ]
      : []),
    ...(currentReagentEval && !currentReagentEval.isRecommended && currentReagentEval.warning
      ? [
          {
            text:
              reagent === 'NaOH'
                ? `【高考评价失分】：NaOH 是强碱，缺乏难溶碱的“自限性”，易造成局部过碱引起 Al(OH)₃ 两性反溶与主产物沉淀损耗；且引入 Na⁺ 无法结晶分离，高考试卷判 0 分！`
                : `【试剂违背不增杂原则】：当前选用 ${reagent}，${currentReagentEval.warning}。`,
            level: 'danger' as const,
          },
        ]
      : []),
  ]

  return (
    <div className="w-full p-3.5 bg-white border-l border-slate-200 flex flex-col gap-3">
      {/* 元素走向追踪矩阵 (高考工艺流程核心思维模型，恒定顶置锚点) */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            全流程元素走向追踪矩阵 (高考解题主干)
          </h4>
          <span className="text-[10px] text-slate-400 font-mono">抓主线 · 盯杂质</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-medium">
                <th className="py-1 pl-1 font-normal">元素角色</th>
                <th className="py-1 font-normal">初始物相</th>
                <th className="py-1 font-normal">浸出形态</th>
                <th className="py-1 font-normal">分离工序</th>
                <th className="py-1 pr-1 font-normal">最终去向</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {elementFates.map((item) => (
                <tr
                  key={item.element}
                  className={`hover:bg-slate-100/60 transition-colors ${
                    item.isTarget ? 'bg-emerald-50/70 font-semibold text-emerald-900' : 'text-slate-700'
                  }`}
                >
                  <td className="py-1.5 pl-1 flex items-center gap-1">
                    {item.isTarget && <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />}
                    <span>{item.element}</span>
                  </td>
                  <td className="py-1.5 font-mono text-[10px]">{item.rawState}</td>
                  <td className="py-1.5 font-mono text-[10px] text-slate-600">{item.leachState}</td>
                  <td className="py-1.5 text-[10.5px]">{item.separationStep}</td>
                  <td className="py-1.5 pr-1 font-mono text-[10px] text-slate-600">{item.finalState}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 当前工序专属答题采分卡 (与左中屏 activeStep 强联动) */}
      <div className="bg-indigo-50/50 border border-indigo-200 rounded-xl p-3 shadow-xs flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
            当前工序必考设问
          </span>
          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-indigo-100 text-indigo-700">
            满分答题规范
          </span>
        </div>
        <p className="text-xs font-semibold text-slate-800 leading-snug">
          {activeStepInfo.coreQuestion}
        </p>

        <div className="p-2 rounded-lg bg-white border border-indigo-100 text-xs text-slate-700 leading-relaxed flex items-start gap-1.5">
          <Award className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <strong className="text-indigo-900 font-bold block mb-0.5">采分点标答：</strong>
            <span>{activeStepInfo.scoringAnswer}</span>
          </div>
        </div>
      </div>

      {/* 高考解题全景决策与四维自查矩阵 (点击展开/折叠，赋能系统理解记忆与提分) */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden shadow-xs transition-all">
        <button
          type="button"
          onClick={() => setShowMatrix((prev) => !prev)}
          className="w-full p-2.5 flex items-center justify-between text-left hover:bg-slate-100/70 transition-colors"
        >
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
            <span className="text-xs font-bold text-slate-800">
              高考工艺流程四维解题与自查矩阵 (点击背诵)
            </span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
            <span>{showMatrix ? '收起矩阵' : '展开矩阵'}</span>
            {showMatrix ? (
              <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            )}
          </div>
        </button>

        {showMatrix && (
          <div className="p-3 pt-1 border-t border-slate-200 flex flex-col gap-2.5 text-xs">
            <div className="p-2 rounded bg-indigo-50/60 border border-indigo-100 text-indigo-900 leading-snug">
              <strong className="font-semibold block mb-0.5">矩阵记忆导读：</strong>
              高中化学工艺流程题（14~15分）核心由这 4 个维度的正交组合构成。先看原料特征与杂质价态，再定分离 pH 窗口与纯化提取方式。
            </div>

            <div className="flex flex-col gap-2">
              <div className="p-2 rounded bg-white border border-slate-200">
                <div className="font-bold text-slate-800 mb-0.5 text-[11.5px] text-indigo-700">
                  维度一 · 原料破矿与浸出动力学
                </div>
                <div className="text-slate-600 leading-relaxed text-[11px]">
                  <strong>可选项：</strong> 粗块/细粉 · 常温/60~80℃ · 稀硫酸/盐酸/碱浸 · 是否加还原剂。<br />
                  <strong>提分标答：</strong> 矿石粉碎增大固液接触面积加快浸出；升高温度加快反应速率，但过高会导致酸挥发或氧化剂分解。
                </div>
              </div>

              <div className="p-2 rounded bg-white border border-slate-200">
                <div className="font-bold text-slate-800 mb-0.5 text-[11.5px] text-indigo-700">
                  维度二 · 氧化还原与价态调控 (打开分离窗口)
                </div>
                <div className="text-slate-600 leading-relaxed text-[11px]">
                  <strong>可选项：</strong> H₂O₂ 绿色氧化 / 铁屑还原 / 还原剂当量 (100%充分 vs 不足)。<br />
                  <strong>提分标答：</strong> 将难沉淀的 Fe²⁺ 氧化为 Fe³⁺，使沉淀完全 pH 由 8.95 降至 3.20，拉开与主金属分离的安全 pH 窗口；H₂O₂ 产物为水，不增新杂质。
                </div>
              </div>

              <div className="p-2 rounded bg-white border border-slate-200">
                <div className="font-bold text-slate-800 mb-0.5 text-[11.5px] text-indigo-700">
                  维度三 · Ksp 沉淀溶解平衡与调 pH 不增杂
                </div>
                <div className="text-slate-600 leading-relaxed text-[11px]">
                  <strong>可选项：</strong> 主产物氧化物/碳酸盐 · 强碱 NaOH · 目标安全 pH 区间。<br />
                  <strong>提分标答：</strong> 消耗 H⁺ 促进杂质水解沉淀，引入阳离子为主产物离子（不引杂）；下限保证杂质 c≤10⁻⁵ mol/L，上限防止目标离子析出损失。
                </div>
              </div>

              <div className="p-2 rounded bg-white border border-slate-200">
                <div className="font-bold text-slate-800 mb-0.5 text-[11.5px] text-indigo-700">
                  维度四 · 结晶分离、洗涤检验与质量闭环
                </div>
                <div className="text-slate-600 leading-relaxed text-[11px]">
                  <strong>可选项：</strong> 蒸发浓缩冷却结晶 / 趁热过滤 · 冷水洗 / 无水乙醇洗。<br />
                  <strong>提分标答：</strong> 乙醇洗涤洗去杂质、降低晶体在水中的溶解损耗且易挥发速干；取最后一次洗涤液滴加试剂无沉淀证明洗净。
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 统一 ChemistryPanel 展示定量量、公式、高考答题模板与警示 (scrollable={false} 杜绝双层嵌套滚动条) */}
      <ChemistryPanel
        scrollable={false}
        quantities={quantities}
        formulas={formulas}
        gaokaoPoints={gaokaoPoints}
        warnings={warnings}
      />
    </div>
  )
}
