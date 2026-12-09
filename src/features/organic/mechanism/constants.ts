import { ATOM_COLORS as CPK_ATOM_COLORS, CANVAS_COLORS, CHEMISTRY_COLORS } from '@/theme'
import type { ReactionMechanismType } from './types'
import {
  EXTENDED_MECHANISM_DETAILS,
  EXTENDED_CONTRAST_MATRICES,
  EXTENDED_TEACHING_GUIDES,
  getExtendedMechanismQuantities,
  getExtendedMechanismFormulas,
  getExtendedMechanismWarnings,
  getExtendedMechanismGaokaoPoints,
  getExtendedMechanismMnemonic,
  getExtendedMechanismFormulaBadge,
} from './extendedMechanisms'

export const ATOM_COLORS = {
  carbon: CPK_ATOM_COLORS.C,
  hydrogen: CANVAS_COLORS.grid, // 浅灰替代纯白 CPK H，保证白底 SVG 无描边球体可见
  oxygen: CPK_ATOM_COLORS.O,
  nitrogen: CPK_ATOM_COLORS.N,
  chlorine: CPK_ATOM_COLORS.Cl,
  bromine: CPK_ATOM_COLORS.Br,
}

export const BOND_COLORS = {
  single: CANVAS_COLORS.trackHistory,
  double: CANVAS_COLORS.textMuted,
  cleaved: CHEMISTRY_COLORS.reverseDirection,
  formed: CHEMISTRY_COLORS.amount,
}

export const REACTION_COLORS = {
  cleavage: CHEMISTRY_COLORS.reverseDirection,
  formation: CHEMISTRY_COLORS.amount,
}

export const MECHANISM_DETAILS: Record<
  number,
  {
    id: ReactionMechanismType
    name: string
    subtitle: string
    cleavageFormula: string
    ruleTip: string
    is18OSSupported?: boolean
    hasSubstrateVariant?: boolean
  }
> = {
  0: {
    id: 'addition',
    name: '烯烃与二烯烃加成机理',
    subtitle: 'π 键断裂、马氏规则与共轭 1,4-加成',
    cleavageFormula: 'CH₃-CH=CH₂ + HCl → CH₃-CHCl-CH₃ (主产物)',
    ruleTip: '【教材主线】不对称烯烃加成（【信息题素材】马氏规则）H 优先加到含氢较多的双键碳上；1,3-丁二烯与 Br₂ 低温主要 1,2-加成，较高温度主要 1,4-加成。',
    hasSubstrateVariant: true,
  },
  1: {
    id: 'elimination',
    name: '卤代烃消去与水解取代',
    subtitle: 'C-X/C-OH 键与 β-H 断裂',
    cleavageFormula: 'CH₃CH₂CHBrCH₃ + NaOH → CH₃CH=CHCH₃ + NaBr + H₂O (醇溶液, Δ)',
    ruleTip: '【教材主线】NaOH 醇溶液加热断裂 C—Br 与相邻 β-C—H 键生成烯烃（【信息题素材】扎伊采夫规则：氢优先从含氢较少的 3 号 β-C 脱去生成 2-丁烯）；NaOH 水溶液则发生取代水解生成 2-丁醇。',
  },
  2: {
    id: 'oxidation',
    name: '醇的催化氧化机制',
    subtitle: 'α-H 条件与脱氢氧化',
    cleavageFormula: '2CH₃CH₂OH + O₂ → 2CH₃CHO + 2H₂O (Cu, Δ)',
    ruleTip: '【教材主线】断裂 O—H 键与 α-C 上的 C—H 键（绝不断 C—O 键）。伯醇氧化为醛，仲醇氧化为酮，叔醇无 α-H 无法被催化氧化！',
    hasSubstrateVariant: true,
  },
  3: {
    id: 'esterification',
    name: '酯化与酯的水解机制',
    subtitle: '酸脱羟基 (-OH) 醇脱氢 (-H) 与酚酯水解',
    cleavageFormula: 'CH₃COOH + CH₃CH₂¹⁸OH ⇌ CH₃CO¹⁸OCH₂CH₃ + H₂O',
    ruleTip: '【教材主线】乙酸脱去羟基 (-OH)，乙醇脱去氢原子 (-H)；水中的 O 来自羧酸，乙酸乙酯中的 ¹⁸O 来自乙醇。酚酯碱性水解时，1 mol 酚酯消耗 2 mol NaOH。',
    is18OSSupported: true,
  },
  4: {
    id: 'phenol',
    name: '酚羟基邻对位活化机制',
    subtitle: '酚羟基活化邻对位 C-H (溴代与缩聚)',
    cleavageFormula: 'C₆H₅OH + 3Br₂ → 2,4,6-三溴苯酚↓ + 3HBr',
    ruleTip: '【教材主线】酚羟基与苯环相互影响，使苯环邻、对位 (2,4,6位) C—H 键活化，极易与浓溴水发生三取代生成白色沉淀，或与 HCHO 在酸/碱催化下发生缩聚生成酚醛树脂。',
  },
  5: {
    id: 'peptide',
    name: '肽键生成与水解机制',
    subtitle: 'C-N 键形成与切断水解',
    cleavageFormula: 'H₂N-CH₂-COOH + H₂N-CH(CH₃)-COOH → 二肽 + H₂O',
    ruleTip: '【教材主线】羧基脱 —OH 与氨基脱 —H 生成 —CO—NH— (肽键)；酸/碱催化水解时在 —CO—NH— 中的 C—N 单键处切断（常规缩合与酸/碱催化水解条件不同，不互为可逆反应，高中方程式一般用 → 表示）。',
  },
  ...EXTENDED_MECHANISM_DETAILS,
}

