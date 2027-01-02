/**
 * @file src/data/gaokaoFinale/hubei/2025-hubei-chem-16.ts
 * @description 2025 年湖北卷化学第 16 题（化工工艺流程 · 氟化钠双工艺制备与沉淀转化）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025HubeiChem16: FinaleProblem = {
  id: '2025-hubei-chem-16',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2025,
  paper: '湖北卷',
  questionNumber: 16,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '氟化钠双工艺制备：固相反应与水浸沉淀转化反转',
  topic: 'industrial-flow',
  topicLabel: '化工工艺流程',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一/二）',
  sourceDoc: '高考真题/湖北自主命题·化学/2025年高考化学试卷（湖北卷）（解析卷）.docx',
  sourcePages: '原卷第 12–13 页',
  stem: [
    '氟化钠是一种用途广泛的氟化试剂，通过以下两种工艺制备：',
    '**工艺Ⅰ**：萤石（$\\text{CaF}_2$）、$\\text{NaOH}$ 固体 $\\rightarrow$ 研磨 $\\rightarrow$ 混合物Ⅰ $\\rightarrow$ 水浸 $\\rightarrow$ 过滤 $\\rightarrow$ 滤液Ⅰ $\\rightarrow \\cdots \\rightarrow \\text{NaF}$ 固体。',
    '**工艺Ⅱ**：萤石（$\\text{CaF}_2$）、$\\text{NaOH}$ 固体、$\\text{TiO}_2$ 粉末 $\\rightarrow$ 研磨 $\\rightarrow$ 混合物Ⅱ $\\rightarrow$ 水浸 $\\rightarrow$ 过滤 $\\rightarrow$ 滤液Ⅱ $\\rightarrow \\cdots \\rightarrow \\text{NaF}$ 固体。',
    '已知：室温下，$\\text{TiO}_2$ 是难溶酸性氧化物，$\\text{CaTiO}_3$ 的溶解度极低。$20\\,^\\circ\\text{C}$ 时，$\\text{NaF}$ 的溶解度为 $4.06\\,\\text{g}/100\\,\\text{g}$ 水，温度对其溶解度影响不大。',
    '回答下列问题：',
    '（1）基态氟离子的电子排布式为 _______。',
    '（2）$20\\,^\\circ\\text{C}$ 时，$\\text{CaF}_2$ 饱和溶液的浓度为 $c\\,\\text{mol}\\cdot\\text{L}^{-1}$，用 $c$ 表示 $\\text{CaF}_2$ 的溶度积 $K_{\\text{sp}} =$ _______。',
    '（3）工艺Ⅰ中研磨引发的固相反应为 $\\text{CaF}_2 + 2\\text{NaOH} = \\text{Ca(OH)}_2 + 2\\text{NaF}$。分析沉淀的成分，测得反应的转化率为 $78\\%$。水浸分离，$\\text{NaF}$ 的产率仅为 $8\\%$。',
    '① 工艺Ⅰ的固相反应 _______（填“正向”或“逆向”）进行程度大。',
    '② 分析以上产率变化，推测溶解度 $\\text{CaF}_2$ _______ $\\text{Ca(OH)}_2$（填“$>$”或“$<$”）。',
    '（4）工艺Ⅱ水浸后 $\\text{NaF}$ 的产率可达 $81\\%$，写出工艺Ⅱ的总化学反应方程式 _______。',
    '（5）从滤液Ⅱ获取 $\\text{NaF}$ 晶体的操作为 _______（填标号）。',
    'a. 蒸发至大量晶体析出，趁热过滤    b. 蒸发至有晶膜出现后冷却结晶，过滤',
    '（6）研磨能够促进固相反应的原因可能有 _______（填标号）。',
    'a. 增大反应物间的接触面积    b. 破坏反应物的化学键    c. 降低反应的活化能    d. 研钵表面跟反应物更好接触',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2025/q16-flow1.jpg',
      alt: '工艺Ⅰ流程图',
      caption: '图 1：工艺Ⅰ（萤石 + NaOH 固体研磨水浸制备 NaF）',
    },
    {
      src: 'gaokao-papers/hubei/2025/q16-flow2.jpg',
      alt: '工艺Ⅱ流程图',
      caption: '图 2：工艺Ⅱ（添加 TiO₂ 粉末协同研磨水浸制备 NaF）',
    },
  ],
  officialAnswer: [
    '（1）$1\\text{s}^2 2\\text{s}^2 2\\text{p}^6$',
    '（2）$4c^3$',
    '（3）① 正向；② $<$',
    '（4）$\\text{CaF}_2 + 2\\text{NaOH} + \\text{TiO}_2 = \\text{CaTiO}_3 + 2\\text{NaF} + \\text{H}_2\\text{O}$',
    '（5）a',
    '（6）ab',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2025 湖北卷解析卷核对全部小问答案；其中（2）中 $K_{\\text{sp}}(\\text{CaF}_2) = [\\text{Ca}^{2+}]\\cdot[\\text{F}^-]^2 = c\\cdot(2c)^2 = 4c^3$；（4）已核验原子与氧氢平衡（左右均含 1 Ca、2 F、2 Na、4 O、2 H、1 Ti）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '沉淀溶解平衡与 $K_{\\text{sp}}$ 转化',
          textbookModule: '选择性必修一',
          coreIdea: '难溶强电解质 $\\text{CaF}_2 \\rightleftharpoons \\text{Ca}^{2+} + 2\\text{F}^-$ 的 $K_{\\text{sp}}$ 表达，以及沉淀趋向于向溶解度更小的物质转化。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开沉淀转化母题',
        },
        {
          name: '化工工艺流程与结晶分离',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '根据溶解度随温度变化曲线选择“蒸发结晶（趁热过滤）”或“冷却结晶”，并通过添加沉淀剂锁定目标离子。',
          relatedRoute: '/gaokao-tool/model-industrial-flow',
          relatedRouteLabel: '打开化工流程母题',
        },
        {
          name: '基态离子核外电子排布',
          textbookModule: '选择性必修二',
          coreIdea: '氟原子（9 号）得 1 个电子形成 $10\\text{e}^-$ 稳定结构的 $\\text{F}^-$。',
          relatedRoute: '/gaokao-tool/model-element-periodic-property',
          relatedRouteLabel: '打开电子排布母题',
        },
      ],
      stitchingPoints: [
        '用“固相研磨转化率 $78\\%$”与“水浸后产率骤降至 $8\\%$”的巨大反差，将固相反应与水溶液沉淀溶解平衡焊在一起。',
        '引入 $\\text{TiO}_2$ 难溶酸性氧化物，利用生成溶解度极低的 $\\text{CaTiO}_3$ 抢占 $\\text{Ca}^{2+}$，直接截断水浸时的逆向复分解，拉通工艺优化主线。',
      ],
      disguises: [
        '用“固相研磨（机械化学）”这一新情境外壳包装高中熟悉的沉淀转化题。',
        '将“$4.06\\,\\text{g}/100\\,\\text{g}$ 水、温度影响不大”放在题干背景末尾，诱使学生习惯性错选冷却结晶。',
      ],
    },
    conditionTable: [
      {
        signal: '基态氟离子（$\\text{F}^-$）',
        triggeredModel: '核外电子排布式书写',
        hiddenTrap: '易误写成氟原子 $1\\text{s}^2 2\\text{s}^2 2\\text{p}^5$，漏掉得 1 个电子',
        firstAction: '先算总电子数 $9 + 1 = 10$，再按能级顺序写满 $1\\text{s}^2 2\\text{s}^2 2\\text{p}^6$',
      },
      {
        signal: '$\\text{CaF}_2$ 饱和溶液浓度为 $c\\,\\text{mol}\\cdot\\text{L}^{-1}$',
        triggeredModel: '$\\text{AB}_2$ 型难溶物 $K_{\\text{sp}}$ 计算',
        hiddenTrap: '漏掉 $\\text{F}^-$ 浓度是 $2c$ 及平方，误写成 $c^3$ 或 $2c^3$',
        firstAction: '先写出电离平衡 $\\text{CaF}_2(\\text{s}) \\rightleftharpoons \\text{Ca}^{2+} + 2\\text{F}^-$，标出 $c$ 与 $2c$ 再代公式',
      },
      {
        signal: '固相转化率 $78\\%$，水浸产率骤降至 $8\\%$',
        triggeredModel: '水溶液中沉淀转化的方向判断',
        hiddenTrap: '误以为水浸只是物理溶解，忽略溶液中 $\\text{Ca(OH)}_2$ 与 $\\text{NaF}$ 重新反应生成更难溶的 $\\text{CaF}_2$',
        firstAction: '对照两阶段数字落差，写出水浸逆反应 $\\text{Ca(OH)}_2 + 2\\text{NaF} = \\text{CaF}_2\\downarrow + 2\\text{NaOH}$',
      },
      {
        signal: '添加 $\\text{TiO}_2$（难溶酸性氧化物），生成极难溶 $\\text{CaTiO}_3$',
        triggeredModel: '酸性氧化物与碱的复分解及沉淀锚定',
        hiddenTrap: '书写总反应时容易漏写副产物 $\\text{H}_2\\text{O}$ 或忘记配平',
        firstAction: '合并 $\\text{CaF}_2 + 2\\text{NaOH}$ 与 $\\text{Ca(OH)}_2 + \\text{TiO}_2 = \\text{CaTiO}_3 + \\text{H}_2\\text{O}$ 消去中间体',
      },
      {
        signal: '温度对 $\\text{NaF}$ 溶解度影响不大',
        triggeredModel: '溶解度曲线与结晶方法选择',
        hiddenTrap: '惯性思维选“冷却结晶”',
        firstAction: '对溶解度随温度变化平缓的溶质，直接锁定“蒸发结晶、趁热过滤”',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '基态离子排布与 $K_{\\text{sp}}$ 表达式',
        scorePoint: '基态电子排布 + 溶度积定义',
        derivation:
          '$\\text{F}^-$ 含 $10$ 个电子，基态电子排布式为 $1\\text{s}^2 2\\text{s}^2 2\\text{p}^6$。\n$\\text{CaF}_2(\\text{s}) \\rightleftharpoons \\text{Ca}^{2+}(\\text{aq}) + 2\\text{F}^-(\\text{aq})$，饱和溶液浓度为 $c$ 时，$[\\text{Ca}^{2+}] = c$、$[\\text{F}^-] = 2c$，故 $K_{\\text{sp}} = c \\cdot (2c)^2 = 4c^3$。',
      },
      {
        id: 's2',
        title: '破解“$78\\% \\to 8\\%$”产率骤降之谜',
        scorePoint: '沉淀转化方向判断',
        isDecisiveMove: true,
        motivation:
          '只看“研磨转化率 $78\\%$”很容易以为工艺Ⅰ很成功，但水浸后产率却暴跌到 $8\\%$。这逼着我们思考：已经生成的 $\\text{NaF}$ 去哪了？它只能在遇到水后，与共生的 $\\text{Ca(OH)}_2$ 反向发生复分解重新变回了 $\\text{CaF}_2$。',
        derivation:
          '① 固相研磨转化率达 $78\\%$，远高于一半，说明固相反应**正向**进行程度大。\n② 水浸时体系变成水溶液环境，$\\text{Ca(OH)}_2 + 2\\text{NaF} = \\text{CaF}_2 + 2\\text{NaOH}$ 大量发生，导致溶解度更小的 $\\text{CaF}_2$ 重新析出，所以溶解度 $\\text{CaF}_2 < \\text{Ca(OH)}_2$。',
        extensionNote:
          '固相反应无溶剂参与，不受水合离子活度主导；水浸后按溶度积数据定量核算，$\\text{CaF}_2$ 的溶解度远小于 $\\text{Ca(OH)}_2$，亦可从溶解度大小直接印证平衡向生成 $\\text{CaF}_2$ 的方向移动。',
      },
      {
        id: 's3',
        title: '用 $\\text{TiO}_2$ 锁死 $\\text{Ca}^{2+}$ 写总方程式',
        scorePoint: '工艺耦合总方程式配平',
        isDecisiveMove: true,
        motivation:
          '既然水浸时失败的原因是游离的 $\\text{Ca(OH)}_2$ 把 $\\text{F}^-$ 又抢回去了，那么工艺Ⅱ加入酸性氧化物 $\\text{TiO}_2$ 就是为了把 $\\text{Ca(OH)}_2$ 立即“锁成”更难溶的 $\\text{CaTiO}_3$，切断逆反应路径。',
        derivation:
          '将主反应 $\\text{CaF}_2 + 2\\text{NaOH} = \\text{Ca(OH)}_2 + 2\\text{NaF}$ 与锁钙反应 $\\text{Ca(OH)}_2 + \\text{TiO}_2 = \\text{CaTiO}_3 + \\text{H}_2\\text{O}$ 相加，消去 $\\text{Ca(OH)}_2$ 得总方程式：\n$$\\text{CaF}_2 + 2\\text{NaOH} + \\text{TiO}_2 = \\text{CaTiO}_3 + 2\\text{NaF} + \\text{H}_2\\text{O}$$',
      },
      {
        id: 's4',
        title: '结晶操作与研磨促进机制',
        scorePoint: '实验操作与速率影响因素',
        derivation:
          '因温度对 $\\text{NaF}$ 溶解度影响不大，降温几乎不多析晶，应选 **a（蒸发至大量晶体析出，趁热过滤）**。\n研磨能增大固体接触面积（a）并在机械力作用下使局部化学键断裂产生缺陷活性位点（b）；但活化能是反应本身能垒，研磨不能直接降低活化能（排除 c），研钵表面也不参与反应（排除 d），故选 **ab**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先对比工艺Ⅰ的两个数字：固相反应转化率 $78\\%$，但水浸后 $\\text{NaF}$ 产率只有 $8\\%$。这两步之间只多了一个动作——“加水”。猜猜加水后发生了什么逆转？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '加水后混合物Ⅰ里同时有 $\\text{Ca(OH)}_2$ 和 $\\text{NaF}$。结合“沉淀总是向更难溶的方向转化”，能推出 $\\text{CaF}_2$ 和 $\\text{Ca(OH)}_2$ 谁的溶解度更小？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '书写工艺Ⅱ总方程时，把 $\\text{Ca(OH)}_2$ 当成被 $\\text{TiO}_2$ 消耗掉的中间体。别忘了酸性氧化物与碱反应除了生成盐 $\\text{CaTiO}_3$，还会生成什么常见分子？另外，写完 $\\text{F}^-$ 排布式时检查电子数是 9 还是 10。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '用两处常识快检：（1）$K_{\\text{sp}}(\\text{CaF}_2)$ 的指数和应等于电离出的离子总数 3，你写的是 $4c^3$ 吗？（2）溶质溶解度随温度几乎不变时（类似 $\\text{NaCl}$），应采用冷却结晶还是蒸发结晶？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：工业除垢转化',
      statement:
        '锅炉水垢主要含微溶的 $\\text{CaSO}_4$，工业上常加入饱和 $\\text{Na}_2\\text{CO}_3$ 溶液浸泡，再用水洗并用稀盐酸溶解除去。若浸泡后只加大量清水长期静置，部分 $\\text{CaCO}_3$ 固体与残留 $\\text{SO}_4^{2-}$ 是否会重新转化？为什么？',
      oralRequirement:
        '只需口述：（1）加入 $\\text{Na}_2\\text{CO}_3$ 浸泡时的核心离子转化式；（2）比较 $\\text{CaCO}_3$ 与 $\\text{CaSO}_4$ 溶解度大小如何决定平衡移动方向。',
      referenceApproach:
        '核心离子方程式为 $\\text{CaSO}_4(\\text{s}) + \\text{CO}_3^{2-}(\\text{aq}) \\rightleftharpoons \\text{CaCO}_3(\\text{s}) + \\text{SO}_4^{2-}(\\text{aq})$。因 $\\text{CaCO}_3$ 溶解度远小于 $\\text{CaSO}_4$，正常水洗不会逆向退回；这与本题工艺Ⅰ中因 $\\text{CaF}_2$ 更难溶而导致水浸逆转正好是同一规律的正反两面。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先不看答案。先盯住工艺Ⅰ里那组很反常的数字：固相转化率有 78%，但一水浸，NaF 产率只剩 8%。你觉得加水之后发生了什么变化？',
    checkpoints: [
      {
        id: 'c1',
        title: '解读水浸产率骤降',
        prompt: '加水后混合物Ⅰ同时含 $\\text{Ca(OH)}_2$ 和 $\\text{NaF}$。为什么原本生成了 $78\\%$ 的产物，水浸后产率暴跌到 $8\\%$？',
        expectedKeywords: ['逆向', '重新生成CaF2', 'CaF2', '溶解度', '沉淀转化'],
        successFeedback: '抓得很准！水浸使体系变成水溶液，沉淀转化重新占了主导。',
        diagnostics: {
          missed_condition: '回看第（3）小问的前两句话：一个是固相研磨后测沉淀，一个是水浸分离后测滤液。多出哪一步？',
          wrong_model: '如果只是物理溶解不完全，固体里不会少这么多 NaF。想想水溶液里 $\\text{Ca(OH)}_2$ 和 $\\text{F}^-$ 会不会复分解？',
          tool_conversion_stuck: '把固相反应倒过来读：$\\text{Ca(OH)}_2 + 2\\text{NaF} = \\text{CaF}_2 + 2\\text{NaOH}$。谁溶解度更小，沉淀就往哪边倒。',
          calculation_slip: '这里不用算具体数值，只需要对比 $78\\%$ 和 $8\\%$ 谁大谁小来判断方向。',
        },
      },
      {
        id: 'c2',
        title: '推理工艺Ⅱ中 TiO₂ 的作用与总方程',
        prompt: '为了不让 $\\text{Ca(OH)}_2$ 把 $\\text{F}^-$ 抢回去，工艺Ⅱ加了 $\\text{TiO}_2$。试着写总化学方程式（先想清少没少水分子）。',
        expectedKeywords: ['CaTiO3', 'H2O', '2NaOH', '2NaF'],
        successFeedback: '太棒了！消去中间体 $\\text{Ca(OH)}_2$ 后原子和氧氢刚好配平。',
        diagnostics: {
          missed_condition: '再读题干“已知”第一句：$\\text{TiO}_2$ 是难溶酸性氧化物，$\\text{CaTiO}_3$ 溶解度极低。',
          wrong_model: '酸性氧化物 $\\text{TiO}_2$ 和碱 $\\text{Ca(OH)}_2$ 反应，除了盐 $\\text{CaTiO}_3$，还应生成什么中性小分子？',
          tool_conversion_stuck: '先把两步写开：① 固相主反应；② $\\text{Ca(OH)}_2 + \\text{TiO}_2 = \\text{CaTiO}_3 + \\text{H}_2\\text{O}$，再相加消元。',
          calculation_slip: '数一数两边 Na、F、O、H 个数：左边 2 个 NaOH 有 2 个 H，右边必须补上 1 个 $\\text{H}_2\\text{O}$。',
        },
      },
      {
        id: 'c3',
        title: '结晶操作与研磨促进机制',
        prompt: '最后一步：题干说温度对 $\\text{NaF}$ 溶解度影响不大，从滤液Ⅱ拿晶体该选蒸发趁热过滤还是冷却结晶？研磨能降低活化能吗？',
        expectedKeywords: ['a', '趁热过滤', '蒸发', 'ab', '不能'],
        successFeedback: '全部打通！溶解度平缓选蒸发趁热过滤，研磨不直接降活化能。',
        diagnostics: {
          missed_condition: '回去找题干里 $20\\,^\\circ\\text{C}$ 溶解度那句话：“温度对其溶解度影响不大”。',
          wrong_model: '冷却结晶只适用于溶解度随温度显著下降的溶质（如 $\\text{KNO}_3$）；活化能要靠催化剂才能降低。',
          tool_conversion_stuck: '把 NaF 类比成初中熟悉的食盐 NaCl：你怎么从海水里快速拿到 NaCl 固体？',
          calculation_slip: '检查多选题（6）的每一个选项：a 增接触面积、b 破坏化学键可促反应，c 和 d 都不对。',
        },
      },
    ],
    closingSummary: [
      '固相研磨转化率高但水浸产率骤降，本质是进入水溶液后沉淀重新向溶解度更小的 $\\text{CaF}_2$ 逆转。',
      '工艺优化的核心是用 $\\text{TiO}_2$ 把中间体 $\\text{Ca(OH)}_2$ 锁定为极难溶的 $\\text{CaTiO}_3$，切断逆反应路径。',
      '结晶方案完全由溶解度—温度曲线决定，温度影响不大时直接蒸发结晶并趁热过滤。',
    ],
    variantQuestion:
      '如果把工艺Ⅱ中的 $\\text{TiO}_2$ 换成一种同样难溶但对应的钙盐溶解度比 $\\text{CaF}_2$ 更大的氧化物，水浸后 $\\text{NaF}$ 产率会怎样变化？先口述判断依据。',
  },
}
