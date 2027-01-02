/**
 * @file src/data/gaokaoFinale/hubei/2026-hubei-chem-14.ts
 * @description 2026 年湖北卷化学第 14 题（电化学双池与膜 · 脉冲偏压光电化学还原 NO₃⁻ 制 NH₄⁺）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HubeiChem14: FinaleProblem = {
  id: '2026-hubei-chem-14',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2026,
  paper: '湖北卷',
  questionNumber: 14,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '脉冲偏压光电化学还原 NO₃⁻ 制 NH₄⁺：双室膜池质量变化核算',
  topic: 'electrochemistry',
  topicLabel: '电化学双池与膜',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修一）',
  sourceDoc: '高考真题/2026/2026_化学_湖北_解析版.pdf',
  sourcePages: '原卷第 5 页 / 解析第 13 页',
  stem: [
    '某光电化学还原 $\\text{NO}_3^-$ 制 $\\text{NH}_4^+$ 的装置如图所示。给光电极施加脉冲偏压，偏压为负时，光电极上发生还原反应。下列说法错误的是',
    'A. 偏压为 $-0.2\\,\\text{V}$ 时，光电极反应为 $\\text{NO}_3^- + 8\\text{e}^- + 10\\text{H}^+ = \\text{NH}_4^+ + 3\\text{H}_2\\text{O}$',
    'B. 每产生 $18\\,\\text{g}\\,\\text{NH}_4^+$，右室溶液质量减少 $64\\,\\text{g}$',
    'C. 偏压为 $1.0\\,\\text{V}$ 时，光电极排斥 $\\text{NH}_4^+$ 以清洁表面',
    'D. 相对于恒定偏压，脉冲偏压利于提高光电极的制 $\\text{NH}_4^+$ 效率',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2026/q14-cell.svg',
      alt: '2026 湖北卷第 14 题脉冲偏压波形图与双室质子交换膜光电化学池',
      caption: '图 1：光电极脉冲偏压波形（左）及双室质子交换膜光电化学池装置（右）',
    },
  ],
  officialAnswer: [
    '答案：B',
    '【逐项核对】',
    'A 正确：偏压为 $-0.2\\,\\text{V}$（负偏压）时，光电极为阴极发生还原反应，N 由 $+5$ 价降为 $-3$ 价得到 $8\\text{e}^-$，在酸性（质子交换膜）环境下配平为 $\\text{NO}_3^- + 8\\text{e}^- + 10\\text{H}^+ = \\text{NH}_4^+ + 3\\text{H}_2\\text{O}$。',
    'B 错误：产生 $18\\,\\text{g}\\,\\text{NH}_4^+$ 即 $1\\,\\text{mol}\\,\\text{NH}_4^+$，电路转移 $8\\,\\text{mol}\\,\\text{e}^-$。右室阳极反应为 $2\\text{H}_2\\text{O} - 4\\text{e}^- = \\text{O}_2\\uparrow + 4\\text{H}^+$，转移 $8\\,\\text{mol}\\,\\text{e}^-$ 时逸出 $2\\,\\text{mol}\\,\\text{O}_2$（质量 $64\\,\\text{g}$），**同时**有 $8\\,\\text{mol}\\,\\text{H}^+$（质量 $8\\,\\text{g}$）穿过质子交换膜迁入左室。因此右室溶液质量共减少 $64\\,\\text{g} + 8\\,\\text{g} = 72\\,\\text{g}$，而非 $64\\,\\text{g}$。',
    'C 正确：偏压切换为 $+1.0\\,\\text{V}$（正偏压）时，光电极带正电，静电排斥同带正电的 $\\text{NH}_4^+$，及时脱附清洁电极表面。',
    'D 正确：脉冲偏压在负偏压阶段持续还原生成 $\\text{NH}_4^+$，在短暂正偏压阶段利用同种电荷相斥排出 $\\text{NH}_4^+$、刷新活性位点，有利于提高制 $\\text{NH}_4^+$ 效率。',
  ].join('\n'),
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '已对照 2026 湖北卷解析版 PDF（原卷第 5 页 / 解析第 13 页）核验：原 PDF 选项 A 的 `-0.2°V` 与 B 的 `18°g°NH₄⁺` 存在转印杂乱字符 `°`，已净化为规范 KaTeX 单位。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '双室电解池与离子交换膜迁移',
          textbookModule: '选择性必修一',
          coreIdea: '电解池阳极失电子产气，阴极得电子还原；离子交换膜只允许指定离子（本题为 $\\text{H}^+$）定向移动以维持两侧电中性。',
          relatedRoute: '/gaokao-tool/model-electrochemical-twin',
          relatedRouteLabel: '打开电化学双池母题',
        },
        {
          name: '法拉第守恒与极室质量变化核算',
          textbookModule: '选择性必修一 / 必修一',
          coreIdea: '计算某极室溶液质量变化时，必须同时加减“电极析出/逸出的气体或沉淀”与“跨膜迁入/迁出的离子”两部分。',
          relatedRoute: '/gaokao-tool/model-avogadro-constant',
          relatedRouteLabel: '打开物质的量核算母题',
        },
      ],
      stitchingPoints: [
        '把“脉冲偏压波形图”与经典质子交换膜电解池结合，考查用静电吸引/排斥解释周期性正负偏压的工艺优势。',
        '把“$1\\,\\text{mol}\\,\\text{NH}_4^+$（转移 $8\\,\\text{mol}\\,\\text{e}^-$）”与“右室溶液质量差”绑定，设下最经典的漏算跨膜 $\\text{H}^+$ 陷阱。',
      ],
      disguises: [
        '用“光电化学”“脉冲偏压波形”包装本质上的双室质子交换膜电解池，其实不需要任何光电物理公式就能破题。',
        'B 选项故意算出恰好等于逸出 $\\text{O}_2$ 质量的 $64\\,\\text{g}$，诱导粗心考生忘记质子交换膜也会带走 $8\\,\\text{g}\\,\\text{H}^+$。',
      ],
    },
    conditionTable: [
      {
        signal: '偏压为负（$-0.2\\,\\text{V}$）时发生还原反应，左室 $\\text{NO}_3^- \\to \\text{NH}_4^+$',
        triggeredModel: '酸性介质复杂电极反应式配平',
        hiddenTrap: '忘记数清 $+5 \\to -3$ 是得到 $8\\text{e}^-$ 而非 $6\\text{e}^-$ 或 $4\\text{e}^-$',
        firstAction: '先定电子数 $8\\text{e}^-$，再补 $3\\text{H}_2\\text{O}$ 配 O，最后补 $10\\text{H}^+$ 配 H 与电荷',
      },
      {
        signal: '中间隔着“质子交换膜”，右室 $\\text{H}_2\\text{O} \\to \\text{O}_2$',
        triggeredModel: '极室溶液质量变化 = 气体变化 + 跨膜离子',
        hiddenTrap: '只算逸出 $2\\,\\text{mol}\\,\\text{O}_2$ 的 $64\\,\\text{g}$，漏掉迁出的 $8\\,\\text{mol}\\,\\text{H}^+$',
        firstAction: '画个方框圈住右室：出气 $2\\,\\text{mol}\\,\\text{O}_2$（$-64\\,\\text{g}$）+ 跨膜流出 $8\\,\\text{mol}\\,\\text{H}^+$（$-8\\,\\text{g}$）',
      },
      {
        signal: '偏压周期性短时跳升至 $+1.0\\,\\text{V}$',
        triggeredModel: '同性电荷相斥与表面脱附刷新',
        hiddenTrap: '误以为正偏压完全是浪费电能或发生副反应坏事',
        firstAction: '看清产物 $\\text{NH}_4^+$ 带正电，正偏压光电极也带正电 → 静电排斥脱附',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '配平左室阴极还原半反应',
        scorePoint: '电子与电荷双守恒',
        derivation:
          'N 元素从 $\\text{NO}_3^-$（$+5$ 价）降至 $\\text{NH}_4^+$（$-3$ 价），得 $8\\text{e}^-$。在质子交换膜提供的酸性环境中配平氧、氢与电荷：\n$$\\text{NO}_3^- + 8\\text{e}^- + 10\\text{H}^+ = \\text{NH}_4^+ + 3\\text{H}_2\\text{O}$$\n左边电荷 $-1-8+10=+1$，右边 $+1$，完全守恒（A 正确）。',
      },
      {
        id: 's2',
        title: '双账本核算右室溶液质量变化',
        scorePoint: '极室质量差（核心防坑）',
        isDecisiveMove: true,
        motivation:
          '凡是带离子交换膜的电化学题问“某室溶液质量变化多少”，几乎十有八九会在“只算气体忘了跨膜离子”处挖坑。把右室当成封闭记账箱，**逸出气体**和**穿膜离开的** $\\text{H}^+$ 两笔账都要记，立刻看出 $64\\,\\text{g}$ 少算了 $8\\,\\text{g}$。',
        derivation:
          '$n(\\text{NH}_4^+) = \\dfrac{18\\,\\text{g}}{18\\,\\text{g}\\cdot\\text{mol}^{-1}} = 1\\,\\text{mol}$，由阴极半反应知转移电子 $n(\\text{e}^-) = 8\\,\\text{mol}$。\n右室阳极反应：$2\\text{H}_2\\text{O} - 4\\text{e}^- = \\text{O}_2\\uparrow + 4\\text{H}^+$。\n每转移 $8\\,\\text{mol}\\,\\text{e}^-$：\n- 逸出 $\\text{O}_2$：$2\\,\\text{mol}$，带走质量 $2 \\times 32 = 64\\,\\text{g}$；\n- 迁向左室的 $\\text{H}^+$：$8\\,\\text{mol}$，带走质量 $8 \\times 1 = 8\\,\\text{g}$。\n右室溶液质量共减少 $64 + 8 = 72\\,\\text{g}$（B 错误）。\n（也可用反应消耗 $4\\,\\text{mol}\\,\\text{H}_2\\text{O}$ 复核：$4 \\times 18 = 72\\,\\text{g}$，两法完全一致。）',
      },
      {
        id: 's3',
        title: '解释脉冲正偏压的脱附清洁机制',
        scorePoint: '题图信息解读',
        derivation:
          '当脉冲跳到 $+1.0\\,\\text{V}$ 时，光电极带正电，静电排斥带正电的 $\\text{NH}_4^+$ 使其离开电极表面（C 正确），避免产物堆积遮挡活性位点，从而比恒定负偏压更利于提高制 $\\text{NH}_4^+$ 效率（D 正确）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先算出 $\\text{NO}_3^-$ 变成 $\\text{NH}_4^+$ 时 N 的化合价跨度，确定生成 $1\\,\\text{mol}\\,\\text{NH}_4^+$ 要转移几摩尔电子？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '写右室阳极水氧化成 $\\text{O}_2$ 的方程式。转移这些电子时，除了逸出 $\\text{O}_2$，还有哪种带电粒子会穿过质子交换膜离开右室？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '把右室消耗的 $\\text{H}_2\\text{O}$ 总质量算出来交叉核对：消耗了几摩尔水？乘以 $18\\,\\text{g}\\cdot\\text{mol}^{-1}$ 等于多少？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '回看波形图，为什么偏压大部分时间在 $-0.2\\,\\text{V}$，却每隔一会儿短跳一次 $+1.0\\,\\text{V}$？结合产物电性核对 C 和 D。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：反查左室溶液质量增减',
      statement:
        '沿用本题装置与条件，每产生 $18\\,\\text{g}\\,\\text{NH}_4^+$（转移 $8\\,\\text{mol}\\,\\text{e}^-$）时，**左室**溶液的质量净增减了多少克？（提示：仅 $\\text{H}^+$ 跨膜迁入左室，无气体逸出。）',
      oralRequirement:
        '只需口述质量增减数值与判断依据（只看跨膜进出左室的物质）。',
      referenceApproach:
        '左室没有气体逸出，也没有沉淀析出，唯一跨边界进入左室的是 $8\\,\\text{mol}\\,\\text{H}^+$，故左室溶液质量净增加 $8\\,\\text{g}$。',
    },
  },
  coachScript: {
    openingMessage:
      '电化学双室膜池的计算最爱在“质量变化”上埋伏笔。我们先定基准：生成 $18\\,\\text{g}\\,\\text{NH}_4^+$ 时，电路中一共转移了多少摩尔电子？',
    checkpoints: [
      {
        id: 'c1',
        title: '确定电子转移物质的量',
        prompt: '18 g NH₄⁺ 是多少摩尔？N 从 +5 价变成 -3 价共得到几个电子？所以转移了多少摩尔电子？',
        expectedKeywords: ['1', '8', 'mol'],
        successFeedback: '算得很稳！1 mol NH₄⁺ 对应 8 mol 电子转移。',
        diagnostics: {
          missed_condition: '记得 NH₄⁺ 的摩尔质量是 14+4=18 g/mol。',
          wrong_model: 'N 在 NO₃⁻ 中是 +5 价，在 NH₄⁺ 中是 -3 价，价态差是 5-(-3)=8。',
          tool_conversion_stuck: '先算 n(NH₄⁺)=18/18=1 mol，再乘每个 N 的得电子数 8。',
          calculation_slip: '注意 +5 到 -3 跨过 0 价，不是 5-3=2 也不是 6，而是 8。',
        },
      },
      {
        id: 'c2',
        title: '核算右室双项质量流失',
        prompt: '转移 8 mol 电子时，右室逸出多少克 O₂？同时还有什么离子穿膜离开右室、质量是多少克？',
        expectedKeywords: ['64', 'H+', '8', '72', 'B'],
        successFeedback: '火眼金睛！64+8=72 g，B 项漏算了跨膜 H⁺，所以 B 错。',
        diagnostics: {
          missed_condition: '两室之间是质子交换膜，阳极生成的 H⁺ 不会留在右室。',
          wrong_model: '算极室质量变化不能只算逸出气体，必须同时减去跨膜迁出的离子质量。',
          tool_conversion_stuck: '写阳极反应 2H₂O-4e⁻=O₂↑+4H⁺，直接看消耗了 4 mol 水，质量 4×18=72 g。',
          calculation_slip: '2 mol O₂ 是 64 g，8 mol H⁺ 是 8 g，加起来 64+8=72 g。',
        },
      },
      {
        id: 'c3',
        title: '理解正偏压清洁作用',
        prompt: '脉冲短暂跳到 +1.0 V 时，带正电的光电极对 NH₄⁺ 是吸引还是排斥？这样做对反应效率有什么好处？',
        expectedKeywords: ['排斥', '脱附', '清洁', '效率', '刷新'],
        successFeedback: '完全通透！电化学定量计算和定性原理都过关了。',
        diagnostics: {
          missed_condition: '产物 NH₄⁺ 带正电荷，正偏压使光电极也带正电。',
          wrong_model: '同种电荷相互排斥，会把吸附在表面的产物推开。',
          tool_conversion_stuck: '把电极表面想象成工作台，及时把成品推走才能空出位置继续生产。',
          calculation_slip: '这一问是定性解释，只需答出“排斥脱附、刷新表面”。',
        },
      },
    ],
    closingSummary: [
      '先算准 $\\text{NO}_3^- \\to \\text{NH}_4^+$ 的 $8\\text{e}^-$ 转移，整道题的定量主线就立住了。',
      '算极室溶液质量差牢记“双账本”：右室不仅逸出 $64\\,\\text{g}\\,\\text{O}_2$，还经质子交换膜迁出 $8\\,\\text{g}\\,\\text{H}^+$（也可直接按消耗 $4\\,\\text{mol}\\,\\text{H}_2\\text{O}$ 秒算 $72\\,\\text{g}$）。',
      '脉冲正偏压靠同种电荷排斥 $\\text{NH}_4^+$ 脱附刷新表面，既防堵塞又提效率。',
    ],
    variantQuestion: '如果把右室的质子交换膜误换成阴离子交换膜（允许 $\\text{OH}^-$ 从左室迁入右室），同样的电子转移数下，右室溶液质量怎么变？',
  },
}