export const CONTRAST_MATRICES = [
  {
    mechanism: 1,
    title: '【教材主线】溶剂竞争：消去反应 vs 水解取代',
    reactionA: '消去：2-溴丁烷 + NaOH 醇溶液加热 → 2-丁烯 (主产物) + NaBr + H₂O',
    reactionB: '取代：2-溴丁烷 + NaOH 水溶液加热 → 2-丁醇 + NaBr',
    memoryTip: '口诀：“醇出双键水出醇”。醇溶液强碱促消去，【信息题素材】扎伊采夫少氢脱氢。',
  },
  {
    mechanism: 3,
    title: '【教材主线】断键位点：酯化脱水 vs 酯基/酚酯水解',
    reactionA: '酯化：酸脱羟基 (-OH) 醇脱氢 (-H)，切断羧基 C—O 键生成酯与水',
    reactionB: '水解：切断酯基 C—O 单键；1 mol 酚酯与足量 NaOH 共热消耗 2 mol NaOH（生成羧酸钠与酚钠）',
    memoryTip: '口诀：“酸脱羟基醇脱氢，水断单键定去向；酚酯碱解耗两碱”。¹⁸O 示踪进入酯基醚氧位。',
  },
  {
    mechanism: 2,
    title: '【教材主线】氧化前提：伯醇/仲醇 vs 叔醇',
    reactionA: '能氧化：伯醇 (-CH₂OH) 氧化为醛；仲醇 (-CH(OH)-) 氧化为酮',
    reactionB: '不氧化：叔醇 (R₃C—OH / 连羟基碳上无 H)，催化加热不被氧化',
    memoryTip: '口诀：“相连碳上找氢原子，双氢成醛单氢酮，无氢不反应”。',
  },
  {
    mechanism: 0,
    title: '烯烃加成对比：【信息题素材】马氏/反马氏 vs 【教材主线】共轭二烯 1,2/1,4-加成',
    reactionA: '【信息题素材】无氧马氏 H 加在含 H 多碳上；过氧化物仅使 HBr 发生反马氏加成',
    reactionB: '【教材主线】1,3-丁二烯 + Br₂：低温主产物为 1,2-加成，较高温度主产物为 1,4-加成（中间生成新 C=C）',
    memoryTip: '口诀：“无氧马氏 H 多多，有氧反马仅 HBr；共轭二烯 1,4 加，双键移至二三位”。',
  },
  {
    mechanism: 4,
    title: '【教材主线】羟基性质分化：酚羟基 vs 醇羟基',
    reactionA: '酚羟基 (-OH 连苯环)：显弱酸性（能与 NaOH 反应，不与 NaHCO₃ 反应），且使苯环邻对位 C—H 活化易溴代/缩聚',
    reactionB: '醇羟基 (-OH 连饱和碳)：呈中性不与 NaOH 反应，但可与 Na 置换放 H₂ 并可催化氧化',
    memoryTip: '口诀：“酚羟弱酸可中和，邻对活化易溴代；遇甲醛能缩聚，沉淀颜色一眼辨”。',
  },
  {
    mechanism: 5,
    title: '【教材主线】条件区分：脱水缩合 vs 酸/碱催化水解',
    reactionA: '酸性水解：稀酸加热切断肽键 C—N 键，氨基以 —NH₃⁺ 盐形式存在',
    reactionB: '碱性水解：NaOH 溶液加热切断肽键 C—N 键，羧基转化为 —COO⁻ 钠盐',
    memoryTip: '口诀：“缩合断 O—H/C—OH 拼成肽，酸水解氨基成盐碱水解羧成盐”。',
  },
  ...EXTENDED_CONTRAST_MATRICES,
]

export const GAOKAO_ADVANCED_TIPS = [
  {
    title: '【信息题素材】新高考催化循环机理图读图 3 原则',
    points: [
      '① 判角色：循环全程存在且再生的微粒为催化剂；箭头进环为反应物，箭头出环为生成物；中途生成又耗尽为中间体。',
      '② 判氧化/还原：依据循环图标注的原子价态升降或得失氢/氧原子变化，直接判定该步是氧化还是还原。',
      '③ 判决速步：配套能量图（势能-反应历程图）中过渡态能垒最高、活化能 Ea 最大的基元步骤为决速步。',
    ],
  },
  {
    title: '【信息题素材】陌生信息反应“标号-断键-拼合”通法',
    points: [
      '① 标骨架号：将信息反应物与生成物各碳原子标注 1,2,3... 编号，找出不变的母体碳链。',
      '② 定断键点：比对已知反应物与生成物结构，用虚线标出反应中断裂的旧键与新生成的共价键。',
      '③ 极性对接：寻找极性键断键位点（如羰基碳 δ⁺ 与负电基团），精准对接拼装成环或延伸碳链。',
    ],
  },
]

export const MECHANISM_TEACHING_GUIDES: Record<
  number,
  { condition: string; coreQuestion: string; observationGuide: string }
