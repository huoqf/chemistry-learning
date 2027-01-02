/**
 * @file src/data/gaokaoFinale/shandong/2026-shandong-chem-12.ts
 * @description 2026 年山东卷化学第 12 题（不定项选择压轴 · 双极膜电化学 H2O2 氧化 H2S 制 K2SO4）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026ShandongChem12: FinaleProblem = {
  id: '2026-shandong-chem-12',
  subject: 'chemistry',
  province: 'shandong',
  provinceLabel: '山东卷',
  year: 2026,
  paper: '山东卷',
  questionNumber: 12,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '双极膜电化学制 K₂SO₄：电极极性判定与两极 O₂ 电子守恒陷阱',
  topic: 'electrochemistry',
  topicLabel: '电化学双池与膜',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修一）',
  sourceDoc: '高考真题/2026/2026_化学_山东_解析版.pdf',
  sourcePages: '原卷第 2 页 / 解析第 8 页',
  stem: [
    '（不定项）利用电还原 $\\text{O}_2$ 产生的 $\\text{H}_2\\text{O}_2$ 氧化石油化工副产物 $\\text{H}_2\\text{S}$ 制备 $\\text{K}_2\\text{SO}_4$，装置如图所示。电解过程中，双极膜中 $\\text{H}_2\\text{O}$ 解离的 $\\text{H}^+$ 和 $\\text{OH}^-$ 在电场作用下向两极迁移。下列说法错误的是',
    'A. $\\text{b}$ 极反应式为 $4\\text{OH}^- - 4\\text{e}^- = 2\\text{H}_2\\text{O} + \\text{O}_2\\uparrow$',
    'B. 双极膜中 $\\text{H}_2\\text{O}$ 解离的 $\\text{H}^+$ 向 $\\text{a}$ 极方向迁移',
    'C. 电解一段时间后，电极反应消耗与生成 $\\text{O}_2$ 的质量相等',
    'D. 理论上，生成 $1\\,\\text{mol}\\,\\text{K}_2\\text{SO}_4$ 时，$\\text{a}$ 极上消耗 $2\\,\\text{mol}\\,\\text{O}_2$',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/shandong/2026/q12-bipolar-cell.svg',
      alt: '2026 山东卷第 12 题双极膜电解池制备 K2SO4 装置图',
      caption: '图 1：电还原 O₂ 产生 H₂O₂ 氧化 H₂S 制备 K₂SO₄ 的双极膜电解池',
    },
  ],
  officialAnswer: [
    '答案：CD',
    '【逐项核对】',
    'A 正确：左室 a 极通入 $\\text{O}_2$ 发生还原反应生成 $\\text{H}_2\\text{O}_2$，故 a 极为阴极、b 极为阳极；b 极电解液为 $\\text{KOH}$ 溶液，阳极反应式为 $4\\text{OH}^- - 4\\text{e}^- = 2\\text{H}_2\\text{O} + \\text{O}_2\\uparrow$。',
    'B 正确：电解池中阳离子向阴极定向迁移，a 极为阴极，故双极膜中 $\\text{H}_2\\text{O}$ 解离出的 $\\text{H}^+$ 向 a 极方向迁移（$\\text{OH}^-$ 向 b 极迁移）。',
    'C 错误：转移 $4\\,\\text{mol e}^-$ 时，阴极 a 发生 $\\text{O}_2 + 2\\text{H}^+ + 2\\text{e}^- = \\text{H}_2\\text{O}_2$，消耗 $2\\,\\text{mol O}_2$；阳极 b 生成 $1\\,\\text{mol O}_2$。消耗与生成 $\\text{O}_2$ 的质量之比为 $2:1$，不相等。',
    'D 错误：$\\text{H}_2\\text{O}_2$ 氧化 $\\text{H}_2\\text{S}$ 的反应为 $\\text{H}_2\\text{S} + 4\\text{H}_2\\text{O}_2 + 2\\text{KOH} = \\text{K}_2\\text{SO}_4 + 6\\text{H}_2\\text{O}$。生成 $1\\,\\text{mol K}_2\\text{SO}_4$ 需 $4\\,\\text{mol H}_2\\text{O}_2$，对应 a 极消耗 $4\\,\\text{mol O}_2$，而非 $2\\,\\text{mol}$。',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026_化学_山东_解析版.pdf（原卷第 2 页 / 解析第 8 页）核验全部选项与电子守恒：转移 4 mol e⁻ 时 a 极耗 2 mol O₂、b 极产 1 mol O₂（C 错）；S(-2→+6) 失 8e⁻，O₂(0→-1) 得 2e⁻，故生成 1 mol K₂SO₄ 需 4 mol O₂（D 错）。官方答案 CD。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '双极膜电解池极性与离子迁移',
          textbookModule: '选择性必修一',
          coreIdea: '先由物质进出判断得失电子定出阴阳极，再严格按“阳离子迁阴极、阴离子迁阳极”锁定双极膜 $\\text{H}^+$/$\\text{OH}^-$ 流向。',
          relatedRoute: '/gaokao-tool/model-electrochemical-twin',
          relatedRouteLabel: '打开双池与双极膜母题',
        },
        {
          name: '硫与氧的价态跃迁与电子守恒',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '同一元素 $\\text{O}_2$ 在两极得失电子数不同（阴极得 $2\\text{e}^-$ 生成 $\\text{H}_2\\text{O}_2$，阳极失 $4\\text{e}^-$ 生成 $\\text{O}_2$），严禁凭感觉以为消耗与生成等量。',
          relatedRoute: '/gaokao-tool/model-valence-matrix',
          relatedRouteLabel: '打开价类二维图工具',
        },
      ],
      stitchingPoints: [
        '把“$\\text{O}_2 \\to \\text{H}_2\\text{O}_2$（2e⁻）”与“$\\text{OH}^- \\to \\text{O}_2$（4e⁻）”并置同一电解池，专门挖出 C 项“$n(\\text{O}_2)$ 等量错觉”。',
        '把 $\\text{H}_2\\text{S}$ 氧化为 $\\text{K}_2\\text{SO}_4$（S 跨 8 价）与 $\\text{H}_2\\text{O}_2$（O 降 1 价）耦合，核算 a 极真实耗氧量。',
      ],
      disguises: [
        '题干未标电源正负极，必须从“电还原 $\\text{O}_2$ 产生的 $\\text{H}_2\\text{O}_2$”倒推出 a 极是阴极、b 极是阳极。',
      ],
    },
    conditionTable: [
      {
        signal: '电还原 $\\text{O}_2$ 产生 $\\text{H}_2\\text{O}_2$（左室 a 极通入 $\\text{O}_2$、$\\text{H}_2\\text{S}$）',
        triggeredModel: '电解池电极极性判定',
        hiddenTrap: '误以为通入 $\\text{O}_2$ 的电极像燃料电池一样是正极',
        firstAction: '“电还原”即得电子发生还原反应 → a 极为**阴极**，b 极为**阳极**',
      },
      {
        signal: '双极膜解离 $\\text{H}_2\\text{O}$ 生成 $\\text{H}^+$ 和 $\\text{OH}^-$',
        triggeredModel: '电解池离子迁移铁律',
        hiddenTrap: '混淆原电池与电解池离子流向',
        firstAction: '电解池：阳离子 $\\text{H}^+$ 迁向阴极 a；阴离子 $\\text{OH}^-$ 迁向阳极 b',
      },
      {
        signal: '比较两极消耗与生成 $\\text{O}_2$ 的质量（C 项）',
        triggeredModel: '同电子数下的氧气得失电子比',
        hiddenTrap: '惯性按 $4\\text{e}^- \\sim \\text{O}_2$ 处理阴极，忽略产物是 $\\text{H}_2\\text{O}_2$（仅 $2\\text{e}^- \\sim \\text{O}_2$）',
        firstAction: '固定转移 $4\\,\\text{mol e}^-$：a 极耗 $2\\,\\text{mol O}_2$，b 极产 $1\\,\\text{mol O}_2$',
      },
      {
        signal: '生成 $1\\,\\text{mol K}_2\\text{SO}_4$ 时 a 极耗 $\\text{O}_2$（D 项）',
        triggeredModel: '硫与氧的电子守恒关系式',
        hiddenTrap: '误把 $\\text{O}_2$ 当成 $4\\text{e}^-$ 氧化剂直接得 $8/4 = 2\\,\\text{mol}$',
        firstAction: 'S 从 -2 升至 +6 失 $8\\text{e}^-$；a 极 $\\text{O}_2 \\to \\text{H}_2\\text{O}_2$ 每 mol 仅得 $2\\text{e}^-$ → 需 $8/2 = 4\\,\\text{mol O}_2$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '锁定阴阳极与双极膜离子迁移方向',
        scorePoint: '双极膜电极判定',
        derivation:
          '左室 a 极电还原 $\\text{O}_2$ 为 $\\text{H}_2\\text{O}_2$，得电子发生还原反应，故 **a 极为阴极，b 极为阳极**。\n阳极 b 室为 $\\text{KOH}$ 溶液，电极反应式为 $4\\text{OH}^- - 4\\text{e}^- = 2\\text{H}_2\\text{O} + \\text{O}_2\\uparrow$（A 正确）。\n电解池中 $\\text{H}^+$ 向阴极 a 迁移（B 正确），恰好参与 $\\text{O}_2 + 2\\text{H}^+ + 2\\text{e}^- = \\text{H}_2\\text{O}_2$。',
      },
      {
        id: 's2',
        title: '抓死 $\\text{O}_2 \\to \\text{H}_2\\text{O}_2$ 仅得 $2\\text{e}^-$ 秒杀 C、D',
        scorePoint: '两极电子守恒对比',
        isDecisiveMove: true,
        motivation:
          '这道不定项题的 C、D 两项挖的是同一个坑：人们太习惯看见 $\\text{O}_2$ 就顺手除以 4！但在本题阴极上，氧气只被还原到 -1 价的 $\\text{H}_2\\text{O}_2$，每摩尔 $\\text{O}_2$ 只拿 **2 摩尔电子**——把这个数字钉在草稿纸上，C 和 D 瞬间同时爆破。',
        derivation:
          '- **C 项**：固定转移 $4\\,\\text{mol e}^-$，阴极 a 耗 $n(\\text{O}_2) = \\frac{4}{2} = 2\\,\\text{mol}$，阳极 b 产 $n(\\text{O}_2) = \\frac{4}{4} = 1\\,\\text{mol}$，质量比为 $2:1$（C 错误）。\n- **D 项**：生成 $1\\,\\text{mol K}_2\\text{SO}_4$ 时 S 从 -2 升至 +6 失 $8\\,\\text{mol e}^-$，故需 $4\\,\\text{mol H}_2\\text{O}_2$，对应 a 极消耗 $4\\,\\text{mol O}_2$（D 错误）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '题干说“电还原 $\\text{O}_2$ 产生 $\\text{H}_2\\text{O}_2$”，说明 a 极是在得电子还是失电子？由此确定 a、b 谁是阴极？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '标出 $\\text{O}_2$ 变成 $\\text{H}_2\\text{O}_2$ 时氧元素的化合价变化：$1\\,\\text{mol O}_2$ 到底得了几摩尔电子？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '转移 $4\\,\\text{mol e}^-$ 时，阴极消耗的 $\\text{O}_2$ 和阳极生成的 $\\text{O}_2$ 物质的量分别是多少？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '最后算 D 项：$\\text{H}_2\\text{S} \\to \\text{K}_2\\text{SO}_4$ 硫元素升了几价？需要几摩尔 $\\text{H}_2\\text{O}_2$（对应几摩尔 $\\text{O}_2$）？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：改为计算理论上 b 极生成的 O₂',
      statement:
        '在上述双极膜电解池中，若理论上生成 $1\\,\\text{mol K}_2\\text{SO}_4$，则阳极 b 上理论上生成多少摩尔 $\\text{O}_2$？此时双极膜共解离出多少摩尔 $\\text{H}_2\\text{O}$？',
      oralRequirement:
        '只需口述：（1）总转移电子数；（2）b 极生成 $\\text{O}_2$ 的物质的量及双极膜解离 $\\text{H}_2\\text{O}$ 的物质的量。',
      referenceApproach:
        '生成 $1\\,\\text{mol K}_2\\text{SO}_4$ 需 $4\\,\\text{mol H}_2\\text{O}_2$，电路共转移 $8\\,\\text{mol e}^-$。阳极 b 按 $4\\text{e}^- \\sim \\text{O}_2$ 生成 $2\\,\\text{mol O}_2$；为维持电中性，双极膜共解离 $8\\,\\text{mol H}_2\\text{O}$（提供 $8\\,\\text{mol H}^+$ 去 a 极与 $8\\,\\text{mol OH}^-$ 去 b 极）。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先定好极性：左室 a 极电还原 $\\text{O}_2$ 生成 $\\text{H}_2\\text{O}_2$，a 极是阴极还是阳极？双极膜解离的 $\\text{H}^+$ 往哪一极迁移？',
    checkpoints: [
      {
        id: 'c1',
        title: '判定电极极性与双极膜 H⁺ 迁移方向',
        prompt: '判断 a 极和 b 极分别是阴极还是阳极，并说明双极膜中 $\\text{H}^+$ 向哪极迁移。',
        expectedKeywords: ['阴极', '阳极', 'a'],
        successFeedback: '极性抓得很稳！A、B 两项都正确，接下来看 C、D 的电子守恒陷阱。',
        diagnostics: {
          missed_condition: '注意题干写的是“电还原 $\\text{O}_2$”，还原反应发生在阴极。',
          wrong_model: '这是带电源的电解池，不是燃料电池，阳离子 $\\text{H}^+$ 向阴极迁移。',
          tool_conversion_stuck: '记住口诀：得电子 → 还原 → 阴极（a），阴极吸引阳离子 $\\text{H}^+$。',
          calculation_slip: '无需计算，确认 a=阴极、b=阳极即可。',
        },
      },
      {
        id: 'c2',
        title: '核对两极 O₂ 的电子计量比（攻破 C、D）',
        prompt: '转移 $4\\,\\text{mol e}^-$ 时，a 极消耗几 mol $\\text{O}_2$、b 极生成几 mol $\\text{O}_2$？生成 $1\\,\\text{mol K}_2\\text{SO}_4$ 时 a 极消耗几 mol $\\text{O}_2$？',
        expectedKeywords: ['2', '1', '4'],
        successFeedback: '双杀 C、D！这道不定项满分 CD 已经稳稳落袋。',
        diagnostics: {
          missed_condition: 'a 极产物是 $\\text{H}_2\\text{O}_2$（氧为 -1 价），不是 $\\text{H}_2\\text{O}$（氧为 -2 价）。',
          wrong_model: '不能把阴极 $\\text{O}_2 \\to \\text{H}_2\\text{O}_2$ 和阳极 $\\text{OH}^- \\to \\text{O}_2$ 都按 4e⁻ 算。',
          tool_conversion_stuck: '阴极 $2\\text{e}^- \\sim \\text{O}_2$，阳极 $4\\text{e}^- \\sim \\text{O}_2$；S(-2→+6) 失 $8\\text{e}^-$。',
          calculation_slip: '算一下 $8 \\div 2 = 4\\,\\text{mol O}_2$，所以 D 说 2 mol 是错的。',
        },
      },
      {
        id: 'c3',
        title: '总结本题最终错选答案',
        prompt: '题目要求选出“说法错误的是”，综合上面核对，本题答案选哪两个字母？',
        expectedKeywords: ['CD'],
        successFeedback: '全部通关！不定项选择每一步都经得起电子守恒复核。',
        diagnostics: {
          missed_condition: '注意题干问的是“下列说法错误的是”，不是“正确的”。',
          wrong_model: 'A（阳极析氧）和 B（H⁺ 迁阴极）都正确，不要误选。',
          tool_conversion_stuck: '核对刚才的结论：C 质量比 2:1 错误，D 耗 4 mol O₂ 错误。',
          calculation_slip: '本题为不定项选择，需同时选出 C 和 D。',
        },
      },
    ],
    closingSummary: [
      '没有标电源正负极的电解池，先找“还原/氧化”关键词定阴阳极，再用“阳离子迁阴极”锁定双极膜流向。',
      '看见 $\\text{O}_2$ 千万别条件反射除以 4，产物是 $\\text{H}_2\\text{O}_2$（-1 价）时每摩尔 $\\text{O}_2$ 只转移 2 摩尔电子。',
      '不定项选择只要把电子守恒写死在草稿纸上，同源陷阱（C、D）往往能一箭双雕。',
    ],
    variantQuestion:
      '如果将左室 a 极通入的 $\\text{H}_2\\text{S}$ 改为 $\\text{SO}_2$ 同样氧化为 $\\text{K}_2\\text{SO}_4$，生成 $1\\,\\text{mol K}_2\\text{SO}_4$ 时 a 极消耗的 $\\text{O}_2$ 变为多少摩尔？',
  },
}
