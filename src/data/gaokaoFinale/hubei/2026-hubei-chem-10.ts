/**
 * @file src/data/gaokaoFinale/hubei/2026-hubei-chem-10.ts
 * @description 2026 年湖北卷化学第 10 题（元素转化与氧化还原 · 铜族 ds 区碱式碳酸铜转化链）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HubeiChem10: FinaleProblem = {
  id: '2026-hubei-chem-10',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2026,
  paper: '湖北卷',
  questionNumber: 10,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: 'ds 区碱式碳酸铜转化链：新制 Cu(OH)₂ 氧化、配位溶解与过量氨水陷阱',
  topic: 'inorganic-redox',
  topicLabel: '元素转化与氧化还原',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一 / 选择性必修二 / 选择性必修三）',
  sourceDoc: '高考真题/2026/2026_化学_湖北_解析版.pdf',
  sourcePages: '原卷第 4 页 / 解析第 12 页',
  stem: [
    '下列物质转化关系中，$\\text{M}_2(\\text{OH})_2\\text{CO}_3$ 是一种矿物成分，$\\text{M}$ 位于元素周期表 $\\text{ds}$ 区。',
    '$$\\text{M}_2(\\text{OH})_2\\text{CO}_3 \\xrightarrow[\\Delta]{\\text{稀}\\,\\text{H}_2\\text{SO}_4} \\; \\xrightarrow{\\text{过量}\\,\\text{NaOH}\\,\\text{溶液}} \\text{M(OH)}_2\\downarrow \\xrightarrow[\\Delta]{\\text{HCHO}\\,\\text{溶液}} \\text{M}_2\\text{O}\\downarrow \\xrightarrow{\\text{浓}\\,\\text{NH}_3\\cdot\\text{H}_2\\text{O}} [\\text{M(NH}_3)_2]^+ \\xrightarrow{\\text{空气}} [\\text{M(NH}_3)_4]^{2+}$$',
    '下列说法错误的是',
    'A. 碱式盐 $\\text{M}_2(\\text{OH})_2\\text{CO}_3$ 可与强酸反应',
    'B. $\\text{NaOH}$ 溶液可用过量浓氨水代替',
    'C. 新制 $\\text{M(OH)}_2$ 能氧化乙醛',
    'D. $[\\text{M(NH}_3)_2]^+$ 易被 $\\text{O}_2$ 氧化',
  ].join('\n'),
  officialAnswer: [
    '答案：B',
    '【逐项核对】',
    '由 $\\text{M}$ 位于 $\\text{ds}$ 区且形成碱式碳酸盐矿物 $\\text{M}_2(\\text{OH})_2\\text{CO}_3$ 及配离子 $[\\text{M(NH}_3)_2]^+$、$[\\text{M(NH}_3)_4]^{2+}$，可推知 $\\text{M}$ 为 $\\text{Cu}$（矿物为孔雀石 $\\text{Cu}_2(\\text{OH})_2\\text{CO}_3$）。',
    'A 正确：$\\text{Cu}_2(\\text{OH})_2\\text{CO}_3$ 中的 $\\text{OH}^-$ 和 $\\text{CO}_3^{2-}$ 均可与强酸反应生成 $\\text{Cu}^{2+}$ 盐、$\\text{CO}_2\\uparrow$ 和 $\\text{H}_2\\text{O}$。',
    'B 错误：$\\text{CuSO}_4$ 溶液与过量浓氨水反应时，先生成的 $\\text{Cu(OH)}_2$ 会继续与氨水配位溶解，生成深蓝色可溶性配离子 $[\\text{Cu(NH}_3)_4]^{2+}$，无法得到 $\\text{Cu(OH)}_2$ 沉淀，故不可用过量浓氨水代替 $\\text{NaOH}$ 溶液。',
    'C 正确：新制 $\\text{Cu(OH)}_2$ 具有弱氧化性，在碱性加热条件下能氧化乙醛生成乙酸盐，自身被还原为砖红色 $\\text{Cu}_2\\text{O}$ 沉淀。',
    'D 正确：$[\\text{Cu(NH}_3)_2]^+$ 中 $\\text{Cu}$ 为 $+1$ 价，遇空气即转化为 $+2$ 价的 $[\\text{Cu(NH}_3)_4]^{2+}$，说明其易被 $\\text{O}_2$ 氧化。',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026 湖北卷解析版 PDF（原卷第 4 页 / 解析第 12 页）核验：转化链已直接以纯净 KaTeX 公式录入，无截图；各项逻辑与 2019 人教版教材一致。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '铜元素价—类二维转化与配合物',
          textbookModule: '必修一 / 选择性必修二',
          coreIdea: '掌握 $\\text{Cu}^{2+}$ 与 $\\text{OH}^-$、过量 $\\text{NH}_3\\cdot\\text{H}_2\\text{O}$ 的本质差异（沉淀 vs 配位溶解），以及 $+1$ 价铜的还原性。',
          relatedRoute: '/gaokao-tool/model-valence-matrix',
          relatedRouteLabel: '打开价—类转化母题',
        },
        {
          name: '试剂过量与分步反应控制',
          textbookModule: '必修一',
          coreIdea: '过量氨水对 $\\text{Cu}^{2+}$、$\\text{Ag}^+$、$\\text{Zn}^{2+}$ 等形成稳定配离子，会溶解初生沉淀。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开分步加试剂母题',
        },
        {
          name: '周期表分区（ds 区特征元素）',
          textbookModule: '选择性必修二',
          coreIdea: 'ds 区仅包含第 IB、IIB 族元素（如 $\\text{Cu}$、$\\text{Zn}$、$\\text{Ag}$、$\\text{Cd}$），其价层电子构型为 $(n-1)\\text{d}^{10}n\\text{s}^{1\\text{--}2}$。',
          relatedRoute: '/gaokao-tool/model-element-periodic-property',
          relatedRouteLabel: '打开元素周期表母题',
        },
      ],
      stitchingPoints: [
        '把周期表“ds 区”、有机反应“甲醛还原新制氢氧化铜”与无机配合物“铜氨配离子”串成一条单线流程，一步定元素、步步验性质。',
        '用“过量”二字作为全题开关：过量 $\\text{NaOH}$ 能保留 $\\text{Cu(OH)}_2$ 沉淀，但过量浓氨水会把它配位溶解。',
      ],
      disguises: [
        '隐去元素符号 $\\text{Cu}$，改写为“位于 ds 区的 M”，再把化学式写成 $\\text{M}_2(\\text{OH})_2\\text{CO}_3$ 制造矿物陌生感。',
        '把教材里熟悉的“乙醛与新制 $\\text{Cu(OH)}_2$”换成“甲醛（$\\text{HCHO}$）溶液”作中间试剂，再在 C 选项中回考乙醛。',
      ],
    },
    conditionTable: [
      {
        signal: '位于元素周期表 $\\text{ds}$ 区，且有 $\\text{M}_2(\\text{OH})_2\\text{CO}_3$',
        triggeredModel: '元素周期表分区与经典矿物成分推断',
        hiddenTrap: '把 ds 区误认作普通 d 区（如 Fe、Mn），或漏记 IB 族可呈 +1/+2 价',
        firstAction: '锁定常见矿物孔雀石 $\\text{Cu}_2(\\text{OH})_2\\text{CO}_3$，再用后续配位数 2 和 4 双重验证为 Cu',
      },
      {
        signal: '过量 $\\text{NaOH}$ 溶液生成 $\\text{M(OH)}_2\\downarrow$，选项 B 改用“过量浓氨水”',
        triggeredModel: '沉淀生成与配位溶解竞争',
        hiddenTrap: '误以为氨水和 NaOH 都是碱，可以无条件互换沉淀金属阳离子',
        firstAction: '写反应：$\\text{Cu(OH)}_2 + 4\\text{NH}_3\\cdot\\text{H}_2\\text{O} = [\\text{Cu(NH}_3)_4]^{2+} + 2\\text{OH}^- + 4\\text{H}_2\\text{O}$',
      },
      {
        signal: '新制 $\\text{M(OH)}_2$ 与 $\\text{HCHO}$ 加热生成 $\\text{M}_2\\text{O}\\downarrow$',
        triggeredModel: '醛基与新制 $\\text{Cu(OH)}_2$ 的氧化还原',
        hiddenTrap: '忘记该反应需碱性加热条件，或搞反氧化剂/还原剂角色',
        firstAction: '确认 $\\text{Cu}$ 由 $+2$ 降为 $+1$，新制 $\\text{Cu(OH)}_2$ 作氧化剂，可类比氧化乙醛',
      },
      {
        signal: '$[\\text{M(NH}_3)_2]^+$ 通空气变为 $[\\text{M(NH}_3)_4]^{2+}$',
        triggeredModel: '变价金属离子在配位环境中的氧化',
        hiddenTrap: '忽略 $\\text{Cu}$ 化合价从 $+1$ 升高到 $+2$，误判为单纯增加配体数',
        firstAction: '先标氧化态：$+1 \\to +2$（失电子被氧化），确定空气中 $\\text{O}_2$ 作氧化剂',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '由 ds 区、碱式盐与配离子特征锁定 Cu',
        scorePoint: '元素推断（突破口）',
        derivation:
          '$\\text{ds}$ 区常见元素为 $\\text{Cu}$、$\\text{Zn}$、$\\text{Ag}$。其中能形成碱式碳酸盐 $\\text{M}_2(\\text{OH})_2\\text{CO}_3$、具有 $+1$ 与 $+2$ 两种常见价态、且在过量 $\\text{NaOH}$ 中不溶解而能生成 $[\\text{M(NH}_3)_2]^+$ 和 $[\\text{M(NH}_3)_4]^{2+}$ 的典型元素正是 $\\text{Cu}$。',
      },
      {
        id: 's2',
        title: '对比“过量 NaOH”与“过量浓氨水”的行为差异',
        scorePoint: '配位溶解辨析（命题核心）',
        isDecisiveMove: true,
        motivation:
          '题干特意在箭头上写了“过量”二字，这往往不是废话！$\\text{NaOH}$ 与 $\\text{NH}_3\\cdot\\text{H}_2\\text{O}$ 虽然都显碱性，但 $\\text{NH}_3$ 是强配体：只要氨水过量，$\\text{Cu(OH)}_2$ 就会被溶解成深蓝色溶液，流程在这里直接断链，无法进入下一步还原制 $\\text{Cu}_2\\text{O}$。',
        derivation:
          'A 项：$\\text{Cu}_2(\\text{OH})_2\\text{CO}_3 + 4\\text{H}^+ = 2\\text{Cu}^{2+} + \\text{CO}_2\\uparrow + 3\\text{H}_2\\text{O}$，可与强酸反应（A 正确）。\nB 项：过量浓氨水与 $\\text{Cu}^{2+}$ 反应最终生成可溶性 $[\\text{Cu(NH}_3)_4]^{2+}$：\n$$\\text{Cu}^{2+} + 4\\text{NH}_3\\cdot\\text{H}_2\\text{O} = [\\text{Cu(NH}_3)_4]^{2+} + 4\\text{H}_2\\text{O}$$\n不能停留在 $\\text{Cu(OH)}_2$ 沉淀阶段（B 错误）。',
      },
      {
        id: 's3',
        title: '核验氧化还原步：醛基还原与空气氧化',
        scorePoint: '氧化还原定性判断',
        derivation:
          'C 项：流程已给出新制 $\\text{Cu(OH)}_2$ 加热能与 $\\text{HCHO}$ 反应生成 $\\text{Cu}_2\\text{O}$，同理在碱性加热条件下也能氧化乙醛（C 正确）。\nD 项：步骤 $[\\text{Cu(NH}_3)_2]^+ \\xrightarrow{\\text{空气}} [\\text{Cu(NH}_3)_4]^{2+}$ 中铜由 $+1$ 价升至 $+2$ 价，说明 $[\\text{Cu(NH}_3)_2]^+$ 易被空气中的 $\\text{O}_2$ 氧化（D 正确）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '元素周期表 ds 区只有 IB 和 IIB 族，再结合能同时形成 $+1$ 和 $+2$ 价氨配离子的特点，猜猜 M 是哪种常见红色金属？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '盯住流程第二步箭头上的“过量”二字：如果把过量 $\\text{NaOH}$ 换成过量浓氨水，生成的沉淀还能留得住吗？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '写出 $\\text{Cu(OH)}_2$ 遇过量浓氨水时的现象和生成离子，对比一下 $\\text{Cu(OH)}_2$ 为什么却不溶于过量 $\\text{NaOH}$？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '最后确认最后一步 $[\\text{Cu(NH}_3)_2]^+ \\to [\\text{Cu(NH}_3)_4]^{2+}$ 中铜的化合价怎么变，排除 C 和 D 选项。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：换成两性金属 Zn',
      statement:
        '如果把流程中的 $\\text{Cu}^{2+}$ 换成 $\\text{Zn}^{2+}$，向其溶液中分别滴加过量 $\\text{NaOH}$ 溶液和过量浓氨水，最终能否稳定得到 $\\text{Zn(OH)}_2$ 沉淀？',
      oralRequirement:
        '只需口述两种过量试剂各自把 $\\text{Zn(OH)}_2$ 溶解成什么离子（分别体现两性与配位性）。',
      referenceApproach:
        '都不能稳定得到沉淀：过量 $\\text{NaOH}$ 中 $\\text{Zn(OH)}_2$ 体现两性，溶解生成 $[\\text{Zn(OH)}_4]^{2-}$；过量浓氨水中则发生配位溶解，生成 $[\\text{Zn(NH}_3)_4]^{2+}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道题把元素隐藏在“ds 区”和碱式盐后面。你先结合 $\\text{M}_2(\\text{OH})_2\\text{CO}_3$ 以及后面的 $+1/+2$ 价氨配离子，猜出 M 是什么元素？',
    checkpoints: [
      {
        id: 'c1',
        title: '锁定 ds 区元素 M',
        prompt: 'M 位于 ds 区，能形成碱式碳酸盐以及 $[\\text{M(NH}_3)_2]^+$ 和 $[\\text{M(NH}_3)_4]^{2+}$，M 是哪种元素？',
        expectedKeywords: ['Cu', '铜'],
        successFeedback: '猜得很准！就是铜，孔雀石的主要成分正是碱式碳酸铜。',
        diagnostics: {
          missed_condition: '注意 M 既能形成 +1 价也能形成 +2 价的氨配离子。',
          wrong_model: 'ds 区是指 IB 和 IIB 族（如 Cu、Zn、Ag），不是 Fe 或 Al。',
          tool_conversion_stuck: '回忆哪种蓝绿色矿物化学式是 M₂(OH)₂CO₃，且其转化得到的新制 M(OH)₂ 加热能被醛基还原成砖红色 M₂O。',
          calculation_slip: '这里不需要计算，只要对照常见铜盐的颜色和化学式即可。',
        },
      },
      {
        id: 'c2',
        title: '辨析过量浓氨水代替 NaOH',
        prompt: '若把流程第二步“过量 NaOH 溶液”换成“过量浓氨水”，能否得到 $\\text{Cu(OH)}_2$ 沉淀？产物是什么？',
        expectedKeywords: ['不能', '溶解', 'Cu(NH3)4', '配位', 'B'],
        successFeedback: '抓住了！氨水过量会配位溶解成深蓝色铜氨离子，所以 B 错。',
        diagnostics: {
          missed_condition: '题干明确写了“过量”，不能只考虑滴加少量氨水的瞬间。',
          wrong_model: '氨水不只是弱碱，NH₃ 分子还能与 Cu²⁺ 形成很稳定的配位键。',
          tool_conversion_stuck: '想想检验 Cu²⁺ 或配制深蓝色溶液时，往 CuSO₄ 里加过量氨水发生了什么？',
          calculation_slip: '注意铜氨离子配位数是 4，化学式写作 [Cu(NH₃)₄]²⁺。',
        },
      },
      {
        id: 'c3',
        title: '核验氧化还原特征',
        prompt: '最后一步 $[\\text{Cu(NH}_3)_2]^+$ 遇空气变成 $[\\text{Cu(NH}_3)_4]^{2+}$，铜的化合价怎么变化？说明它有什么性质？',
        expectedKeywords: ['+1', '+2', '升高', '氧化', '还原性'],
        successFeedback: '满分通关！元素推断、配位陷阱与变价分析全掌握了。',
        diagnostics: {
          missed_condition: '对比箭头前后两个离子括号外的电荷：先是 +1，后是 +2。',
          wrong_model: '这里不仅是配体增多，中心铜原子的化合价也升高了，属于氧化还原。',
          tool_conversion_stuck: 'NH₃ 是中性分子，所以配离子所带电荷就等于中心 Cu 的化合价。',
          calculation_slip: '从 +1 变为 +2 失去了 1 个电子，是被 O₂ 氧化。',
        },
      },
    ],
    closingSummary: [
      '抓住“ds 区 + 碱式碳酸盐 + $+1/+2$ 价氨配离子”三线索，瞬间锁定主角 $\\text{Cu}$。',
      '看到“过量”二字马上警惕配位溶解：过量 $\\text{NaOH}$ 留住 $\\text{Cu(OH)}_2$ 沉淀，过量浓氨水则转化为 $[\\text{Cu(NH}_3)_4]^{2+}$。',
      '利用流程图已给出的氧化还原步骤（醛基还原、空气氧化），顺势就能排清 A、C、D。',
    ],
    variantQuestion: '如果把第二步改为“加入过量 $\\text{Na}_2\\text{S}$ 溶液”，生成的沉淀成分是什么？还能再用 $\\text{HCHO}$ 顺利还原吗？',
  },
}