> = {
  0: {
    condition: '单烯烃加成：常温无过氧化物；1,3-丁二烯加成：区分低温 (1,2-加成) 与较高温度 (1,4-加成)',
    coreQuestion: 'HCl 中的 H 优先加在 1号碳还是 2号碳？1,3-丁二烯 1,4-加成时新双键出现在哪里？',
    observationGuide: '点击【断键过渡】观察 π 键打开；切换【1,3-丁二烯 1,4-加成】观察两侧 π 键打开、中间 2,3 位重组新 C=C 双键。',
  },
  1: {
    condition: '强碱性环境 (NaOH)，加热共热。注意区分【醇溶液】与【水溶液】！',
    coreQuestion: '2-溴丁烷主要脱去 1号碳还是 3号碳上的氢原子？切换为水溶液会发生什么？',
    observationGuide: '观察 NaOH 醇溶液脱去 C—Br 与 β-C—H 生成烯烃；切换【水溶液/取代】观察 —OH 直接取代 Br 成醇。',
  },
  2: {
    condition: 'Cu 或 Ag 催化剂，加热 (200~300℃)，空气或氧气（Cu 先氧化为 CuO，再被乙醇还原回 Cu）',
    coreQuestion: '醇催化氧化的微观本质是什么？为什么叔丁醇无法被催化氧化？',
    observationGuide: '观察断键必须同时断裂 O—H 键和 α-C 上的 C—H 键；切换至【叔丁醇反例】可观察到 α-C 无氢脱出导致反应终止。',
  },
  3: {
    condition: '酯化：浓硫酸催化并吸水、加热（长导管斜向冷凝，饱和 Na₂CO₃ 吸收）；酚酯碱解：NaOH 溶液共热',
    coreQuestion: '水分子中的氧原子来自乙酸还是乙醇？为什么 1 mol 乙酸苯酯能消耗 2 mol NaOH？',
    observationGuide: '切换【酯化 ¹⁸O 示踪】与【酚酯碱解耗 2 NaOH】，观察 ¹⁸O 归宿及酚羟基消耗第 2 mol NaOH 的过程。',
  },
  4: {
    condition: '浓溴水（常温无需催化剂）；酚醛缩聚（酸催化苯酚过量得线型，碱催化甲醛过量得体型）',
    coreQuestion: '为什么苯酚比苯更容易发生邻对位三取代？苯酚与甲醛缩聚时断哪些键？',
    observationGuide: '切换【浓溴水三取代】与【酚醛缩聚】，观察邻/对位 C—H 键活化断键及 —CH₂— 亚甲基桥连。',
  },
  5: {
    condition: '缩合需一定脱水条件；水解需稀酸或 NaOH 溶液加热（常规缩合与酸/碱水解条件不同，不互为可逆反应，高中一般用单向箭头 →）',
    coreQuestion: '多肽或蛋白质完全水解时，切断的化学键位点在哪里？酸/碱水解产物存在形式有何不同？',
    observationGuide: '切换【脱水缩合】与【酸/碱水解断 C—N 键】，观察肽键 —CO—NH— 的拼合与切断。',
  },
  ...EXTENDED_TEACHING_GUIDES,
}

export function getMechanismQuantities(
  mechanism: number,
  stage: number,
  show18O: number,
  useTertiary: number,
  solventMode: number = 0,
  conditionMode: number = 0
) {
  if (mechanism >= 6) {
    return getExtendedMechanismQuantities(mechanism, stage, conditionMode)
  }
  const stageLabels = ['基态反应物 (分子完整)', '断键过渡态 ✂ (吸热达能垒最高点)', '产物已生成 ✓ (成键放热达稳定态)']
  const stageNames = ['旧化学键完整', '旧键断裂/新键形成中', '稳态终产物生成']

  switch (mechanism) {
    case 0:
      if (conditionMode === 1) {
        return [
          { label: '反应历程阶段', value: stageLabels[stage], unit: stageNames[stage] },
          { label: '共轭加成方式', value: '1,4-加成 (较高温度)', unit: '【教材主线】' },
          { label: '断键与成键', value: '断 2 个 π 键，2,3 位成新双键', unit: '得 1,4-二溴-2-丁烯' },
        ]
      }
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: stageNames[stage] },
        { label: '加成定向规律', value: 'H 加在 1号碳 (H多)', unit: '马氏规则（信息题素材）' },
        { label: '断键类型', value: '断裂 π 键', unit: '保持 σ 键骨架' },
        { label: '主产物', value: '2-氯丙烷', unit: '1-氯丙烷为次产物' },
      ]
    case 1:
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: stageNames[stage] },
        { label: '反应溶剂条件', value: solventMode === 1 ? 'NaOH 水溶液 (取代)' : 'NaOH 醇溶液 (消去)', unit: solventMode === 1 ? '水解生成 2-丁醇' : '消去生成 2-丁烯' },
        { label: solventMode === 1 ? '取代反应特点' : '【信息题素材】消去选择性', value: solventMode === 1 ? '羟基取代 Br 原子' : '脱 3号碳 (H较少)', unit: solventMode === 1 ? '无消去产物' : '2-丁烯为主要产物' },
        { label: '切断化学键', value: solventMode === 1 ? '切断 C—Br 单键' : '切断 C—Br 与 β-C—H', unit: '醇出双键水出醇' },
      ]
    case 2:
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: stageNames[stage] },
        { label: '底物类型', value: useTertiary === 1 ? '叔丁醇 (叔醇)' : '乙醇 (伯醇)', unit: useTertiary === 1 ? '无 α-H' : '含 2个 α-H' },
        { label: '断键要求', value: 'O—H 键 + α-C—H 键', unit: '共失 2H 氧化为 C=O' },
        { label: '反应活性', value: useTertiary === 1 ? '❌ 无法催化氧化' : '✓ 氧化为乙醛', unit: 'Cu/Δ 催化脱氢' },
      ]
    case 3:
      if (conditionMode === 1) {
        return [
          { label: '反应历程阶段', value: stageLabels[stage], unit: stageNames[stage] },
          { label: '反应类型', value: '酚酯碱性彻底水解', unit: '【教材主线】' },
          { label: '耗碱定量比', value: '1 mol 酚酯 ~ 2 mol NaOH', unit: '生成羧酸钠 + 酚钠' },
        ]
      }
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: stageNames[stage] },
        { label: '断键成键特征', value: '酸脱羟基 醇脱氢', unit: 'C—O 单键切断' },
        { label: '¹⁸O 示踪状态', value: show18O === 1 ? '示踪高亮开启' : '常规模式', unit: '进入酯分子' },
        { label: '反应可逆性', value: '可逆反应 (⇌)', unit: '浓硫酸催化并吸水' },
      ]
    case 4:
      if (conditionMode === 1) {
        return [
          { label: '反应历程阶段', value: stageLabels[stage], unit: stageNames[stage] },
          { label: '反应类型', value: '苯酚与甲醛缩聚', unit: '【教材主线】' },
          { label: '断键位点', value: '苯酚邻位 C—H 与醛基 C=O', unit: '生成酚醛树脂 + H₂O' },
        ]
      }
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: stageNames[stage] },
        { label: '基团活化效应', value: '羟基活化苯环邻对位', unit: '邻对位 C—H 易取代' },
        { label: '断键位置', value: '2,4,6 位 C—H 键', unit: '取代反应' },
        { label: '特征沉淀', value: '2,4,6-三溴苯酚↓', unit: '白色不溶沉淀' },
      ]
    case 5:
      if (conditionMode === 1) {
        return [
          { label: '反应历程阶段', value: stageLabels[stage], unit: stageNames[stage] },
          { label: '反应类型', value: '二肽酸/碱水解', unit: '【教材主线】' },
          { label: '水解断键', value: '切断肽键 C—N 单键', unit: '酸性成铵盐 / 碱性成钠盐' },
        ]
      }
      return [
        { label: '反应历程阶段', value: stageLabels[stage], unit: stageNames[stage] },
        { label: '核心官能团', value: '肽键 / 酰胺键', unit: '—CO—NH—' },
        { label: '缩合断键', value: '羧基脱 —OH，氨基脱 —H', unit: '生成 1 mol H₂O' },
        { label: '反应方向写法', value: '缩合与酸/碱水解条件不同', unit: '高中一般用 →' },
      ]
    default:
      return []
  }
}

