/**
 * @file src/data/gaokaoFinale/hubei/2022-hubei-chem-18.ts
 * @description 2022 年湖北卷化学第 18 题（化工工艺流程 · 盐湖提锂：石灰乳除镁、碳酸锂结晶与碳酸氢锂性质探究）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2022HubeiChem18: FinaleProblem = {
  id: '2022-hubei-chem-18',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2022,
  paper: '湖北卷',
  questionNumber: 18,
  totalScore: 13,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '盐湖提锂：石灰乳除镁、碳酸锂结晶与碳酸氢锂性质探究',
  topic: 'industrial-flow',
  topicLabel: '化工工艺流程',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一）',
  sourceDoc: '高考真题/湖北自主命题·化学/2022年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 6–7 页 / 解析第 15–16 页',
  stem: [
    '全球对锂资源的需求不断增长，“盐湖提锂”越来越受到重视。某兴趣小组取盐湖水进行浓缩和初步除杂后，得到浓缩卤水（含有 $\\text{Na}^+$、$\\text{Li}^+$、$\\text{Cl}^-$ 和少量 $\\text{Mg}^{2+}$、$\\text{Ca}^{2+}$），并设计了以下流程通过制备碳酸锂来提取锂（见图 1）。',
    '$25\\,^\\circ\\text{C}$ 时相关物质的参数如下（见图 2）；$\\text{LiOH}$ 的溶解度为 $12.4\\,\\text{g}/100\\,\\text{g}\\,\\text{H}_2\\text{O}$；$\\text{Li}_2\\text{CO}_3$ 的溶解度曲线如图 3 所示。',
    '回答下列问题：',
    '（1）“沉淀1”为 _______。',
    '（2）向“滤液1”中加入适量固体 $\\text{Li}_2\\text{CO}_3$ 的目的是 _______。',
    '（3）为提高 $\\text{Li}_2\\text{CO}_3$ 的析出量和纯度，“操作A”依次为 _______、_______、洗涤。',
    '（4）有同学建议用“侯氏制碱法”的原理制备 $\\text{Li}_2\\text{CO}_3$。查阅资料后，发现文献对常温下的 $\\text{LiHCO}_3$ 有不同的描述：①是白色固体；②尚未从溶液中分离出来。为探究 $\\text{LiHCO}_3$ 的性质，将饱和 $\\text{LiCl}$ 溶液与饱和 $\\text{NaHCO}_3$ 溶液等体积混合，起初无明显变化，随后溶液变浑浊并伴有气泡冒出，最终生成白色沉淀。上述现象说明，在该实验条件下 $\\text{LiHCO}_3$ _______（填“稳定”或“不稳定”），有关反应的离子方程式为 _______。',
    '（5）他们结合（4）的探究结果，拟将原流程中向“滤液2”加入 $\\text{Na}_2\\text{CO}_3$ 改为通入 $\\text{CO}_2$。这一改动能否达到相同的效果，作出你的判断并给出理由 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2022/q18-flow.svg',
      alt: '2022 湖北卷第 18 题盐湖提锂工艺流程图',
      caption: '图 1：浓缩卤水经石灰乳沉镁、Li₂CO₃ 除钙、Na₂CO₃ 沉锂与“操作A”制得 Li₂CO₃ 产品',
    },
    {
      src: 'gaokao-papers/hubei/2022/q18-ksp-table.svg',
      alt: '25℃时相关物质的溶度积常数表',
      caption: '图 2：25 ℃ 时 Mg(OH)₂、Ca(OH)₂、CaCO₃、Li₂CO₃ 的 Ksp',
    },
    {
      src: 'gaokao-papers/hubei/2022/q18-li2co3-solubility.svg',
      alt: 'Li₂CO₃ 的溶解度随温度变化曲线',
      caption: '图 3：Li₂CO₃ 的溶解度曲线（随温度升高而减小）',
    },
  ],
  officialAnswer: [
    '（1）$\\text{Mg(OH)}_2$',
    '（2）将 $\\text{Ca}^{2+}$ 转化为 $\\text{CaCO}_3$ 沉淀除去，同时不引入新杂质',
    '（3）蒸发浓缩；趁热过滤',
    '（4）不稳定；$\\text{Li}^+ + \\text{HCO}_3^- = \\text{LiHCO}_3$，$2\\text{LiHCO}_3 = \\text{Li}_2\\text{CO}_3\\downarrow + \\text{CO}_2\\uparrow + \\text{H}_2\\text{O}$',
    '（5）能达到相同效果。通入过量 $\\text{CO}_2$ 时 $\\text{LiOH}$ 转化为 $\\text{LiHCO}_3$，结合（4）的探究结果，$\\text{LiHCO}_3$ 也会很快分解产生 $\\text{Li}_2\\text{CO}_3$，所以这一改动能达到相同的效果',
  ].join('\n'),
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '已对照 2022 湖北卷解析卷核对全部答案：（1）石灰乳提供 $\\text{OH}^-$，$K_{\\text{sp}}[\\text{Mg(OH)}_2]=5.6\\times 10^{-12}$ 远小于 $K_{\\text{sp}}[\\text{Ca(OH)}_2]=5.5\\times 10^{-6}$，故先析出 $\\text{Mg(OH)}_2$；（2）加入 $\\text{Li}_2\\text{CO}_3$ 使 $\\text{Ca}^{2+}$ 生成 $\\text{CaCO}_3$ 沉淀且不引入新杂质；（3）$\\text{Li}_2\\text{CO}_3$ 溶解度随温度升高而降低，故蒸发浓缩后趁热过滤；（4）离子方程式分两步书写，原子与电荷均守恒；（5）$\\text{CO}_2$ 过量时生成不稳定的 $\\text{LiHCO}_3$ 并分解出 $\\text{Li}_2\\text{CO}_3$。另有两处第三方解析卷印刷笔误已按官方原卷校正：（4）问“文献对常温下的 $\\text{Li}_2\\text{CO}_3$ 有不同的描述”应为 $\\text{LiHCO}_3$（对 $\\text{Li}_2\\text{CO}_3$ 的存在形态并无文献争议）；题干流程图中沉淀 2 回制石灰乳的标注“1）水解 2）水合”应为“1）热解 2）水合”（$\\text{CaCO}_3$ 先热解为 $\\text{CaO}$ 再水合消化为 $\\text{Ca(OH)}_2$）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '沉淀溶解平衡与除杂试剂选择',
          textbookModule: '选择性必修一',
          coreIdea: '$K_{\\text{sp}}$ 越小的难溶物越先沉淀：石灰乳沉镁不沉钙，$\\text{Li}_2\\text{CO}_3$ 沉钙不引杂，$\\text{Na}_2\\text{CO}_3$ 沉锂。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开试剂与沉淀母题',
        },
        {
          name: '溶解度曲线与结晶操作',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '溶解度随温度升高而减小的物质（如 $\\text{Li}_2\\text{CO}_3$），应采用蒸发浓缩、趁热过滤的方式析出晶体。',
          relatedRoute: '/gaokao-tool/model-industrial-flow',
          relatedRouteLabel: '打开化工流程母题',
        },
        {
          name: '碳酸氢盐的稳定性与离子方程式',
          textbookModule: '必修一',
          coreIdea: '$\\text{LiHCO}_3$ 在实验条件下不稳定，生成后迅速分解为 $\\text{Li}_2\\text{CO}_3$、$\\text{CO}_2$ 和 $\\text{H}_2\\text{O}$；离子方程式按“先生成、后分解”两步书写并守恒。',
          relatedRoute: '/gaokao-tool/model-valence-matrix',
          relatedRouteLabel: '打开离子方程式母题',
        },
      ],
      stitchingPoints: [
        '流程主线是“除镁 → 除钙 → 沉锂 → 趁热过滤”：每一步试剂都围绕“不引入新杂质”挑选，除镁用石灰乳、除钙用 $\\text{Li}_2\\text{CO}_3$、沉锂用 $\\text{Na}_2\\text{CO}_3$。',
        '第（5）问把除钙试剂与沉锂试剂做“替换实验”：把 $\\text{Na}_2\\text{CO}_3$ 换成 $\\text{CO}_2$，借第（4）问发现的 $\\text{LiHCO}_3$ 不稳定性完成逻辑闭环。',
      ],
      disguises: [
        '用“盐湖提锂”新能源情境包装 $K_{\\text{sp}}$ 比较、结晶操作与酸式盐分解等常规考点。',
        '第（3）问不给温度曲线提示，只在图 3 中把 $\\text{Li}_2\\text{CO}_3$ 溶解度画成“随温度升高而下降”，诱导习惯“冷却结晶”的学生答错。',
      ],
    },
    conditionTable: [
      {
        signal: '浓缩卤水含少量 $\\text{Mg}^{2+}$、$\\text{Ca}^{2+}$，先加入石灰乳',
        triggeredModel: '$K_{\\text{sp}}$ 比较与沉淀先后判断',
        hiddenTrap: '误以为 $\\text{Ca(OH)}_2$ 微溶也会大量沉淀，或把沉淀1写成 $\\text{Ca(OH)}_2$',
        firstAction: '比较 $K_{\\text{sp}}$：$\\text{Mg(OH)}_2$ 为 $5.6\\times 10^{-12}$，$\\text{Ca(OH)}_2$ 为 $5.5\\times 10^{-6}$，$\\text{Mg}^{2+}$ 先完全沉淀，沉淀1为 $\\text{Mg(OH)}_2$',
      },
      {
        signal: '滤液1中含 $\\text{Ca}^{2+}$，加入适量固体 $\\text{Li}_2\\text{CO}_3$',
        triggeredModel: '除杂试剂“只除杂、不引杂”',
        hiddenTrap: '答成“沉淀 $\\text{Li}^+$”或“调节 pH”',
        firstAction: '加入的 $\\text{CO}_3^{2-}$ 与 $\\text{Ca}^{2+}$ 生成 $\\text{CaCO}_3$ 沉淀（$K_{\\text{sp}}=2.8\\times 10^{-9}$），引入的 $\\text{Li}^+$ 正是目标离子，不引入新杂质',
      },
      {
        signal: '图 3 显示 $\\text{Li}_2\\text{CO}_3$ 溶解度随温度升高而减小（$3\\,^\\circ\\text{C}$ 约 $1.55$，$100\\,^\\circ\\text{C}$ 约 $0.70\\,\\text{g}/100\\,\\text{g}\\,\\text{H}_2\\text{O}$）',
        triggeredModel: '结晶方法选择：蒸发浓缩 + 趁热过滤',
        hiddenTrap: '按“冷却结晶”惯性作答',
        firstAction: '温度越高溶解度越小，故先加热蒸发浓缩，使 $\\text{Li}_2\\text{CO}_3$ 在高温下析出，再趁热过滤、洗涤',
      },
      {
        signal: '饱和 $\\text{LiCl}$ 与饱和 $\\text{NaHCO}_3$ 等体积混合：先无明显变化，后变浑浊、冒气泡、生成白色沉淀',
        triggeredModel: '复分解反应与酸式盐分解',
        hiddenTrap: '只写总反应而漏掉“生成 $\\text{LiHCO}_3$”这一步，或漏标沉淀/气体符号',
        firstAction: '先发生 $\\text{Li}^+ + \\text{HCO}_3^- = \\text{LiHCO}_3$，随后 $2\\text{LiHCO}_3 = \\text{Li}_2\\text{CO}_3\\downarrow + \\text{CO}_2\\uparrow + \\text{H}_2\\text{O}$',
      },
      {
        signal: '把向滤液2加入 $\\text{Na}_2\\text{CO}_3$ 改为通入 $\\text{CO}_2$',
        triggeredModel: '试剂替换的可行性评价',
        hiddenTrap: '只答“能”或“不能”而不给理由；或忽略 $\\text{CO}_2$ 过量会生成 $\\text{LiHCO}_3$',
        firstAction: '滤液2含 $\\text{LiOH}$，通入过量 $\\text{CO}_2$ 先得 $\\text{LiHCO}_3$，它不稳定又分解成 $\\text{Li}_2\\text{CO}_3$，且不引入 $\\text{Na}^+$，故能达到相同效果',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '由 $K_{\\text{sp}}$ 锁定沉淀1',
        scorePoint: '沉淀先后与物质判断',
        derivation:
          '石灰乳提供 $\\text{Ca(OH)}_2$ 与 $\\text{OH}^-$。$K_{\\text{sp}}[\\text{Mg(OH)}_2]=5.6\\times 10^{-12}$ 远小于 $K_{\\text{sp}}[\\text{Ca(OH)}_2]=5.5\\times 10^{-6}$，$\\text{Mg}^{2+}$ 在更低 $c(\\text{OH}^-)$ 下即沉淀完全；而 $\\text{Ca(OH)}_2$ 微溶，加入的 $\\text{Ca}^{2+}$ 与卤水中原有 $\\text{Ca}^{2+}$ 留在滤液1中，故沉淀1为 **$\\text{Mg(OH)}_2$**。',
      },
      {
        id: 's2',
        title: '向滤液1加 $\\text{Li}_2\\text{CO}_3$ 的目的',
        scorePoint: '除杂试剂选择与“不引杂”原则',
        isDecisiveMove: true,
        motivation:
          '滤液1里还有 $\\text{Ca}^{2+}$，后面要得到纯净的 $\\text{Li}_2\\text{CO}_3$，必须先把钙去掉，但又不能带进新的金属离子。用 $\\text{Na}_2\\text{CO}_3$ 会引入 $\\text{Na}^+$，用 $\\text{Li}_2\\text{CO}_3$ 则 $\\text{CO}_3^{2-}$ 沉淀钙、$\\text{Li}^+$ 正是目标离子，所以“除钙不引杂”就是加入 $\\text{Li}_2\\text{CO}_3$ 的全部理由。',
        derivation:
          '$\\text{Ca}^{2+} + \\text{CO}_3^{2-} = \\text{CaCO}_3\\downarrow$（$K_{\\text{sp}}=2.8\\times 10^{-9}$），将 $\\text{Ca}^{2+}$ 转化为 $\\text{CaCO}_3$ 沉淀（沉淀2）除去；引入的 $\\text{Li}^+$ 为后续制备 $\\text{Li}_2\\text{CO}_3$ 的目标离子，不引入新杂质。',
      },
      {
        id: 's3',
        title: '由溶解度曲线定“操作A”',
        scorePoint: '结晶操作顺序与温度控制',
        isDecisiveMove: true,
        motivation:
          '一般物质降温结晶，但图 3 中 $\\text{Li}_2\\text{CO}_3$ 的溶解度随温度升高反而下降。这说明要让它多析出，靠的不是降温而是“加热浓缩 + 高温析晶”；温度高时溶解度最小，所以过滤也必须趁热，否则一冷却沉淀又会溶解回去。',
        derivation:
          '由图 3，$\\text{Li}_2\\text{CO}_3$ 溶解度随温度升高而降低（$3\\,^\\circ\\text{C}$ 约 $1.55$，$100\\,^\\circ\\text{C}$ 约 $0.70\\,\\text{g}/100\\,\\text{g}\\,\\text{H}_2\\text{O}$）。为提高析出量和纯度，应先**蒸发浓缩**，在较高温度下使 $\\text{Li}_2\\text{CO}_3$ 析出，再**趁热过滤**、洗涤，防止降温后部分沉淀重新溶解。',
      },
      {
        id: 's4',
        title: '探究 $\\text{LiHCO}_3$ 的稳定性并迁移到 $\\text{CO}_2$ 替换',
        scorePoint: '离子方程式书写与试剂替换评价',
        derivation:
          '饱和 $\\text{LiCl}$ 与饱和 $\\text{NaHCO}_3$ 混合，先发生复分解：$\\text{Li}^+ + \\text{HCO}_3^- = \\text{LiHCO}_3$；随后溶液变浑浊、冒气泡，生成白色 $\\text{Li}_2\\text{CO}_3$，说明该条件下 $\\text{LiHCO}_3$ **不稳定**，分解方程式为 $2\\text{LiHCO}_3 = \\text{Li}_2\\text{CO}_3\\downarrow + \\text{CO}_2\\uparrow + \\text{H}_2\\text{O}$。\n滤液2中含 $\\text{LiOH}$，原流程加 $\\text{Na}_2\\text{CO}_3$ 使其转化为 $\\text{Li}_2\\text{CO}_3$；若改为通入过量 $\\text{CO}_2$，$\\text{LiOH}$ 先转化为 $\\text{LiHCO}_3$，而 $\\text{LiHCO}_3$ 很快就会分解产生 $\\text{Li}_2\\text{CO}_3$，且不引入 $\\text{Na}^+$，故**能达到相同效果**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先顺着流程走一遍：浓缩卤水里有 Na⁺、Li⁺、Cl⁻ 和少量 Mg²⁺、Ca²⁺。加石灰乳后先出来的沉淀1，最可能是哪种离子的氢氧化物？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '沉淀1拿掉后，滤液1里还混着 Ca²⁺。为什么不用便宜的 Na₂CO₃ 除钙，而要用 Li₂CO₃ 固体？从“不引入新杂质”四个字想一想。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '看图 3 的纵轴：温度从 0℃ 升到 100℃，Li₂CO₃ 溶解度是在升高还是降低？那应该用冷却结晶还是蒸发浓缩？过滤时能不能等它凉下来？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '第（4）问要写两个离子方程式：先复分解生成 LiHCO₃，再分解。检查沉淀、气体符号和原子守恒；第（5）问做试剂替换时，CO₂ 过量会先生成什么？它稳定吗？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：溶解度“反常”的盐',
      statement:
        '已知 $\\text{Na}_2\\text{SO}_4$ 的溶解度在 $32.4\\,^\\circ\\text{C}$ 以下随温度升高而增大，高于 $32.4\\,^\\circ\\text{C}$ 后随温度升高反而减小（以十水硫酸钠形式析出）。现有 $\\text{Na}_2\\text{SO}_4$ 与 $\\text{NaCl}$ 的混合溶液，拟获得较纯的 $\\text{Na}_2\\text{SO}_4$ 晶体，请口述应控制的温度区间与结晶操作。',
      oralRequirement:
        '只需口述：（1）选择在该盐溶解度较小的温度区间析晶的理由；（2）操作名称（蒸发浓缩、降温或趁热过滤）；（3）与本题 $\\text{Li}_2\\text{CO}_3$ 操作的共同点。',
      referenceApproach:
        '与 $\\text{Li}_2\\text{CO}_3$ 类似，利用“高温下溶解度反而小”的特征，将溶液蒸发浓缩后在较高温度下析出 $\\text{Na}_2\\text{SO}_4$ 并趁热过滤（如控制在 $32.4\\,^\\circ\\text{C}$ 以上的一定量温度区间），避免降温后重新溶解；共同点是都不照搬“冷却结晶”，而是依据溶解度曲线的走势确定蒸发浓缩与过滤温度。',
    },
  },
  coachScript: {
    openingMessage:
      '先看流程图左半边：浓缩卤水里除了要提取的 Li⁺，还混着少量 Mg²⁺ 和 Ca²⁺。第一步加石灰乳，先沉下来的是哪一种离子？结合表里的 Ksp 说说为什么。',
    checkpoints: [
      {
        id: 'c1',
        title: '判断沉淀1与除钙试剂',
        prompt: '“沉淀1”是什么？滤液1里加入固体 Li₂CO₃ 的目的是什么？',
        expectedKeywords: ['Mg(OH)2', 'CaCO3', '不引入新杂质', 'Ca2+'],
        successFeedback: '对！Mg(OH)₂ 的 Ksp 远小于 Ca(OH)₂，先沉镁；加 Li₂CO₃ 是把 Ca²⁺ 变成 CaCO₃ 沉淀且不引入新杂质。',
        diagnostics: {
          missed_condition: '先对比图 2 的 Ksp：Mg(OH)₂ 是 5.6×10⁻¹²，Ca(OH)₂ 是 5.5×10⁻⁶，谁更难溶？',
          wrong_model: '石灰乳带入的 Ca²⁺ 与卤水里的 Ca²⁺ 都留在滤液里，沉淀不可能是 Ca(OH)₂（微溶，不会完全沉淀）。',
          tool_conversion_stuck: '除杂选试剂记住一句话：“除杂不引杂”。加 Na₂CO₃ 会带入 Na⁺，加 Li₂CO₃ 带入的 Li⁺ 正是我们要的产品离子。',
          calculation_slip: '书写沉淀1化学式注意下标：Mg(OH)₂。',
        },
      },
      {
        id: 'c2',
        title: '操作A的结晶方式',
        prompt: '图 3 里 Li₂CO₃ 的溶解度随温度怎样变化？据此“操作A”应该依次填哪两步？为什么过滤要趁热？',
        expectedKeywords: ['降低', '蒸发浓缩', '趁热过滤', '溶解度'],
        successFeedback: '抓住关键！温度升高溶解度反而下降，所以要蒸发浓缩后趁热过滤，防止降温后沉淀又溶解。',
        diagnostics: {
          missed_condition: '回看图 3 纵轴：0℃ 时约 1.55，100℃ 时约 0.70，曲线是向下滑的。',
          wrong_model: '“降温结晶”只适用于溶解度随温度升高显著增大的物质（如 KNO₃）。',
          tool_conversion_stuck: '把逻辑倒过来想：既然热的时候溶解度更小，那就要在“热的时候”让它析出并马上过滤，凉了反而溶回去。',
          calculation_slip: '两空依次是：蒸发浓缩、趁热过滤（顺序不能反，也不能写成冷却结晶）。',
        },
      },
      {
        id: 'c3',
        title: 'LiHCO₃ 的性质与 CO₂ 替换方案',
        prompt: '混合饱和 LiCl 与饱和 NaHCO₃ 后出现浑浊和气泡，说明 LiHCO₃ 稳定吗？写出两步离子方程式；把 Na₂CO₃ 换成通 CO₂ 能达到同样效果吗？',
        expectedKeywords: ['不稳定', 'LiHCO3', '分解', '能', 'CO2'],
        successFeedback: '完整！LiHCO₃ 生成后迅速分解成 Li₂CO₃、CO₂ 和 H₂O；通入过量 CO₂ 也能经 LiHCO₃ 得到 Li₂CO₃。',
        diagnostics: {
          missed_condition: '题目描述“变浑浊并伴有气泡冒出，最终生成白色沉淀”，说明先有 LiHCO₃ 生成，随后又分解了。',
          wrong_model: '不要把 LiHCO₃ 当成稳定的酸式盐（与 NaHCO₃ 类比要小心，LiHCO₃ 在该条件下不稳定）。',
          tool_conversion_stuck: '写离子方程式分两步：Li⁺ + HCO₃⁻ = LiHCO₃；2LiHCO₃ = Li₂CO₃↓ + CO₂↑ + H₂O，检查 H、O、C 守恒。',
          calculation_slip: '别忘了 Li₂CO₃ 后面的 ↓ 和 CO₂ 后面的 ↑，系数 2 也要写全。',
        },
      },
    ],
    closingSummary: [
      '流程除杂看 Ksp 与“不引杂”：石灰乳先沉 Mg²⁺，Li₂CO₃ 除 Ca²⁺ 带入目标离子，Na₂CO₃ 最后沉锂。',
      '结晶方式由溶解度曲线决定：Li₂CO₃ 溶解度随温度升高而减小，必须蒸发浓缩、趁热过滤。',
      'LiHCO₃ 不稳定会分解为 Li₂CO₃、CO₂ 和 H₂O，因此“通 CO₂ 代替 Na₂CO₃”也能达到沉锂效果。',
    ],
    variantQuestion:
      '如果把沉淀2后的滤液1直接蒸发结晶，而不加 Li₂CO₃ 除钙，得到的 Li₂CO₃ 中会混入什么杂质？请口述原因与一种改进方法。',
  },
}
