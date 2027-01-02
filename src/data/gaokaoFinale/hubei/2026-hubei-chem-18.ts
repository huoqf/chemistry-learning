/**
 * @file src/data/gaokaoFinale/hubei/2026-hubei-chem-18.ts
 * @description 2026 年湖北卷化学第 18 题（综合实验与定量 · 无水三氟甲磺酸镁制备与提纯）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HubeiChem18: FinaleProblem = {
  id: '2026-hubei-chem-18',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2026,
  paper: '湖北卷',
  questionNumber: 18,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '无水三氟甲磺酸镁制备：强酸制挥发性酸、防过热控温与产率核算',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与定量',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修三）',
  sourceDoc: '高考真题/2026/2026_化学_湖北_解析版.pdf',
  sourcePages: '原卷第 8 页 / 解析第 16 页',
  stem: [
    '金属氯化物与三氟甲磺酸（$\\text{CF}_3\\text{SO}_3\\text{H}$，$M_\\text{r} = 150$）的反应常用于制备无水金属三氟甲磺酸盐。某同学在实验室中按照如下流程制备无水 $\\text{Mg(CF}_3\\text{SO}_3)_2$，$M_\\text{r} = 322$。已知 $\\text{CF}_3\\text{SO}_3\\text{H}$ 是一种超强酸，沸点 $162\\,^\\circ\\text{C}$，易溶于水、乙醚（沸点 $35\\,^\\circ\\text{C}$）和氯仿（沸点 $62\\,^\\circ\\text{C}$）。',
    '回答下列问题：',
    'Ⅰ. 按照上图组装仪器并检验装置的气密性，向烧瓶中加入 $\\text{MgCl}_2$ 颗粒（$1.9\\,\\text{g}$，$0.02\\,\\text{mol}$）。',
    '（1）仪器 a 的名称 _______。',
    'Ⅱ. 打开活塞，持续通入 $\\text{N}_2$，流速调至 B 中每秒逸出 $2$ 个气泡，缓慢滴加无水 $\\text{CF}_3\\text{SO}_3\\text{H}$（$10\\,\\text{mL}$，$0.113\\,\\text{mol}$），升温至 $60\\,^\\circ\\text{C}$，搅拌 $1\\,\\text{h}$。',
    '（2）滴加过程中，装置 A 中的固体逐渐溶解，装置 B 中的现象是 _______。反应完毕，取装置 C 中少量液体于试管中，滴加 $\\text{HNO}_3$ 酸化的 $\\text{AgNO}_3$ 溶液，产生的沉淀是 _______（填化学式）。',
    '（3）装置 A 中发生反应的化学方程式为 _______。',
    'Ⅲ. 反应完毕，向反应液中加入无水乙醚，析出固体。过滤，用无水乙醚洗涤、干燥，得粗产物。',
    '（4）查阅文献获知，乙醚与 $\\text{CF}_3\\text{SO}_3\\text{H}$ 混合时会剧烈放热。为了防止局部过热，加入乙醚时宜采取的措施有 _______（答一条即可）。',
    'Ⅳ. 粗产物提纯后，得到产品 $5.8\\,\\text{g}$。',
    '（5）向混有少量 $(\\text{CH}_3\\text{CH}_2)_2\\overset{+}{\\text{O}}\\text{H}\\cdot\\text{CF}_3\\text{SO}_3^-$ 杂质的粗产物中加入氯仿，煮沸、过滤，除去杂质。煮沸的主要目的是 _______。',
    '（6）该实验的产率为 _______ $\\%$（保留一位小数）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2026/q18-apparatus.png',
      alt: '2026 湖北卷第 18 题实验装置图',
      caption: '图 1：制备无水 Mg(CF₃SO₃)₂ 的装置 A/B/C 示意图',
    },
  ],
  officialAnswer: [
    '（1）恒压滴液漏斗',
    '（2）气泡增多（或气泡逸出速率加快）；$\\text{AgCl}$',
    '（3）$\\text{MgCl}_2 + 2\\text{CF}_3\\text{SO}_3\\text{H} \\xlongequal{60\\,^\\circ\\text{C}} \\text{Mg(CF}_3\\text{SO}_3)_2 + 2\\text{HCl}\\uparrow$',
    '（4）缓慢分批加入乙醚（或冰水浴冷却三颈烧瓶、边搅拌边缓慢滴加乙醚，任写一条）',
    '（5）使杂质 $(\\text{CH}_3\\text{CH}_2)_2\\overset{+}{\\text{O}}\\text{H}\\cdot\\text{CF}_3\\text{SO}_3^-$ 分解，挥发除去乙醚（沸点 $35\\,^\\circ\\text{C}$），并使 $\\text{CF}_3\\text{SO}_3\\text{H}$ 溶解在氯仿（沸点 $62\\,^\\circ\\text{C}$）中',
    '（6）$90.1$',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已切换至新版 17 页 2026 湖北卷解析版 PDF（高考直通车高清版，仍以省考试院官方评分细则为准），并修正原旧版排版中的两处答案偏差：①（2）由“匀速冒出”改为“气泡增多（或有气泡产生/逸出速率加快）”，与反应生成 $\\text{HCl}$ 气体总量增大一致；②（5）煮沸（氯仿沸点 $62\\,^\\circ\\text{C}$）目的为使离子型杂质 $(\\text{CH}_3\\text{CH}_2)_2\\overset{+}{\\text{O}}\\text{H}\\cdot\\text{CF}_3\\text{SO}_3^-$ 分解为乙醚与 $\\text{CF}_3\\text{SO}_3\\text{H}$，挥发除去乙醚（沸点 $35\\,^\\circ\\text{C}$），并使 $\\text{CF}_3\\text{SO}_3\\text{H}$ 溶解在氯仿中。（6）$\\text{MgCl}_2$ 为 $0.02\\,\\text{mol}$ 限量反应物，理论质量 $0.02\\times 322=6.44\\,\\text{g}$，$5.8/6.44\\times 100\\%\\approx 90.1\\%$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '气体制备—干燥—尾气吸收链路',
          textbookModule: '必修一',
          coreIdea: '恒压滴液漏斗平衡压强保证液体顺畅滴加；浓硫酸阻挡水汽倒吸并观察气泡流速；倒扣漏斗吸收 $\\text{HCl}$ 防倒吸。',
          relatedRoute: '/gaokao-tool/model-gas-chain',
          relatedRouteLabel: '打开气体实验链路母题',
        },
        {
          name: '高沸点酸制挥发性酸复分解',
          textbookModule: '必修一',
          coreIdea: '沸点 $162\\,^\\circ\\text{C}$ 的 $\\text{CF}_3\\text{SO}_3\\text{H}$ 与 $\\text{MgCl}_2$ 在 $60\\,^\\circ\\text{C}$ 反应放出低沸点 $\\text{HCl}$ 气体，推动反应向右彻底进行。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开反应驱动力母题',
        },
        {
          name: '限量反应物判断与产率计算',
          textbookModule: '必修一',
          coreIdea: '先比较投料物质的量与计量比确定谁是过量试剂，再以限量试剂计算理论产量。',
          relatedRoute: '/gaokao-tool/model-titration-error-purity',
          relatedRouteLabel: '打开定量产率误差母题',
        },
      ],
      stitchingPoints: [
        '将“乙醚与 $\\text{CF}_3\\text{SO}_3\\text{H}$ 混合剧烈放热”与“利用乙醚（$35\\,^\\circ\\text{C}$）、氯仿（$62\\,^\\circ\\text{C}$）、$\\text{CF}_3\\text{SO}_3\\text{H}$（$162\\,^\\circ\\text{C}$）沸点与溶解性差异煮沸分解除杂”串联到第（4）（5）问的控温与提纯操作中。',
        '用反应前设定的“每秒 2 个气泡”做基线参照，考查学生对装置 B 中气泡现象与装置 C 中 $\\text{Cl}^-$ 检验的判断。',
      ],
      disguises: [
        '引入陌生超强酸 $\\text{CF}_3\\text{SO}_3\\text{H}$ 和离子型副产物 $(\\text{CH}_3\\text{CH}_2)_2\\overset{+}{\\text{O}}\\text{H}\\cdot\\text{CF}_3\\text{SO}_3^-$，实质仍考查经典的实验控温、除杂溶解与过量计算。',
        '故意给出 $0.02\\,\\text{mol}$ $\\text{MgCl}_2$ 与 $0.113\\,\\text{mol}$ 酸（远超 2 倍），检验考生是否盲目用酸算理论产量。',
      ],
    },
    conditionTable: [
      {
        signal: '装置 A 中带有侧管连通烧瓶的漏斗（仪器 a）',
        triggeredModel: '常见实验仪器识别',
        hiddenTrap: '少写“恒压”二字，仅答成“滴液漏斗”或“分液漏斗”',
        firstAction: '确认侧支管平衡压强结构，规范书写“恒压滴液漏斗”',
      },
      {
        signal: '先调 $\\text{N}_2$ 流速至 B 中每秒 2 个气泡，再滴加超强酸',
        triggeredModel: '气体生成速率对比与 $\\text{Cl}^-$ 检验',
        hiddenTrap: '只答“有气泡产生”，忽略与基线流速的对比',
        firstAction: '写出“气泡逸出速率加快”，并用 $\\text{HCl}$ 溶于水检验产物为 $\\text{AgCl}$',
      },
      {
        signal: '乙醚沸点 $35\\,^\\circ\\text{C}$，与 $\\text{CF}_3\\text{SO}_3\\text{H}$ 混合剧烈放热',
        triggeredModel: '放热混合控温防飞溅/防暴沸',
        hiddenTrap: '措施过于空泛（如只写“小心操作”）',
        firstAction: '写出具体可执行动作：冰水浴冷却、边搅拌边缓慢滴加（或分批少量加入）',
      },
      {
        signal: '乙醚沸点 $35\\,^\\circ\\text{C}$、氯仿沸点 $62\\,^\\circ\\text{C}$、$\\text{CF}_3\\text{SO}_3\\text{H}$ 沸点 $162\\,^\\circ\\text{C}$ 且易溶于氯仿，加氯仿煮沸除去 $(\\text{CH}_3\\text{CH}_2)_2\\overset{+}{\\text{O}}\\text{H}\\cdot\\text{CF}_3\\text{SO}_3^-$',
        triggeredModel: '利用沸点与溶解度差异分解挥发除杂',
        hiddenTrap: '仅泛答“增大杂质溶解度”，忽略煮沸（$62\\,^\\circ\\text{C}$）促使杂质分解并蒸出乙醚（$35\\,^\\circ\\text{C}$）',
        firstAction: '按“升温分解杂质 → 挥发除去乙醚 → $\\text{CF}_3\\text{SO}_3\\text{H}$ 溶于氯仿过滤除去”三步作答',
      },
      {
        signal: '$\\text{MgCl}_2$ $0.02\\,\\text{mol}$，$\\text{CF}_3\\text{SO}_3\\text{H}$ $0.113\\,\\text{mol}$',
        triggeredModel: '过量判断与理论产率计算',
        hiddenTrap: '误把 $0.113\\,\\text{mol}$ 酸除以 2 作为理论产物物质的量',
        firstAction: '比计量数 $0.02 \\times 2 = 0.04 < 0.113$，锁定 $\\text{MgCl}_2$ 为限量反应物',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '仪器识别与实验现象、方程式',
        scorePoint: '实验基础与反应原理',
        derivation:
          '仪器 a 带平衡压强支管，名称为**恒压滴液漏斗**。\n反应前通 $\\text{N}_2$ 流速稳定在每秒 2 个气泡；反应开始后生成 $\\text{HCl}$ 气体，总气流量增加，因此装置 B 中**气泡增多（或气泡逸出速率加快）**。$\\text{HCl}$ 被装置 C 蒸馏水吸收电离出 $\\text{Cl}^-$，遇 $\\text{HNO}_3$ 酸化的 $\\text{AgNO}_3$ 溶液产生白色 **$\\text{AgCl}$** 沉淀。\n装置 A 发生复分解反应：\n$$\\text{MgCl}_2 + 2\\text{CF}_3\\text{SO}_3\\text{H} \\xlongequal{60\\,^\\circ\\text{C}} \\text{Mg(CF}_3\\text{SO}_3)_2 + 2\\text{HCl}\\uparrow$$',
      },
      {
        id: 's2',
        title: '防局部过热与氯仿煮沸分解除杂机理',
        scorePoint: '实验条件控制与提纯',
        isDecisiveMove: true,
        motivation:
          '题干特意给出了乙醚（$35\\,^\\circ\\text{C}$）、氯仿（$62\\,^\\circ\\text{C}$）和 $\\text{CF}_3\\text{SO}_3\\text{H}$（$162\\,^\\circ\\text{C}$）三个沸点及溶解性。煮沸氯仿时温度达 $62\\,^\\circ\\text{C}$，恰好能使杂质分解为乙醚与 $\\text{CF}_3\\text{SO}_3\\text{H}$：低沸点乙醚直接挥发逸出，而高沸点且易溶于氯仿的 $\\text{CF}_3\\text{SO}_3\\text{H}$ 留在滤液中被过滤除去。',
        derivation:
          '防局部过热措施：冰水浴冷却三颈烧瓶、边搅拌边缓慢滴加乙醚或分批少量加入（任答一条）。\n氯仿煮沸目的：**使杂质 $(\\text{CH}_3\\text{CH}_2)_2\\overset{+}{\\text{O}}\\text{H}\\cdot\\text{CF}_3\\text{SO}_3^-$ 分解，挥发除去乙醚（沸点 $35\\,^\\circ\\text{C}$），并使 $\\text{CF}_3\\text{SO}_3\\text{H}$ 溶解在氯仿（沸点 $62\\,^\\circ\\text{C}$）中**。',
      },
      {
        id: 's3',
        title: '锁定限量试剂并核算产率',
        scorePoint: '过量计算与产率',
        derivation:
          '投料 $n(\\text{MgCl}_2) = 0.02\\,\\text{mol}$，$n(\\text{CF}_3\\text{SO}_3\\text{H}) = 0.113\\,\\text{mol}$。因 $0.02 \\times 2 = 0.04 < 0.113$，酸大量过量，理论产量由 $\\text{MgCl}_2$ 决定：\n$$m_{\\text{理论}} = 0.02\\,\\text{mol} \\times 322\\,\\text{g}\\cdot\\text{mol}^{-1} = 6.44\\,\\text{g}$$\n$$\\text{产率} = \\frac{5.8\\,\\text{g}}{6.44\\,\\text{g}} \\times 100\\% \\approx 90.1\\%$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看装置 A 右上角那个带侧管连回烧瓶的漏斗，这根玻璃支管的作用是什么？由此叫它什么漏斗？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '装置 B 里原本已经通着 $\\text{N}_2$（每秒 2 个气泡）。反应产生新气体 $\\text{HCl}$ 后，B 中气泡会有什么直观变化？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '做第（5）问“氯仿煮沸除杂”时，对比乙醚（$35\\,^\\circ\\text{C}$）、氯仿（$62\\,^\\circ\\text{C}$）和 $\\text{CF}_3\\text{SO}_3\\text{H}$（$162\\,^\\circ\\text{C}$）三个沸点：杂质分解后谁挥发了、谁留在氯仿里？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '计算产率前先比一比：$0.02\\,\\text{mol}$ $\\text{MgCl}_2$ 只需消耗多少摩尔酸？谁过量了？别忘了题目要求保留**一位小数**。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：无水浓磷酸制 HBr 气体',
      statement:
        '实验室可用高沸点的浓 $\\text{H}_3\\text{PO}_4$ 与 $\\text{KBr}$ 固体共热制备 $\\text{HBr}$，而不用浓 $\\text{H}_2\\text{SO}_4$。反应后仍需通入 $\\text{N}_2$ 并用倒扣漏斗吸收尾气。',
      oralRequirement:
        '只需口述：（1）不用浓 $\\text{H}_2\\text{SO}_4$ 的核心化学原因；（2）倒扣漏斗吸收尾气的作用。',
      referenceApproach:
        '浓 $\\text{H}_2\\text{SO}_4$ 具有强氧化性，会将生成的 $\\text{HBr}$ 氧化为 $\\text{Br}_2$ 产生杂质；倒扣漏斗可增大气体接触面积并防止 $\\text{HBr}$ 极易溶于水引起倒吸。',
    },
  },
  coachScript: {
    openingMessage:
      '这道无水盐制备题看着试剂陌生，其实全在考经典实验基本功。先看装置 A 右上角那个带支管的漏斗，叫什么？反应开始后 B 中的气泡会怎么变？',
    checkpoints: [
      {
        id: 'c1',
        title: '仪器识别与现象判断',
        prompt: '请写出仪器 a 的规范名称，并说明滴加酸液后装置 B 中气泡的变化以及 C 中加酸化 $\\text{AgNO}_3$ 的沉淀化学式。',
        expectedKeywords: ['恒压滴液漏斗', '加快', 'AgCl'],
        successFeedback: '基本功很扎实！仪器名、流速对比和沉淀化学式全对。',
        diagnostics: {
          missed_condition: '回看“Ⅱ”开头的一句话：通入 $\\text{N}_2$ 时已经调好了每秒 2 个气泡作为基线。',
          wrong_model: '侧管连通漏斗上方与烧瓶内部是为了平衡压强，不能漏掉“恒压”二字。',
          tool_conversion_stuck: '反应生成挥发性气体 $\\text{HCl}$，气体总量变多，气泡频率自然改变。',
          calculation_slip: '题目要求填化学式，直接写 $\\text{AgCl}$，不要写成汉字。',
        },
      },
      {
        id: 'c2',
        title: '防局部过热与煮沸除杂',
        prompt: '乙醚与超强酸混合剧烈放热，加乙醚时可采取什么措施防过热？用氯仿煮沸除去粗产物中杂质的主要目的是什么？',
        expectedKeywords: ['冰水浴', '缓慢', '分解', '乙醚', '氯仿'],
        successFeedback: '思路清晰！物理控温以及煮沸分解、挥发除乙醚、氯仿溶酸都被你抓住了。',
        diagnostics: {
          missed_condition: '回看题干沸点数据：乙醚只有 $35\\,^\\circ\\text{C}$，氯仿是 $62\\,^\\circ\\text{C}$，$\\text{CF}_3\\text{SO}_3\\text{H}$ 易溶于氯仿。',
          wrong_model: '加热煮沸不只是增加溶解，更重要的是让离子型杂质分解成乙醚与 $\\text{CF}_3\\text{SO}_3\\text{H}$。',
          tool_conversion_stuck: '从“降温散热 + 减少单位时间放热”答防过热，从“分解杂质 + 挥发乙醚 + 氯仿溶解酸”答煮沸。',
          calculation_slip: '答出一条具体可执行的降温或慢加措施即可，煮沸则要说全乙醚和氯仿两个去向。',
        },
      },
      {
        id: 'c3',
        title: '限量反应物与产率计算',
        prompt: '投料 $\\text{MgCl}_2$ 为 $0.02\\,\\text{mol}$，酸为 $0.113\\,\\text{mol}$，最终得产品 $5.8\\,\\text{g}$（$M_\\text{r}=322$）。产率是多少（保留一位小数）？',
        expectedKeywords: ['90.1'],
        successFeedback: '全部通关！限量判断准确，有效数字也卡得刚刚好。',
        diagnostics: {
          missed_condition: '检查题目要求：括号里写的是“保留一位小数”。',
          wrong_model: '酸明显过量，理论产量只能用限量反应物 $\\text{MgCl}_2$ 来算。',
          tool_conversion_stuck: '先算理论质量 $0.02 \\times 322 = 6.44\\,\\text{g}$，再用 $5.8 / 6.44 \\times 100\\%$。',
          calculation_slip: '再核对一遍除法：$5.8 \\div 6.44 = 0.90062...$，化成百分数保留一位小数是多少？',
        },
      },
    ],
    closingSummary: [
      '带基线流速（每秒 2 个气泡）的实验题，观察新反应现象一定要答出“气泡增多（逸出速率加快）”的对比变化。',
      '遇剧烈放热混合步骤，标准答案落在“冰水浴冷却、边搅拌边缓慢滴加、分批加入”；煮沸除杂则要紧扣沸点数据看清“分解、挥发除乙醚、氯仿溶酸”。',
      '产率计算第一步永远先判谁过量，第二步核对题目要求的小数位数。',
    ],
    variantQuestion:
      '如果装置 A 与装置 C 之间撤掉装有浓硫酸的洗气瓶 B，会对无水 $\\text{Mg(CF}_3\\text{SO}_3)_2$ 的制备造成什么后果？先口述原因。',
  },
}