export function getMechanismFormulas(
  mechanism: number,
  stage: number,
  _show18O: number,
  useTertiary: number,
  solventMode: number = 0,
  conditionMode: number = 0
) {
  if (mechanism >= 6) {
    return getExtendedMechanismFormulas(mechanism, stage, conditionMode)
  }
  switch (mechanism) {
    case 0:
      if (conditionMode === 1) {
        if (stage === 0) {
          return [{ name: '【教材主线】共轭二烯烃反应物', latex: '\\mathrm{CH_2{=}CH{-}CH{=}CH_2 + Br_2}', condition: '较高温度主发 1,4-加成（低温主发 1,2-加成）', note: '1,3-丁二烯含两个共轭双键，存在 1,2-加成与 1,4-加成竞争。' }]
        }
        if (stage === 1) {
          return [{ name: '【教材主线】1,4-加成断键重组过渡', latex: '\\mathrm{CH_2{=}CH{-}CH{=}CH_2 + Br{-}Br} \\longrightarrow [\\text{断 } 2\\text{ 个 }\\pi\\text{ 键，2,3 位重组 }\\mathrm{C{=}C}]', condition: '1,4-位各接 1 个 Br 原子', note: '两个原双键的 π 键打开，电子重新分布于 2,3 号碳之间形成新双键。' }]
        }
        return [{ name: '【教材主线】1,3-丁二烯 1,4-加成总方程式', latex: '\\mathrm{CH_2{=}CH{-}CH{=}CH_2 + Br_2} \\longrightarrow \\mathrm{CH_2Br{-}CH{=}CH{-}CH_2Br}', condition: '主产物 1,4-二溴-2-丁烯', note: '1,2-加成产物为 CH₂Br-CHBr-CH=CH₂，二者互为同分异构体。' }]
      }
      if (stage === 0) {
        return [{ name: '反应物：不对称烯烃与卤化氢', latex: '\\mathrm{CH_3{-}CH{=}CH_2 + HCl}', condition: '常温, 无过氧化物', note: '丙烯 1号碳含 2个 H，2号碳仅含 1个 H。' }]
      }
      if (stage === 1) {
        return [{ name: '【信息题素材】π 键断裂与马氏定向', latex: '\\begin{aligned} &\\mathrm{CH_3{-}CH{=}CH_2 + H{-}Cl} \\longrightarrow \\\\[2pt] &\\quad [\\text{断 C=C 中 } \\pi \\text{ 键与 H—Cl 键；H 加到 1 号碳，Cl 加到 2 号碳}] \\end{aligned}', condition: '马氏定向：H 加在 H 多的碳上', note: '断裂 C=C 中较弱的 π 键，σ 键骨架保持不变。' }]
      }
      return [{ name: '加成反应总方程式', latex: '\\begin{aligned} &\\mathrm{CH_3{-}CH{=}CH_2 + HCl} \\longrightarrow \\\\[2pt] &\\quad \\mathrm{CH_3{-}CHCl{-}CH_3 \\quad (\\text{主产物 2-氯丙烷})} \\end{aligned}', condition: '马氏定向：主产物为 2-氯丙烷', note: '过氧化物效应只适用于 HBr，HCl 无此效应，产物仍为 2-氯丙烷。' }]

    case 1:
      if (solventMode === 1) {
        return [{ name: '【教材主线】卤代烃水解反应 (取代反应)', latex: '\\begin{aligned} &\\mathrm{CH_3CH_2CHBrCH_3 + NaOH} \\xrightarrow{\\mathrm{H_2O}, \\Delta} \\\\[2pt] &\\quad \\mathrm{CH_3CH_2CH(OH)CH_3 + NaBr} \\end{aligned}', condition: 'NaOH 水溶液加热', note: '水溶液中 —OH 取代 Br，断裂 C—Br 单键生成 2-丁醇 (水出醇)。' }]
      }
      if (stage === 0) {
        return [{ name: '【教材主线】反应物：2-溴丁烷', latex: '\\mathrm{CH_3CH_2CHBrCH_3 + NaOH}', condition: 'NaOH 醇溶液, Δ', note: '2号为 α-C，1号与 3号碳为 β-C (1号有 3H，3号有 2H)。' }]
      }
      if (stage === 1) {
        return [{ name: '消去断键过渡态', latex: '\\begin{aligned} &\\mathrm{CH_3CH_2CHBrCH_3} \\xrightarrow[\\Delta]{\\text{NaOH/醇}} \\mathrm{CH_3CH{=}CHCH_3} \\\\[2pt] &\\quad (\\text{断裂 C-Br 键与 3号碳上的 } \\beta\\text{-C-H 键}) \\end{aligned}', condition: '【信息题素材】扎伊采夫规则：优先脱含 H 少的 β-H', note: '同时可能存在少量脱 1 号碳氢生成的 1-丁烯副产物。' }]
      }
      return [{ name: '【教材主线】消去反应总方程式', latex: '\\begin{aligned} &\\mathrm{CH_3CH_2CHBrCH_3 + NaOH} \\xrightarrow{\\text{醇}, \\Delta} \\\\[2pt] &\\quad \\mathrm{CH_3CH{=}CHCH_3 + NaBr + H_2O} \\end{aligned}', condition: '醇出双键 (消去)，水出醇 (取代)', note: '【信息题素材】扎伊采夫规则指向主产物 2-丁烯。' }]

    case 2:
      if (useTertiary === 1) {
        return [{ name: '【教材主线】反例分子：2-甲基-2-丙醇 (叔丁醇)', latex: '\\begin{aligned} &\\mathrm{(CH_3)_3C{-}OH + O_2} \\xrightarrow{\\mathrm{Cu}, \\Delta} \\text{不反应} \\\\[2pt] &\\quad (\\alpha\\text{-C 无氢原子，无法发生脱氢氧化}) \\end{aligned}', condition: '无 α-H 条件限制', note: '与 —OH 相连的 α-C 上连有三个 —CH₃，无任何 C—H 键，无法催化氧化！' }]
      }
      if (stage === 0) {
        return [{ name: '【教材主线】反应物：乙醇 (伯醇)', latex: '\\mathrm{2CH_3CH_2OH + O_2}', condition: 'Cu 或 Ag 催化', note: 'α-C 上连有 2 个活性氢原子，满足催化氧化前提。' }]
      }
      if (stage === 1) {
        return [{ name: '【教材主线】CuO 氧化乙醇脱氢步骤', latex: '\\begin{aligned} &\\mathrm{CH_3CH_2OH + CuO} \\xrightarrow{\\Delta} \\mathrm{CH_3CHO + Cu + H_2O} \\\\[2pt] &\\quad (\\text{同时切断 O-H 键与 } \\alpha\\text{-C-H 键}) \\end{aligned}', condition: '2Cu + O₂ —(Δ)→ 2CuO，再氧化乙醇', note: '红亮的铜丝先变黑（生成 CuO），插入乙醇后立即恢复红亮（生成 Cu）。' }]
      }
      return [{ name: '【教材主线】醇催化氧化总反应方程式', latex: '\\begin{aligned} &\\mathrm{2CH_3CH_2OH + O_2} \\xrightarrow{\\mathrm{Cu}, \\Delta} \\\\[2pt] &\\quad \\mathrm{2CH_3CHO + 2H_2O} \\end{aligned}', condition: 'Cu/Δ 催化氧化', note: '伯醇氧化为醛，仲醇氧化为酮，叔醇无法氧化。' }]

    case 3:
      if (conditionMode === 1) {
        if (stage === 0) {
          return [{ name: '【教材主线】乙酸苯酯（酚酯）碱性水解始态', latex: '\\mathrm{CH_3COOC_6H_5 + 2NaOH}', condition: 'NaOH 溶液, Δ', note: '酚酯水解除生成羧酸钠外，还会生成能继续与 NaOH 反应的苯酚。' }]
        }
        if (stage === 1) {
          return [{ name: '【教材主线】酚酯两步断键消耗 2 mol NaOH', latex: '\\begin{aligned} &\\mathrm{CH_3CO{-}OC_6H_5 + NaOH} \\xrightarrow{\\Delta} \\mathrm{CH_3COONa + C_6H_5OH} \\\\[2pt] &\\mathrm{C_6H_5O{-}H + NaOH} \\longrightarrow \\mathrm{C_6H_5ONa + H_2O} \\end{aligned}', condition: '先断酯基 C—O，再断酚 O—H', note: '因此 1 mol 酚酯消耗 2 mol NaOH（普通醇酯仅消耗 1 mol）。' }]
        }
        return [{ name: '【教材主线】酚酯碱性水解总方程式', latex: '\\mathrm{CH_3COOC_6H_5 + 2NaOH} \\xrightarrow{\\Delta} \\mathrm{CH_3COONa + C_6H_5ONa + H_2O}', condition: '高考定量计算高频极值点', note: '1 mol 酚酯消耗 2 mol NaOH。' }]
      }
      if (stage === 0) {
        return [{ name: '【教材主线】反应物分子结构与示踪物', latex: '\\mathrm{CH_3COOH + CH_3CH_2{}^{18}OH}', condition: '浓 H₂SO₄, Δ', note: '醇羟基氧原子用 ¹⁸O 同位素标记。' }]
      }
      if (stage === 1) {
        return [{ name: '【教材主线】断键过渡态机理 (酸脱羟基、醇脱氢)', latex: '\\begin{aligned} &\\mathrm{CH_3CO{-}OH + H{-}{}^{18}OCH_2CH_3} \\\\[2pt] &\\quad \\xrightarrow{\\text{酸脱羟基 醇脱氢}} \\mathrm{CH_3CO{}^{18}OCH_2CH_3 + H_2O} \\end{aligned}', condition: '酸脱羟基 (-OH) 醇脱氢 (-H)', note: '切断羧基中的 C—O 单键与醇中的 O—H 键。' }]
      }
      return [{ name: '【教材主线】酯化平衡总反应方程式', latex: '\\begin{aligned} &\\mathrm{CH_3COOH + CH_3CH_2{}^{18}OH} \\\\[2pt] &\\quad \\xrightleftharpoons[\\Delta]{\\text{浓}\\mathrm{H_2SO_4}} \\mathrm{CH_3CO{}^{18}OCH_2CH_3 + H_2O} \\end{aligned}', condition: '浓 H₂SO₄ 催化并吸水, 加热', note: '¹⁸O 全部进入乙酸乙酯，生成的水分子不含 ¹⁸O。' }]

    case 4:
      if (conditionMode === 1) {
        if (stage === 0) {
          return [{ name: '【教材主线】苯酚与甲醛缩聚反应物', latex: 'n\\mathrm{C_6H_5OH} + n\\mathrm{HCHO}', condition: '酸催化（苯酚过量）得线型树脂', note: '酚羟基活化苯环邻、对位 C—H 键。' }]
        }
        if (stage === 1) {
          return [{ name: '【教材主线】邻位 C—H 与甲醛 C=O 缩聚断键', latex: '\\mathrm{2C_6H_5OH + HCHO} \\xrightarrow{\\mathrm{H^+}, \\Delta} [\\text{断邻位 }\\mathrm{C{-}H}\\text{ 与 }\\mathrm{C{=}O}\\text{ 脱水}]', condition: '先加成生成羟甲基苯酚，再脱水缩合', note: '以 —CH₂— 亚甲基桥连接苯环。' }]
        }
        return [{ name: '【教材主线】线型酚醛树脂缩聚方程式', latex: 'n\\mathrm{C_6H_5OH} + n\\mathrm{HCHO} \\xrightarrow{\\mathrm{H^+}, \\Delta} \\mathrm{H{-}[C_6H_3(OH){-}CH_2]_n{-}OH} + (n-1)\\mathrm{H_2O}', condition: '水浴加热回流', note: '碱催化、甲醛过量时邻对位均参与反应形成网状体型酚醛树脂。' }]
      }
      if (stage === 0) {
        return [{ name: '【教材主线】反应物：苯酚与浓溴水', latex: '\\mathrm{C_6H_5OH + 3Br_2}', condition: '常温, 过量浓溴水', note: '酚羟基影响苯环，使邻对位（2,4,6位）C—H 键活性显著增强。' }]
      }
      if (stage === 1) {
        return [{ name: '【教材主线】邻对位活化与断键过渡态', latex: '\\begin{aligned} &\\mathrm{C_6H_5OH + 3Br_2} \\xrightarrow{\\text{活化邻对位}} \\\\[2pt] &\\quad [\\text{断裂 2,4,6-C-H 键与 Br-Br 键}] \\end{aligned}', condition: '无需催化剂即可发生三取代', note: '注意必须使用过量浓溴水才能观察到沉淀。' }]
      }
      return [{ name: '【教材主线】三取代总反应方程式 (白色沉淀)', latex: '\\begin{aligned} &\\mathrm{C_6H_5OH + 3Br_2} \\longrightarrow \\\\[2pt] &\\quad \\mathrm{C_6H_2Br_3OH\\downarrow + 3HBr} \\quad [\\text{白色沉淀}] \\end{aligned}', condition: '生成 2,4,6-三溴苯酚白色沉淀', note: '反应极其灵敏，用于苯酚的定性检验。' }]

    case 5:
      if (conditionMode === 1) {
        if (stage === 0) {
          return [{ name: '【教材主线】甘丙二肽水解始态', latex: '\\mathrm{H_2N{-}CH_2{-}CONH{-}CH(CH_3){-}COOH + H_2O}', condition: '稀酸或 NaOH 溶液加热', note: '二肽分子中含 1 个肽键 —CO—NH—。' }]
        }
        if (stage === 1) {
          return [{ name: '【教材主线】切断肽键 C—N 单键过渡', latex: '\\mathrm{-CO{-}NH- + H{-}OH} \\xrightarrow{\\mathrm{H^+/OH^-}, \\Delta} \\mathrm{-CO{-}OH + H{-}NH-}', condition: '羰基补 —OH，氮原子补 —H', note: '1 个肽键完全水解消耗 1 分子水。' }]
        }
        return [
          { name: '【教材主线】二肽酸性完全水解方程式', latex: '\\mathrm{H_2N{-}CH_2{-}CONH{-}CH(CH_3){-}COOH + H_2O + 2HCl} \\xrightarrow{\\Delta} \\mathrm{ClH_3N{-}CH_2{-}COOH + ClH_3N{-}CH(CH_3){-}COOH}', condition: '稀盐酸加热，氨基成铵盐', note: '酸性条件下氨基结合 H⁺ 形成 —NH₃⁺。' },
          { name: '【教材主线】二肽碱性完全水解方程式', latex: '\\mathrm{H_2N{-}CH_2{-}CONH{-}CH(CH_3){-}COOH + 2NaOH} \\xrightarrow{\\Delta} \\mathrm{H_2N{-}CH_2{-}COONa + H_2N{-}CH(CH_3){-}COONa + H_2O}', condition: 'NaOH 加热，羧基成钠盐', note: '注意二肽游离端羧基也与 NaOH 反应，共耗 2 mol NaOH。' },
        ]
      }
      if (stage === 0) {
        return [{ name: '【教材主线】反应物：氨基酸分子 (甘氨酸与丙氨酸)', latex: '\\mathrm{H_2N{-}CH_2{-}COOH + H_2N{-}CH(CH_3){-}COOH}', condition: '两性分子前体', note: '分子中同时含有氨基 (-NH₂) 与羧基 (-COOH)。' }]
      }
      if (stage === 1) {
        return [{ name: '【教材主线】脱水缩合与断键过渡态', latex: '\\begin{aligned} &\\mathrm{Gly{-}CO{-}OH + H{-}NH{-}Ala} \\xrightarrow{\\text{脱水缩合}} \\\\[2pt] &\\quad [\\text{切断羧基 C-O 键与氨基 N-H 键}] \\end{aligned}', condition: '羧基脱 —OH 与氨基脱 —H', note: '脱去一分子水形成连接两个氨基酸残基的 —CO—NH— 肽键。' }]
      }
      return [{ name: '【教材主线】肽键生成反应方程式', latex: '\\begin{aligned} &\\mathrm{H_2N{-}CH_2{-}COOH + H_2N{-}CH(CH_3){-}COOH} \\\\[2pt] &\\quad \\xrightarrow{\\text{一定条件}} \\mathrm{H_2N{-}CH_2{-}CONH{-}CH(CH_3){-}COOH + H_2O} \\end{aligned}', condition: '常规缩合与酸/碱水解条件不同，高中一般用 →', note: 'n 个氨基酸形成 1 条链状多肽脱去 (n−1) 分子水。' }]

    default:
      return []
  }
}

