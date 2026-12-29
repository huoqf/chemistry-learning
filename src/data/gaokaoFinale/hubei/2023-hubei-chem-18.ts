/**
 * @file src/data/gaokaoFinale/hubei/2023-hubei-chem-18.ts
 * @description 2023 年湖北卷化学第 18 题（综合实验与定量 · 铜的氧化探究、CuO₂ 热分解与碘量法纯度测定）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2023HubeiChem18: FinaleProblem = {
  id: '2023-hubei-chem-18',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2023,
  paper: '湖北卷',
  questionNumber: 18,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '铜的氧化与 CuO₂ 定量测定：H⁺ 增强氧化性、热重定组成与碘量法纠偏',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与定量',
  difficulty: 5,
  textbookVersion: '2019 人教版（必修一/选择性必修一）',
  sourceDoc: '高考真题/湖北自主命题·化学/2023年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 21–22 页',
  stem: [
    '学习小组探究了铜的氧化过程及铜的氧化物的组成。回答下列问题：',
    '（1）铜与浓硝酸反应的装置如下图（见图 1），仪器 A 的名称为 _______，装置 B 的作用为 _______。',
    '（2）铜与过量 $\\text{H}_2\\text{O}_2$ 反应的探究如下（见图 2）：',
    '实验②中 $\\text{Cu}$ 溶解的离子方程式为 _______；产生的气体为 _______。比较实验①和②，从氧化还原角度说明 $\\text{H}^+$ 的作用是 _______。',
    '（3）用足量 $\\text{NaOH}$ 处理实验②新制的溶液得到沉淀 X，元素分析表明 X 为铜的氧化物，提纯干燥后的 X 在惰性氛围下加热，$m\\,\\text{g}$ X 完全分解为 $n\\,\\text{g}$ 黑色氧化物 Y，$\\frac{n}{m} = \\frac{5}{6}$。X 的化学式为 _______。',
    '（4）取含 X 粗品 $0.0500\\,\\text{g}$（杂质不参加反应）与过量的酸性 $\\text{KI}$ 完全反应后，调节溶液至弱酸性。以淀粉为指示剂，用 $0.1000\\,\\text{mol}\\cdot\\text{L}^{-1}$ $\\text{Na}_2\\text{S}_2\\text{O}_3$ 标准溶液滴定，滴定终点时消耗 $\\text{Na}_2\\text{S}_2\\text{O}_3$ 标准溶液 $15.00\\,\\text{mL}$。（已知：$2\\text{Cu}^{2+} + 4\\text{I}^- = 2\\text{CuI}\\downarrow + \\text{I}_2$，$\\text{I}_2 + 2\\text{S}_2\\text{O}_3^{2-} = 2\\text{I}^- + \\text{S}_4\\text{O}_6^{2-}$）标志滴定终点的现象是 _______，粗品中 X 的相对含量为 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2023/q18-apparatus.png',
      alt: '2023 湖北卷第 18 题铜与浓硝酸反应装置图',
      caption: '图 1：铜与浓硝酸反应实验装置（A、B、C）',
    },
    {
      src: 'gaokao-papers/hubei/2023/q18-exp12.png',
      alt: '2023 湖北卷第 18 题铜与过量 30% H₂O₂ 对比实验示意图',
      caption: '图 2：Cu 与过量 30% H₂O₂ 溶液的对比实验 ①②',
    },
  ],
  officialAnswer: [
    '（1）具支试管；防倒吸（或安全瓶）',
    '（2）$\\text{Cu} + \\text{H}_2\\text{O}_2 + 2\\text{H}^+ = \\text{Cu}^{2+} + 2\\text{H}_2\\text{O}$；$\\text{O}_2$；增强 $\\text{H}_2\\text{O}_2$ 的氧化性',
    '（3）$\\text{CuO}_2$',
    '（4）滴入最后半滴 $\\text{Na}_2\\text{S}_2\\text{O}_3$ 标准溶液时，溶液蓝色刚好消失，且半分钟内不恢复原色；$96\\%$（或 $96.0\\%$）',
  ].join('\n'),
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '已对照 2023 湖北卷解析卷与空白卷并独立化学验算，修正第三方解析卷中的两处严重错误：①（2）③ 原第三方解析误写“既不是氧化剂，又不是还原剂”，未解释对比实验①（中性无现象）与②（酸性溶解）的差异，正确结论应为 **增强 $\\text{H}_2\\text{O}_2$ 的氧化性**；②（4）原第三方解析误将关系式写成 $\\text{CuO}_2 \\sim 2\\text{I}_2 \\sim 4\\text{S}_2\\text{O}_3^{2-}$ 并错得 $72\\%$。经严格电子守恒验算：$\\text{Cu}^{2+}$ 得 $1\\text{e}^-$、$\\text{O}_2^{2-}$ 得 $2\\text{e}^-$，共得 $3\\text{e}^-$，对应 $3\\,\\text{I}^- \\to \\frac{3}{2}\\,\\text{I}_2 \\sim 3\\,\\text{S}_2\\text{O}_3^{2-}$，故正确结果为 $96\\%$（$96.0\\%$）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '气体制备装置与安全防倒吸',
          textbookModule: '必修一',
          coreIdea: '识别具支试管与空心安全瓶 B，防止强水溶性气体 $\\text{NO}_2$ 吸收时倒吸进热反应管。',
          relatedRoute: '/gaokao-tool/model-gas-chain',
          relatedRouteLabel: '打开气体实验链路母题',
        },
        {
          name: '氧化还原反应与介质酸碱性影响',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '利用空白对照（加 $\\text{Na}_2\\text{SO}_4$ 无现象 vs 加稀 $\\text{H}_2\\text{SO}_4$ 溶解）排除 $\\text{SO}_4^{2-}$，证实 $\\text{H}^+$ 增强 $\\text{H}_2\\text{O}_2$ 的氧化性。',
          relatedRoute: '/gaokao-tool/model-valence-matrix',
          relatedRouteLabel: '打开氧化还原母题',
        },
        {
          name: '热重质量比与间接碘量法纯度计算',
          textbookModule: '选择性必修一',
          coreIdea: '由分解质量比确定过氧化物化学式 $\\text{CuO}_2$，再通过完整得失电子守恒建立 $1\\,\\text{CuO}_2 \\sim 3\\,\\text{S}_2\\text{O}_3^{2-}$ 关系式求纯度。',
          relatedRoute: '/gaokao-tool/model-titration-error-purity',
          relatedRouteLabel: '打开滴定与纯度母题',
        },
      ],
      stitchingPoints: [
        '将“铜在酸性 $\\text{H}_2\\text{O}_2$ 中氧化”直接衔接新制溶液加碱所得过氧化物沉淀 $\\text{CuO}_2$，用热分解（$5/6$）与碘量滴定双方法交叉测定组成与纯度。',
        '第（4）问故意同时隐藏了 $\\text{Cu}^{2+}$ 与过氧根 $\\text{O}_2^{2-}$ 两个氧化中心，专门检验学生是否漏算了 $\\text{O}_2^{2-}$ 的氧化能力。',
      ],
      disguises: [
        '实验②只给了反应 $2\\text{Cu}^{2+}+4\\text{I}^-=2\\text{CuI}\\downarrow+\\text{I}_2$，却没有替考生写出酸性下过氧根与 $\\text{I}^-$ 的反应，诱导只盯住铜而漏算 2 mol 电子。',
        '实验①加入 $\\text{Na}_2\\text{SO}_4$ 是为了控制单一变量 $\\text{H}^+$，避免学生把铜溶解归因于 $\\text{SO}_4^{2-}$。',
      ],
    },
    conditionTable: [
      {
        signal: '带侧支管的试管 A 与空试管 B（进气管插入底部但 B 中无液体）',
        triggeredModel: '常见仪器与防倒吸安全瓶',
        hiddenTrap: '把具支试管笼统写成“试管”或“蒸馏烧瓶”',
        firstAction: '规范写“具支试管”；空试管 B 起缓冲防倒吸作用',
      },
      {
        signal: '① $+\\text{Na}_2\\text{SO}_4$ 无现象；② $+\\text{H}_2\\text{SO}_4$ 铜片溶解、溶液变蓝、少量无色气体',
        triggeredModel: '控制变量法与氧化还原介质效应',
        hiddenTrap: '误把无色气体写成 $\\text{H}_2$，或忽略 $\\text{H}^+$ 增强氧化性',
        firstAction: '生成 $\\text{Cu}^{2+}$ 后催化 $\\text{H}_2\\text{O}_2$ 分解出 $\\text{O}_2$；由对照实验得出 $\\text{H}^+$ 增强 $\\text{H}_2\\text{O}_2$ 氧化性',
      },
      {
        signal: '$m\\,\\text{g}$ X 分解为 $n\\,\\text{g}$ 黑色氧化物 Y，$n/m = 5/6$',
        triggeredModel: '铜守恒与摩尔质量比推断',
        hiddenTrap: '忘记黑色氧化物 Y 是 $\\text{CuO}$（$M=80$）而非 $\\text{Cu}_2\\text{O}$（砖红色）',
        firstAction: '由 $M(\\text{X}) = \\frac{6}{5} \\times 80 = 96\\,\\text{g}\\cdot\\text{mol}^{-1}$，减去 $\\text{CuO}$ 的 $80$ 多出 $16$（1 个 O），得 $\\text{CuO}_2$',
      },
      {
        signal: 'X 粗品（$\\text{CuO}_2$）与**过量酸性 KI** 反应后滴定 $\\text{I}_2$',
        triggeredModel: '双氧化中心总电子守恒',
        hiddenTrap: '漏算 $\\text{O}_2^{2-}$ 氧化 $\\text{I}^-$ 或错算 $\\text{O}_2^{2-}$ 得失电子数',
        firstAction: '先写总电子账：$1\\,\\text{Cu}^{2+} \\to 1\\,\\text{e}^-$，$1\\,\\text{O}_2^{2-} \\to 2\\,\\text{e}^-$，总计 $3\\,\\text{e}^- \\sim 3\\,\\text{S}_2\\text{O}_3^{2-}$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '装置识别与酸性 H₂O₂ 溶解铜的原理',
        scorePoint: '实验基础 + 控制变量分析',
        derivation:
          '① 仪器 A 侧壁带支管，名称为**具支试管**；空装置 B 位于反应管与吸收杯之间，作用为**防倒吸**（安全瓶）。\n② 实验②离子方程式：$\\text{Cu} + \\text{H}_2\\text{O}_2 + 2\\text{H}^+ = \\text{Cu}^{2+} + 2\\text{H}_2\\text{O}$。生成的 $\\text{Cu}^{2+}$ 会催化过量 $\\text{H}_2\\text{O}_2$ 分解产生少量无色气体 **$\\text{O}_2$**。\n③ 实验①加 $\\text{Na}_2\\text{SO}_4$ 无明显现象，排除了 $\\text{SO}_4^{2-}$ 的影响；从氧化还原角度看，**$\\text{H}^+$ 增强了 $\\text{H}_2\\text{O}_2$ 的氧化性**。',
        extensionNote:
          '进阶验证视角：$\\text{H}_2\\text{O}_2 + 2\\text{H}^+ + 2\\text{e}^- = 2\\text{H}_2\\text{O}$ 中 $\\text{H}^+$ 为反应物，提高 $c(\\text{H}^+)$ 会显著提高该半反应的电极电势，故酸性条件下 $\\text{H}_2\\text{O}_2$ 氧化性增强（大题主步骤只需定性答“增强 $\\text{H}_2\\text{O}_2$ 的氧化性”即可）。',
      },
      {
        id: 's2',
        title: '由分解质量比 $5/6$ 秒定过氧化铜 $\\text{CuO}_2$',
        scorePoint: '元素守恒与式量推断',
        derivation:
          '黑色铜氧化物 Y 为 $\\text{CuO}$（$M=80\\,\\text{g}\\cdot\\text{mol}^{-1}$）。因惰性氛围分解中铜原子守恒，按 $1\\,\\text{mol}\\,\\text{Cu}$ 计算：\n$$M(\\text{X}) = \\frac{m}{n} \\times M(\\text{CuO}) = \\frac{6}{5} \\times 80\\,\\text{g}\\cdot\\text{mol}^{-1} = 96\\,\\text{g}\\cdot\\text{mol}^{-1}$$\n$96 - 64 = 32$，恰好含 $2$ 个氧原子，故 X 的化学式为 **$\\text{CuO}_2$**（其中 Cu 为 $+2$ 价、O 为 $-1$ 价）。',
      },
      {
        id: 's3',
        title: '用双氧化中心总电子守恒纠偏碘量法纯度计算',
        scorePoint: '滴定终点 + 氧化还原关系式',
        isDecisiveMove: true,
        motivation:
          '这道题最容易翻车的地方就是只抄题目给的 $2\\text{Cu}^{2+} + 4\\text{I}^- = 2\\text{CuI}\\downarrow + \\text{I}_2$，忘了 $\\text{CuO}_2$ 里还有个强氧化性的过氧根 $\\text{O}_2^{2-}$！只要老老实实记一笔总电子账：1 个 $\\text{Cu}^{2+}$ 变 $+1$ 价得 1 个电子，2 个 $-1$ 价 O 变 $-2$ 价得 2 个电子，总计 3 个电子，绝对不会错算成 2 或 4。',
        derivation:
          '① 滴定终点现象：**滴入最后半滴 $\\text{Na}_2\\text{S}_2\\text{O}_3$ 标准溶液时，溶液蓝色刚好消失，且半分钟内不恢复原色**。\n② 酸性条件下 $\\text{CuO}_2$ 与过量 $\\text{KI}$ 反应的总方程式：\n$$2\\text{CuO}_2 + 8\\text{I}^- + 8\\text{H}^+ = 2\\text{CuI}\\downarrow + 3\\text{I}_2 + 4\\text{H}_2\\text{O}$$\n结合 $\\text{I}_2 + 2\\text{S}_2\\text{O}_3^{2-} = 2\\text{I}^- + \\text{S}_4\\text{O}_6^{2-}$，得精确计量关系：\n$$\\text{CuO}_2 \\sim \\frac{3}{2}\\text{I}_2 \\sim 3\\text{S}_2\\text{O}_3^{2-}$$\n③ 计算：\n$$n(\\text{CuO}_2) = \\frac{1}{3} \\times 0.1000\\,\\text{mol}\\cdot\\text{L}^{-1} \\times 0.01500\\,\\text{L} = 5.000 \\times 10^{-4}\\,\\text{mol}$$\n$$w(\\text{CuO}_2) = \\frac{5.000 \\times 10^{-4}\\,\\text{mol} \\times 96\\,\\text{g}\\cdot\\text{mol}^{-1}}{0.0500\\,\\text{g}} \\times 100\\% = 96\\%\\text{（或 }96.0\\%\\text{）}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '对比实验①和②：两支试管都有 $\\text{H}_2\\text{O}_2$、Cu 和 $\\text{SO}_4^{2-}$，唯一不同的离子是谁？它让原来不动声色的 $\\text{H}_2\\text{O}_2$ 发生了什么变化？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '黑色氧化物 Y 是 $\\text{CuO}$（式量 80）。如果 $n/m = 5/6$，那 X 对应 1 mol 铜的式量是多少？多出来的质量相当于几个氧原子？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '列滴定关系式前先盘点 $1\\,\\text{mol}\\,\\text{CuO}_2$ 的全部得电子能力：$\\text{Cu}^{2+} \\to \\text{Cu}^+$ 得 1 mol 电子，那么 1 mol $\\text{O}_2^{2-}$ 降到 $-2$ 价又得几摩尔电子？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '总计 $3\\,\\text{mol}$ 电子对应几摩尔 $\\text{S}_2\\text{O}_3^{2-}$（提示：$2\\text{S}_2\\text{O}_3^{2-} \\to \\text{S}_4\\text{O}_6^{2-}$ 失 $2\\text{e}^-$）？再算算纯度是否合理（低于 100%）？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：碘量法测 BaO₂ 样品纯度',
      statement:
        '称取含 $\\text{BaO}_2$ 的粗品溶于稀酸后加入过量 $\\text{KI}$，生成 $\\text{I}_2$ 后用淀粉作指示剂，以 $\\text{Na}_2\\text{S}_2\\text{O}_3$ 标准液滴定至终点。',
      oralRequirement:
        '只需口述：（1）$\\text{BaO}_2$ 与 $\\text{CuO}_2$ 相比，金属离子 $\\text{Ba}^{2+}$ 是否氧化 $\\text{I}^-$？（2）$\\text{BaO}_2$ 与 $\\text{S}_2\\text{O}_3^{2-}$ 的物质的量关系式是什么？',
      referenceApproach:
        '$\\text{Ba}^{2+}$ 无氧化性，不与 $\\text{I}^-$ 反应；只有过氧根 $\\text{O}_2^{2-}$ 参与得 $2\\text{e}^-$，故关系式为 $\\text{BaO}_2 \\sim \\text{I}_2 \\sim 2\\text{S}_2\\text{O}_3^{2-}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道实验题里藏着两个大陷阱！先看简单的：图 1 的 A 叫什么？图 2 里加 $\\text{Na}_2\\text{SO}_4$ 没反应、加稀 $\\text{H}_2\\text{SO}_4$ 铜就溶了，从氧化还原角度看 $\\text{H}^+$ 起了什么作用？',
    checkpoints: [
      {
        id: 'c1',
        title: '装置作用与 H⁺ 的氧化还原作用',
        prompt: '请写出仪器 A 名称、装置 B 作用，以及实验②产生的气体和 $\\text{H}^+$ 从氧化还原角度起到的作用。',
        expectedKeywords: ['具支试管', '防倒吸', 'O2', '增强', '氧化性'],
        successFeedback: '判断精准！排除了 $\\text{SO}_4^{2-}$ 后一眼看透 $\\text{H}^+$ 增强了 $\\text{H}_2\\text{O}_2$ 的氧化性。',
        diagnostics: {
          missed_condition: '回看实验①加 $\\text{Na}_2\\text{SO}_4$ 无现象，说明真正让反应发生的是 $\\text{H}^+$。',
          wrong_model: '铜无法置换酸里的 $\\text{H}_2$，生成的少量气体是 $\\text{Cu}^{2+}$ 催化 $\\text{H}_2\\text{O}_2$ 分解出的 $\\text{O}_2$。',
          tool_conversion_stuck: '从“增强或减弱某种物质的氧化性/还原性”这个角度来表述 $\\text{H}^+$ 的作用。',
          calculation_slip: 'A 侧壁带有支管，规范名称叫“具支试管”，别漏了“具支”二字。',
        },
      },
      {
        id: 'c2',
        title: '由分解质量比确定 X 的化学式',
        prompt: 'mg 氧化物 X 分解为 ng 黑色氧化物 Y（$n/m=5/6$）。黑色氧化物 Y 是什么？由此推出 X 的化学式？',
        expectedKeywords: ['CuO', 'CuO2'],
        successFeedback: '算得飞快！由式量 80 放大 $6/5$ 倍得 96，立刻锁死 $\\text{CuO}_2$。',
        diagnostics: {
          missed_condition: '注意颜色关键词：“黑色”氧化物 Y 是 $\\text{CuO}$，不是砖红色的 $\\text{Cu}_2\\text{O}$。',
          wrong_model: '热分解过程中铜原子个数守恒，所以式量比等于质量比。',
          tool_conversion_stuck: '用 $80 \\times 6 \\div 5$ 算出 X 的相对分子质量，再减去 Cu 的 64。',
          calculation_slip: '核对减法：$96 - 64 = 32$，等于几个氧原子？',
        },
      },
      {
        id: 'c3',
        title: '碘量法双氧化中心电子守恒与纯度',
        prompt: '粗品 0.0500 g 滴定消耗 $0.1000\\,\\text{mol/L}$ $\\text{Na}_2\\text{S}_2\\text{O}_3$ $15.00\\,\\text{mL}$。$\\text{CuO}_2$ 与 $\\text{S}_2\\text{O}_3^{2-}$ 的物质的量比是多少？纯度是多少？',
        expectedKeywords: ['1:3', '3', '96'],
        successFeedback: '全部通关！你成功避开了把比值错写成 1:4 的大坑，电子守恒太稳了！',
        diagnostics: {
          missed_condition: '别只盯着 $\\text{Cu}^{2+}$，别忘了 $\\text{CuO}_2$ 里面还有 $-1$ 价的过氧根 $\\text{O}_2^{2-}$！',
          wrong_model: '每摩尔 $\\text{S}_2\\text{O}_3^{2-}$ 转化为 $\\text{S}_4\\text{O}_6^{2-}$ 失去 1 mol 电子，所以关系式直接看总得电子数。',
          tool_conversion_stuck: '$1\\,\\text{mol}\\,\\text{Cu}^{2+}$ 得 $1\\text{e}^-$，$1\\,\\text{mol}\\,\\text{O}_2^{2-}$ 得 $2\\text{e}^-$，总计 $3\\text{e}^-$。',
          calculation_slip: '算一算：$(0.1 \\times 0.015 \\div 3) \\times 96 \\div 0.05 \\times 100\\%$ 等于多少？',
        },
      },
    ],
    closingSummary: [
      '对比实验控制单一变量后，能直接定性 $\\text{H}^+$ 在酸性 $\\text{H}_2\\text{O}_2$ 体系中的核心作用是增强氧化性。',
      '铜的黑色氧化物是 $\\text{CuO}$（式量 80），用质量比 $m/n$ 反推式量是定过氧化物组成的捷径。',
      '做过氧化物碘量滴定永远先记“总电子账”：$\\text{CuO}_2$ 含 $\\text{Cu}^{2+}(1\\text{e}^-)$ 与 $\\text{O}_2^{2-}(2\\text{e}^-)$，合为 $1\\,\\text{CuO}_2 \\sim 3\\,\\text{S}_2\\text{O}_3^{2-}$。',
    ],
    variantQuestion:
      '如果第（4）问滴定终点前未等溶液蓝色彻底消失就误以为到达终点（读数偏小），算出的 $\\text{CuO}_2$ 相对含量会偏高还是偏低？先口述判断。',
  },
}
