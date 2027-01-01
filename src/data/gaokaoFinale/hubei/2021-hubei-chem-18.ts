/**
 * @file src/data/gaokaoFinale/hubei/2021-hubei-chem-18.ts
 * @description 2021 年湖北卷化学第 18 题（综合实验 · 超酸 HSbF₆ 的制备与性质：无水装置、冷凝管选择、减压蒸馏与超强酸质子化）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2021HubeiChem18: FinaleProblem = {
  id: '2021-hubei-chem-18',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2021,
  paper: '湖北卷',
  questionNumber: 18,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '超酸 HSbF₆ 的制备与性质：无水装置、减压蒸馏与超强酸质子化',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与定量',
  difficulty: 5,
  textbookVersion: '2019 人教版（必修一/必修二/选择性必修一/二/三）',
  sourceDoc: '高考真题/湖北自主命题·化学/2021年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 7–8 页 / 解析第 15–17 页',
  stem: [
    '超酸是一类比纯硫酸更强的酸，在石油重整中用作高效催化剂。某实验小组对超酸 $\\text{HSbF}_6$ 的制备及性质进行了探究。由三氯化锑($\\text{SbCl}_3$)制备 $\\text{HSbF}_6$ 的反应如下：',
    '$$\\text{SbCl}_3 + \\text{Cl}_2 \\xlongequal{80\\,^\\circ\\text{C}} \\text{SbCl}_5,\\qquad \\text{SbCl}_5 + 6\\text{HF} = \\text{HSbF}_6 + 5\\text{HCl}$$',
    '制备 $\\text{SbCl}_5$ 的初始实验装置如图 1（毛细管连通大气，减压时可吸入极少量空气，防止液体暴沸；夹持、加热及搅拌装置略）：',
    '相关性质如表：',
    '回答下列问题：',
    '（1）实验装置中两个冷凝管 _______（填“能”或“不能”）交换使用。',
    '（2）试剂 X 的作用为 _______、_______。',
    '（3）反应完成后，关闭活塞 a、打开活塞 b，减压转移 _______（填仪器名称）中生成的 $\\text{SbCl}_5$ 至双口烧瓶中。用真空泵抽气减压蒸馏前，必须关闭的活塞是 _______（填“a”或“b”）；用减压蒸馏而不用常压蒸馏的主要原因是 _______。',
    '（4）实验小组在由 $\\text{SbCl}_5$ 制备 $\\text{HSbF}_6$ 时，没有选择玻璃仪器，其原因为 _______。（写化学反应方程式）',
    '（5）为更好地理解超酸的强酸性，实验小组查阅相关资料了解到：弱酸在强酸性溶剂中表现出碱的性质，如冰醋酸与纯硫酸之间的化学反应方程式为 $\\text{CH}_3\\text{COOH} + \\text{H}_2\\text{SO}_4 = [\\text{CH}_3\\text{C(OH)}_2]^+[\\text{HSO}_4]^-$。以此类推，$\\text{H}_2\\text{SO}_4$ 与 $\\text{HSbF}_6$ 之间的化学反应方程式为 _______。',
    '（6）实验小组在探究实验中发现蜡烛可以溶解于 $\\text{HSbF}_6$ 中，同时放出氢气。已知烷烃分子中碳氢键的活性大小顺序为：甲基($\\text{—CH}_3$)$<$亚甲基($\\text{—CH}_2\\text{—}$)$<$次甲基($\\text{—CH—}$)。写出 2-甲基丙烷与 $\\text{HSbF}_6$ 反应的离子方程式 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2021/q18-apparatus.svg',
      alt: '2021 湖北卷第 18 题制备 SbCl₅ 的实验装置图',
      caption: '图 1：干燥 Cl₂ 经无水 CaCl₂ 的 U 形管、活塞 a 进入三口烧瓶中的 SbCl₃，经球形冷凝管回流、顶端试剂 X 吸收尾气；反应完毕后关闭 a、打开 b，将 SbCl₅ 减压转移至带毛细管与温度计的双口烧瓶，再经直形冷凝管减压蒸馏',
    },
    {
      src: 'gaokao-papers/hubei/2021/q18-property-table.svg',
      alt: 'SbCl₃ 与 SbCl₅ 的熔点、沸点及性质表',
      caption: '表：SbCl₃ 与 SbCl₅ 的物理性质（SbCl₃ 73.4℃ 熔、220.3℃ 沸；SbCl₅ 3.5℃ 熔、140℃ 分解、79℃/2.9 kPa），两者均极易水解',
    },
  ],
  officialAnswer: [
    '（1）不能',
    '（2）吸收氯气，防止污染空气；防止空气中的水蒸气进入三口烧瓶使 $\\text{SbCl}_3$、$\\text{SbCl}_5$ 水解',
    '（3）三口烧瓶；b；防止 $\\text{SbCl}_5$ 分解',
    '（4）$\\text{SiO}_2 + 4\\text{HF} = \\text{SiF}_4\\uparrow + 2\\text{H}_2\\text{O}$',
    '（5）$\\text{H}_2\\text{SO}_4 + \\text{HSbF}_6 = [\\text{H}_3\\text{SO}_4]^+[\\text{SbF}_6]^-$',
    '（6）$\\text{CH}_3\\text{CH(CH}_3\\text{)CH}_3 + \\text{HSbF}_6 = (\\text{CH}_3)_3\\text{C}^+ + \\text{SbF}_6^- + \\text{H}_2\\uparrow$',
  ].join('\n'),
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '已对照 2021 湖北卷解析卷核对：（1）球形冷凝管内芯为球泡状、易积留蒸馏液，只适合竖直回流；直形冷凝管用于倾斜蒸馏，两者不能互换；（2）试剂 X 位于球形冷凝管顶端干燥管中，既吸收逸出的 $\\text{Cl}_2$ 防止污染空气，又隔绝空气中的水蒸气，防止 $\\text{SbCl}_3$、$\\text{SbCl}_5$ 水解；（3）反应在“三口烧瓶”中进行，关闭 a、打开 b 可减压将 SbCl₅ 转移至双口烧瓶；减压蒸馏前关闭 b 以保证蒸馏系统密闭，便于抽真空；SbCl₅ 在 140℃ 分解，减压可降低沸点、避免高温分解；（4）HF 与玻璃中的 $\\text{SiO}_2$ 反应：$\\text{SiO}_2 + 4\\text{HF} = \\text{SiF}_4\\uparrow + 2\\text{H}_2\\text{O}$；（5）$\\text{H}_2\\text{SO}_4$ 在超强酸 $\\text{HSbF}_6$ 中作碱，接受质子生成 $[\\text{H}_3\\text{SO}_4]^+$ 与 $[\\text{SbF}_6]^-$；（6）原解析卷将产物阴离子印刷为“SbF”（漏排下标 6 与电荷），按质量守恒与电荷守恒应为 $\\text{SbF}_6^-$：$\\text{CH}_3\\text{CH(CH}_3\\text{)CH}_3 + \\text{HSbF}_6 = (\\text{CH}_3)_3\\text{C}^+ + \\text{SbF}_6^- + \\text{H}_2\\uparrow$，已按 $\\text{SbF}_6^-$ 校正。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '无水·尾气处理装置：干燥管、U 形管与密闭体系',
          textbookModule: '必修一 / 选择性必修三',
          coreIdea: '$\\text{SbCl}_3$、$\\text{SbCl}_5$ 极易水解，反应全程需无水；干燥管中的试剂 X 既吸收多余 $\\text{Cl}_2$ 防污染，又防止空气中的水蒸气进入反应体系；尾端无水 $\\text{CaCl}_2$ 同理。',
          relatedRoute: '/gaokao-tool/model-gas-chain',
          relatedRouteLabel: '打开气体制备与净化母题',
        },
        {
          name: '冷凝管的选择与减压蒸馏',
          textbookModule: '选择性必修三',
          coreIdea: '球形冷凝管内芯为球泡状、易积留液体，用于竖直回流；直形冷凝管用于倾斜蒸馏。减压蒸馏可降低液体沸点，防止高温下分解。',
          relatedRoute: '/gaokao-tool/model-gas-chain',
          relatedRouteLabel: '打开蒸馏与分离母题',
        },
        {
          name: '超强酸中的质子转移与离子方程式书写',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '在比纯硫酸更强的超酸 $\\text{HSbF}_6$ 中，$\\text{H}_2\\text{SO}_4$ 作碱接受 $\\text{H}^+$ 生成 $[\\text{H}_3\\text{SO}_4]^+$；烷烃的次甲基 C—H 活性最强，被 $\\text{H}^+$ 夺去 $\\text{H}^-$ 生成碳正离子并放出 $\\text{H}_2$。',
          relatedRoute: '/gaokao-tool/model-valence-matrix',
          relatedRouteLabel: '打开离子方程式母题',
        },
      ],
      stitchingPoints:
        [
          '装置链按“左进右出”读：干燥 $\\text{Cl}_2$ → 无水 $\\text{CaCl}_2$ U 形管 → 活塞 a → 三口烧瓶（$\\text{SbCl}_3$ 与 $\\text{Cl}_2$ 在 80℃ 反应，球形冷凝管竖直回流，顶端试剂 X 吸 $\\text{Cl}_2$ 兼防潮）→ 活塞 b → 双口烧瓶（毛细管防暴沸、温度计控温）→ 直形冷凝管 → 接收瓶 → 无水 $\\text{CaCl}_2$ → 尾气处理与真空泵。',
          '性质链按“易水解、易分解、超强酸性”三条串起来：极易水解 ⇒ 全程无水且制 $\\text{HSbF}_6$ 不能用玻璃仪器（HF 蚀刻 $\\text{SiO}_2$）；140℃ 分解 ⇒ 必须减压蒸馏；超强酸性 ⇒ $\\text{H}_2\\text{SO}_4$ 在其面前作碱、烷烃 C—H 被夺 $\\text{H}^-$ 放出 $\\text{H}_2$。',
        ],
      disguises: [
        '以“超酸 $\\text{HSbF}_6$ 的制备与性质”前沿情境包装球形/直形冷凝管选择、干燥管作用、减压蒸馏、活塞操作等常规实验考点。',
        '第（5）问先用冰醋酸与纯硫酸的反应作类比支架，实际把“弱酸在强酸中作碱”迁移到 $\\text{H}_2\\text{SO}_4$ 在超酸中作碱，写出 $[\\text{H}_3\\text{SO}_4]^+[\\text{SbF}_6]^-$。',
        '第（6）问用“蜡烛溶于 $\\text{HSbF}_6$ 放 $\\text{H}_2$”的新情境和 C—H 活性顺序，掩盖了“$\\text{H}^+$ 夺 $\\text{H}^-$ 生成碳正离子”的反应实质，还容易漏写电荷或把阴离子写成 SbF。',
      ],
    },
    conditionTable: [
      {
        signal: '装置中左侧为竖直球形冷凝管，右侧为倾斜直形冷凝管',
        triggeredModel: '球形冷凝管与直形冷凝管的功能差异',
        hiddenTrap: '认为两种冷凝管只是外形不同、可以互换',
        firstAction: '球形冷凝管内芯为球泡状、易在球部积留蒸馏液，适合竖直回流；直形冷凝管适合倾斜蒸馏，故不能交换使用',
      },
      {
        signal: '试剂 X 装在球形冷凝管顶端的干燥管中；题干强调 $\\text{SbCl}_3$、$\\text{SbCl}_5$ 极易水解，左侧持续通入 $\\text{Cl}_2$',
        triggeredModel: '干燥管的双重作用：吸收尾气 + 隔绝水蒸气',
        hiddenTrap: '只答“干燥氯气”或“防止倒吸”，漏掉吸收 $\\text{Cl}_2$ 防污染',
        firstAction: '试剂 X 在体系末端：既吸收多余 $\\text{Cl}_2$ 防止污染空气，又防止空气中的水蒸气进入三口烧瓶使 $\\text{SbCl}_3$、$\\text{SbCl}_5$ 水解',
      },
      {
        signal: '反应完成后关闭活塞 a、打开活塞 b，减压转移“___（仪器名称）中生成的 SbCl₅ 至双口烧瓶中”',
        triggeredModel: '反应容器识别与减压转移',
        hiddenTrap: '把反应容器答成“双口烧瓶”或“U 形管”；混淆 a、b 的开关对象',
        firstAction: '$\\text{SbCl}_3$ 与 $\\text{Cl}_2$ 在左侧三口烧瓶中反应生成 $\\text{SbCl}_5$；关闭 a 切断氯气源，打开 b 降压把 $\\text{SbCl}_5$ 蒸气导入双口烧瓶',
      },
      {
        signal: '“用真空泵抽气减压蒸馏前，必须关闭的活塞是 ___”；性质表注“SbCl₅ 140℃ 分解、79℃/2.9kPa”',
        triggeredModel: '减压蒸馏的密闭性与降压防分解',
        hiddenTrap: '答“a”或认为减压只是为了降低沸点加快蒸馏',
        firstAction: '减压蒸馏前关闭活塞 b 使双口烧瓶—冷凝管—接收瓶体系密闭；减压使沸点降低，避免 SbCl₅ 在 140℃ 分解',
      },
      {
        signal: '由 $\\text{SbCl}_5$ 制备 $\\text{HSbF}_6$ 需用 HF，实验小组没有选择玻璃仪器',
        triggeredModel: 'HF 对玻璃的腐蚀（$\\text{SiO}_2$ 反应）',
        hiddenTrap: '只答“HF 有腐蚀性/有毒”而不写化学方程式',
        firstAction: '玻璃主要成分为 $\\text{SiO}_2$，与 HF 反应：$\\text{SiO}_2 + 4\\text{HF} = \\text{SiF}_4\\uparrow + 2\\text{H}_2\\text{O}$，故改用塑料（如聚四氟乙烯）仪器',
      },
      {
        signal: '类比 $\\text{CH}_3\\text{COOH} + \\text{H}_2\\text{SO}_4 = [\\text{CH}_3\\text{C(OH)}_2]^+[\\text{HSO}_4]^-$，写 $\\text{H}_2\\text{SO}_4$ 与 $\\text{HSbF}_6$ 的反应',
        triggeredModel: '质子转移：在超强酸中 $\\text{H}_2\\text{SO}_4$ 作碱',
        hiddenTrap: '把 $\\text{H}_2\\text{SO}_4$ 仍当强酸给出质子，写成 $[\\text{HSO}_4]^-$ 与 $\\text{H}_2\\text{SbF}_6$',
        firstAction: '$\\text{HSbF}_6$ 给出质子，$\\text{H}_2\\text{SO}_4$ 接受质子形成 $[\\text{H}_3\\text{SO}_4]^+$，故为 $\\text{H}_2\\text{SO}_4 + \\text{HSbF}_6 = [\\text{H}_3\\text{SO}_4]^+[\\text{SbF}_6]^-$',
      },
      {
        signal: '2-甲基丙烷与 $\\text{HSbF}_6$ 反应放出 $\\text{H}_2$，C—H 活性：甲基 < 亚甲基 < 次甲基',
        triggeredModel: 'H⁺ 夺 H⁻ 生成碳正离子与 H₂',
        hiddenTrap: '把氢写成 H⁺ 或漏写 $\\text{SbF}_6^-$、电荷不守恒；写成 $\\text{H}_2\\text{SbF}_6$',
        firstAction: '2-甲基丙烷中只有 1 个次甲基 C—H（活性最强），被 $\\text{H}^+$ 夺 $\\text{H}^-$ 生成 $\\text{H}_2$ 和叔丁基正离子 $(\\text{CH}_3)_3\\text{C}^+$，阴离子 $\\text{SbF}_6^-$ 平衡电荷：$\\text{CH}_3\\text{CH(CH}_3\\text{)CH}_3 + \\text{HSbF}_6 = (\\text{CH}_3)_3\\text{C}^+ + \\text{SbF}_6^- + \\text{H}_2\\uparrow$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '冷凝管选择与试剂 X 的双重作用',
        scorePoint: '仪器功能与尾气/防护分析',
        derivation:
          '左侧竖直放置的为 **球形冷凝管**，内芯为球泡状，冷凝面积大、适合回流，但球部易积留蒸馏液，不能用于倾斜蒸馏；右侧倾斜放置的为 **直形冷凝管**，用于把蒸馏出的蒸气冷凝后导出。两者功能与安装方式不同，**不能**交换使用。\n试剂 X 位于球形冷凝管顶端的干燥管中：装置内持续通入 $\\text{Cl}_2$，尾气必须处理，故试剂 X 能 **吸收氯气、防止污染空气**；同时 $\\text{SbCl}_3$、$\\text{SbCl}_5$ 极易水解，试剂 X 还要 **防止空气中的水蒸气进入三口烧瓶使 $\\text{SbCl}_3$、$\\text{SbCl}_5$ 水解**。',
      },
      {
        id: 's2',
        title: '活塞操作与减压蒸馏的原因',
        scorePoint: '装置操作顺序与条件控制',
        derivation:
          '反应在盛有 $\\text{SbCl}_3$ 的 **三口烧瓶** 中发生。反应完成后关闭活塞 a（切断 $\\text{Cl}_2$），打开活塞 b，使三口烧瓶与双口烧瓶连通并减压，将其中生成的 $\\text{SbCl}_5$ 转移至双口烧瓶中。\n抽气减压蒸馏前必须关闭活塞 **b**，使双口烧瓶—直形冷凝管—接收瓶构成密闭体系，才能被真空泵抽成负压。由表知 $\\text{SbCl}_5$ 在 140℃ 分解，常压蒸馏需要加热到较高温度，而减压可显著降低其沸点，故主要原因是 **防止 $\\text{SbCl}_5$ 分解**。',
      },
      {
        id: 's3',
        title: 'HF 蚀刻玻璃、超强酸中的质子转移与 C—H 活性',
        scorePoint: '化学方程式与离子方程式书写',
        isDecisiveMove: true,
        motivation:
          '第（4）（5）（6）问分别给出三个“新情境”：HF 制 HSbF₆、H₂SO₄ 在超强酸中作碱、蜡烛/烷烃溶于超酸放 H₂。三问的共同策略是抓住题干给的类比或顺序信息：HF 对应“与 SiO₂ 反应”；冰醋酸与硫酸的方程式提示“质子从超强酸转移到硫酸”；C—H 活性顺序提示只断次甲基的 C—H，再结合放 H₂ 得出“夺 H⁻ 留碳正离子”。',
        derivation:
          '（4）玻璃中的 $\\text{SiO}_2$ 与 HF 反应，故不能用玻璃仪器：\n$$\\text{SiO}_2 + 4\\text{HF} = \\text{SiF}_4\\uparrow + 2\\text{H}_2\\text{O}$$\n（5）类比 $\\text{CH}_3\\text{COOH}$ 在 $\\text{H}_2\\text{SO}_4$ 中作碱（羰基氧接受 $\\text{H}^+$ 得 $[\\text{CH}_3\\text{C(OH)}_2]^+$），$\\text{H}_2\\text{SO}_4$ 在更强的超酸 $\\text{HSbF}_6$ 中作碱，接受 $\\text{H}^+$ 生成 $[\\text{H}_3\\text{SO}_4]^+$：\n$$\\text{H}_2\\text{SO}_4 + \\text{HSbF}_6 = [\\text{H}_3\\text{SO}_4]^+[\\text{SbF}_6]^-$$\n（6）2-甲基丙烷 $\\text{CH}_3\\text{CH(CH}_3\\text{)CH}_3$ 中只有 1 个次甲基 C—H，按活性顺序它最易断裂。$\\text{HSbF}_6$ 提供 $\\text{H}^+$，夺去该次甲基上的 $\\text{H}^-$（氢负离子）生成 $\\text{H}_2$，碳骨架成为叔丁基正离子：\n$$\\text{CH}_3\\text{CH(CH}_3\\text{)CH}_3 + \\text{HSbF}_6 = (\\text{CH}_3)_3\\text{C}^+ + \\text{SbF}_6^- + \\text{H}_2\\uparrow$$\n核验：左边 C 4、H 11、Sb 1、F 6；右边 C 4、H $9+2=11$、Sb 1、F 6；电荷左 0、右 $+1-1=0$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先沿装置从左到右“走一遍气路”：Cl₂ 从哪进？先经过什么干燥？在哪个瓶里反应？顶端干燥管里的试剂 X 要同时对付“里面出来的”和“外面进来的”哪两种东西？',
      },
      {
        level: 2,
        stage: '核心仪器',
        prompt: '左边竖着的冷凝管内芯是一个个球泡，右边斜着的是直形管。哪种适合竖直回流、哪种适合倾斜蒸馏？为什么球泡状内芯不适合倾斜蒸馏？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '第（3）问先认清反应发生在哪个烧瓶里（数一数几个口）；关闭 a 打开 b 后 SbCl₅ 从哪边被“吸”到哪边？减压蒸馏前为什么要关闭 b？表中“140℃ 分解”和“79℃/2.9kPa”告诉了你什么？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '后三问看信息：制 HSbF₆ 用到 HF，HF 与玻璃中的什么反应？类比冰醋酸与硫酸，谁给质子、谁接质子？2-甲基丙烷里哪种 C—H 活性最大？放出的 H₂ 说明 H⁺ 夺走的是 H⁻，剩下的是碳正离子——检查电荷与原子守恒。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：减压转移与减压蒸馏的活塞操作顺序',
      statement:
        '某实验需将 A 瓶中生成的易分解、易水解的液体产物转移到 B 瓶并减压蒸馏提纯，A、B 之间及 B 与真空系统之间各有一个活塞。请口述：转移时与蒸馏前应如何开关两个活塞？为什么？',
      oralRequirement:
        '只需口述：（1）转移时的活塞状态；（2）减压蒸馏前的活塞状态及原因；（3）若活塞未关严，可能出现的后果。',
      referenceApproach:
        '转移时关闭 A 端活塞、打开 A—B 间活塞，利用 B 侧减压把产物蒸气或液体吸入 B；蒸馏前关闭 A—B 间活塞，使 B—冷凝管—接收瓶体系密闭，再抽真空并加热。若该活塞未关严，体系漏气无法维持真空，沸点降不下来，易分解物质会受热分解；同时 A 瓶中的残留物可能被带入蒸馏体系造成污染。',
    },
  },
  coachScript: {
    openingMessage:
      '这道题先别被“超酸”吓到。前半部分就是一套蒸馏装置：干燥 Cl₂ 进来，先过 U 形管，再进有三条“腿”的烧瓶，瓶里是 SbCl₃；上面接球形冷凝管和干燥管，右边经活塞连到另一个带毛细管和温度计的烧瓶，再接直形冷凝管。我们把每一段的作用弄清楚，后面的空就顺了。',
    checkpoints: [
      {
        id: 'c1',
        title: '冷凝管能否互换、试剂 X 的作用',
        prompt: '两个冷凝管哪一个是球形、哪一个是直形？为什么不能交换使用？试剂 X 同时要处理哪两件事？',
        expectedKeywords: ['不能', '球形', '直形', '吸收氯气', '水蒸气', '水解'],
        successFeedback: '对！球形冷凝管用于竖直回流、直形冷凝管用于倾斜蒸馏，不能互换；试剂 X 既吸收 Cl₂ 防污染，又隔绝空气中的水蒸气防止 SbCl₃、SbCl₅ 水解。',
        diagnostics: {
          missed_condition: '看冷凝管内芯形状和放置方向：竖直、球泡状的是回流用的球形冷凝管；倾斜、直管的是蒸馏用的直形冷凝管。',
          wrong_model: '不要把试剂 X 只当成“干燥剂”；装置里通着有毒的 Cl₂，末端干燥管必须同时吸收尾气。',
          tool_conversion_stuck: '把一句话拆成两条作用写：对体系内——吸收多余 Cl₂，防止污染空气；对体系外——防止空气中水蒸气进入三口烧瓶使 SbCl₃、SbCl₅ 水解。',
          calculation_slip: '第（2）问两空都要写完整：“吸收氯气，防止污染空气”“防止空气中的水蒸气进入三口烧瓶使 SbCl₃、SbCl₅ 水解”。',
        },
      },
      {
        id: 'c2',
        title: '活塞操作与减压蒸馏',
        prompt: 'SbCl₅ 是在哪个仪器里生成的？关闭 a、打开 b 后 SbCl₅ 被转移到哪？减压蒸馏前应关闭哪个活塞？为什么不用常压蒸馏？',
        expectedKeywords: ['三口烧瓶', 'b', '密闭', '防止SbCl5分解', '140'],
        successFeedback: '准确！反应在三口烧瓶中进行；减压转移至双口烧瓶，减压蒸馏前关闭 b 使体系密闭；SbCl₅ 在 140℃ 分解，减压降低沸点以防分解。',
        diagnostics: {
          missed_condition: '回看装置：带球形冷凝管和顶端干燥管的那个多口烧瓶是发生反应的容器，数一数有三个口——三口烧瓶。',
          wrong_model: 'a 是氯气入口，b 在三口烧瓶与双口烧瓶之间；减压蒸馏针对的是双口烧瓶这一侧，所以要把 b 关掉才能让这侧密闭。',
          tool_conversion_stuck: '表里写 SbCl₅“140℃分解、79℃/2.9kPa”：常压加热会接近分解温度，降低压强后沸点下降，就能在分解温度以下蒸出。',
          calculation_slip: '第（3）问三空依次：三口烧瓶；b；防止 SbCl₅ 分解。',
        },
      },
      {
        id: 'c3',
        title: 'HF 蚀玻璃、超强酸质子化与 2-甲基丙烷反应',
        prompt: '为什么制 HSbF₆ 不能用玻璃仪器？H₂SO₄ 在 HSbF₆ 中作酸还是作碱？生成什么离子？2-甲基丙烷中哪种 C—H 最活泼？与 HSbF₆ 反应放 H₂ 的离子方程式怎么写？',
        expectedKeywords: ['SiO2', '4HF', 'SiF4', 'H3SO4', 'SbF6', '次甲基', 'C+', 'H2'],
        successFeedback: '完整！SiO₂+4HF=SiF₄↑+2H₂O；H₂SO₄ 在超酸中作碱生成 [H₃SO₄]⁺[SbF₆]⁻；2-甲基丙烷次甲基 C—H 被 H⁺ 夺 H⁻：(CH₃)₃C⁺+SbF₆⁻+H₂↑。',
        diagnostics: {
          missed_condition: '题干说“没有选择玻璃仪器”而下一步用到 HF：玻璃的主要成分 SiO₂ 会与 HF 反应。',
          wrong_model: '在比硫酸更强的 HSbF₆ 面前，H₂SO₄ 只能作碱接受质子；不要写成 H₂SO₄ 给出 H⁺。',
          tool_conversion_stuck: '把类比式对齐：CH₃COOH + H₂SO₄ → [CH₃C(OH)₂]⁺ + [HSO₄]⁻（酸得质子）；换成 H₂SO₄ + HSbF₆ → [H₃SO₄]⁺ + [SbF₆]⁻。第（6）问按活性顺序只断次甲基 C—H，产物是稳定叔碳正离子 (CH₃)₃C⁺，电荷由 SbF₆⁻ 平衡。',
          calculation_slip: '第（6）问检查三处：产物写 SbF₆⁻ 不是 SbF；碳正离子写 (CH₃)₃C⁺；H₂↑ 配平且两边 H 数相等。',
        },
      },
    ],
    closingSummary: [
      '无水易水解物质的制备装置抓“两端”：前端干燥进入的气体，末端干燥管既吸尾气又挡空气中的水；球形冷凝管竖直回流、直形冷凝管倾斜蒸馏，不能互换。',
      '涉及活塞的减压操作先判断气流方向：关闭气源端、打开中间连通活塞进行转移；蒸馏前关闭中间活塞保证蒸馏侧密闭，减压的目的是降低沸点防止热分解。',
      '超强酸题抓质子转移：在超强酸面前，弱酸乃至硫酸都可作碱接受 H⁺；烷烃 C—H 被 H⁺ 夺去 H⁻ 生成 H₂ 与碳正离子，方程式要同时核对原子与电荷守恒。',
    ],
    variantQuestion:
      '如果把制 HSbF₆ 的反应容器由塑料改成普通玻璃烧瓶，除仪器被腐蚀外，还可能给产物带来什么杂质？请从 SiO₂ 与 HF 的反应产物角度口述，并说明为什么该反应会影响“无水”条件。',
  },
}