export function getMechanismWarnings(
  mechanism: number,
  _stage: number,
  show18O: number,
  useTertiary: number,
  solventMode: number = 0,
  conditionMode: number = 0
) {
  if (mechanism >= 6) {
    return getExtendedMechanismWarnings(mechanism, conditionMode)
  }
  const warnings: { text: string; level: 'danger' | 'warning' | 'info' }[] = []

  if (mechanism === 0) {
    if (conditionMode === 1) {
      warnings.push({
        text: '【共轭二烯加成陷阱】：1,3-丁二烯与 1 mol Br₂ 加成，1,2-加成保留末端双键，1,4-加成新双键在 2,3 位；不要漏掉共轭双键的重排！',
        level: 'warning',
      })
    } else {
      warnings.push({
        text: '【信息题素材易错】：不对称烯烃加成一般氢加在含氢多碳上；“过氧化物存在下反马氏加成”只适用于 HBr，HCl 无此效应！',
        level: 'warning',
      })
    }
  } else if (mechanism === 1) {
    if (solventMode === 1) {
      warnings.push({
        text: '【水溶液取代机理】：NaOH 水溶液加热发生取代生成醇；检验卤素离子前必须先加足量稀硝酸酸化！',
        level: 'warning',
      })
    } else {
      warnings.push({
        text: '【醇溶液消去机理】：NaOH 醇溶液加热发生消去脱 HX 生成烯烃；【信息题素材】扎伊采夫规则生成更稳定的多取代双键。',
        level: 'info',
      })
      warnings.push({
        text: '【消去反应结构前提】：只有相邻碳原子 (β-C) 上含有氢原子的卤代烃才能发生消去反应！(如 CH₃Br、(CH₃)₃CCH₂Br 无法消去)',
        level: 'danger',
      })
    }
  } else if (mechanism === 2) {
    if (useTertiary === 1) {
      warnings.push({
        text: '【高考致命失分陷阱】：2-甲基-2-丙醇 (叔丁醇) 与 —OH 相连的碳原子上无氢原子 (无 α-H)，绝不能被催化氧化！',
        level: 'danger',
      })
    } else {
      warnings.push({
        text: '【α-H 数量与产物级别】：伯醇 (-CH₂OH) 氧化为醛；仲醇 (-CHOH-) 氧化为酮；无 α-H 的醇无法氧化。',
        level: 'info',
      })
    }
  } else if (mechanism === 3) {
    if (conditionMode === 1) {
      warnings.push({
        text: '【酚酯定量极值陷阱】：1 mol 普通醇酯水解消耗 1 mol NaOH；1 mol 酚酯（如 CH₃COOC₆H₅）因生成酚羟基需再中和，共消耗 2 mol NaOH！油脂为高级脂肪酸甘油酯（含 3 个普通酯基），1 mol 油脂皂化（碱性水解）消耗 3 mol NaOH，生成高级脂肪酸钠和甘油。',
        level: 'danger',
      })
    } else {
      if (show18O === 1) {
        warnings.push({
          text: '【高考示踪必考结论】：水中的 O 来自羧酸，乙酸乙酯中的 ¹⁸O 来自乙醇！水中绝不含 ¹⁸O。',
          level: 'info',
        })
      }
      warnings.push({
        text: '【反应可逆性与装置】：浓硫酸作催化剂和吸水剂；用长导管斜向导气兼冷凝，导管口置于饱和 Na₂CO₃ 液面上方防倒吸。',
        level: 'warning',
      })
    }
  } else if (mechanism === 4) {
    if (conditionMode === 1) {
      warnings.push({
        text: '【酚醛缩聚条件与端基守恒】：酸催化（苯酚过量）生成线型热塑性树脂，碱催化（甲醛过量）生成体型热固性网状树脂；端基留存 —H 与 —OH，故缩聚脱去 (n−1)H₂O 而非 n H₂O。',
        level: 'warning',
      })
    } else {
      warnings.push({
        text: '【邻对位选择性】：酚羟基使苯环邻对位 C—H 活化；与浓溴水反应必须过量才能生成白色沉淀（若苯酚过量，三溴苯酚会溶于苯酚）。',
        level: 'info',
      })
    }
  } else if (mechanism === 5) {
    warnings.push({
      text: '【反应方向与水解断键】：常规脱水缩合与酸/碱催化水解条件不同，不互为可逆反应（高中方程式一般用 → 表示）；水解切断肽键中的 C—N 单键；n 个氨基酸形成链状肽含 (n−1) 个肽键，完全水解耗 (n−1) 分子水。',
      level: 'info',
    })
  }

  return warnings
}

