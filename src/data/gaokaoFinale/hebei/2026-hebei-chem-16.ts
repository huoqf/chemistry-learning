/**
 * @file src/data/gaokaoFinale/hebei/2026-hebei-chem-16.ts
 * @description 2026 年河北卷化学第 16 题（化工工艺流程 · 钒渣亚熔盐法清洁提取钒和铬）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HebeiChem16: FinaleProblem = {
  id: '2026-hebei-chem-16',
  subject: 'chemistry',
  province: 'hebei',
  provinceLabel: '河北卷',
  year: 2026,
  paper: '河北卷',
  questionNumber: 16,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '钒渣亚熔盐法提取钒和铬：氧化焙烧、溶解度曲线分离与还原配平',
  topic: 'industrial-flow',
  topicLabel: '化工工艺流程',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一/二）',
  sourceDoc: '高考真题/2026/2026_化学_河北_解析版.pdf',
  sourcePages: '原卷第 6 页 / 解析第 14–15 页',
  stem: [
    '**清洁生产工艺设计**：钒和铬是重要的战略金属。河钢集团与中科院合作研发了国际领先的亚熔盐法清洁生产工艺，实现在温和条件下钒和铬的高效提取。主要流程如下：',
    '已知：钒渣主要含 $\\text{FeO}\\cdot\\text{V}_2\\text{O}_3$、$\\text{FeO}\\cdot\\text{Cr}_2\\text{O}_3$、$\\text{SiO}_2$ 和少量 $\\text{CaO}$、$\\text{MgO}$ 等。',
    '回答下列问题：',
    '（1）$\\text{V}$ 和 $\\text{Cr}$ 均位于元素周期表的 _______ 区。',
    '（2）氧化工序通常采用较大的 $\\text{O}_2$ 流量，其目的是 _______；配平化学方程式：_______ $\\text{FeO}\\cdot\\text{V}_2\\text{O}_3 +$ _______ $\\text{NaOH} +$ _______ $\\text{O}_2 \\xlongequal{\\Delta}$ _______ $\\text{Fe}_2\\text{O}_3 +$ _______ $\\text{Na}_3\\text{VO}_4 +$ _______ $\\text{H}_2\\text{O}$。',
    '（3）滤渣的主要成分有 $\\text{MgO}$、_______、_______（填化学式）。',
    '（4）$80\\,^\\circ\\text{C}$ 和 $40\\,^\\circ\\text{C}$ 时，$\\text{Na}_3\\text{VO}_4$ 和 $\\text{Na}_2\\text{CrO}_4$ 的溶解度随 $\\text{NaOH}$ 质量分数变化如图所示。结合图像分析 $\\text{NaOH}$ 质量分数为 $30\\%$ 时，冷却结晶工序降温至 $40\\,^\\circ\\text{C}$ 有利于实现钒和铬有效分离的原因：_______。',
    '（5）母液返回 _______ 工序。',
    '（6）还原工序中，反应的离子方程式为 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hebei/2026/q16-flow.svg',
      alt: '2026 河北卷第 16 题钒渣亚熔盐法提取钒和铬工艺流程图',
      caption: '图 1：钒渣经氧化、沉淀、冷却结晶、蒸发结晶、还原与水解沉淀提取 V₂O₅ 和 Cr₂O₃ 的流程',
    },
    {
      src: 'gaokao-papers/hebei/2026/q16-solubility.svg',
      alt: '2026 河北卷第 16 题 80℃ 与 40℃ 下 Na3VO4 与 Na2CrO4 在不同 NaOH 质量分数溶液中的溶解度曲线',
      caption: '图 2：80 ℃ 与 40 ℃ 下 Na₃VO₄ 和 Na₂CrO₄ 随 w(NaOH) 变化的溶解度对比曲线',
    },
  ],
  officialAnswer: [
    '（1）$\\text{d}$',
    '（2）提高氧气浓度，加快反应速率，使反应更充分（或增大气液固接触面积、提高钒和铬的浸出率）；$4\\text{FeO}\\cdot\\text{V}_2\\text{O}_3 + 24\\text{NaOH} + 5\\text{O}_2 \\xlongequal{\\Delta} 2\\text{Fe}_2\\text{O}_3 + 8\\text{Na}_3\\text{VO}_4 + 12\\text{H}_2\\text{O}$',
    '（3）$\\text{Fe}_2\\text{O}_3$；$\\text{CaSiO}_3$',
    '（4）当 $w(\\text{NaOH}) = 30\\%$ 时，$40\\,^\\circ\\text{C}$ 下 $\\text{Na}_3\\text{VO}_4$ 的溶解度远小于 $80\\,^\\circ\\text{C}$（近乎完全析出），而 $\\text{Na}_2\\text{CrO}_4$ 的溶解度仍较大且变化幅度较小；降温至 $40\\,^\\circ\\text{C}$ 时 $\\text{Na}_3\\text{VO}_4$ 大量结晶析出，$\\text{Na}_2\\text{CrO}_4$ 留在溶液中，实现钒、铬分离',
    '（5）氧化',
    '（6）$2\\text{CrO}_4^{2-} + 3\\text{SO}_3^{2-} + 10\\text{H}^+ = 2\\text{Cr}^{3+} + 3\\text{SO}_4^{2-} + 5\\text{H}_2\\text{O}$（酸性条件下 $\\text{CrO}_4^{2-}$ 与 $\\text{Cr}_2\\text{O}_7^{2-}$ 存在转化平衡，等价写作 $\\text{Cr}_2\\text{O}_7^{2-} + 3\\text{SO}_3^{2-} + 8\\text{H}^+ = 2\\text{Cr}^{3+} + 3\\text{SO}_4^{2-} + 4\\text{H}_2\\text{O}$ 亦可）',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026 河北卷解析版 PDF（原卷第 6 页 / 解析第 14–15 页）核验全部 6 问答案：（2）Fe 4=+4、V 8=+8、Na 24=+24、O 16+24+10=50=6+32+12、H 24=24 全部守恒；（6）Cr 2=2、S 3=3、H 10=10、O 8+9=17=12+5，电荷 -4-6+10=0=+6-6=0 完全守恒。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '化工工艺流程与碱熔氧化浸出',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '在浓碱和氧气协同下将低价过渡金属氧化物氧化为高价含氧酸盐，再用 CaO 沉淀硅酸根杂质。',
          relatedRoute: '/gaokao-tool/model-industrial-flow',
          relatedRouteLabel: '打开化工流程母题',
        },
        {
          name: '周期表分区与过渡金属电子排布',
          textbookModule: '选择性必修二',
          coreIdea: 'V（23 号）为 $[\\text{Ar}]3\\text{d}^3 4\\text{s}^2$、Cr（24 号）为 $[\\text{Ar}]3\\text{d}^5 4\\text{s}^1$，均以 d 轨道为最后填入能级，属 d 区。',
          relatedRoute: '/gaokao-tool/model-element-periodic-property',
          relatedRouteLabel: '打开电子排布母题',
        },
        {
          name: '铬与硫的价类转化及氧化还原配平',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '在酸性条件下用 $\\text{SO}_3^{2-}$ 将 +6 价铬还原为 +3 价 $\\text{Cr}^{3+}$，严格落实得失电子、原子与电荷三重守恒。',
          relatedRoute: '/gaokao-tool/model-valence-matrix',
          relatedRouteLabel: '打开价类二维图工具',
        },
      ],
      stitchingPoints: [
        '将“氧化工序生成 $\\text{Fe}_2\\text{O}_3$ 与 $\\text{Na}_2\\text{SiO}_3$”与后续“沉淀工序加 $\\text{H}_2\\text{O}$ 和 $\\text{CaO}$”串接，考查全流程杂质去向追踪。',
        '用 $80\\,^\\circ\\text{C}$ / $40\\,^\\circ\\text{C}$ 双溶解度对比图定量解释“为何在 $w(\\text{NaOH})=30\\%$ 下冷却结晶可精准分离 V、Cr”。',
      ],
      disguises: [
        '用“亚熔盐法”“清洁生产”等工业新名词包装经典的碱溶氧化焙烧—除硅—结晶分离—还原流程。',
        '复合氧化物 $\\text{FeO}\\cdot\\text{V}_2\\text{O}_3$ 需拆出 Fe(+2) 与 2 个 V(+3) 共同失电子，容易漏算铁的变价。',
      ],
    },
    conditionTable: [
      {
        signal: '钒渣含 $\\text{FeO}\\cdot\\text{V}_2\\text{O}_3$，$50\\%\\,\\text{NaOH}+\\text{O}_2$ 氧化',
        triggeredModel: '复合氧化物整体得失电子配平',
        hiddenTrap: '只算 V 从 +3 升 +5（失 $4\\text{e}^-$），漏掉 Fe 从 +2 升 +3（再失 $1\\text{e}^-$）',
        firstAction: '把 $1\\,\\text{mol FeO}\\cdot\\text{V}_2\\text{O}_3$ 的总失电子数算准：$(3-2)+2\\times(5-3)=5\\,\\text{mol e}^-$',
      },
      {
        signal: '“沉淀”工序加入 ① $\\text{H}_2\\text{O}$ ② $\\text{CaO}$',
        triggeredModel: '碱熔除杂与硅酸钙沉淀',
        hiddenTrap: '只写 $\\text{Fe}_2\\text{O}_3$ 漏掉 $\\text{SiO}_2 \\to \\text{Na}_2\\text{SiO}_3 \\to \\text{CaSiO}_3\\downarrow$',
        firstAction: '清点原料五种组分在强碱与 $\\text{Ca(OH)}_2$ 下的溶解性：MgO、Fe₂O₃ 不溶，Si 变 CaSiO₃ 沉淀',
      },
      {
        signal: '$w(\\text{NaOH})=30\\%$，$80\\,^\\circ\\text{C} \\to 40\\,^\\circ\\text{C}$ 双溶解度图',
        triggeredModel: '冷却结晶分离双组分判据',
        hiddenTrap: '笼统答“溶解度随温度降低而减小”，没点出“两者随温度降幅差异大”',
        firstAction: '锁定 $w=30\\%$ 虚线，对比 $80\\,^\\circ\\text{C}$ 与 $40\\,^\\circ\\text{C}$ 两图中 $\\text{Na}_3\\text{VO}_4$ 和 $\\text{Na}_2\\text{CrO}_4$ 的纵坐标变化',
      },
      {
        signal: '蒸发结晶母液循环 + 还原加稀 $\\text{H}_2\\text{SO}_4$ 和 $\\text{Na}_2\\text{SO}_3$',
        triggeredModel: '母液成分溯源与酸性氧化还原',
        hiddenTrap: '母液循环错填“沉淀”；还原配平漏掉左侧的 $10\\text{H}^+$',
        firstAction: '蒸发结晶后的母液含大量过量 $\\text{NaOH}$，返回最前端需要浓碱的“氧化”工序；还原用 $\\text{H}^+$ 与 $\\text{H}_2\\text{O}$ 配平',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '定位 V、Cr 周期表分区并解释大 $\\text{O}_2$ 流量',
        scorePoint: '电子排布分区 + 反应速率与转化率',
        derivation:
          'V（23 号，$3\\text{d}^3 4\\text{s}^2$）和 Cr（24 号，$3\\text{d}^5 4\\text{s}^1$）均为第 IVB/VB/VIB 族过渡元素，位于周期表的 $\\text{d}$ 区。\n氧化工序采用较大 $\\text{O}_2$ 流量可提高体系内氧气浓度，加快氧化反应速率，并使矿浆反应更充分、提高钒和铬的浸出率。',
      },
      {
        id: 's2',
        title: '复合氧化物氧化焙烧配平',
        scorePoint: '整体化合价法配平化学方程式',
        isDecisiveMove: true,
        motivation:
          '很多同学只盯着钒从 +3 价升到 +5 价，忘了 $\\text{FeO}\\cdot\\text{V}_2\\text{O}_3$ 里的亚铁也会被氧气同步氧化成 $\\text{Fe}_2\\text{O}_3$。把整个化学式当成一个“总失电子单元”算清 $1+4=5\\text{e}^-$，系数立刻就能一次配对。',
        derivation:
          '$1\\,\\text{mol FeO}\\cdot\\text{V}_2\\text{O}_3$ 中 Fe 从 +2 升至 +3（失 $1\\text{e}^-$），2 个 V 从 +3 升至 +5（共失 $4\\text{e}^-$），总计失 $5\\text{e}^-$；$1\\,\\text{mol O}_2$ 得 $4\\text{e}^-$。取最小公倍数 20 得 $\\text{FeO}\\cdot\\text{V}_2\\text{O}_3$ 与 $\\text{O}_2$ 系数比为 $4:5$，按 Na、H、O 守恒配平：\n$$4\\text{FeO}\\cdot\\text{V}_2\\text{O}_3 + 24\\text{NaOH} + 5\\text{O}_2 \\xlongequal{\\Delta} 2\\text{Fe}_2\\text{O}_3 + 8\\text{Na}_3\\text{VO}_4 + 12\\text{H}_2\\text{O}$$',
      },
      {
        id: 's3',
        title: '追踪滤渣成分与双溶解度曲线分离原理',
        scorePoint: '除杂闭环 + 图像定量对比',
        isDecisiveMove: true,
        motivation:
          '读双图题切忌只说“溶解度降低”，必须死死扣住题干指定的 $w(\\text{NaOH})=30\\%$ 这一条竖线，把 $\\text{Na}_3\\text{VO}_4$ 从约 $3\\,\\text{g}$ 跌到接近 $0.3\\,\\text{g}$、而 $\\text{Na}_2\\text{CrO}_4$ 几乎稳在 $17 \\to 15\\,\\text{g}$ 的反差写透。',
        derivation:
          '氧化后 $\\text{SiO}_2$ 转化为 $\\text{Na}_2\\text{SiO}_3$；沉淀工序加 $\\text{H}_2\\text{O}$ 和 $\\text{CaO}$ 后生成 $\\text{Ca(OH)}_2$ 并进一步沉淀为 $\\text{CaSiO}_3$。不溶于碱的 $\\text{MgO}$ 和 $\\text{Fe}_2\\text{O}_3$ 一并进入滤渣，故滤渣主要含 $\\text{MgO}$、$\\text{Fe}_2\\text{O}_3$、$\\text{CaSiO}_3$。\n当 $w(\\text{NaOH})=30\\%$ 时，降温至 $40\\,^\\circ\\text{C}$ 使 $\\text{Na}_3\\text{VO}_4$ 溶解度大幅下降而大量析出，而 $\\text{Na}_2\\text{CrO}_4$ 溶解度仍较大且变化很小，留在溶液中实现 V、Cr 分离。',
      },
      {
        id: 's4',
        title: '母液循环定位与酸性还原配平',
        scorePoint: '循环物料判断 + 离子方程式配平',
        derivation:
          '蒸发结晶析出 $\\text{Na}_2\\text{CrO}_4$ 后的母液仍含高浓度 $\\text{NaOH}$ 及少量未析出的 $\\text{Na}_3\\text{VO}_4$、$\\text{Na}_2\\text{CrO}_4$，返回“氧化”工序可循环用碱并提高原料利用率。\n还原工序中 $\\text{CrO}_4^{2-} \\to \\text{Cr}^{3+}$ 得 $3\\text{e}^-$，$\\text{SO}_3^{2-} \\to \\text{SO}_4^{2-}$ 失 $2\\text{e}^-$，按 $2:3$ 配平并补 $\\text{H}^+$、$\\text{H}_2\\text{O}$ 得：\n$$2\\text{CrO}_4^{2-} + 3\\text{SO}_3^{2-} + 10\\text{H}^+ = 2\\text{Cr}^{3+} + 3\\text{SO}_4^{2-} + 5\\text{H}_2\\text{O}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先标出 $\\text{FeO}\\cdot\\text{V}_2\\text{O}_3$ 中 Fe 与 V 的初始价态，看看氧化工序里是不是只有 V 一种元素在升价？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '在左右两张溶解度曲线上分别找到横坐标 $w(\\text{NaOH})=30\\%$ 的点，对比两种盐从 $80\\,^\\circ\\text{C}$ 降到 $40\\,^\\circ\\text{C}$ 各自的纵坐标变化。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '沉淀工序加入了 $\\text{CaO}$，回看原料中的 $\\text{SiO}_2$ 在浓碱中变成了什么离子，遇 $\\text{Ca}^{2+}$ 会生成什么沉淀？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查第（6）问还原离子方程式：Cr 从 +6 到 +3、S 从 +4 到 +6，左右电荷之和是否都等于 0？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：铬铁矿亚熔盐氧化焙烧',
      statement:
        '若将上述流程中的原料改为主要含 $\\text{FeO}\\cdot\\text{Cr}_2\\text{O}_3$ 的铬铁矿，同样用 $50\\%\\,\\text{NaOH}$ 和 $\\text{O}_2$ 氧化转化为 $\\text{Na}_2\\text{CrO}_4$ 和 $\\text{Fe}_2\\text{O}_3$。若氧化温度过高导致 $\\text{NaOH}$ 浓度局部升至 $50\\%$，请结合图 2 判断冷却结晶阶段会发生什么问题？',
      oralRequirement:
        '只需口述：（1）$1\\,\\text{mol FeO}\\cdot\\text{Cr}_2\\text{O}_3$ 氧化失电子总数；（2）$w(\\text{NaOH})=50\\%$ 时 $\\text{Na}_2\\text{CrO}_4$ 溶解度特征及分离风险。',
      referenceApproach:
        '$1\\,\\text{mol FeO}\\cdot\\text{Cr}_2\\text{O}_3$ 中 Fe 失 $1\\text{e}^-$、2 个 Cr 各失 $3\\text{e}^-$，总计失 $7\\text{e}^-$；在 $w(\\text{NaOH})=50\\%$ 时，$40\\,^\\circ\\text{C}$ 下 $\\text{Na}_2\\text{CrO}_4$ 溶解度也已降至极低（约 $2\\,\\text{g}$），会在冷却结晶析出 $\\text{Na}_3\\text{VO}_4$ 时一起共析出，破坏 V、Cr 分离效果。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先攻克最容易丢分的配平。看看 $\\text{FeO}\\cdot\\text{V}_2\\text{O}_3$ 转化为 $\\text{Fe}_2\\text{O}_3$ 和 $\\text{Na}_3\\text{VO}_4$，$1\\,\\text{mol}$ 原料总共失去多少摩尔电子？',
    checkpoints: [
      {
        id: 'c1',
        title: '配平复合氧化物氧化方程式',
        prompt: '算出 $1\\,\\text{mol FeO}\\cdot\\text{V}_2\\text{O}_3$ 的总失电子数，并据此定出它与 $\\text{O}_2$ 的化学计量数之比。',
        expectedKeywords: ['5', '4', '5', 'Fe', 'V'],
        successFeedback: '抓住了铁和钒同时变价！4:5 的系数比非常精准。',
        diagnostics: {
          missed_condition: '别忘了产物里有 $\\text{Fe}_2\\text{O}_3$，说明亚铁也被氧气氧化了。',
          wrong_model: '复合氧化物中 Fe 是 +2 价、V 是 +3 价，需要把两者的失电子数相加。',
          tool_conversion_stuck: 'Fe 从 +2→+3 失 1e⁻，2 个 V 从 +3→+5 各失 2e⁻，再和 O₂ 得 4e⁻ 取最小公倍数。',
          calculation_slip: '核对一下：1 + 2×2 = 5e⁻，不是 4e⁻，重新求 5 与 4 的比例。',
        },
      },
      {
        id: 'c2',
        title: '清点滤渣与解释 30% 碱液分离原理',
        prompt: '沉淀工序除 MgO 外另两种滤渣是什么？在 $w(\\text{NaOH})=30\\%$ 时，降温至 $40\\,^\\circ\\text{C}$ 为何能分离钒和铬？',
        expectedKeywords: ['Fe2O3', 'CaSiO3', '溶解度', '析出', 'Na3VO4'],
        successFeedback: '图像对比抓得很准！滤渣与结晶分离原因都说透了。',
        diagnostics: {
          missed_condition: '回头看原料里的 $\\text{SiO}_2$ 和沉淀工序加的 $\\text{CaO}$。',
          wrong_model: '不能只说“溶解度都变小”，要对比两者在 $40\\,^\\circ\\text{C}$ 下的变化幅度与数值大小。',
          tool_conversion_stuck: '先写硅酸钠与氢氧化钙的反应产物，再读 30% 竖线处两种盐的纵坐标。',
          calculation_slip: '检查化学式：硅酸钙是 $\\text{CaSiO}_3$，不是 $\\text{Ca}_2\\text{SiO}_4$。',
        },
      },
      {
        id: 'c3',
        title: '判断母液去向与还原离子方程式',
        prompt: '蒸发结晶后的母液应返回哪道工序？写出酸性条件下 $\\text{CrO}_4^{2-}$ 与 $\\text{SO}_3^{2-}$ 反应的离子方程式。',
        expectedKeywords: ['氧化', '2CrO42-', '3SO32-', '10H+', '2Cr3+'],
        successFeedback: '三关全过！这道流程大题的得分骨架已经完全掌握。',
        diagnostics: {
          missed_condition: '还原工序明确加入了稀 $\\text{H}_2\\text{SO}_4$，因此要用 $\\text{H}^+$ 配平电荷。',
          wrong_model: '母液里富含未反应的过量 $\\text{NaOH}$，需要回到最耗碱的前端工序。',
          tool_conversion_stuck: 'Cr(+6→+3) 得 3e⁻、S(+4→+6) 失 2e⁻，按 2:3 定系数后再配 H⁺ 和 H₂O。',
          calculation_slip: '数一下左边电荷：$2(-2)+3(-2)=-10$，右边 $+6-6=0$，需补多少 $\\text{H}^+$？',
        },
      },
    ],
    closingSummary: [
      '面对 $\\text{FeO}\\cdot\\text{V}_2\\text{O}_3$ 这类复合氧化物，先把每种变价元素的失电子数加总再配 $\\text{O}_2$，最稳不漏算。',
      '双温度溶解度对比题必须锚定指定碱浓度（30%），同时说出目标盐“显著降低析出”与伴生盐“变化小留液”的反差。',
      '母液循环看剩余主试剂（过量 $\\text{NaOH}$ 回氧化工序），酸性还原配平靠电子守恒定比后再用 $\\text{H}^+$ 锁死电荷。',
    ],
    variantQuestion:
      '如果氧化工序用 $\\text{KOH}$ 替代 $\\text{NaOH}$，你认为第（3）问沉淀工序的滤渣主要成分会发生变化吗？先口述判断依据。',
  },
}
