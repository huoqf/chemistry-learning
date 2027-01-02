/**
 * @file src/data/gaokaoFinale/shandong/2026-shandong-chem-20.ts
 * @description 2026 年山东卷化学第 20 题（化学反应原理 · 液相酯交换耦合多重平衡与片段守恒）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026ShandongChem20: FinaleProblem = {
  id: '2026-shandong-chem-20',
  subject: 'chemistry',
  province: 'shandong',
  provinceLabel: '山东卷',
  year: 2026,
  paper: '山东卷',
  questionNumber: 20,
  totalScore: 12,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '液相酯交换多重平衡：先拐先平判焓变、片段守恒秒解与商值放缩',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修一/三）',
  sourceDoc: '高考真题/2026/2026_化学_山东_解析版.pdf',
  sourcePages: '原卷第 4 页 / 解析第 13–14 页',
  stem: [
    '液相酯交换反应（如反应 I）是生产化工产品的重要途径，各相关反应如下所示。回答下列问题：',
    '（1）$\\text{B}$ 的系统命名为 _______。',
    '（2）初始投料只有 $\\text{A}$ 和 $\\text{B}$，且均为 $1\\,\\text{mol}$，不同温度下 $\\text{A}$ 转化率随反应时间的变化如图 2 所示，则 $\\Delta H_1$ _______ $0$（填“$>$”或“$<$”）；实验证明 $|\\Delta H_1|$ 很小，从化学键变化角度分析，其原因是 _______。已知 $T_1$ 温度下，反应达平衡时，$\\text{C}$ 物质的量 $n(\\text{C})$ 为 $\\dfrac{1}{3}\\,\\text{mol}$，反应 I 的平衡常数 $K_1 =$ _______。',
    '（3）$T_1$ 温度下，向上述液相平衡体系中加入一定量的 $\\text{CH}_3\\text{OH}$，发生反应 II 与反应 III（见图 1）。液相体系重新达平衡后，$\\text{D}$ 物质的量 $n(\\text{D})$ 为 $0.5\\,\\text{mol}$，则 $\\text{A}$ 物质的量 $n(\\text{A}) =$ _______ $\\text{mol}$，$\\text{E}$ 物质的量 $n(\\text{E}) =$ _______ $\\text{mol}$。',
    '（4）将（3）中平衡体系记为①；同温下，向①中加入一定量惰性溶剂，达新的平衡体系②；或不加入惰性溶剂，仅降低一定温度，达新的平衡体系③。相较于①，若②及③中 $\\text{C}$ 与 $\\text{A}$ 物质的量之比 $\\dfrac{n(\\text{C})}{n(\\text{A})}$ 均增大至同一数值，则三个平衡体系按 $n(\\text{E})$ 由大到小的排序为 _______（填编号），$\\text{D}$ 与 $\\text{B}$ 物质的量之比 $\\dfrac{n(\\text{D})}{n(\\text{B})}$ 最小值对应的平衡体系为 _______（填编号）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/shandong/2026/q20-reactions.svg',
      alt: '2026 山东卷第 20 题液相酯交换反应 I、II、III 的结构方程式',
      caption: '图 1：反应 I（碳酸乙烯酯 A + 1,2-丁二醇 B）、反应 II 与反应 III 结构方程式',
    },
    {
      src: 'gaokao-papers/shandong/2026/q20-curve.svg',
      alt: '2026 山东卷第 20 题不同温度 T1 和 T2 下 A 转化率随反应时间的变化曲线',
      caption: '图 2：初始投料 n(A)=n(B)=1 mol 时，T₁ 与 T₂ 温度下 A 转化率–反应时间曲线',
    },
  ],
  officialAnswer: [
    '（1）1,2-丁二醇',
    '（2）$<$；反应中断裂的化学键与形成的化学键的种类和数目相同；$\\dfrac{1}{4}$（或 $0.25$）',
    '（3）$0.5$；$0.3$',
    '（4）③①②（或 ③ $>$ ① $>$ ②）；②',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026_化学_山东_解析版.pdf（原卷第 4 页 / 解析第 13–14 页）逐项核验并通过独立片段守恒复算：第(2)问 K₁ = (1/3)²/(2/3)² = 1/4；第(3)问由乙二醇片段守恒 n(A)+n(D)=1 得 n(A)=0.5，代入 K₁ 得 n(C)/n(B)=1/4，结合 1,2-丁二醇片段守恒 n(B)+n(C)=1 得 n(B)=0.8、n(C)=0.2，再由碳酸酯基守恒 n(A)+n(C)+n(E)=1 得 n(E)=1-0.5-0.2=0.3 mol；第(4)问降温使反应 II/III 正移、稀释使 II/III 逆移，故 n(E)：③>①>②；由 n(D)/n(B) = K₁ / [n(C)/n(A)]，①与②同温 K₁ 等但 ② 的 n(C)/n(A) 更大故 ②<①，②与③的 n(C)/n(A) 等但 ③ 降温 K₁ 增大故 ③>②，最小值必为 ②。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '先拐先平判焓变与平衡移动',
          textbookModule: '选择性必修一',
          coreIdea: '利用“先拐先平温度高”判定 $T_1 > T_2$，再由升温转化率降低判定 $\\Delta H_1 < 0$；结合体积稀释与温度变化分析多重平衡移向。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开反应原理综合母题',
        },
        {
          name: '化学键变化与反应热大小关系',
          textbookModule: '选择性必修一',
          coreIdea: '酯交换反应中发生断键与成键的种类与数目完全对称，正负键能几乎相抵，因此 $|\\Delta H_1|$ 极小。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开反应热与键能母题',
        },
        {
          name: '酯交换官能团守恒与有机命名',
          textbookModule: '选择性必修三',
          coreIdea: '将复杂分子看作“乙二醇片段”“1,2-丁二醇片段”“碳酸酯基片段”三个不灭积木，瞬间避开三元耦合方程组。',
          relatedRoute: '/gaokao-tool/model-organic-mechanism',
          relatedRouteLabel: '打开有机断键母题',
        },
      ],
      stitchingPoints: [
        '第（3）问表面是三个可逆反应互相耦合（需要设 $a, b, c$ 三个变量解方程组），实则是“三大有机片段守恒”的降维打击题。',
        '第（4）问把平衡常数 $K_1$ 拆解为两个物质的量比值的乘积：$K_1 = \\frac{n(\\text{C})}{n(\\text{A})} \\cdot \\frac{n(\\text{D})}{n(\\text{B})}$，瞬间把变量关系化为一眼看穿的代数式。',
      ],
      disguises: [
        '用液相有机酯交换反应 I/II/III 吓唬学生，其实等分子反应里体系体积 $V$ 全都能直接约掉！',
        '故意在（4）里塞入“$\\text{C}$ 与 $\\text{A}$ 之比均增大至同一数值”这一抽象约束，诱使学生硬算，其实只须把它当成已知固定分母放进 $K_1$。',
      ],
    },
    conditionTable: [
      {
        signal: '图 2 中 $T_1$ 曲线先达到平台且转化率更低',
        triggeredModel: '先拐先平数值大与勒夏特列原理',
        hiddenTrap: '误以为平台高的 $T_2$ 温度更高，导致 $\\Delta H_1$ 符号判反',
        firstAction: '先写 $T_1 > T_2$，升温 A 转化率下降 → 平衡逆移 → 正反应放热（$\\Delta H_1 < 0$）',
      },
      {
        signal: '加 $\\text{CH}_3\\text{OH}$ 后同时存在反应 I、II、III，给 $n(\\text{D})=0.5\\,\\text{mol}$',
        triggeredModel: '三大有机基团片段守恒',
        hiddenTrap: '盲目设 $a, b, c$ 解三元分式方程，既慢又极易算错',
        firstAction: '立写三行守恒：$n(\\text{A})+n(\\text{D})=1$、$n(\\text{B})+n(\\text{C})=1$、$n(\\text{A})+n(\\text{C})+n(\\text{E})=1$',
      },
      {
        signal: '同温加惰性溶剂稀释（②） vs 降温（③）',
        triggeredModel: '液相反应系数和判稀释移向 + 温度改 $K$',
        hiddenTrap: '误以为惰性溶剂在液相里不影响平衡（气相恒容才不影响，液相稀释等同减压！）',
        firstAction: '液相稀释时浓度均等比例变小，使分子数减小的反应 II/III（$3 \\to 2$）逆向移动，故 $n(\\text{E})$ 减小',
      },
      {
        signal: '比较②③①中 $\\dfrac{n(\\text{D})}{n(\\text{B})}$ 最小值',
        triggeredModel: '平衡常数因子拆分法',
        hiddenTrap: '试图单独比较 $n(\\text{D})$ 与 $n(\\text{B})$ 各自变化方向',
        firstAction: '重写 $K_1 = \\frac{n(\\text{C})}{n(\\text{A})} \\cdot \\frac{n(\\text{D})}{n(\\text{B})} \\implies \\frac{n(\\text{D})}{n(\\text{B})} = K_1 \\div \\frac{n(\\text{C})}{n(\\text{A})}$，再两两对比',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '命名 B、先拐先平判焓变并计算 $K_1$',
        scorePoint: '醇命名 + 图像分析 + 平衡常数',
        derivation:
          '① $\\text{B}$ 主链 4 个碳，1、2 位各连一个羟基，系统命名为 **1,2-丁二醇**。\n② 图 2 中 $T_1$ 先达到平衡，说明 $T_1 > T_2$；$T_1$ 平衡时 $\\text{A}$ 转化率低于 $T_2$，说明升温平衡逆移，正反应放热，故 $\\Delta H_1 < 0$。\n③ 酯交换过程中，断裂的化学键与形成的化学键种类和数目完全相同，键能几乎抵消，因此 $|\\Delta H_1|$ 很小。\n④ 初始 $n(\\text{A})=n(\\text{B})=1\\,\\text{mol}$，平衡 $n(\\text{C})=n(\\text{D})=\\frac{1}{3}\\,\\text{mol}$，$n(\\text{A})=n(\\text{B})=\\frac{2}{3}\\,\\text{mol}$。反应 I 液相分子数不变，体积 $V$ 约去：\n$$K_1 = \\frac{(1/3)(1/3)}{(2/3)(2/3)} = \\frac{1}{4}$$',
      },
      {
        id: 's2',
        title: '三大有机片段守恒一键解出 $n(\\text{A})$ 与 $n(\\text{E})$',
        scorePoint: '物料/原子团守恒 + $K_1$ 耦合',
        isDecisiveMove: true,
        motivation:
          '面对三个同时发生的酯交换反应，如果按常规三段式设 $a, b, c$ 会把人绕晕。换个视角看每个反应的“积木守恒”：乙二醇骨架构件只存在于 A 和 D 中，1,2-丁二醇构件只存在于 B 和 C 中，碳酸酯基只存在于 A、C、E 中——三行小学加法直接破题！',
        derivation:
          '初始投料为 $n_0(\\text{A})=1\\,\\text{mol}$、$n_0(\\text{B})=1\\,\\text{mol}$：\n- 乙二醇片段守恒：$n(\\text{A}) + n(\\text{D}) = 1 \\implies n(\\text{A}) = 1 - 0.5 = \\mathbf{0.5\\,\\text{mol}}$；\n- 代入 $T_1$ 下恒定的 $K_1 = \\frac{n(\\text{C})n(\\text{D})}{n(\\text{A})n(\\text{B})} = \\frac{1}{4}$，因 $n(\\text{A})=n(\\text{D})=0.5$ 直接约去，得 $\\frac{n(\\text{C})}{n(\\text{B})} = \\frac{1}{4}$；\n- 1,2-丁二醇片段守恒：$n(\\text{B}) + n(\\text{C}) = 1 \\implies n(\\text{C}) = 0.2\\,\\text{mol}$，$n(\\text{B}) = 0.8\\,\\text{mol}$；\n- 碳酸酯基片段守恒：$n(\\text{A}) + n(\\text{C}) + n(\\text{E}) = 1 \\implies n(\\text{E}) = 1 - 0.5 - 0.2 = \\mathbf{0.3\\,\\text{mol}}$。',
      },
      {
        id: 's3',
        title: '排序 $n(\\text{E})$ 并用 $K_1$ 商值拆分锁定最小值',
        scorePoint: '多重平衡移向 + 代数商值放缩',
        isDecisiveMove: true,
        motivation:
          '第（4）问给出 $\\frac{n(\\text{C})}{n(\\text{A})}$ 这个看似怪异的比值，其实是出题人亲手递过来的钥匙：只要把 $K_1$ 改写成两个比值的乘积，就能立刻看出 $\\frac{n(\\text{D})}{n(\\text{B})} = K_1 \\div \\frac{n(\\text{C})}{n(\\text{A})}$，根本不需要硬算各物质的量！',
        derivation:
          '① **排序 $n(\\text{E})$**：反应 II、III 均满足 $\\Delta H < 0$ 且溶质分子数减少（$3 \\to 2$）。降温（③）使平衡 II、III 正向移动，故 $n(\\text{E})$ 增大（③ $>$ ①）；同温加入惰性溶剂稀释（②），等价于减压，平衡 II、III 逆向移动，故 $n(\\text{E})$ 减小（② $<$ ①）。综上：**③①②**。\n② **比值 $\\frac{n(\\text{D})}{n(\\text{B})}$ 最小值**：由 $K_1 = \\frac{n(\\text{C})}{n(\\text{A})}\\cdot\\frac{n(\\text{D})}{n(\\text{B})}$ 得：\n$$\\frac{n(\\text{D})}{n(\\text{B})} = \\frac{K_1}{n(\\text{C})/n(\\text{A})}$$\n- ① 与 ② 同温（$K_1$ 相同），② 的 $\\frac{n(\\text{C})}{n(\\text{A})}$ 更大，故 ② $<$ ①；\n- ② 与 ③ 的 $\\frac{n(\\text{C})}{n(\\text{A})}$ 相同，③ 降温且 $\\Delta H_1 < 0$ 使体系③的 $K_1$ 大于体系②的 $K_1$，故 ③ $>$ ②。\n因此最小值对应的平衡体系为 **②**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看图 2：$T_1$ 和 $T_2$ 哪条曲线更早进入水平平台？由此能推出谁的温度更高？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '第（3）问不要设 $a, b, c$！找一找整个体系里，哪两种分子各自独享“乙二醇片段”，从而相加一定等于 $1\\,\\text{mol}$？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '液相反应里“加入惰性溶剂”不是恒容充惰性气体，它会把所有溶质浓度同比例稀释——这会导致 $3 \\to 2$ 的反应向哪边移动？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '把 $K_1 = \\frac{n(\\text{C})n(\\text{D})}{n(\\text{A})n(\\text{B})}$ 拆成 $\\frac{n(\\text{C})}{n(\\text{A})} \\times \\frac{n(\\text{D})}{n(\\text{B})}$，再两两对比①②和②③的大小。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：将温度 $T_1$ 下平衡体系③改为升温',
      statement:
        '在第（4）问中，若将体系③的“降低一定温度”改为“升高一定温度”，并设法使 $\\frac{n(\\text{C})}{n(\\text{A})}$ 仍与体系②相等，此时体系②和体系③中 $\\frac{n(\\text{D})}{n(\\text{B})}$ 哪一个更小？',
      oralRequirement:
        '只需口述：（1）升温对 $K_1$ 的影响方向；（2）固定分母 $\\frac{n(\\text{C})}{n(\\text{A})}$ 后，②与③谁的比值更小？',
      referenceApproach:
        '因为反应 I 正反应放热（$\\Delta H_1 < 0$），升温会使 $K_1$ 减小，即体系③的 $K_1$ 小于体系②的 $K_1$；当分母 $\\frac{n(\\text{C})}{n(\\text{A})}$ 相同时，分子越小比值越小，因此体系③的 $\\frac{n(\\text{D})}{n(\\text{B})}$ 更小。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先热热身：看图 2 中 $T_1$ 和 $T_2$ 两条曲线，哪个温度更高？由此判断 $\\Delta H_1$ 是大于 0 还是小于 0？顺便算出 $K_1$。',
    checkpoints: [
      {
        id: 'c1',
        title: '先拐先平判焓变与求平衡常数 K₁',
        prompt: '判断 $\\Delta H_1$ 符号（> 或 < 0），解释为何 $|\\Delta H_1|$ 很小，并算出 $T_1$ 下的 $K_1$。',
        expectedKeywords: ['<', '化学键', '1/4', '0.25'],
        successFeedback: '起手非常漂亮！先拐先平和 K₁ = 1/4 都一次拿下。',
        diagnostics: {
          missed_condition: '注意图 2 中 $T_1$ 更早拐弯达平，所以 $T_1 > T_2$。',
          wrong_model: '升温时 $\\text{A}$ 的转化率反而下降，说明升温平衡逆移，正反应是放热反应。',
          tool_conversion_stuck: '平衡时 $n(\\text{C})=n(\\text{D})=1/3$，$n(\\text{A})=n(\\text{B})=2/3$，体积 $V$ 直接约掉。',
          calculation_slip: '检查分数：$(1/3)^2 \\div (2/3)^2 = 1/4$，别忘了分子分母各有两个物种相乘。',
        },
      },
      {
        id: 'c2',
        title: '用三大有机片段守恒秒解 n(A) 与 n(E)',
        prompt: '不用设三个未知数！试着用“乙二醇片段、1,2-丁二醇片段、碳酸酯基片段”守恒，算出 $n(\\text{D})=0.5$ 时的 $n(\\text{A})$ 和 $n(\\text{E})$。',
        expectedKeywords: ['0.5', '0.3'],
        successFeedback: '太丝滑了！片段守恒直接把三元方程组降维成了小学生加减法。',
        diagnostics: {
          missed_condition: '温度仍在 $T_1$ 下，所以平衡常数 $K_1 = 1/4$ 依然严格成立。',
          wrong_model: '不需要列三个反应各自转化量，直接按“原子团进出总量不变”列守恒。',
          tool_conversion_stuck: '先算 $n(\\text{A})=1-0.5=0.5$；代入 $K_1$ 得 $n(\\text{C})/n(\\text{B})=1/4$；再算 $n(\\text{E})=1-n(\\text{A})-n(\\text{C})$。',
          calculation_slip: '由 $n(\\text{B})+n(\\text{C})=1$ 且 $n(\\text{C})/n(\\text{B})=1/4$，得 $n(\\text{C})=0.2$，所以 $n(\\text{E})=1-0.5-0.2=0.3$。',
        },
      },
      {
        id: 'c3',
        title: '排序 n(E) 并拆分 K₁ 锁定最小值',
        prompt: '稀释（②）和降温（③）各使反应 II、III 怎么移动？给出 $n(\\text{E})$ 从大到小排序，并说出 $n(\\text{D})/n(\\text{B})$ 最小值对应哪个体系。',
        expectedKeywords: ['③①②', '②'],
        successFeedback: '三关全通！你已经完全掌握了山东反应原理压轴题的降维解法。',
        diagnostics: {
          missed_condition: '这是液相反应，加入惰性溶剂会稀释所有溶质浓度，效果等价于气相减压。',
          wrong_model: '反应 II、III 都是 $3 \\to 2$ 的溶质分子数减小反应，稀释使平衡逆移，$n(\\text{E})$ 减小而非不变。',
          tool_conversion_stuck: '把 $K_1$ 写成 $\\frac{n(\\text{C})}{n(\\text{A})}\\cdot\\frac{n(\\text{D})}{n(\\text{B})}$，两两比较①②和②③即可。',
          calculation_slip: '同温 ① 与 ② 比，② 分母 $\\frac{n(\\text{C})}{n(\\text{A})}$ 更大故商更小；③ 降温 $K_1$ 增大故 ③ $>$ ②。',
        },
      },
    ],
    closingSummary: [
      '液相酯交换多重平衡题别硬列三段式，抓住三大有机片段守恒（乙二醇、丁二醇、碳酸酯基）就能一步降维。',
      '记住关键区别：恒容充惰性气体不改变气相平衡，但液相加入惰性溶剂会等比例稀释溶质，等价于减压。',
      '题目特意给出某个奇怪比值（如 $\\frac{n(\\text{C})}{n(\\text{A})}$）时，立刻将平衡常数 $K_1$ 拆成比值乘积，答案自然浮出水面。',
    ],
    variantQuestion:
      '在第（3）问重新达平衡后，如果此时再往体系中额外滴入少量纯 $\\text{D}$（乙二醇），你预测 $n(\\text{C})/n(\\text{B})$ 这个比值会变大、变小还是不变？先口述判断依据。',
  },
}