export function getMechanismGaokaoPoints(mechanism: number) {
  if (mechanism >= 6) {
    return getExtendedMechanismGaokaoPoints(mechanism)
  }
  switch (mechanism) {
    case 0:
      return [
        { text: '【教材主线】1,3-丁二烯与 Br₂ 发生 1,2-加成与 1,4-加成，1,4-加成新双键位于 2,3 号碳之间。', importance: 'core' as const },
        { text: '【信息题素材】马氏规则：不对称烯烃加成时 H 加在含 H 多的碳上；过氧化物反马氏加成仅适用 HBr。', importance: 'gaokao' as const },
      ]
    case 1:
      return [
        { text: '溶剂区分口诀：“醇出双键 (消去)，水出醇 (取代)”。', importance: 'core' as const },
        { text: '【信息题素材】扎伊采夫规则：氢优先从含氢较少的 β-C 上脱去，2-溴丁烷主产物为 2-丁烯。', importance: 'hard' as const },
        { text: '卤素检验步骤：取水解后的水层清液少许 → 加足量稀 HNO₃ 酸化至酸性 → 滴加 AgNO₃ 溶液。', importance: 'gaokao' as const },
      ]
    case 2:
      return [
        { text: '醇催化氧化判定口诀：连羟基的碳上有两个氢得醛，有一个氢得酮，无氢不反应。', importance: 'core' as const },
        { text: '催化剂角色：Cu 先被 O₂ 氧化成黑色的 CuO，再被醇还原为红色的 Cu，质量与化学性质不变。', importance: 'gaokao' as const },
      ]
    case 3:
      return [
        { text: '酯化反应历程：羧酸提供羟基 (-OH)，醇提供氢 (-H)，生成水和酯；1 mol 酚酯碱解消耗 2 mol NaOH。', importance: 'core' as const },
        { text: '饱和 Na₂CO₃ 溶液三作用：中和挥发乙酸、溶解挥发乙醇、降低乙酸乙酯溶解度促分层。', importance: 'gaokao' as const },
        { text: '长导管口位于液面之上，切不可伸入液面以下，防止倒吸。', importance: 'basic' as const },
      ]
    case 4:
      return [
        { text: '苯酚与浓溴水反应生成 2,4,6-三溴苯酚白色沉淀，极灵敏，常用于酚的定性检验。', importance: 'gaokao' as const },
        { text: '酚醛树脂合成：酸催化苯酚过量得线型；碱催化甲醛过量得体型网状。', importance: 'hard' as const },
      ]
    case 5:
      return [
        { text: '【教材主线】选必三命名规范：小分子中 —CO—NH— 称酰胺基（可由胺的酰基化制得），多肽/蛋白质中称肽键；二者水解均断裂 C—N 单键。', importance: 'core' as const },
        { text: '蛋白质水解断裂 C—N 单键，加水生成氨基酸；酸性介质中氨基成盐，碱性介质中羧基成盐。', importance: 'core' as const },
      ]
    default:
      return []
  }
}

