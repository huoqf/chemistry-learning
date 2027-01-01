/**
 * @file src/data/gaokaoFinale/hubei/2022-hubei-chem-19.ts
 * @description 2022 年湖北卷化学第 19 题（化学反应原理 · “CaO–Al–H2O”自发热体系：盖斯定律、Ksp 与平衡移动耦合探究）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2022HubeiChem19: FinaleProblem = {
  id: '2022-hubei-chem-19',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2022,
  paper: '湖北卷',
  questionNumber: 19,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '“CaO–Al–H₂O”自发热体系：盖斯定律、Ksp 与平衡移动的耦合探究',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 5,
  textbookVersion: '2019 人教版（必修一/选择性必修一）',
  sourceDoc: '高考真题/湖北自主命题·化学/2022年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 8–9 页 / 解析第 17–19 页',
  stem: [
    '自发热材料在生活中的应用日益广泛。某实验小组为探究“$\\text{CaO}–\\text{Al}–\\text{H}_2\\text{O}$”体系的发热原理，在隔热装置中进行了下表中的五组实验，测得相应实验体系的温度升高值（$\\Delta T$）随时间（$t$）的变化曲线，如图 2 所示（实验内容见图 1）。',
    '回答下列问题：',
    '（1）已知：',
    '① $\\text{CaO(s)} + \\text{H}_2\\text{O(l)} = \\text{Ca(OH)}_2\\text{(s)}\\quad \\Delta H_1 = -65.17\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
    '② $\\text{Ca(OH)}_2\\text{(s)} = \\text{Ca}^{2+}\\text{(aq)} + 2\\text{OH}^-\\text{(aq)}\\quad \\Delta H_2 = -16.73\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
    '③ $\\text{Al(s)} + \\text{OH}^-\\text{(aq)} + 3\\text{H}_2\\text{O(l)} = [\\text{Al(OH)}_4]^-\\text{(aq)} + \\dfrac{3}{2}\\text{H}_2\\text{(g)}\\quad \\Delta H_3 = -415.0\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
    '则 $\\text{CaO(s)} + 2\\text{Al(s)} + 7\\text{H}_2\\text{O(l)} = \\text{Ca}^{2+}\\text{(aq)} + 2[\\text{Al(OH)}_4]^-\\text{(aq)} + 3\\text{H}_2\\text{(g)}$ 的 $\\Delta H_4 =$ _______ $\\text{kJ}\\cdot\\text{mol}^{-1}$。',
    '（2）温度为 $T$ 时，$K_{\\text{sp}}[\\text{Ca(OH)}_2] = x$，则 $\\text{Ca(OH)}_2$ 饱和溶液中 $c(\\text{OH}^-) =$ _______（用含 $x$ 的代数式表示）。',
    '（3）实验 a 中，$4\\,\\text{min}$ 后 $\\Delta T$ 基本不变，原因是 _______。',
    '（4）实验 b 中，$\\Delta T$ 的变化说明 Al 粉与 $\\text{H}_2\\text{O}$ 在该条件下 _______（填“反应”或“不反应”）。实验 c 中，前 $3\\,\\text{min}$ 的 $\\Delta T$ 有变化，其原因是 _______；$3\\,\\text{min}$ 后 $\\Delta T$ 基本不变，其原因是 _______ 微粒的量有限。',
    '（5）下列说法不能解释实验 d 在 $10\\,\\text{min}$ 内温度持续升高的是 _______（填标号）。',
    'A. 反应②的发生促使反应①平衡右移',
    'B. 反应③的发生促使反应②平衡右移',
    'C. 气体的逸出促使反应③向右进行',
    'D. 温度升高导致反应速率加快',
    '（6）归纳以上实验结果，根据实验 e 的特征，用文字简述其发热原理 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2022/q19-table.svg',
      alt: '2022 湖北卷第 19 题五组实验的反应物组成表',
      caption: '图 1：实验 a–e 的反应物组成（CaO、Al 粉、水、饱和石灰水、石灰乳）',
    },
    {
      src: 'gaokao-papers/hubei/2022/q19-dt-curve.svg',
      alt: '五组实验体系温度升高值 ΔT 随时间 t 变化曲线',
      caption: '图 2：实验 a–e 的 ΔT–t 变化曲线',
    },
  ],
  officialAnswer: [
    '（1）$-911.9$',
    '（2）$\\sqrt[3]{2x}\\,\\text{mol}\\cdot\\text{L}^{-1}$',
    '（3）$\\text{Ca(OH)}_2$ 在水中的溶解度小，反应①达到了平衡状态',
    '（4）不反应；Al 和溶液中的 $\\text{OH}^-$ 发生了反应；$\\text{OH}^-$',
    '（5）A',
    '（6）实验 e 中发生反应①、②和③，反应③有气体生成，气体的逸出促使反应③向右进行，反应③的发生使溶液中 $\\text{OH}^-$ 浓度减小，促使反应②平衡右移，反应②的发生促使反应①平衡右移，这三步反应都是放热反应，温度升高导致反应速率加快',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2022 湖北卷解析卷核对：（1）目标方程 = ① + ② + 2×③，$\\Delta H_4 = -65.17 + (-16.73) + 2\\times(-415.0) = -911.9\\,\\text{kJ}\\cdot\\text{mol}^{-1}$，并核验原子与电荷守恒（左 Ca1 Al2 H14 O8，右同；电荷 $+2+2\\times(-1)=0$）；（2）设 $c(\\text{OH}^-)=s$，则 $c(\\text{Ca}^{2+})=\\tfrac{s}{2}$，$x=\\tfrac{s}{2}\\cdot s^2\\Rightarrow s=\\sqrt[3]{2x}$；（5）实验 d 的试剂为 Al 粉与石灰乳，体系中无 CaO，反应①不发生，故 A 不能解释。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '盖斯定律与热化学方程式叠加',
          textbookModule: '选择性必修一',
          coreIdea: '目标方程式与已知方程式的系数关系决定 $\\Delta H$ 的加减与倍数：① + ② + 2×③ 消去中间体 $\\text{Ca(OH)}_2$ 与 $\\text{OH}^-$。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开盖斯定律母题',
        },
        {
          name: '$K_{\\text{sp}}$ 表达式与饱和溶液浓度换算',
          textbookModule: '选择性必修一',
          coreIdea: '$\\text{Ca(OH)}_2$ 饱和溶液中 $c(\\text{OH}^-)=2c(\\text{Ca}^{2+})$，代入 $K_{\\text{sp}}=c(\\text{Ca}^{2+})\\cdot c^2(\\text{OH}^-)$ 解出 $c(\\text{OH}^-)$。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开沉淀溶解平衡母题',
        },
        {
          name: '化学平衡移动与反应速率的影响因素',
          textbookModule: '选择性必修一',
          coreIdea: '浓度、气体逸出与温度共同影响平衡与速率：$\\text{H}_2$ 逸出促进反应③，$\\text{OH}^-$ 被消耗促进 $\\text{Ca(OH)}_2$ 溶解与反应①右移，放热又使速率加快。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开反应原理综合母题',
        },
      ],
      stitchingPoints: [
        '五组实验其实是一条“控制变量”的证据链：a 只看 CaO 与水，b 只看 Al 与水，c 看 Al 与稀 $\\text{OH}^-$（饱和石灰水），d 看 Al 与石灰乳（$\\text{OH}^-$ 可持续补充），e 把 CaO 与 Al 合在一起得到持续高温。',
        '发热原理是三步反应的“接力”：①产热并供 $\\text{OH}^-$，③消耗 $\\text{OH}^-$ 并放出 $\\text{H}_2$，气体逸出拉动③、③拉动②、②拉动①，形成一个放热—升温—加速的正反馈。',
      ],
      disguises: [
        '以“自发热材料”生活情境包装盖斯定律计算、$K_{\\text{sp}}$ 与平衡移动，题干信息量大、比较对象多。',
        '第（5）问只问“不能解释 d 中温度持续升高的选项”，而 d 中并没有 CaO，容易让不仔细看表格的学生误选 B 或 C。',
      ],
    },
    conditionTable: [
      {
        signal: '目标方程：$\\text{CaO}+2\\text{Al}+7\\text{H}_2\\text{O}= \\text{Ca}^{2+}+2[\\text{Al(OH)}_4]^-+3\\text{H}_2$',
        triggeredModel: '盖斯定律：由已知方程叠加目标方程',
        hiddenTrap: '漏乘反应③的系数 2，或把 $\\Delta H_3$ 的 3/2 系数处理错',
        firstAction: '对比系数：目标方程含 2Al、2[Al(OH)₄]⁻、3H₂，正好是 ③ 的 2 倍；再加 ① 消去 CaO、加 ② 消去 Ca(OH)₂ 得 $\\Delta H_4=\\Delta H_1+\\Delta H_2+2\\Delta H_3$',
      },
      {
        signal: '温度为 $T$ 时 $K_{\\text{sp}}[\\text{Ca(OH)}_2]=x$，求饱和溶液中 $c(\\text{OH}^-)$',
        triggeredModel: '$K_{\\text{sp}}$ 表达式与化学计量关系',
        hiddenTrap: '误设 $c(\\text{Ca}^{2+})=c(\\text{OH}^-)$，写成 $x^{1/3}$ 或 $x^{1/2}$',
        firstAction: '设 $c(\\text{OH}^-)=s$，由电离方块得 $c(\\text{Ca}^{2+})=s/2$，则 $x=(s/2)\\cdot s^2=s^3/2$，解得 $s=\\sqrt[3]{2x}$',
      },
      {
        signal: '实验 a：$0.20\\,\\text{g}$ CaO 粉末 $+$ $5.0\\,\\text{mL}$ 水，$4\\,\\text{min}$ 后 $\\Delta T$ 基本不变',
        triggeredModel: '溶解性对反应限度的影响',
        hiddenTrap: '答“CaO 反应完了”或“水蒸发了”',
        firstAction: '$\\text{Ca(OH)}_2$ 在水中溶解度小，生成的 $\\text{Ca(OH)}_2$ 包裹在 CaO 表面并达溶解平衡，反应①达到平衡状态，放热停止',
      },
      {
        signal: '实验 b（Al 粉 $+$ 水）$\\Delta T\\approx 0$；实验 c（Al 粉 $+$ 饱和石灰水）前 $3\\,\\text{min}$ 升温后走平',
        triggeredModel: '铝与碱溶液反应及 $\\text{OH}^-$ 浓度限制',
        hiddenTrap: '把 b 写成“反应但很慢”，或把 c 后段走平归因于 Al 用完',
        firstAction: 'Al 与中性水不反应（表面氧化膜/动力学惰性）；饱和石灰水中 $\\text{OH}^-$ 与 Al 反应放热，但 $\\text{OH}^-$ 浓度低、量有限，消耗完后反应停止',
      },
      {
        signal: '实验 d（Al 粉 $+$ 石灰乳）10 min 内温度持续升高，选项 A 涉及反应①',
        triggeredModel: '对照实验与反应体系判定',
        hiddenTrap: '以为 d 中 CaO 存在，误选 B/C/D 之外的选项或漏选 A',
        firstAction: '石灰乳是 $\\text{Ca(OH)}_2$ 悬浊液，体系中没有 CaO，反应①不发生，A 不能解释温度持续升高',
      },
      {
        signal: '实验 e（Al 粉 $+$ CaO 粉末 $+$ 水）曲线最高且在 10 min 内持续上升',
        triggeredModel: '多反应耦合与化学平衡移动',
        hiddenTrap: '只答“放热反应多”而没有写出“气体逸出→③右移→OH⁻减小→②右移→①右移”的链条',
        firstAction: '按“①产 OH⁻ → ③耗 OH⁻ 并放 H₂ → H₂ 逸出促③右移 →③耗 OH⁻ 促②右移 →②耗 Ca(OH)₂ 促①右移；三步均放热，升温又加快速率”完整表述',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '盖斯定律叠加与 $\\Delta H_4$ 计算',
        scorePoint: '热化学方程式线性组合',
        derivation:
          '目标方程含 $2\\text{Al}$、$2[\\text{Al(OH)}_4]^-$、$3\\text{H}_2$，是③的 2 倍，故取 $2\\times$③；目标方程有 $\\text{Ca}^{2+}$ 与 $\\text{OH}^-$ 的来源，加入②；再加入①消去 $\\text{CaO}$ 与 $\\text{Ca(OH)}_2$。即目标 = ① + ② + 2×③：\n$$\\Delta H_4 = \\Delta H_1 + \\Delta H_2 + 2\\Delta H_3 = (-65.17) + (-16.73) + 2\\times(-415.0) = -911.9\\,\\text{kJ}\\cdot\\text{mol}^{-1}$$\n原子与电荷核验：左边 Ca 1、Al 2、H 14、O 8；右边 Ca 1、Al 2、H $8+6=14$、O 8，电荷 $+2-2=0$，守恒。',
      },
      {
        id: 's2',
        title: '由 $K_{\\text{sp}}$ 反推饱和溶液 $c(\\text{OH}^-)$',
        scorePoint: '$K_{\\text{sp}}$ 表达式与代数运算',
        isDecisiveMove: true,
        motivation:
          '题目给的是 $K_{\\text{sp}}$，要求的却是 $c(\\text{OH}^-)$。很多同学一上来把 $c(\\text{Ca}^{2+})$ 和 $c(\\text{OH}^-)$ 当成相等，结果全错。关键是回到电离方程式：1 个 $\\text{Ca(OH)}_2$ 电离出 1 个 $\\text{Ca}^{2+}$ 和 2 个 $\\text{OH}^-$，所以 $c(\\text{Ca}^{2+})$ 只有 $c(\\text{OH}^-)$ 的一半。',
        derivation:
          '设饱和溶液中 $c(\\text{OH}^-)=s$，由 $\\text{Ca(OH)}_2\\text{(s)} \\rightleftharpoons \\text{Ca}^{2+} + 2\\text{OH}^-$ 得 $c(\\text{Ca}^{2+}) = \\dfrac{s}{2}$。\n$$K_{\\text{sp}} = c(\\text{Ca}^{2+})\\cdot c^2(\\text{OH}^-) = \\frac{s}{2}\\cdot s^2 = \\frac{s^3}{2} = x \\Rightarrow s^3 = 2x \\Rightarrow c(\\text{OH}^-) = \\sqrt[3]{2x}\\,\\text{mol}\\cdot\\text{L}^{-1}$$',
      },
      {
        id: 's3',
        title: '对比 a、b、c 三组实验的条件与限度',
        scorePoint: '控制变量与平衡限度',
        derivation:
          '实验 a：CaO 与水放热生成 $\\text{Ca(OH)}_2$，但 $\\text{Ca(OH)}_2$ 在水中溶解度小，生成的 $\\text{Ca(OH)}_2$ 覆盖在 CaO 表面达到溶解平衡，反应①不能继续，约 $4\\,\\text{min}$ 后 $\\Delta T$ 基本不变。\n实验 b：Al 粉单独与 $\\text{H}_2\\text{O}$ 混合，$\\Delta T$ 几乎不变，说明 Al 与 $\\text{H}_2\\text{O}$ 在该条件下**不反应**。\n实验 c：Al 粉与饱和石灰水混合，前 $3\\,\\text{min}$ 升温，是因为 Al 与溶液中的 $\\text{OH}^-$ 发生反应放热；$3\\,\\text{min}$ 后 $\\Delta T$ 走平，是因为饱和石灰水中 $\\text{OH}^-$ 的量有限，被消耗完后反应停止。',
      },
      {
        id: 's4',
        title: '实验 d 的选项辨析',
        scorePoint: '反应体系判定与平衡移动解释',
        isDecisiveMove: true,
        motivation:
          '实验 d 的表格组成是“Al 粉 $+$ 石灰乳”，没有 CaO。既然①需要 CaO 才能发生，那么任何“①②③耦合”的选项都要先核对①在不在。抓住这个隐藏前提，就能直接排除含反应①的选项。',
        derivation:
          '实验 d 体系为 Al 粉与石灰乳（$\\text{Ca(OH)}_2$ 悬浊液），不含 CaO，因此反应①不发生。B 项：③消耗 $\\text{OH}^-$ 使 $\\text{Ca(OH)}_2$ 溶解平衡右移（放热）；C 项：$\\text{H}_2$ 逸出促使③右移；D 项：升温使速率加快，均能解释温度持续升高。A 项“反应②促使反应①平衡右移”因①不存在而不能解释，故选 **A**。',
      },
      {
        id: 's5',
        title: '实验 e 发热原理的完整表述',
        scorePoint: '多反应耦合与正反馈机制',
        derivation:
          '实验 e 中同时存在反应①、②、③：CaO 与水反应①生成 $\\text{Ca(OH)}_2$ 并放出热量，同时提供 $\\text{OH}^-$ 并促进②；Al 与 $\\text{OH}^-$ 发生反应③生成 $[\\text{Al(OH)}_4]^-$ 和 $\\text{H}_2$，$\\text{H}_2$ 逸出促使③右移；③消耗 $\\text{OH}^-$ 使②中 $\\text{Ca(OH)}_2$ 溶解平衡右移，②消耗 $\\text{Ca(OH)}_2$ 又使①右移。三步反应均为放热反应，放热使体系温度升高，温度升高又使反应速率加快，从而在 $10\\,\\text{min}$ 内维持 $\\Delta T$ 持续增大。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先把目标方程和三个已知方程放在一起，只比 Al、$[\\text{Al(OH)}_4]^-$ 和 $\\text{H}_2$ 的系数：目标方程里的 2、2、3 告诉你反应③该乘几？',
      },
      {
        level: 2,
        stage: '核心模型',
        prompt: '第（2）问求 $c(\\text{OH}^-)$：$\\text{Ca(OH)}_2$ 电离时 $\\text{Ca}^{2+}$ 与 $\\text{OH}^-$ 的个数比是多少？设 $c(\\text{OH}^-)=s$，$c(\\text{Ca}^{2+})$ 该用 $s$ 怎样表示？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '第（5）问先别急着看选项，回到表格看实验 d 的组成：有没有 CaO？如果没有 CaO，反应①还能发生吗？那么“反应②促使反应①平衡右移”这句话能解释 d 吗？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '最后用关键词串起实验 e：CaO 产热又供 OH⁻ → Al 遇 OH⁻ 放 H₂ → H₂ 逸出促③ → 耗 OH⁻ 促② → 耗 Ca(OH)₂ 促① → 三步都放热 → 升温加速。检查有没有漏掉“放热”和“气体逸出”。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：生石灰—铝—水耦合放热',
      statement:
        '医用自热贴常用“铁粉—活性炭—食盐水”体系；若改把铁粉换成铝粉并加入少量 CaO，放热更快更持久。请用平衡移动与反应速率的语言，口述 CaO 在这套体系中起到的两个作用。',
      oralRequirement:
        '只需口述：（1）CaO 与水反应对体系温度和 $\\text{OH}^-$ 浓度的贡献；（2）Al 与 $\\text{OH}^-$ 反应产生 $\\text{H}_2$ 逸出对平衡的影响；（3）为什么温度升高会使放热更快。',
      referenceApproach:
        'CaO 先与水反应放出大量热并生成碱性 $\\text{OH}^-$，既提高体系温度又启动铝与碱液的反应；Al 与 $\\text{OH}^-$ 反应产生 $[\\text{Al(OH)}_4]^-$ 和 $\\text{H}_2$，$\\text{H}_2$ 不断逸出使该反应平衡持续右移；耗掉 $\\text{OH}^-$ 又促使 $\\text{Ca(OH)}_2$ 溶解与 CaO 水化继续，三步均放热且升温提高反应速率，形成持续放热。',
    },
  },
  coachScript: {
    openingMessage:
      '先看目标方程和三个已知方程的 Al、H₂ 系数：目标里是 2Al、3H₂，而反应③是 1Al、3/2H₂——你马上能判断反应③要乘几。先把这个系数定下来，再往加。',
    checkpoints: [
      {
        id: 'c1',
        title: '盖斯定律叠加与 Ksp 换算',
        prompt: '目标方程由①②③怎样组合？$\\Delta H_4$ 是多少？设饱和溶液中 $c(\\text{OH}^-)=s$，如何用 $K_{\\text{sp}}=x$ 表示 $s$？',
        expectedKeywords: ['①+②+2③', '-911.9', '2x', 's/2'],
        successFeedback: '很好！目标 = ①+②+2×③，ΔH₄ = -911.9 kJ/mol；设 c(OH⁻)=s 则 c(Ca²⁺)=s/2，解得 s=∛(2x)。',
        diagnostics: {
          missed_condition: '目标方程里 2Al、2[Al(OH)₄]⁻、3H₂ 对应③的 2 倍，别忘了乘 2。',
          wrong_model: 'Ca(OH)₂ 电离是 1 个 Ca²⁺ 配 2 个 OH⁻，所以 c(Ca²⁺)=s/2，不是 s。',
          tool_conversion_stuck: '$K_{\\text{sp}}=c(\\text{Ca}^{2+})\\cdot c^2(\\text{OH}^-)=(s/2)\\cdot s^2=s^3/2=x$，两边乘 2 再开三次方。',
          calculation_slip: '-65.17 + (-16.73) + 2×(-415.0) = -81.90 - 830.0 = -911.9，符号别丢。',
        },
      },
      {
        id: 'c2',
        title: '实验 a、b、c 的现象解释',
        prompt: '实验 a 为什么 4 min 后 ΔT 基本不变？实验 b 说明 Al 与水反应吗？实验 c 前 3 min 升温、后走平的原因各是什么？',
        expectedKeywords: ['溶解度小', '平衡', '不反应', 'OH-', '量有限'],
        successFeedback: '准确！a 中 Ca(OH)₂ 溶解度小、反应①达平衡；b 中 Al 与水不反应；c 中 Al 与 OH⁻ 反应放热，3 min 后 OH⁻ 耗尽。',
        diagnostics: {
          missed_condition: '先看实验 a 的试剂：只有 CaO 和水，产物 Ca(OH)₂ 微溶，会覆盖在 CaO 表面。',
          wrong_model: '实验 b 的 ΔT≈0 不能解释为“反应很慢”，应明确填“不反应”。',
          tool_conversion_stuck: '把 a 和 b 对比：a 有 CaO 能放热但很快达平衡；b 没有 OH⁻，Al 不起反应；c 加入饱和石灰水提供少量 OH⁻，所以能反应一会儿但很快耗尽。',
          calculation_slip: '三空依次：Ca(OH)₂ 溶解度小、反应①达到平衡；不反应；Al 和溶液中的 OH⁻ 发生反应；OH⁻。',
        },
      },
      {
        id: 'c3',
        title: '实验 d 的选项与 e 的发热原理',
        prompt: '实验 d 中温度持续升高，为什么选项 A 不能解释？实验 e 的发热原理请按“反应①→③→H₂逸出→②→①”的链条口述。',
        expectedKeywords: ['没有CaO', '反应①不发生', '放热', 'H2逸出', 'OH-', '平衡右移', '升温'],
        successFeedback: '完整！d 中只有石灰乳没有 CaO，①不发生；e 中①②③耦合：气体逸出促③、③耗 OH⁻ 促②、②促①，均放热且升温加速。',
        diagnostics: {
          missed_condition: '回看表格 d 行：只有 Al 粉和石灰乳，没有 CaO 粉末，所以反应①根本不存在。',
          wrong_model: '不要把石灰乳当成 CaO；石灰乳是 Ca(OH)₂ 的悬浊液。',
          tool_conversion_stuck: '把 e 的链条写出来：① CaO+H₂O→Ca(OH)₂ 放热并供 OH⁻；③ Al+OH⁻+3H₂O→[Al(OH)₄]⁻+3/2H₂ 放热；H₂ 逸出促③右移；③耗 OH⁻ 促②（Ca(OH)₂ 溶解）右移；②耗 Ca(OH)₂ 促①右移；三步放热→升温→速率加快。',
          calculation_slip: '第（5）问只选一个字母：A。第（6）问要写到“气体逸出”“OH⁻ 浓度减小”“平衡右移”“放热”“升温加快”五个关键词。',
        },
      },
    ],
    closingSummary: [
      '盖斯定律先对齐目标方程的系数，再决定各已知方程乘几、加还是减；Ksp 换算先按化学计量比设浓度再代入表达式。',
      '实验对比抓“有没有反应物、有没有 OH⁻、量够不够”：a 达溶解平衡、b 不反应、c 的 OH⁻ 有限、d 无 CaO 故①不发生。',
      '自发热体系的本质是①②③三个放热反应通过 H₂ 逸出和 OH⁻ 消耗互相拉动，升温又加快速率，形成正反馈。',
    ],
    variantQuestion:
      '如果把实验 e 中的 CaO 粉末换成等质量的 Ca(OH)₂ 粉末，10 min 内的 ΔT 曲线会整体升高还是降低？请从反应①是否放热与 OH⁻ 来源两个角度口述理由。',
  },
}
