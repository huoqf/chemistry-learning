/**
 * @file src/data/gaokaoFinale/zhejiang/2026-zhejiang-jan-chem-18.ts
 * @description 2026 年浙江 1 月选考化学第 18 题（化学反应原理 · CO 催化氧化与多步活化能路径选择）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026ZhejiangJanChem18: FinaleProblem = {
  id: '2026-zhejiang-jan-chem-18',
  subject: 'chemistry',
  province: 'zhejiang',
  provinceLabel: '浙江卷',
  year: 2026,
  paper: '浙江1月卷',
  questionNumber: 18,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: 'Pt 催化 CO 氧化制 CO₂：盖斯叠加、熵变判据与低能垒路径重排',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修一/二）',
  sourceDoc: '高考真题/2026/2026_化学_浙江1月_含参考答案.pdf',
  sourcePages: '原卷第 5–6 页 / 参考答案第 8 页',
  stem: [
    '某小组想用 $\\text{CO}$ 制取 $\\text{CO}_2$，反应如下：',
    'I. $\\text{CO}_2(\\text{g}) + \\text{H}_2(\\text{g}) \\rightleftharpoons \\text{CO}(\\text{g}) + \\text{H}_2\\text{O}(\\text{g}) \\quad \\Delta H_1 = +41\\,\\text{kJ}\\cdot\\text{mol}^{-1} \\quad K_1$',
    'II. $2\\text{H}_2(\\text{g}) + \\text{O}_2(\\text{g}) = 2\\text{H}_2\\text{O}(\\text{g}) \\quad \\Delta H_2 = -484\\,\\text{kJ}\\cdot\\text{mol}^{-1} \\quad K_2$',
    'III. $\\text{CO}(\\text{g}) + \\dfrac{1}{2}\\text{O}_2(\\text{g}) = \\text{CO}_2(\\text{g}) \\quad \\Delta H_3 \\quad K_3$',
    '请回答：',
    '（1）① $\\Delta H_3 =$ _______ $\\text{kJ}\\cdot\\text{mol}^{-1}$。',
    '② 某同学在常温常压下，往 $\\text{CO}$ 与 $\\text{O}_2$ 以体积比为 $2:1$ 混合至密闭体系中，放置数年后却发现几乎无 $\\text{CO}_2$。该同学认为是该反应的平衡常数 $K_3$ 极小导致的，你认为该同学的说法 _______（“正确”或“错误”），设计实验验证你的结论：_______（简述即可）。',
    '（2）$\\text{Pt}$ 因其原子结构特点，有良好的催化活性，是催化小分子反应的优异催化剂。某小组在 $250\\,^\\circ\\text{C}$ 条件下，用 $\\text{Pt}$ 催化 $\\text{CO}$ 制取 $\\text{CO}_2$，反应如下：',
    'IV. $\\text{CO}(\\text{g}) \\to \\text{CO}^*$',
    'V. $\\text{O}_2(\\text{g}) \\to \\text{O}_2^* \\to 2\\text{O}^*$',
    'VI. $\\text{O}^* + \\text{CO}^* \\to \\text{O}\\cdots\\text{CO}^*$（过渡态）',
    'VII. $\\text{O}\\cdots\\text{CO}^* \\to \\text{CO}_2^*$',
    'VIII. $\\text{CO}_2^* \\to \\text{CO}_2(\\text{g})$',
    '① $\\text{Pt}$（原子序数 78），位于元素周期表第 _______ 周期 _______ 族。',
    '② 反应 IV 的 $\\Delta S$ _______ $0$（填“$>$”“$<$”或“$=$”）。',
    '③ 在图中画出 $\\text{CO}_2^*$ 位置（虚线框内）。',
    '（3）某小组在其他条件不变的情况下采取某种措施，使反应温度由 $250\\,^\\circ\\text{C}$ 降为 $30\\,^\\circ\\text{C}$，相关反应如下：',
    '| 序号 | 反应 | $E_{\\text{a}} / (\\text{kJ}\\cdot\\text{mol}^{-1})$ |',
    '| :--- | :--- | :--- |',
    '| a | $\\text{CO}^* \\to \\text{C}^* + \\text{O}^*$ | 144 |',
    '| b | $\\text{O}_2(\\text{g}) \\to \\text{O}_2^* \\to 2\\text{O}^*$ | 101 |',
    '| c | $\\text{O}^* + \\text{H}^* \\to \\text{OH}^*$ | 56 |',
    '| d | $\\text{CO}(\\text{g}) \\to \\text{CO}^*$ | 48 |',
    '| e | $\\text{O}_2\\text{H}^* \\to \\text{O}^* + \\text{OH}^*$ | 40 |',
    '| f | $\\text{O}^* + \\text{CO}^* \\to \\text{O}\\cdots\\text{CO}^* \\to \\text{CO}_2^*$ | 39 |',
    '| g | $\\text{O}_2(\\text{g}) + \\text{H}^* \\to \\text{O}_2\\text{H}^*$ | 24 |',
    '| h | $\\text{H}_2(\\text{g}) \\to \\text{H}_2^* \\to 2\\text{H}^*$ | 15 |',
    '| i | $\\text{OH}^* + \\text{H}^* \\to \\text{H}_2\\text{O}^* \\to \\text{H}_2\\text{O}(\\text{g})$ | 14 |',
    '① 该研究小组采取的措施是 _______。',
    '② 请选出合理的反应并排序，补全反应历程：_______ $\\to \\text{CO}_2^* \\to \\text{CO}_2(\\text{g})$（填序号）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/zhejiang/2026-jan/q18-energy.svg',
      alt: '2026 浙江 1 月卷第 18 题 Pt 催化 CO 氧化能垒图（含待作答虚线框）',
      caption: '图 1：250 ℃ 下 Pt 催化 CO 氧化反应能量变化示意图',
    },
  ],
  officialAnswer: [
    '（1）① $-283$；② 错误；点燃混合气体（或加入催化剂），将产物通入澄清石灰水检验是否生成 $\\text{CO}_2$',
    '（2）① 第六周期；$\\text{VIII}$；② $<$；③ 画在过渡态 $\\text{O}\\cdots\\text{CO}^*$ 的下方即可（见答案配图）',
    '（3）① 通入（或加入）适量 $\\text{H}_2$；② $\\text{hgef}$（或含 $\\text{d}$、$\\text{i}$ 的完整顺序如 $\\text{dhgefi}$，满足 $\\text{d}$ 在 $\\text{f}$ 前、$\\text{i}$ 在 $\\text{e}$ 后即可）',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/zhejiang/2026-jan/q18-ans-energy.svg',
      alt: '2026 浙江 1 月卷第 18 题 CO2* 位置参考答案图',
      caption: '答案配图：CO₂* 能量平台位于过渡态 O···CO* 下方（反应 VII 放热）',
    },
  ],
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '已对照 2026_化学_浙江1月_含参考答案.pdf（原卷第 5–6 页 / 参考答案第 8 页）核验：原卷第 5 页反应 I 旁平衡常数误印为 K₂，已修正为 K₁；第 8 页官方答案简版漏印第(3)①文字，结合第(3)②步骤 h（H₂(g)→H₂*→2H*）与 i（OH*+H*→H₂O(g)）独立确认措施为「通入（或加入）适量 H₂」。盖斯定律验算：1/2×(-484) - (+41) = -242 - 41 = -283 kJ·mol⁻¹。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '盖斯定律叠加与动力学/热力学区分',
          textbookModule: '选择性必修一',
          coreIdea: '利用已知反应系数倍乘相减求目标 $\\Delta H_3$，并用实验区分“平衡常数太小（热力学）”与“活化能太高速率慢（动力学）”。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开盖斯定律母题',
        },
        {
          name: '多步催化能垒表筛选与低活化能路径拼接',
          textbookModule: '选择性必修一',
          coreIdea: '舍弃高能垒解离步（如 $\\text{b}$ 的 $101\\,\\text{kJ}\\cdot\\text{mol}^{-1}$），利用助剂 $\\text{H}_2$ 裂解出 $\\text{H}^*$ 走 $\\text{O}_2\\text{H}^*$ 接力低能垒通道。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开反应原理综合母题',
        },
        {
          name: '过渡金属周期表位置定位',
          textbookModule: '选择性必修二',
          coreIdea: '利用第六周期稀有气体 Rn（86 号）倒推 78 号 Pt 位于第六周期第 VIII 族（第 10 列）。',
          relatedRoute: '/gaokao-tool/model-element-periodic-property',
          relatedRouteLabel: '打开元素位构性母题',
        },
      ],
      stitchingPoints: [
        '将常温不反应的宏观现象同时挂载“热力学 $K_3$”和“动力学 $E_{\\text{a}}$”双视角，要求学生用点燃/加催化剂实验一击证伪。',
        '用 9 行活化能表格把 $\\text{H}_2$ 作为隐藏“分子剪刀”引入表面反应，先避开 $101\\,\\text{kJ}\\cdot\\text{mol}^{-1}$ 的 $\\text{O}_2$ 直接解离，再通过 $\\text{i}$ 步再生水汽收尾。',
      ],
      disguises: [
        '表格里混入了干扰步 $\\text{a}$（$\\text{CO}^*$ 直接断键 $144\\,\\text{kJ}\\cdot\\text{mol}^{-1}$）和 $\\text{c}$（$\\text{O}^*+\\text{H}^*\\to\\text{OH}^*$ $56\\,\\text{kJ}\\cdot\\text{mol}^{-1}$），专治不看数值盲目串联的惯性思维。',
      ],
    },
    conditionTable: [
      {
        signal: '常温混合数年几乎无 $\\text{CO}_2$，同学归因于 $K_3$ 极小',
        triggeredModel: '动力学速率 vs 热力学限度辨析',
        hiddenTrap: '只答“错误”，漏掉设计实验（点燃或加催化剂并检验 $\\text{CO}_2$）',
        firstAction: '催化剂/点燃不改 $K_3$ 却能骤提速率：只要能检出 $\\text{CO}_2$ 就直接推翻“$K_3$ 极小”',
      },
      {
        signal: '反应 IV：$\\text{CO}(\\text{g}) \\to \\text{CO}^*$',
        triggeredModel: '吸附过程的熵变判据',
        hiddenTrap: '混淆脱附与吸附方向，误填 $\\Delta S > 0$',
        firstAction: '自由气态分子被束缚在固体表面 → 混乱度减小 → $\\Delta S < 0$',
      },
      {
        signal: '温度从 $250\\,^\\circ\\text{C}$ 降至 $30\\,^\\circ\\text{C}$，表含步骤 $\\text{b}(101)$ 与 $\\text{g}(24)$、$\\text{e}(40)$',
        triggeredModel: '低能垒接力路径筛选',
        hiddenTrap: '误选原始路线 $\\text{b}(101)$ 或无意义的裂解步 $\\text{a}(144)$',
        firstAction: '找能替代 $\\text{O}_2 \\to 2\\text{O}^*$ 的更低能垒入口：由 $\\text{h}(15)$ 提供 $\\text{H}^*$，经 $\\text{g}(24) \\to \\text{e}(40)$ 绕开 $\\text{b}$',
      },
      {
        signal: '补全历程至 $\\text{CO}_2^* \\to \\text{CO}_2(\\text{g})$',
        triggeredModel: '催化中间体接力闭环',
        hiddenTrap: '排错先后顺序，把 $\\text{e}$ 放在 $\\text{g}$ 前面或漏掉 $\\text{f}$',
        firstAction: '按物种前后衔接待消去项：$\\text{H}_2 \\xrightarrow{\\text{h}} 2\\text{H}^* \\xrightarrow{\\text{g}} \\text{O}_2\\text{H}^* \\xrightarrow{\\text{e}} \\text{O}^* + \\text{OH}^* \\xrightarrow{\\text{f}} \\text{CO}_2^*$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '盖斯定律求 $\\Delta H_3$ 与动力学证伪实验',
        scorePoint: '热化学叠加 + 速率/限度辨析',
        derivation:
          '目标反应 III 可由 $\\frac{1}{2}\\times\\text{II} - \\text{I}$ 得到：\n$$\\Delta H_3 = \\frac{1}{2} \\times (-484) - (+41) = -242 - 41 = -283\\,\\text{kJ}\\cdot\\text{mol}^{-1}$$\n常温下几乎无 $\\text{CO}_2$ 是因为未达活化能导致反应速率极慢（动力学因素），而非 $K_3$ 极小，故该同学说法**错误**。验证方案：点燃混合气体（或加入催化剂），将产物通入澄清石灰水检验是否产生 $\\text{CO}_2$。',
      },
      {
        id: 's2',
        title: '定位 Pt 周期表位置并补画能垒图 $\\text{CO}_2^*$',
        scorePoint: '周期表分区 + 过渡态能量关系',
        derivation:
          '第六周期稀有气体 Rn 为 86 号，$86 - 78 = 8$，故 Pt 位于第六周期第 $10$ 列，即**第六周期第 VIII 族**。\n反应 IV 为气态 $\\text{CO}$ 吸附到催化剂表面，混乱度减小，故 $\\Delta S < 0$。\n过渡态 $\\text{O}\\cdots\\text{CO}^*$ 能量高于中间体 $\\text{CO}_2^*$，因此在虚线框内只需将 $\\text{CO}_2^*$ 平台画在 $\\text{O}\\cdots\\text{CO}^*$ 之下即可（见答案配图）。',
      },
      {
        id: 's3',
        title: '从活化能表绕开高能垒步 $\\text{b}$ 拼接低温历程',
        scorePoint: '多步催化能垒表筛选',
        isDecisiveMove: true,
        motivation:
          '温度能从 $250\\,^\\circ\\text{C}$ 骤降到 $30\\,^\\circ\\text{C}$，决速步活化能必须大幅下降！原来卡脖子的是 $\\text{b}$（$101\\,\\text{kJ}\\cdot\\text{mol}^{-1}$），只要往表里扫一眼谁能低能垒切开 $\\text{O}_2$，立刻就能抓住需要 $\\text{H}^*$ 的 $\\text{g}(24)$ 与 $\\text{e}(40)$——措施是加 $\\text{H}_2$，顺序顺藤摸瓜就排出来了。',
        derivation:
          '采取的措施：**通入（或加入）适量 $\\text{H}_2$**。\n反应前后物种衔接如下：\n- **h**（$15$）：$\\text{H}_2(\\text{g}) \\to \\text{H}_2^* \\to 2\\text{H}^*$\n- **g**（$24$）：$\\text{O}_2(\\text{g}) + \\text{H}^* \\to \\text{O}_2\\text{H}^*$\n- **e**（$40$）：$\\text{O}_2\\text{H}^* \\to \\text{O}^* + \\text{OH}^*$\n- **f**（$39$）：$\\text{O}^* + \\text{CO}^* \\to \\text{O}\\cdots\\text{CO}^* \\to \\text{CO}_2^*$\n（配 $\\text{d}$ 步提供 $\\text{CO}^*$、$\\text{i}$ 步消耗 $\\text{OH}^*+\\text{H}^*\\to\\text{H}_2\\text{O}(\\text{g})$），核心排序为 **hgef**（或完整写 **dhgefi**，只需满足 d 在 f 前、i 在 e 后）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '目标反应 III 里 $\\text{CO}$ 在左边、$\\text{CO}_2$ 在右边、$\\text{O}_2$ 系数是 $\\frac{1}{2}$：怎么用 I 和 II 消去 $\\text{H}_2$ 和 $\\text{H}_2\\text{O}$？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '催化剂和点燃只改变反应速率，不改变平衡常数 $K_3$。想想怎样用一句话设计实验推翻“$K_3$ 极小”？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '温度能降到 $30\\,^\\circ\\text{C}$，说明绕开了活化能 $101$ 的步骤 b。去表里找另一个消耗 $\\text{O}_2(\\text{g})$ 且能垒低得多的步骤！',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '把选出的字母按“上一步产物 = 下一步反应物”接龙一遍：$\\text{h}$ 产出 $\\text{H}^*$ 给 $\\text{g}$，$\\text{g}$ 产出 $\\text{O}_2\\text{H}^*$ 给谁？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：比较新旧路径的决速步能垒',
      statement:
        '在上述 Pt 催化 $\\text{CO}$ 氧化体系中，加入适量 $\\text{H}_2$ 后，新路径（$\\text{dhgefi}$）的决速步是哪一步？相比原路径（含步骤 $\\text{b}$），决速步活化能降低了多少 $\\text{kJ}\\cdot\\text{mol}^{-1}$？',
      oralRequirement:
        '只需口述：（1）新路径活化能最大的步骤序号；（2）决速步活化能下降值。',
      referenceApproach:
        '在 $\\text{d}(48)$、$\\text{h}(15)$、$\\text{g}(24)$、$\\text{e}(40)$、$\\text{f}(39)$、$\\text{i}(14)$ 中，若仅比较表面转化步为 **e**（$40$），计入吸附步 **d** 则为 **d**（$48$）；相比原路径步骤 $\\text{b}$（$101$），表面决速步活化能降低 $61\\,\\text{kJ}\\cdot\\text{mol}^{-1}$（计入吸附步则降低 $53\\,\\text{kJ}\\cdot\\text{mol}^{-1}$）。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先热热身：用反应 I 和 II 算出 $\\Delta H_3$，再判断“常温几乎无 $\\text{CO}_2$ 是因为 $K_3$ 极小”对不对？',
    checkpoints: [
      {
        id: 'c1',
        title: '盖斯计算与动力学/热力学区分',
        prompt: '写出 $\\Delta H_3$ 数值，判断该同学说法对错，并给出一句验证实验方案。',
        expectedKeywords: ['-283', '错误', '点燃', '催化剂'],
        successFeedback: '非常精准！点燃或加催化剂检出 CO₂，直接证伪了“平衡常数极小”。',
        diagnostics: {
          missed_condition: '注意目标反应 III 的 $\\text{O}_2$ 系数是 $\\frac{1}{2}$，所以 $\\Delta H_2$ 要先除以 2。',
          wrong_model: '常温下几乎不反应是活化能高、速率慢导致的，不能把锅甩给平衡常数 $K_3$。',
          tool_conversion_stuck: '列式：$\\Delta H_3 = \\frac{1}{2}\\Delta H_2 - \\Delta H_1$，实验只需触发反应并检验产物 $\\text{CO}_2$。',
          calculation_slip: '核对符号：$-242 - 41 = -283$，别漏掉负号。',
        },
      },
      {
        id: 'c2',
        title: '定位 Pt 位置与判定吸附熵变',
        prompt: '78 号 Pt 位于第几周期第几族？反应 IV（$\\text{CO}(\\text{g}) \\to \\text{CO}^*$）的 $\\Delta S$ 大于还是小于 0？',
        expectedKeywords: ['六', 'VIII', '<'],
        successFeedback: '稳准狠！记住 CO₂* 平台画在过渡态 O···CO* 下方即可。',
        diagnostics: {
          missed_condition: '记住第六周期稀有气体 Rn 是 86 号，往回数 8 列就是第 10 列（VIII 族）。',
          wrong_model: '气体被固定在催化剂表面，分子自由度下降，熵变必然为负（$<0$）。',
          tool_conversion_stuck: '第 8、9、10 列统称第 VIII 族；混乱度减小即 $\\Delta S < 0$。',
          calculation_slip: '核对原子序数差：$86 - 78 = 8$，对应第 18 - 8 = 10 列。',
        },
      },
      {
        id: 'c3',
        title: '从活化能表推断助剂与排序路径',
        prompt: '为了绕开高能垒步 b（101），小组通入了什么气体？请按顺序写出接通 $\\text{CO}_2^*$ 的关键步骤字母序列。',
        expectedKeywords: ['H2', 'h', 'g', 'e', 'f'],
        successFeedback: '三关全过！读表找低能垒捷径的直觉已经拉满了。',
        diagnostics: {
          missed_condition: '表中步 h 的反应物是 $\\text{H}_2(\\text{g})$，它生成的 $\\text{H}^*$ 正是低能垒步 g 的钥匙。',
          wrong_model: '不要硬选步 b（$101$）或步 a（$144$），要找能耗更低的 $\\text{O}_2\\text{H}^*$ 过渡通道。',
          tool_conversion_stuck: '按物种接龙：$\\text{h}(\\text{出 H}^*)$ → $\\text{g}(\\text{出 O}_2\\text{H}^*)$ → $\\text{e}(\\text{出 O}^*)$ → $\\text{f}(\\text{出 CO}_2^*)$。',
          calculation_slip: '检查字母顺序：必须先有 g 才有 $\\text{O}_2\\text{H}^*$ 给 e 反应，所以是 hgef。',
        },
      },
    ],
    closingSummary: [
      '遇到“混合久置不反应”，第一时间区分热力学（$K$）和动力学（$E_{\\text{a}}$），用点燃或加催化剂检出产物即可快速证伪。',
      '气体在固体表面吸附必伴随自由度降低（$\\Delta S < 0$），能垒图中中间体一定位于过渡态下方。',
      '多步催化表格排序题的核心是“避开高能垒死胡同（步 b）+ 物种首尾接龙消元（h→g→e→f）”。',
    ],
    variantQuestion:
      '如果第（3）问不给 $\\text{H}_2$ 而改为加入少量 $\\text{H}_2\\text{O}(\\text{g})$，结合表中的哪一步逆反应也能产生 $\\text{OH}^*$ 或 $\\text{H}^*$？先口述思路。',
  },
}
