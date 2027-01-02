/**
 * @file src/data/gaokaoFinale/hubei/2023-hubei-chem-16.ts
 * @description 2023 年湖北卷化学第 16 题（化工工艺流程 · SiCl₄ 氯化回收废锂电池正极 LiCoO₂）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2023HubeiChem16: FinaleProblem = {
  id: '2023-hubei-chem-16',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2023,
  paper: '湖北卷',
  questionNumber: 16,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '四氯化硅氯化回收废旧锂电池：水解机理、沉钴 Ksp 计算与 Co₃O₄ 煅烧',
  topic: 'industrial-flow',
  topicLabel: '化工工艺流程',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一/二）',
  sourceDoc: '高考真题/湖北自主命题·化学/2023年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 15–17 页',
  stem: [
    '$\\text{SiCl}_4$ 是生产多晶硅的副产物。利用 $\\text{SiCl}_4$ 对废弃的锂电池正极材料 $\\text{LiCoO}_2$ 进行氯化处理以回收 $\\text{Li}$、$\\text{Co}$ 等金属，工艺路线如下：',
    '回答下列问题：',
    '（1）$\\text{Co}$ 位于元素周期表第 _______ 周期，第 _______ 族。',
    '（2）烧渣是 $\\text{LiCl}$、$\\text{CoCl}_2$ 和 $\\text{SiO}_2$ 的混合物，“$500\\,^\\circ\\text{C}$ 焙烧”后剩余的 $\\text{SiCl}_4$ 应先除去，否则水浸时会产生大量烟雾，用化学方程式表示其原因 _______。',
    '（3）鉴别洗净的“滤饼 3”和固体 $\\text{Na}_2\\text{CO}_3$ 常用方法的名称是 _______。',
    '（4）已知 $K_{\\text{sp}}[\\text{Co(OH)}_2] = 5.9 \\times 10^{-15}$，若“沉钴过滤”的 $\\text{pH}$ 控制为 $10.0$，则溶液中 $\\text{Co}^{2+}$ 浓度为 _______ $\\text{mol}\\cdot\\text{L}^{-1}$。“$850\\,^\\circ\\text{C}$ 煅烧”时的化学方程式为 _______。',
    '（5）导致 $\\text{SiCl}_4$ 比 $\\text{CCl}_4$ 易水解的因素有 _______（填标号）。',
    'a. $\\text{Si}-\\text{Cl}$ 键极性更大　　b. $\\text{Si}$ 的原子半径更大　　c. $\\text{Si}-\\text{Cl}$ 键键能更大　　d. $\\text{Si}$ 有更多的价层轨道',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2023/q16-flow.png',
      alt: '2023 湖北卷第 16 题 SiCl₄ 氯化回收废旧 LiCoO₂ 工艺流程图',
      caption: '图 1：利用 SiCl₄ 氯化回收废旧 LiCoO₂ 工艺路线图',
    },
  ],
  officialAnswer: [
    '（1）4（或四）；Ⅷ',
    '（2）$\\text{SiCl}_4 + 3\\text{H}_2\\text{O} = \\text{H}_2\\text{SiO}_3\\downarrow + 4\\text{HCl}\\uparrow$',
    '（3）焰色试验（原卷解析写作旧称“焰色反应”）',
    '（4）$5.9 \\times 10^{-7}$；$6\\text{Co(OH)}_2 + \\text{O}_2 \\xlongequal{850\\,^\\circ\\text{C}} 2\\text{Co}_3\\text{O}_4 + 6\\text{H}_2\\text{O}$',
    '（5）abd',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2023 湖北卷解析卷与空白卷核验全部小问答案：（2）原卷未标沉淀/气体符号，已按规范补全为 $\\text{H}_2\\text{SiO}_3\\downarrow$ 与 $\\text{HCl}\\uparrow$（若考虑原硅酸则写 $\\text{H}_4\\text{SiO}_4\\downarrow$）；（3）现行 2019 人教版规范术语为“焰色试验”（旧称焰色反应）；（4）pH=10.0 时 $c(\\text{OH}^-) = 10^{-4}\\,\\text{mol}\\cdot\\text{L}^{-1}$，$c(\\text{Co}^{2+}) = 5.9\\times 10^{-15}/(10^{-4})^2 = 5.9\\times 10^{-7}\\,\\text{mol}\\cdot\\text{L}^{-1}$；煅烧产物 $\\text{H}_2\\text{O}$ 严禁标注 $\\uparrow$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '化工工艺流程与固液分离路径',
          textbookModule: '必修一',
          coreIdea: '按“焙烧氯化 → 水浸除不溶 SiO₂ → 加碱沉钴 → 空气煅烧 → 碳酸钠沉锂”追踪 Li、Co、Si 三元素流向。',
          relatedRoute: '/gaokao-tool/model-industrial-flow',
          relatedRouteLabel: '打开化工流程母题',
        },
        {
          name: '周期表位置与元素结构性质对比',
          textbookModule: '选择性必修二',
          coreIdea: '根据 27 号 Co 的价层电子排布确定第四周期第Ⅷ族；从键极性、原子半径与价层空轨道解释 SiCl₄ 易水解。',
          relatedRoute: '/gaokao-tool/model-element-periodic-property',
          relatedRouteLabel: '打开周期律母题',
        },
        {
          name: '沉淀溶解平衡与 $K_{\\text{sp}}$ 定量计算',
          textbookModule: '选择性必修一',
          coreIdea: '在指定 pH 下求算 $c(\\text{OH}^-)$ 并代入 $K_{\\text{sp}}[\\text{Co(OH)}_2]$ 反解残留 $c(\\text{Co}^{2+})$。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开沉淀溶解平衡母题',
        },
      ],
      stitchingPoints: [
        '将“多晶硅副产物 $\\text{SiCl}_4$”作为氯化剂引入回收废旧电池，实现以废治废，同时借“大量烟雾”切入 $\\text{SiCl}_4$ 水解及其与 $\\text{CCl}_4$ 的结构差异。',
        '流程尾端“滤饼 3”为 $\\text{Li}_2\\text{CO}_3$，通过与沉淀剂 $\\text{Na}_2\\text{CO}_3$ 的鉴别自然过渡到必修一经典的焰色试验。',
      ],
      disguises: [
        '第（4）问煅烧产物是混合价态氧化物 $\\text{Co}_3\\text{O}_4$（平均价态 $+8/3$），需注意到流程明确画入了“空气”输入箭头，表明存在 $\\text{O}_2$ 参与的氧化反应。',
        '第（5）问混入看似正确的“c. Si-Cl 键键能更大”，利用“键能大反而难断键”做反向逻辑陷阱。',
      ],
    },
    conditionTable: [
      {
        signal: 'Co 为 27 号元素，问周期和族',
        triggeredModel: '元素周期表第Ⅷ族定位（8、9、10 纵行）',
        hiddenTrap: '误把第 9 纵行写成“第Ⅸ族”或“ⅦB族”',
        firstAction: '写出价层排布 $3\\text{d}^7 4\\text{s}^2$，记住铁系 8/9/10 三列合称第Ⅷ族',
      },
      {
        signal: '剩余 $\\text{SiCl}_4$ 水浸时产生大量烟雾',
        triggeredModel: '非金属卤化物彻底水解',
        hiddenTrap: '漏写硅酸沉淀或 $\\text{HCl}$ 气体符号，或把烟雾全归因于 $\\text{HCl}$',
        firstAction: '写出 $\\text{SiCl}_4 + 3\\text{H}_2\\text{O} = \\text{H}_2\\text{SiO}_3\\downarrow + 4\\text{HCl}\\uparrow$（HCl 在湿空气中形成白雾，硅酸为白色固体沉淀）',
      },
      {
        signal: '鉴别“滤饼 3”($\\text{Li}_2\\text{CO}_3$) 和固体 $\\text{Na}_2\\text{CO}_3$',
        triggeredModel: '碱金属阳离子焰色试验',
        hiddenTrap: '使用阴离子检验试剂（二者均为碳酸盐，加酸现象相同）',
        firstAction: '盯住阳离子差异 $\\text{Li}^+$ vs $\\text{Na}^+$，锁定“焰色试验”（紫红 vs 黄色）',
      },
      {
        signal: '滤饼 2 + 空气 $\\xrightarrow{850\\,^\\circ\\text{C}} \\text{Co}_3\\text{O}_4$',
        triggeredModel: '空气煅烧氧化还原配平',
        hiddenTrap: '漏写 $\\text{O}_2$ 作反应物，或误把高温下生成的水标上 $\\uparrow$',
        firstAction: '先定 $\\text{Co}$ 由 $+2$ 升至 $+8/3$，再按得失电子守恒配平 $6\\text{Co(OH)}_2 + \\text{O}_2 = 2\\text{Co}_3\\text{O}_4 + 6\\text{H}_2\\text{O}$',
      },
      {
        signal: '对比 $\\text{SiCl}_4$ 比 $\\text{CCl}_4$ 易水解的因素',
        triggeredModel: '分子结构与水解动力学因素',
        hiddenTrap: '误选“c. Si–Cl 键键能更大”',
        firstAction: '记住“键能越大越稳越难断键”，直接排除 c，锁定 abd',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '追踪元素去向并定位 Co 与滤饼成分',
        scorePoint: '元素周期表 + 工艺流程分析',
        derivation:
          'Co 为 27 号元素，电子排布 $[\\text{Ar}]3\\text{d}^7 4\\text{s}^2$，位于**第四周期、第Ⅷ族**。\n流程主线：烧渣（$\\text{LiCl}$、$\\text{CoCl}_2$、$\\text{SiO}_2$）水浸过滤后，滤饼 1 为 $\\text{SiO}_2$；滤液 1 加 $\\text{NaOH}$ 沉钴得滤饼 2（$\\text{Co(OH)}_2$）；滤液 2 加 $\\text{Na}_2\\text{CO}_3$ 沉锂得滤饼 3（$\\text{Li}_2\\text{CO}_3$）。',
      },
      {
        id: 's2',
        title: '$\\text{SiCl}_4$ 水解方程式与阳离子鉴别',
        scorePoint: '水解反应 + 焰色试验',
        derivation:
          '$\\text{SiCl}_4$ 遇水发生剧烈水解，生成硅酸沉淀和 $\\text{HCl}$ 气体：\n$$\\text{SiCl}_4 + 3\\text{H}_2\\text{O} = \\text{H}_2\\text{SiO}_3\\downarrow + 4\\text{HCl}\\uparrow$$\n滤饼 3（$\\text{Li}_2\\text{CO}_3$）与 $\\text{Na}_2\\text{CO}_3$ 阴离子相同，须通过阳离子特征鉴别，常用方法名称为**焰色试验**（$\\text{Li}^+$ 为紫红色，$\\text{Na}^+$ 为黄色）。',
      },
      {
        id: 's3',
        title: '沉钴 $K_{\\text{sp}}$ 计算与 $850\\,^\\circ\\text{C}$ 空气煅烧配平',
        scorePoint: '溶度积计算 + 氧化还原配平',
        isDecisiveMove: true,
        motivation:
          '很多同学写“850℃煅烧”时习惯直接写成 $\\text{Co(OH)}_2$ 热分解，但流程图左下角专门画了一支“空气”箭头进入煅烧炉，且产物 $\\text{Co}_3\\text{O}_4$ 中钴的平均价态升高了，说明必须让 $\\text{O}_2$ 参与反应进行配平。',
        derivation:
          '① $\\text{pH}=10.0$ 时，$c(\\text{OH}^-) = 1.0 \\times 10^{-4}\\,\\text{mol}\\cdot\\text{L}^{-1}$，故：\n$$c(\\text{Co}^{2+}) = \\frac{K_{\\text{sp}}[\\text{Co(OH)}_2]}{c^2(\\text{OH}^-)} = \\frac{5.9 \\times 10^{-15}}{(1.0 \\times 10^{-4})^2} = 5.9 \\times 10^{-7}\\,\\text{mol}\\cdot\\text{L}^{-1}$$\n② $\\text{Co}_3\\text{O}_4$ 可视作 $\\text{CoO}\\cdot\\text{Co}_2\\text{O}_3$，每生成 $1\\,\\text{mol}\\,\\text{Co}_3\\text{O}_4$ 有 $2\\,\\text{mol}\\,\\text{Co}$ 由 $+2$ 价升至 $+3$ 价，失 $2\\,\\text{mol}\\,\\text{e}^-$；$1\\,\\text{mol}\\,\\text{O}_2$ 得 $4\\,\\text{mol}\\,\\text{e}^-$，故 $\\text{Co}_3\\text{O}_4$ 与 $\\text{O}_2$ 计量比为 $2:1$：\n$$6\\text{Co(OH)}_2 + \\text{O}_2 \\xlongequal{850\\,^\\circ\\text{C}} 2\\text{Co}_3\\text{O}_4 + 6\\text{H}_2\\text{O}$$',
      },
      {
        id: 's4',
        title: '从结构三要素解释 $\\text{SiCl}_4$ 易水解',
        scorePoint: '构性关系判断',
        isDecisiveMove: true,
        motivation:
          '面对四个看似都像“理由”的选项，先抓住“水解意味着 $\\text{Si}-\\text{Cl}$ 键要断裂且水分子要进攻中心原子”这一本质：键极性越大越易断（a 对）、半径越大空间位阻越小且极性大（b 对）、有 $3\\text{d}$ 价层空轨道便于接受水分子孤电子对（d 对），而键能越大反而越稳定难断键（c 错）。',
        derivation:
          '导致 $\\text{SiCl}_4$ 比 $\\text{CCl}_4$ 易水解的因素为 **abd**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先沿着流程箭头给每块滤饼贴上身份证：烧渣含 $\\text{LiCl}$、$\\text{CoCl}_2$、$\\text{SiO}_2$，水浸过滤掉的滤饼 1 是谁？沉钴、沉锂后的滤饼 2 和滤饼 3 又分别是谁？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '计算第（4）问残留 $\\text{Co}^{2+}$ 前，先把 $\\text{pH}=10.0$ 换成 $c(\\text{OH}^-)$，别忘了 $K_{\\text{sp}}[\\text{Co(OH)}_2]$ 里是 $c(\\text{OH}^-)$ 的**平方**。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '写 $850\\,^\\circ\\text{C}$ 煅烧方程式时，把 $\\text{Co}_3\\text{O}_4$ 拆成 $\\text{CoO}\\cdot\\text{Co}_2\\text{O}_3$ 数一数电子转移——为什么炉子左侧一定要通“空气”？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '第（5）问选完后反问一句：化学键的“键能越大”，是更容易断裂还是更不容易断裂？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：氯化回收废旧三元正极中的 Ni²⁺',
      statement:
        '某流程将废旧含镍废渣转为 $\\text{NiCl}_2$ 溶液，调 $\\text{pH}=9.0$ 沉镍得 $\\text{Ni(OH)}_2$（已知 $K_{\\text{sp}}[\\text{Ni(OH)}_2]=2.0\\times 10^{-15}$），再在空气中高温煅烧得 $\\text{NiO}$。',
      oralRequirement:
        '只需口述：（1）$\\text{pH}=9.0$ 时残留 $c(\\text{Ni}^{2+})$ 的计算式；（2）煅烧生成 $\\text{NiO}$ 是否需要 $\\text{O}_2$ 参与氧化。',
      referenceApproach:
        '$c(\\text{OH}^-)=10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$，$c(\\text{Ni}^{2+})=2.0\\times 10^{-15}/(10^{-5})^2=2.0\\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$；$\\text{Ni(OH)}_2$ 与 $\\text{NiO}$ 中镍均为 $+2$ 价，仅发生脱水分解，无需 $\\text{O}_2$ 参与。',
    },
  },
  coachScript: {
    openingMessage:
      '这道流程题用 $\\text{SiCl}_4$ 以废治废回收锂和钴。先热热身：27 号元素 Co 在周期表第几周期、第几族？如果剩了 $\\text{SiCl}_4$ 没除干净，水浸时会发生什么反应？',
    checkpoints: [
      {
        id: 'c1',
        title: '定位 Co 与写出 SiCl₄ 水解方程式',
        prompt: '请写出 Co 的周期和族，并写出 $\\text{SiCl}_4$ 遇水产生大量烟雾的化学方程式。',
        expectedKeywords: ['4', 'Ⅷ', 'SiCl4', 'H2SiO3', '4HCl'],
        successFeedback: '稳准狠！第Ⅷ族定位和水解方程式全对。',
        diagnostics: {
          missed_condition: 'Co 是 27 号元素，属于第 8、9、10 纵行，不能写作“第Ⅸ族”。',
          wrong_model: '$\\text{SiCl}_4$ 水解生成的是硅酸（或原硅酸）与 $\\text{HCl}$，不是 $\\text{SiO}_2$。',
          tool_conversion_stuck: '按元素守恒：1 个 Si 给 1 个 $\\text{H}_2\\text{SiO}_3$，4 个 Cl 给 4 个 $\\text{HCl}$，再数需要几个 $\\text{H}_2\\text{O}$。',
          calculation_slip: '核对氧原子：右边硅酸有 3 个 O，所以左边系数是 $3\\,\\text{H}_2\\text{O}$。',
        },
      },
      {
        id: 'c2',
        title: 'Ksp 计算与 Co₃O₄ 煅烧配平',
        prompt: '$\\text{pH}=10.0$ 时，$c(\\text{Co}^{2+})$ 是多少（$K_{\\text{sp}}=5.9\\times 10^{-15}$）？$\\text{Co(OH)}_2$ 通空气煅烧成 $\\text{Co}_3\\text{O}_4$ 的方程式怎么配？',
        expectedKeywords: ['5.9', '10-7', '6Co(OH)2', 'O2', '2Co3O4'],
        successFeedback: '漂亮！数值量级和混合价态氧化配平都一次拿下。',
        diagnostics: {
          missed_condition: '留意流程图左下角的“空气”箭头，生成 $\\text{Co}_3\\text{O}_4$ 必须有 $\\text{O}_2$ 参加。',
          wrong_model: '$\\text{pH}=10.0$ 给出的是 $c(\\text{H}^+)=10^{-10}$，须先换算为 $c(\\text{OH}^-)=10^{-4}$。',
          tool_conversion_stuck: '把 $\\text{Co}_3\\text{O}_4$ 看成 $\\text{CoO}\\cdot\\text{Co}_2\\text{O}_3$：每生成 1 mol 失 2 mol 电子，配 0.5 mol $\\text{O}_2$ 再扩大 2 倍。',
          calculation_slip: '检查指数运算：$-15 - 2\\times(-4) = -7$。',
        },
      },
      {
        id: 'c3',
        title: '判断 SiCl₄ 比 CCl₄ 易水解的因素',
        prompt: 'abcd 四个选项（a 键极性大、b 原子半径大、c 键能大、d 价层轨道多）中，哪些导致 $\\text{SiCl}_4$ 比 $\\text{CCl}_4$ 易水解？',
        expectedKeywords: ['abd'],
        successFeedback: '全部通关！结构—性质因果链梳理得非常清晰。',
        diagnostics: {
          missed_condition: '注意题目问的是“易水解”，不是“更稳定”。',
          wrong_model: '键能越大说明化学键越牢固越难断，所以 c 是反效果。',
          tool_conversion_stuck: '从“水分子能否靠近进攻（b、d）”和“键是否容易极化断裂（a）”两个维度选即可。',
          calculation_slip: '排除 c 之后，把剩下的三个字母连起来检查一遍。',
        },
      },
    ],
    closingSummary: [
      '工艺流程中看见“空气”箭头进入煅烧炉，立刻检查目标氧化物里金属元素价态是否升高。',
      '两种阳离子不同而阴离子相同的白色固体（如 $\\text{Li}_2\\text{CO}_3$ 与 $\\text{Na}_2\\text{CO}_3$），优先想到焰色试验。',
      '对比水解难易牢记三要素：键极性大、中心原子半径大、存在价层空轨道；切忌误选“键能大”。',
    ],
    variantQuestion:
      '如果将流程中的“沉钴过滤”pH 从 $10.0$ 提高到 $11.0$，溶液中残留的 $c(\\text{Co}^{2+})$ 会缩小到原来的多少分之一？先口述判断。',
  },
}