export function getMechanismMnemonic(mechanism: number) {
  if (mechanism >= 6) {
    return getExtendedMechanismMnemonic(mechanism)
  }
  switch (mechanism) {
    case 0:
      return '双键不对称加成，氢向含氢多处生；共轭二烯一四加，新键落在二三位。'
    case 1:
      return '醇出双键水出醇，消去必须有贝氢；结构无氢难消去，酸化方可验卤银。'
    case 2:
      return '找准阿尔法碳上氢，双氢成醛单氢酮；若是叔醇无氢在，铜热氧气亦无功。'
    case 3:
      return '酸脱羟基醇脱氢，十八标记入酯精；酚酯碱解耗两碱，液面之上防倒吸。'
    case 4:
      return '酚羟活化邻对位，常温溴水三取代；白色沉淀显灵敏，缩聚甲醛树脂成。'
    case 5:
      return '羧基氨基脱水联，酰胺肽键链相连；水解切断碳氮键，酸碱成盐各不同。'
    default:
      return '有机反应重断键，电荷极性看分明。'
  }
}

export function getMechanismFormulaBadge(
  mechanism: number,
  show18O: number,
  useTertiary: number,
  solventMode: number = 0,
  conditionMode: number = 0
): string {
  if (mechanism >= 6) {
    return getExtendedMechanismFormulaBadge(mechanism, conditionMode)
  }
  switch (mechanism) {
    case 0:
      return conditionMode === 1
        ? 'CH₂=CH-CH=CH₂ + Br₂ → CH₂Br-CH=CH-CH₂Br (1,4-加成)'
        : 'CH₃-CH=CH₂ + HCl → CH₃-CHCl-CH₃ (主产物)'
    case 1:
      return solventMode === 1
        ? 'CH₃CH₂CHBrCH₃ + NaOH → CH₃CH₂CH(OH)CH₃ + NaBr (水溶液, 取代)'
        : 'CH₃CH₂CHBrCH₃ + NaOH → CH₃CH=CHCH₃ + NaBr + H₂O (醇溶液, Δ)'
    case 2:
      return useTertiary === 1
        ? '(CH₃)₃C-OH + O₂ —(Cu, Δ)→ 不反应 (无 α-H)'
        : '2CH₃CH₂OH + O₂ → 2CH₃CHO + 2H₂O (Cu, Δ)'
    case 3:
      if (conditionMode === 1) {
        return 'CH₃COOC₆H₅ + 2NaOH → CH₃COONa + C₆H₅ONa + H₂O (Δ)'
      }
      return show18O === 1
        ? 'CH₃COOH + CH₃CH₂¹⁸OH ⇌ CH₃CO¹⁸OCH₂CH₃ + H₂O'
        : 'CH₃COOH + CH₃CH₂OH ⇌ CH₃COOCH₂CH₃ + H₂O'
    case 4:
      return conditionMode === 1
        ? 'nC₆H₅OH + nHCHO → 酚醛树脂 + (n-1)H₂O'
        : 'C₆H₅OH + 3Br₂ → 2,4,6-三溴苯酚↓ + 3HBr'
    case 5:
      return conditionMode === 1
        ? 'H₂N-CH₂-CONH-CH(CH₃)-COOH + H₂O → 甘氨酸 + 丙氨酸'
        : 'H₂N-CH₂-COOH + H₂N-CH(CH₃)-COOH → 二肽 + H₂O'
    default:
      return ''
  }
}

export function getMechanismSyllabusTier(
  mechanism: number,
  conditionMode: number = 0
): '教材主线' | '信息题素材' {
  if (mechanism === 0 && conditionMode === 0) return '信息题素材'
  if (mechanism === 8) return '信息题素材'
  if (mechanism === 9 && conditionMode === 0) return '信息题素材'
  return '教材主线'
}
