/**
 * @file src/data/gaokaoFinale/hubei/2026-hubei-chem-19.ts
 * @description 2026 年湖北卷化学第 19 题（化学反应原理 · 球磨法固相制高纯氢与活化能机理）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HubeiChem19: FinaleProblem = {
  id: '2026-hubei-chem-19',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2026,
  paper: '湖北卷',
  questionNumber: 19,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '氨与废硅球磨制高纯氢：盖斯定律、速率与浓度商、机械力断键降活化能',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修一）',
  sourceDoc: '高考真题/2026/2026_化学_湖北_解析版.pdf',
  sourcePages: '原卷第 8–9 页 / 解析第 16–17 页',
  stem: [
    '将 $\\text{NH}_3$ 与废弃的太阳能面板 $\\text{Si}$ 材料进行球磨反应，制备高纯度 $\\text{H}_2$，反应如下：',
    '反应Ⅰ：$4\\text{NH}_3(\\text{g}) + 3\\text{Si}(\\text{s}) = 6\\text{H}_2(\\text{g}) + \\text{Si}_3\\text{N}_4(\\text{s}) \\quad \\Delta H_1$',
    '已知一定温度下：',
    '反应Ⅱ：$2\\text{NH}_3(\\text{g}) = \\text{N}_2(\\text{g}) + 3\\text{H}_2(\\text{g}) \\quad \\Delta H_2 = +92.0\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
    '反应Ⅲ：$3\\text{Si}(\\text{s}) + 2\\text{N}_2(\\text{g}) = \\text{Si}_3\\text{N}_4(\\text{s}) \\quad \\Delta H_3 = -743.6\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
    '回答下列问题：',
    '（1）反应Ⅰ的 $\\Delta H_1 =$ _______ $\\text{kJ}\\cdot\\text{mol}^{-1}$，属于 _______（填“熵增”或“熵减”）反应。',
    '（2）将足量 $\\text{Si}$ 和 $20\\,\\text{mmol}$ $\\text{NH}_3$ 放入反应器中进行球磨，反应器空腔净体积为 $V\\,\\text{mL}$。',
    '① 反应过程中 $\\text{H}_2$ 产量随球磨转速的变化曲线如图 1 所示，球磨总转数固定为 $6500$ 转。选择 $650$ 转/分钟而非 $400$ 转/分钟的优势是 _______。',
    '② 在转速为 $650$ 转/分钟条件下反应 $12\\,\\text{min}$，$\\text{NH}_3$ 的转化率达到 $80\\%$，则 $0 \\sim 12\\,\\text{min}$ 生成 $\\text{H}_2$ 的平均速率为 _______ $\\text{mmol}/(\\text{mL}\\cdot\\text{min})$，此时反应的浓度商为 _______ $(\\frac{\\text{mmol}}{\\text{mL}})^2$（填计算式）。',
    '当反应时间延长至 $24\\,\\text{min}$，$\\text{NH}_3$ 的转化率为 $100\\%$，此时体系温度为 $50\\,^\\circ\\text{C}$。',
    '（3）若反应Ⅰ不以球磨方式进行，$300\\,^\\circ\\text{C}$ 反应 $24\\,\\text{min}$ 的转化率仅为 $0.04\\%$。图 2 为理论计算得到的球磨和非球磨条件下反应Ⅰ的能量变化图，据此判断球磨能 _______（填“升高”或“降低”）反应的活化能，从化学键的角度分析，其原因是 _______。',
    '（4）相对于反应Ⅱ，除了条件更温和、转化率更高及废弃物资源化利用外，球磨反应制 $\\text{H}_2$ 还具备的优点是 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2026/q19-fig1.png',
      alt: '2026 湖北卷第 19 题图 1 氢气产量随球磨转速变化曲线',
      caption: '图 1：固定总转数 6500 转时 H₂ 产量随球磨转速的变化曲线',
    },
    {
      src: 'gaokao-papers/hubei/2026/q19-fig2.png',
      alt: '2026 湖北卷第 19 题图 2 球磨与非球磨条件反应历程能量图',
      caption: '图 2：球磨和非球磨条件下反应Ⅰ的相对能量变化图',
    },
  ],
  officialAnswer: [
    '（1）$-559.6$；熵增',
    '（2）① 缩短反应时间，且能提高 $\\text{H}_2$ 的产量（转速更快，硅粉研磨更细、接触面积更大）',
    '② $\\frac{2}{V}$；$\\frac{(24/V)^6}{(4/V)^4}$',
    '（3）降低；球磨的机械作用力使硅单质内部部分 $\\text{Si}-\\text{Si}$ 共价键断裂（提高反应物能量、形成活性表面），减少反应断键所需能量，活化能降低',
    '（4）反应Ⅰ的气体产物只有 $\\text{H}_2$ 一种，无需气体分离即可直接得到高纯 $\\text{H}_2$（且可副产 $\\text{Si}_3\\text{N}_4$）',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照新版 17 页 2026 湖北卷解析版 PDF（高考直通车高清原卷与解析版，仍以省考试院官方评分细则为准）逐字核对参考答案：（1）$\\Delta H_1 = 2\\times(+92.0) + (-743.6) = -559.6\\,\\text{kJ}\\cdot\\text{mol}^{-1}$；（2）① 对齐新版精炼采分点“缩短反应时间，且能提高 $\\text{H}_2$ 的产量”；② 反应 $\\text{NH}_3$ 为 $16\\,\\text{mmol}$，生成 $\\text{H}_2$ 为 $24\\,\\text{mmol}$、剩余 $\\text{NH}_3$ 为 $4\\,\\text{mmol}$，速率 $24/(12V)=2/V$，浓度商排除固体 $\\text{Si}$ 与 $\\text{Si}_3\\text{N}_4$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '盖斯定律与熵变方向判据',
          textbookModule: '选择性必修一',
          coreIdea: '通过消去中间物种 $\\text{N}_2$ 叠加反应求 $\\Delta H_1$；根据反应前后气体分子总数变化（$4\\,\\text{mol} \\to 6\\,\\text{mol}$）判定熵增。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开盖斯定律母题',
        },
        {
          name: '反应速率、三段式与浓度商 $Q_c$',
          textbookModule: '选择性必修一',
          coreIdea: '列出气相物质的量变化，平均速率除以体积与时间；浓度商表达式严格排除纯固体。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开速率与平衡母题',
        },
      ],
      stitchingPoints: [
        '将反应Ⅰ的“固定总转数 $6500$ 转”与速率—效率结合，同时把机械球磨与化学键断裂、能垒高度差（图 2）焊接，打通宏观实验与微观机理。',
        '用反应Ⅱ与反应Ⅰ的气相产物对比收尾，回归“制备高纯 $\\text{H}_2$”这一题干主线。',
      ],
      disguises: [
        '把“太阳能面板废硅回收”“球磨总转数”等工程背景包装在熟悉的盖斯定律与三段式之外。',
        '图 2 中不仅降低了过渡态能量，还抬高了反应物能量，两种效果叠加都使能垒显著减小。',
      ],
    },
    conditionTable: [
      {
        signal: '反应Ⅰ不含 $\\text{N}_2$，反应Ⅱ含 $1\\,\\text{N}_2$（右），反应Ⅲ含 $2\\,\\text{N}_2$（左）',
        triggeredModel: '盖斯定律消元叠加',
        hiddenTrap: '符号搞反或忘记给反应Ⅱ乘系数 2',
        firstAction: '写“反应Ⅰ = $2\\times$反应Ⅱ + 反应Ⅲ”，再核对所有物质化学计量数',
      },
      {
        signal: '球磨总转数固定为 $6500$ 转，比较 $650$ 与 $400$ 转/分钟',
        triggeredModel: '速率与生产效率综合评价',
        hiddenTrap: '只盯着图 1 中产量几乎持平，忽略所需时间缩短',
        firstAction: '先算耗时：$6500/650 = 10\\,\\text{min}$ vs $6500/400 = 16.25\\,\\text{min}$',
      },
      {
        signal: '求浓度商 $Q_c$，反应中 $\\text{Si}$ 和 $\\text{Si}_3\\text{N}_4$ 均为固体',
        triggeredModel: '浓度商与平衡常数表达式',
        hiddenTrap: '把纯固体浓度代入表达式或搞反分子分母幂次',
        firstAction: '划掉纯固体，只写 $Q_c = c^6(\\text{H}_2) / c^4(\\text{NH}_3)$ 再代数值',
      },
      {
        signal: '图 2 显示球磨后反应物能量升高且过渡态能量降低',
        triggeredModel: '活化能与化学键断裂能量关系',
        hiddenTrap: '未从题目要求的“化学键角度”作答',
        firstAction: '明确指出机械作用力断裂部分 $\\text{Si}-\\text{Si}$ 共价键，减小断键所需能量',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '盖斯定律叠加与熵变判断',
        scorePoint: '热化学计算 + 熵变',
        derivation:
          '目标反应Ⅰ无 $\\text{N}_2$，须将反应Ⅱ乘以 2 再与反应Ⅲ相加消去 $2\\,\\text{N}_2$：\n$$\\Delta H_1 = 2\\Delta H_2 + \\Delta H_3 = 2 \\times (+92.0) + (-743.6) = -559.6\\,\\text{kJ}\\cdot\\text{mol}^{-1}$$\n反应Ⅰ中气体系数由 $4$ 增至 $6$，体系混乱度增大，属于**熵增**反应。',
      },
      {
        id: 's2',
        title: '速率效率分析与浓度商 $Q_c$ 计算',
        scorePoint: '图表解读 + 三段式与浓度商',
        isDecisiveMove: true,
        motivation:
          '图 1 中 $400$ 和 $650$ 转/分钟的 $\\text{H}_2$ 产量差得不多，为什么还要选 $650$？关键隐藏在“总转数固定为 $6500$ 转”这句话里——转速越快，转完 $6500$ 转的时间越短（$10\\,\\text{min}$ vs $16.25\\,\\text{min}$），工业效率大幅提高。',
        derivation:
          '① 相同总转数下，$650$ 转/分钟耗时更短、反应速率更快、硅粉更细接触面积更大，且 $\\text{H}_2$ 产量略高。\n② $n_{\\text{转化}}(\\text{NH}_3) = 20 \\times 80\\% = 16\\,\\text{mmol}$，则剩余 $n(\\text{NH}_3) = 4\\,\\text{mmol}$，生成 $n(\\text{H}_2) = \\frac{6}{4} \\times 16 = 24\\,\\text{mmol}$。\n$$v(\\text{H}_2) = \\frac{24\\,\\text{mmol}}{V\\,\\text{mL} \\times 12\\,\\text{min}} = \\frac{2}{V}\\,\\text{mmol}/(\\text{mL}\\cdot\\text{min})$$\n纯固体不计入浓度商，故 $Q_c = \\frac{(24/V)^6}{(4/V)^4}\\,(\\frac{\\text{mmol}}{\\text{mL}})^2$。',
      },
      {
        id: 's3',
        title: '从图 2 能量差解读机械力降活化能',
        scorePoint: '活化能与微观断键',
        isDecisiveMove: true,
        motivation:
          '常规认知里“降低活化能”只想到加催化剂，但图 2 明明白白把球磨态的反应物能量抬高了、过渡态压低了——这提醒我们从“球磨到底对固体硅干了什么”入手，即机械力先帮我们扯断了部分坚固的 $\\text{Si}-\\text{Si}$ 共价键。',
        derivation:
          '由图 2 可知，球磨使反应物到过渡态的能量差显著减小，因此球磨能**降低**反应活化能。从化学键角度看，球磨的机械作用力断裂了硅单质内部部分 $\\text{Si}-\\text{Si}$ 共价键，使断键所需能量减小。',
      },
      {
        id: 's4',
        title: '对比反应Ⅱ提炼产品分离优势',
        scorePoint: '工艺评价',
        derivation:
          '反应Ⅱ产生 $\\text{N}_2$ 和 $\\text{H}_2$ 混合气体，分离提纯成本高；而反应Ⅰ的**气体产物只有 $\\text{H}_2$ 一种**，无需气体分离即可直接获得高纯度 $\\text{H}_2$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先盯住目标反应Ⅰ里消失的物质 $\\text{N}_2$，看看反应Ⅱ和反应Ⅲ怎么组合才能刚好消去 $\\text{N}_2$？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '用 $20\\,\\text{mmol} \\times 80\\%$ 算出消耗的 $\\text{NH}_3$，别忘了剩余量是 $4\\,\\text{mmol}$ 而不是 $16\\,\\text{mmol}$，再按 $4:6$ 求生成的 $\\text{H}_2$。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '写浓度商 $Q_c$ 前先用笔划掉反应Ⅰ里的纯固体 $\\text{Si}$ 和 $\\text{Si}_3\\text{N}_4$，再看看题目单位 $(\\text{mmol}/\\text{mL})^2$ 刚好对上吗？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '对照反应Ⅱ产物（$\\text{N}_2 + 3\\text{H}_2$）和反应Ⅰ气体产物（只有 $\\text{H}_2$），制高纯氢最大优点呼之欲出了。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：机械球磨制备金属氢化物',
      statement:
        '将块状镁粉与氢气在固定总转数的球磨机中反应制备 $\\text{MgH}_2$，对比 $500$ 转/分钟与 $300$ 转/分钟发现总产率接近，且远高于非球磨加热反应。',
      oralRequirement:
        '只需口述：（1）$500$ 转/分钟的优势；（2）球磨加速反应对金属表面化学键与接触面积的双重影响。',
      referenceApproach:
        '相同总转数下转速更高可缩短反应时间、提高效率；球磨不仅能把镁粉磨得更细增大接触面积，还能破坏金属表面氧化膜并引入晶格缺陷，降低断键与反应活化能。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先用盖斯定律热热身。观察反应Ⅱ和反应Ⅲ，怎么组合才能消掉 $\\text{N}_2$ 得到反应Ⅰ？算出的 $\\Delta H_1$ 是多少？',
    checkpoints: [
      {
        id: 'c1',
        title: '盖斯定律定系数叠加',
        prompt: '请算出反应Ⅰ的 $\\Delta H_1$（单位 $\\text{kJ}\\cdot\\text{mol}^{-1}$），并判断它是熵增还是熵减反应。',
        expectedKeywords: ['-559.6', '熵增'],
        successFeedback: '算得很准！符号和熵变方向一次全对。',
        diagnostics: {
          missed_condition: '先标出物质聚集状态：$\\text{Si}$ 和 $\\text{Si}_3\\text{N}_4$ 都是固体，判断熵变只看气体分子数。',
          wrong_model: '气体分子总数从 4 变成 6，混乱度增大，属于熵增。',
          tool_conversion_stuck: '反应Ⅱ有 $1\\,\\text{N}_2$ 在右边，反应Ⅲ有 $2\\,\\text{N}_2$ 在左边，所以要 $2\\times\\mathrm{II}+\\mathrm{III}$。',
          calculation_slip: '再核对一下算术：$2 \\times 92.0 = 184.0$，加上 $-743.6$ 等于多少？',
        },
      },
      {
        id: 'c2',
        title: '计算平均速率与浓度商',
        prompt: '反应 12 min 时 $\\text{NH}_3$（起始 20 mmol）转化了 80%，体积为 V mL。求生成 $\\text{H}_2$ 的平均速率和浓度商 $Q_c$ 计算式。',
        expectedKeywords: ['2/V', '24', '4', '6'],
        successFeedback: '漂亮！固体不写进 $Q_c$，剩余量和生成量都算得很清楚。',
        diagnostics: {
          missed_condition: '回看反应Ⅰ：纯固体 $\\text{Si}$ 和 $\\text{Si}_3\\text{N}_4$ 不能写入浓度商表达式。',
          wrong_model: '浓度商分母要用**剩余**的 $\\text{NH}_3$ 浓度，不能用转化掉的浓度。',
          tool_conversion_stuck: '转化 $16\\,\\text{mmol}$ $\\text{NH}_3$，按 $4:6$ 生成 $24\\,\\text{mmol}$ $\\text{H}_2$，剩 $4\\,\\text{mmol}$ $\\text{NH}_3$。',
          calculation_slip: '检查速率：$24 \\div 12 \\div V = 2/V$；再检查 $Q_c$ 中 $\\text{H}_2$ 是 6 次方、$\\text{NH}_3$ 是 4 次方。',
        },
      },
      {
        id: 'c3',
        title: '图 2 活化能机理与分离优势',
        prompt: '由图 2 看，球磨是升高还是降低了活化能？从化学键角度解释原因，并说出相对反应Ⅱ制高纯氢的额外优点。',
        expectedKeywords: ['降低', 'Si-Si', '共价键', '分离', '一种'],
        successFeedback: '全部通关！微观断键机理和宏观工艺优势你都答到了点子上。',
        diagnostics: {
          missed_condition: '题目特别提醒要从“化学键的角度”分析球磨降低活化能的原因。',
          wrong_model: '反应Ⅰ产物里的 $\\text{Si}_3\\text{N}_4$ 是固体，气体产物只有 $\\text{H}_2$，无需像反应Ⅱ那样分离 $\\text{N}_2$。',
          tool_conversion_stuck: '图 2 中过渡态相对反应物的能量台阶明显变矮了，所以活化能降低。',
          calculation_slip: '想想硅单质内部是什么化学键？球磨机械力把它先破坏掉了。',
        },
      },
    ],
    closingSummary: [
      '盖斯定律消元后用单位反检：气体分子数 $4 \\to 6$ 对应 $Q_c$ 的单位 $(\\text{mmol}/\\text{mL})^2$ 和熵增。',
      '遇到“总转数固定”的曲线图，即便高转速产量变化平缓，也要想到耗时大幅缩短的效率优势。',
      '机械球磨靠物理作用力断裂部分 $\\text{Si}-\\text{Si}$ 共价键来降低活化能，是除催化剂外的另一种降能垒思路。',
    ],
    variantQuestion:
      '如果将反应Ⅰ改为在密闭容器中只加足量 $\\text{Si}$ 和 $20\\,\\text{mmol}$ $\\text{NH}_3$，当温度升高时平衡会向哪个方向移动？先口述判断依据。',
  },
}
