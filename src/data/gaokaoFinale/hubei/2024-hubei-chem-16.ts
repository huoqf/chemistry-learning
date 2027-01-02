/**
 * @file src/data/gaokaoFinale/hubei/2024-hubei-chem-16.ts
 * @description 2024 年湖北卷化学第 16 题（化工工艺流程 · 铝硅酸盐提铍与碱式乙酸铍配合物）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2024HubeiChem16: FinaleProblem = {
  id: '2024-hubei-chem-16',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2024,
  paper: '湖北卷',
  questionNumber: 16,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '绿柱石提取金属铍：玻璃态急冷、萃取反萃取与碱式乙酸铍组成',
  topic: 'industrial-flow',
  topicLabel: '化工工艺流程',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一/二）',
  sourceDoc: '高考真题/湖北自主命题·化学/2024年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 15–16 页',
  stem: [
    '铍用于宇航器件的构筑。一种从其铝硅酸盐 $[\\text{Be}_3\\text{Al}_2(\\text{SiO}_3)_6]$ 中提取铍的路径如下（见图 1）：',
    '已知：$\\text{Be}^{2+} + 4\\text{HA} \\rightleftharpoons \\text{BeA}_2(\\text{HA})_2 + 2\\text{H}^+$。',
    '回答下列问题：',
    '（1）基态 $\\text{Be}^{2+}$ 的轨道表示式为 _______。',
    '（2）为了从“热熔、冷却”步骤得到玻璃态，冷却过程的特点是 _______。',
    '（3）“萃取分液”的目的是分离 $\\text{Be}^{2+}$ 和 $\\text{Al}^{3+}$，向过量烧碱溶液中逐滴加入少量“水相 1”的溶液，观察到的现象是 _______。',
    '（4）写出反萃取生成 $\\text{Na}_2[\\text{Be(OH)}_4]$ 的化学方程式 _______。“滤液 2”可以进入 _______ 步骤再利用。',
    '（5）电解熔融氯化铍制备金属铍时，加入氯化钠的主要作用是 _______。',
    '（6）$\\text{Be(OH)}_2$ 与醋酸反应得到某含 $4$ 个 $\\text{Be}$ 的配合物，$4$ 个 $\\text{Be}$ 位于以 $1$ 个 $\\text{O}$ 原子为中心的四面体的 $4$ 个顶点，且每个 $\\text{Be}$ 的配位环境相同，$\\text{Be}$ 与 $\\text{Be}$ 间通过 $\\text{CH}_3\\text{COO}^-$ 相连，其化学式为 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2024/q16-flow.png',
      alt: '2024 湖北卷第 16 题提取铍工艺流程图',
      caption: '图 1：由铝硅酸盐提取金属铍的工艺流程',
    },
  ],
  officialAnswer: [
    '（1）见下方轨道表示式图（$1\\text{s}$ 轨道含一对自旋相反电子）',
    '（2）快速冷却',
    '（3）无明显现象',
    '（4）① $\\text{BeA}_2(\\text{HA})_2 + 6\\text{NaOH} = \\text{Na}_2[\\text{Be(OH)}_4] + 4\\text{NaA} + 2\\text{H}_2\\text{O}$；② 反萃取',
    '（5）增强熔融氯化铍的导电性',
    '（6）$\\text{Be}_4\\text{O}(\\text{CH}_3\\text{COO})_6$',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/hubei/2024/q16-ans-be2-orbital.png',
      alt: '基态 Be²⁺ 的轨道表示式',
      caption: '解析图 1：第（1）问基态 Be²⁺ 轨道表示式',
    },
  ],
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2024 湖北卷解析卷（.docx，学科网第三方解析卷，以省考试院官方评分细则为准）逐字核对全部小问答案；（4）左右原子（1 Be、4 A、6 Na、6 O、8 H）均守恒；（6）四面体 4 个顶点共 6 条棱，由 6 个 $\\text{CH}_3\\text{COO}^-$ 桥连，电荷 $4(+2)+(-2)+6(-1)=0$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '化工工艺流程与萃取反萃取',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '利用“滤液 1 → 萃取分液 → 反萃取分液”完成 $\\text{Be}^{2+}$ 与 $\\text{Al}^{3+}$ 分离；反萃取向有机相加入过量 $\\text{NaOH}$ 释放 $\\text{NaA}$ 与 $\\text{Na}_2[\\text{Be(OH)}_4]$。',
          relatedRoute: '/gaokao-tool/model-industrial-flow',
          relatedRouteLabel: '打开化工流程母题',
        },
        {
          name: '基态离子轨道表示式与共价熔盐导电',
          textbookModule: '选择性必修二',
          coreIdea: '4 号 Be 失 2 个电子成 $\\text{Be}^{2+}$（$1\\text{s}^2$）；$\\text{BeCl}_2$ 偏共价、熔融态离子少，加 $\\text{NaCl}$ 可增大自由离子浓度、增强导电性。',
          relatedRoute: '/gaokao-tool/model-element-periodic-property',
          relatedRouteLabel: '打开电子排布母题',
        },
        {
          name: '正四面体几何对称与电中性',
          textbookModule: '选择性必修二',
          coreIdea: '四面体 4 个顶点之间共有 $C_4^2 = 6$ 条棱，每条棱由 1 个 $\\text{CH}_3\\text{COO}^-$ 桥连，再用正负电荷守恒验算化学式。',
          relatedRoute: '/gaokao-tool/model-structure-property-chain',
          relatedRouteLabel: '打开构—性因果链母题',
        },
      ],
      stitchingPoints: [
        '以 $\\text{Be}$、$\\text{Al}$ 对角线相似为萃取分离背景，第（3）问直接考查 $\\text{Al}^{3+}$ 两性及滴加顺序：少量 $\\text{Al}^{3+}$ 滴入过量 $\\text{NaOH}$ 一步生成可溶 $[\\text{Al(OH)}_4]^-$，现象为无明显现象。',
        '用反萃取后加热过滤的“滤液 2”（含过量 $\\text{NaOH}$）回流至反萃取步骤，体现工业物料闭环思维。',
      ],
      disguises: [
        '第（4）问给出陌生配合物化学式 $\\text{BeA}_2(\\text{HA})_2$，实际把 A 视作整体原子团数清 $4$ 个 A 就立刻配出 $4\\text{NaA}$。',
        '第（6）问未直接给几何图，要求从文字“正四面体 4 个顶点、Be 与 Be 间相连”自己数出 6 条棱。',
      ],
    },
    conditionTable: [
      {
        signal: '从“热熔、冷却”步骤得到**玻璃态**',
        triggeredModel: '晶体与非晶体（玻璃态）形成条件',
        hiddenTrap: '误答“缓慢冷却”（缓慢冷却易结晶得晶体）',
        firstAction: '锁定关键词“快速冷却”（急速降温抑制规则排列）',
      },
      {
        signal: '向**过量烧碱**溶液中逐滴加入**少量**水相 1（含 $\\text{Al}^{3+}$）',
        triggeredModel: '两性金属离子与过量强碱的滴加顺序',
        hiddenTrap: '误答“先产生白色沉淀后溶解”（那是碱加进铝盐里）',
        firstAction: '铝盐滴入过量 $\\text{NaOH}$ 中，每滴立即生成 $[\\text{Al(OH)}_4]^-$，故**无明显现象**',
      },
      {
        signal: '$\\text{BeA}_2(\\text{HA})_2$ 与过量 $\\text{NaOH}$ 生成 $\\text{Na}_2[\\text{Be(OH)}_4]$',
        triggeredModel: '原子团守恒 + 电荷守恒配平',
        hiddenTrap: '忘记把 4 个 A 配成 $4\\text{NaA}$，或漏掉 $2\\text{H}_2\\text{O}$',
        firstAction: '先定 $4\\text{NaA} + \\text{Na}_2[\\text{Be(OH)}_4]$，再用 Na 守恒定 $6\\text{NaOH}$、H/O 守恒定 $2\\text{H}_2\\text{O}$',
      },
      {
        signal: '4 个 Be 位于四面体 4 个顶点，Be 与 Be 间通过 $\\text{CH}_3\\text{COO}^-$ 相连',
        triggeredModel: '正四面体棱数计数 + 电荷守恒',
        hiddenTrap: '数成 4 个或 8 个 $\\text{CH}_3\\text{COO}^-$',
        firstAction: '4 顶点两两相连共 $C_4^2 = 6$ 条棱 → $6$ 个 $\\text{CH}_3\\text{COO}^-$，电中性 $4(+2)-2-6=0$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '轨道表示式、玻璃态冷却与滴加顺序现象',
        scorePoint: '电子排布 + 非晶体 + 元素性质',
        derivation:
          'Be 为 4 号元素，基态 $\\text{Be}^{2+}$ 电子排布式为 $1\\text{s}^2$，轨道表示式见解析图 1。\n熔融态物质经**快速冷却**来不及规则排列形成非晶态（玻璃态）。\n萃取分离后“水相 1”含 $\\text{Al}^{3+}$；将其少量滴入**过量** $\\text{NaOH}$ 溶液中发生 $\\text{Al}^{3+} + 4\\text{OH}^- = [\\text{Al(OH)}_4]^-$，现象为**无明显现象**。',
      },
      {
        id: 's2',
        title: '原子团守恒配平反萃取方程与循环步骤',
        scorePoint: '陌生方程式配平 + 工艺循环',
        isDecisiveMove: true,
        motivation:
          '别被 $\\text{BeA}_2(\\text{HA})_2$ 吓住，把“A”当成普通一价酸根离子整体搬运即可：1 个分子里藏了 4 个 A，全部跟 $\\text{Na}^+$ 配对成 $4\\text{NaA}$，剩下的 $\\text{Na}^+$ 进产物 $\\text{Na}_2[\\text{Be(OH)}_4]$，方程式一秒配平！',
        derivation:
          '按 A 守恒得 $4\\text{NaA}$，按 Be 守恒得 $1\\,\\text{Na}_2[\\text{Be(OH)}_4]$，按 Na 守恒得 $6\\text{NaOH}$，最后核对 H（$2+6=8$）与 O（$6$）补上 $2\\text{H}_2\\text{O}$：\n$$\\text{BeA}_2(\\text{HA})_2 + 6\\text{NaOH} = \\text{Na}_2[\\text{Be(OH)}_4] + 4\\text{NaA} + 2\\text{H}_2\\text{O}$$\n加热过滤得到的“滤液 2”主要含剩余 $\\text{NaOH}$，可循环进入**反萃取**步骤再利用。',
      },
      {
        id: 's3',
        title: '熔融 $\\text{BeCl}_2$ 加 $\\text{NaCl}$ 原因与四面体配合物化学式',
        scorePoint: '化学键 + 立体几何与电中性',
        isDecisiveMove: true,
        motivation:
          '题目说“$\\text{Be}$ 与 $\\text{Be}$ 间通过 $\\text{CH}_3\\text{COO}^-$ 相连”，相当于问一个正四面体的 4 个顶点两两连线有几条边——共有 6 条棱，所以就是 6 个醋酸根！',
        derivation:
          '氯化铍共价性较强、熔融态离子浓度低，加入 $\\text{NaCl}$ 可**增强熔融氯化铍的导电性**。\n中心含 $1$ 个 $\\text{O}$，4 个顶点为 $4$ 个 $\\text{Be}$，6 条棱由 $6$ 个 $\\text{CH}_3\\text{COO}^-$ 桥连，验证电中性：$4\\times(+2) + (-2) + 6\\times(-1) = 0$，故化学式为 **$\\text{Be}_4\\text{O}(\\text{CH}_3\\text{COO})_6$**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '做（3）时看清滴加方向：是“烧碱加进 $\\text{Al}^{3+}$ 里”，还是“少量 $\\text{Al}^{3+}$ 滴进**过量**烧碱里”？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '配平（4）时先把 $\\text{BeA}_2(\\text{HA})_2$ 里总共的 A 原子团数清楚，再算左右一共需要几个 $\\text{NaOH}$？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '做（6）画一个正四面体，把 4 个顶点标上 Be，数数一共有几条棱？用 $4(+2)+(-2)+n(-1)=0$ 核对 $n$。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查（1）：$\\text{Be}^{2+}$ 只有 2 个电子，别写成 Be 原子的 $1\\text{s}^2 2\\text{s}^2$ 了。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：反过来滴加的现象对比',
      statement:
        '沿用本题第（3）问，若改为向“水相 1”（含 $\\text{Al}^{3+}$）中逐滴加入 $\\text{NaOH}$ 溶液直至过量。',
      oralRequirement:
        '只需口述：观察到的现象与原题有何不同？写出两步核心离子方程式。',
      referenceApproach:
        '现象变为“先产生白色沉淀，后沉淀逐渐溶解直至消失”；离子方程式为 $\\text{Al}^{3+}+3\\text{OH}^-=\\text{Al(OH)}_3\\downarrow$ 和 $\\text{Al(OH)}_3+\\text{OH}^-=[\\text{Al(OH)}_4]^-$。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先热身两小问：熔融态想得到玻璃态该“快速冷却”还是“缓慢冷却”？把少量含 $\\text{Al}^{3+}$ 的水相 1 滴入**过量**烧碱，会看到什么现象？',
    checkpoints: [
      {
        id: 'c1',
        title: '冷却方式与滴加顺序现象',
        prompt: '写出得到玻璃态的冷却特点，以及将少量水相 1（含 $\\text{Al}^{3+}$）滴入过量烧碱的现象。',
        expectedKeywords: ['快速', '无明显现象'],
        successFeedback: '太稳了！没被反向滴加的习惯思维带偏。',
        diagnostics: {
          missed_condition: '回看（3）题干顺序：“向过量烧碱溶液中逐滴加入少量水相 1”。',
          wrong_model: '少量 $\\text{Al}^{3+}$ 进过量 $\\text{NaOH}$ 直接一步生成可溶的 $[\\text{Al(OH)}_4]^-$，不会先出沉淀。',
          tool_conversion_stuck: '缓慢冷却容易形成规则晶体，急冷才能冻住无序的玻璃态。',
          calculation_slip: '这里不需要计算，直接答出“快速冷却”和“无明显现象”。',
        },
      },
      {
        id: 'c2',
        title: '配平反萃取方程与循环步骤',
        prompt: '用原子团守恒配平 $\\text{BeA}_2(\\text{HA})_2$ 与 $\\text{NaOH}$ 的反萃取方程式，并说明“滤液 2”可回流到哪一步？',
        expectedKeywords: ['6NaOH', '4NaA', '2H2O', '反萃取'],
        successFeedback: '漂亮！A 原子团守恒一抓就准，滤液 2 过量碱循环也很清晰。',
        diagnostics: {
          missed_condition: '注意“反萃取”步骤中加入了**过量 NaOH**，所以滤液 2 主要含剩余 NaOH。',
          wrong_model: 'Be 最终进入的是 $\\text{Na}_2[\\text{Be(OH)}_4]$，不需要额外写氧化还原电子转移。',
          tool_conversion_stuck: '数清 1 个 $\\text{BeA}_2(\\text{HA})_2$ 含 4 个 A → 右边 $4\\text{NaA}$，再数总 Na 数定 $6\\text{NaOH}$。',
          calculation_slip: '核对右边 H 原子数：$4 + 2\\times 2 = 8$，左边 $2 + 6 = 8$，刚好守恒。',
        },
      },
      {
        id: 'c3',
        title: '电解助熔剂与碱式乙酸铍化学式',
        prompt: '电解熔融 $\\text{BeCl}_2$ 加 $\\text{NaCl}$ 的主要作用是什么？4 个 Be 在四面体顶点、棱上用 $\\text{CH}_3\\text{COO}^-$ 相连，写出化学式。',
        expectedKeywords: ['导电', 'Be4O', 'CH3COO', '6'],
        successFeedback: '全部通关！四面体 6 条棱和电中性验算都完美无误。',
        diagnostics: {
          missed_condition: '题目已知“以 1 个 O 原子为中心的四面体”，化学式里别漏掉那个中心 O。',
          wrong_model: '$\\text{BeCl}_2$ 偏共价导致熔融导电差，加离子化合物 $\\text{NaCl}$ 主要是为了增强导电性。',
          tool_conversion_stuck: '数正四面体的棱数：$C_4^2 = 6$ 条棱，每条棱放 1 个 $\\text{CH}_3\\text{COO}^-$。',
          calculation_slip: '用化合价之和验算：$4(+2) + (-2) + 6(-1) = 0$。',
        },
      },
    ],
    closingSummary: [
      '两性离子滴加顺序题一定先看谁过量：少量 $\\text{Al}^{3+}$ 进过量烧碱直接“无明显现象”。',
      '遇陌生有机萃取配合物方程式，把酸根字母 A 当作整体守恒搬运就能瞬间配平。',
      '正四面体 4 个顶点两两桥连共有 6 条棱，写完配合物化学式后永远用“电荷之和 = 0”做终检。',
    ],
    variantQuestion:
      '如果将（5）中的氯化铍换成氯化镁，电解熔融 $\\text{MgCl}_2$ 制备金属镁时通常还需要额外加那么多 $\\text{NaCl}$ 来解决导电性问题吗？为什么？',
  },
}
