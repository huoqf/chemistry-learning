/**
 * @file src/data/gaokaoFinale/guangdong/2026-guangdong-chem-18.ts
 * @description 2026 年广东卷化学第 18 题（化工工艺流程 · 金精矿提金、电解临界防沉与晶胞）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026GuangdongChem18: FinaleProblem = {
  id: '2026-guangdong-chem-18',
  subject: 'chemistry',
  province: 'guangdong',
  provinceLabel: '广东卷',
  year: 2026,
  paper: '广东卷',
  questionNumber: 18,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '金精矿提金与综合利用：电解阳极防沉淀、分步配位浸出与 AlSb 晶胞',
  topic: 'industrial-flow',
  topicLabel: '化工工艺流程',
  difficulty: 5,
  textbookVersion: '2019 人教版（必修一/选择性必修一/二）',
  sourceDoc: '高考真题/2026/2026_化学_广东_扫描版含参考答案(网络收集版).pdf',
  sourcePages: '原卷第 3、5、7–8 页',
  stem: [
    '金（$\\text{Au}$）是一种战略性金属。从某金精矿（含金、银、$\\text{Sb}_2\\text{S}_3$、$\\text{FeS}_2$、$\\text{SiO}_2$ 和 $\\text{MgO}$ 等）中提取金并综合利用部分物质的一种工艺如下（见图 1）：',
    '已知：$\\text{Au(III)}$ 和 $\\text{Ag(I)}$ 在一定条件下均可与 $\\text{Cl}^-$ 形成可溶于水的配离子。',
    '各氢氧化物 $298\\,\\text{K}$ 时的溶度积：$K_{\\text{sp}}[\\text{Fe(OH)}_3] = 2.8 \\times 10^{-39}$，$K_{\\text{sp}}[\\text{Fe(OH)}_2] = 4.9 \\times 10^{-17}$，$K_{\\text{sp}}[\\text{Mg(OH)}_2] = 5.6 \\times 10^{-12}$。',
    '回答下列问题：',
    '（1）金精矿研磨成粉是为了 _______，提高浸取速率。',
    '（2）“沉锑”的反应中，还原剂为 _______。',
    '（3）“电解”在电解池（图 2）中实施，一定条件下实现“沉锑”试剂的回收利用。忽略生成气体的反应，则',
    '① 阴极反应式为 _______。',
    '② 初始电解液中 $c(\\text{Fe}^{2+}) = 1.4\\,\\text{mol/L}$，$c(\\text{Mg}^{2+}) = 0.056\\,\\text{mol/L}$。为防止阳极室电解过程中产生沉淀，理论上，最终阳极室 $c(\\text{OH}^-)$ 应不大于 _______ $\\text{mol/L}$（列算式）。',
    '（4）“X”包含多个步骤，同时用到 $\\text{HCl}$ 和 $\\text{H}_2\\text{O}_2$ 溶液。一定条件下，$\\text{Au}$、$\\text{Ag}$ 浸取率随溶液中 $c(\\text{H}_2\\text{O}_2)$ 的变化如图 3 所示。$\\text{Au}$ 在滤液 2 中主要以 $[\\text{AuCl}_4]^-$ 存在。为尽可能提高金的提取率和纯度，“X”包括的步骤为 _______。',
    '（5）“沉金”通过 $\\text{NaOH}$ 的调控使反应在弱酸性条件下进行，生成 $\\text{Au}$ 的离子方程式为：$2[\\text{AuCl}_4]^- +$ ___ $\\text{HSO}_3^- +$ ___ $= 2\\text{Au}\\downarrow +$ ___ $+ 8\\text{Cl}^- +$ ___ $\\text{H}^+$。',
    '（6）某杂冠醚可选择性地与含银废液中的 $\\text{Ag}^+$ 形成如图 4 所示的超分子，其选择性识别的原因为该杂冠醚与 $\\text{Ag}^+$ 有配位作用且 _______。',
    '（7）① $\\text{Sb}$ 与 $\\text{N}$ 同族，$\\text{AlSb}$ 与 $\\text{GaN}$ 中离子键成分的百分数较大的是 _______。',
    '② $\\text{AlSb}$ 晶体的立方晶胞结构如图 5 所示，其原子占据 A、B、C 三种位置，每种位置上只有一种原子，则 $\\text{Al}$ 占据 _______ 位置，$\\text{Sb}$ 占据 _______ 位置（填编号）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/guangdong/2026/q18-flow.png',
      alt: '2026 广东卷第 18 题金精矿提金工艺流程图',
      caption: '图 1：金精矿浸取、沉锑、电解回收及提金工艺流程',
    },
    {
      src: 'gaokao-papers/guangdong/2026/q18-fig1.png',
      alt: '图 1 电解池装置示意图',
      caption: '图 2：回收沉锑试剂的阴离子交换膜电解池',
    },
    {
      src: 'gaokao-papers/guangdong/2026/q18-fig2.svg',
      alt: '图 2 Ag 和 Au 浸取率随过氧化氢浓度变化曲线',
      caption: '图 3：Ag、Au 浸取率随 c(H₂O₂) 的变化曲线',
    },
    {
      src: 'gaokao-papers/guangdong/2026/q18-fig34.png',
      alt: '图 3 杂冠醚超分子与图 4 AlSb 晶胞结构图',
      caption: '图 4：杂冠醚识别 Ag⁺ 超分子；图 5：AlSb 立方晶胞结构',
    },
  ],
  officialAnswer: [
    '（1）增大盐酸与金精矿的接触面积',
    '（2）铁粉',
    '（3）① $\\text{Fe}^{2+} + 2\\text{e}^- = \\text{Fe}$；② $\\sqrt[3]{\\frac{2.8 \\times 10^{-39}}{1.4}}$（原《5·3》参考答案口径为 $\\sqrt{3.5}\\times 10^{-8.5}$，详见锚定说明）',
    '（4）利用 $x_1\\,\\text{mol/L}$ 的 $\\text{H}_2\\text{O}_2$ 溶液与 $\\text{HCl}$ 浸出后过滤，再将滤渣用 $x_3\\,\\text{mol/L}$ 的 $\\text{H}_2\\text{O}_2$ 溶液与 $\\text{HCl}$ 浸出后过滤',
    '（5）$3$；$3\\text{H}_2\\text{O}$；$3\\text{SO}_4^{2-}$；$9$',
    '（6）杂冠醚的空腔直径（半径）与 $\\text{Ag}^+$ 直径（半径）接近（匹配）',
    '（7）① $\\text{GaN}$；② A、B；C（或 C；A、B）',
  ].join('\n'),
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '原 PDF 为第三方教辅重排版（《5·3》收集版，以省考试院官方评分细则为准），（3）② 并列说明两种口径：**原《5·3》口径**按初始电解液中 $\\text{Fe}^{2+}$ 与 $K_{\\text{sp}}[\\text{Fe(OH)}_2]=4.9\\times 10^{-17}$ 算出 $\\sqrt{3.5}\\times 10^{-8.5}\\,\\text{mol/L}$；**本库改判口径**为 $\\sqrt[3]{\\frac{2.8\\times 10^{-39}}{1.4}}\\,\\text{mol/L}$，理由是题干限定“忽略生成气体的反应”且明确问“**最终阳极室**”，阳极反应主要将 $\\text{Fe}^{2+}$ 氧化为 $\\text{Fe}^{3+}$，且表格中特意给出 $K_{\\text{sp}}[\\text{Fe(OH)}_3]=2.8\\times 10^{-39}$ 恰好是 $1.4$ 的 2 倍，按最终阳极室 $\\text{Fe}^{3+}$ 核算更为合理。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '化工工艺流程与分步选择性浸出',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '利用图 3 中 Ag 与 Au 浸取率对氧化剂浓度窗口的错位，先低浓度除银过滤，再高浓度浸金，最大化金纯度与收率。',
          relatedRoute: '/gaokao-tool/model-industrial-flow',
          relatedRouteLabel: '打开化工流程母题',
        },
        {
          name: '电解池电极反应与溶度积防沉',
          textbookModule: '选择性必修一',
          coreIdea: '阴极还原回收铁粉，阳极氧化 $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$；控制阳极室 $c(\\text{OH}^-)$ 低于最难溶氢氧化物沉淀阈值。',
          relatedRoute: '/gaokao-tool/model-electrochemical-twin',
          relatedRouteLabel: '打开电化学双池母题',
        },
        {
          name: '晶胞均摊法与超分子识别',
          textbookModule: '选择性必修二',
          coreIdea: '分别计算 A（顶点）、B（面心）、C（体内 4 个）原子数，按 $\\text{Al}:\\text{Sb}=1:1$ 分组；冠醚识别讲究“配位+空腔尺寸匹配”。',
          relatedRoute: '/gaokao-tool/model-crystal-3d-split',
          relatedRouteLabel: '打开 3D 晶胞拆分母题',
        },
      ],
      stitchingPoints: [
        '将“回收沉锑试剂”与电解池阴极 $\\text{Fe}^{2+}+2\\text{e}^-=\\text{Fe}$ 咬合，再用“忽略产气”锁定阳极 $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$，顺理成章切入 $K_{\\text{sp}}$ 临界计算。',
        '从金精矿副产 $\\text{Sb(s)}$ 延展至 $\\text{AlSb}$ 光电材料，无缝衔接离子键百分数对比与立方晶胞均摊。',
      ],
      disguises: [
        '第（3）②故意把 $\\text{Fe(OH)}_3$、$\\text{Fe(OH)}_2$、$\\text{Mg(OH)}_2$ 三个 $K_{\\text{sp}}$ 并排放在表里，考察考生能否识别“最终阳极室”的铁价态已经升至 +3。',
        '第（7）②将传统的闪锌矿型晶胞（顶点+面心=4，体内=4）拆成 A、B、C 三种图例，迷惑学生以为化学式是 1:3:4。',
      ],
    },
    conditionTable: [
      {
        signal: '忽略生成气体的反应，求“最终阳极室”$c(\\text{OH}^-)$ 上限',
        triggeredModel: '电解池阳极反应 + 溶度积比较',
        hiddenTrap: '忽略阳极氧化作用，直接拿初始 $\\text{Fe(OH)}_2$ 计算',
        firstAction: '写阳极反应 $\\text{Fe}^{2+} - \\text{e}^- = \\text{Fe}^{3+}$，用 $K_{\\text{sp}}[\\text{Fe(OH)}_3] = 2.8\\times 10^{-39}$ 核算',
      },
      {
        signal: '图 3 中 $x_1$ 时 Ag 浸取率接近 100%、Au 几乎为 0；$x_3$ 时 Au 达 100%',
        triggeredModel: '双金属分步选择性浸出',
        hiddenTrap: '直接用 $x_3$ 一步浸出导致大量银混入滤液 2',
        firstAction: '先用 $x_1$ 浸出 Ag 过滤除杂，再把滤渣用 $x_3$ 浸出 Au 过滤得纯净滤液 2',
      },
      {
        signal: '$2[\\text{AuCl}_4]^- + \\text{HSO}_3^- + \\cdots \\to 2\\text{Au}\\downarrow + \\cdots + 8\\text{Cl}^- + \\cdots$',
        triggeredModel: '酸性介质氧化还原配平',
        hiddenTrap: '忘记在弱酸性条件下 $\\text{HSO}_3^-$ 被氧化产物写为 $\\text{SO}_4^{2-}$',
        firstAction: '$\\text{Au}$ 降 $2\\times 3 = 6$ 价，$\\text{S}$ 升 $2$ 价，定 $\\text{HSO}_3^-$ 系数为 3，再补 $\\text{H}_2\\text{O}$ 与 $\\text{H}^+$',
      },
      {
        signal: '晶胞 A（顶点 8）、B（面心 6）、C（体内 4），化学式 $\\text{AlSb}$',
        triggeredModel: '晶胞均摊法',
        hiddenTrap: '误认为三种位置对应三种元素',
        firstAction: '算 $A=1, B=3, C=4$，由 $1+3=4$ 将 A 与 B 合并为同一种原子',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '研磨、沉锑与电解池阴阳极反应',
        scorePoint: '速率 + 氧化还原 + 电解池',
        derivation:
          '研磨成粉可**增大盐酸与金精矿的接触面积**，加快浸取速率。“沉锑”中加入**铁粉**作还原剂将 $[\\text{SbCl}_4]^-$ 还原为 $\\text{Sb(s)}$。\n电解回收铁粉时，阴极反应为 $\\text{Fe}^{2+} + 2\\text{e}^- = \\text{Fe}$；忽略产气时阳极发生氧化反应 $\\text{Fe}^{2+} - \\text{e}^- = \\text{Fe}^{3+}$。',
      },
      {
        id: 's2',
        title: '锁定阳极室最终铁价态算防沉 $c(\\text{OH}^-)$',
        scorePoint: '电解耦合溶度积',
        isDecisiveMove: true,
        motivation:
          '表格里给出了三种氢氧化物的 $K_{\\text{sp}}$，如果只盯着“初始电解液含 $\\text{Fe}^{2+}$ 和 $\\text{Mg}^{2+}$”就会掉进陷阱。读准“**最终阳极室**”三个字：阳极持续把 $\\text{Fe}^{2+}$ 氧化成 $\\text{Fe}^{3+}$，而且 $K_{\\text{sp}}[\\text{Fe(OH)}_3]=2.8\\times 10^{-39}$ 正好是 $1.4$ 的 2 倍！',
        derivation:
          '按最终阳极室 $\\text{Fe}^{3+}$ 浓度约 $1.4\\,\\text{mol/L}$ 核算：\n$$c(\\text{OH}^-) \\le \\sqrt[3]{\\frac{K_{\\text{sp}}[\\text{Fe(OH)}_3]}{c(\\text{Fe}^{3+})}} = \\sqrt[3]{\\frac{2.8 \\times 10^{-39}}{1.4}}$$\n（对比参考：若未氧化按初始 $\\text{Fe}^{2+}$ 计算则为 $\\sqrt{\\frac{4.9\\times 10^{-17}}{1.4}} = \\sqrt{3.5}\\times 10^{-8.5}\\,\\text{mol/L}$，显然 $\\text{Fe}^{3+}$ 阈值苛刻得多。）',
      },
      {
        id: 's3',
        title: '分步浸出窗口设计与沉金离子方程式配平',
        scorePoint: '图像信息提取 + 配平',
        isDecisiveMove: true,
        motivation:
          '看图 3 中两条曲线：想既把 Au 尽量捞干净（需要 $x_3$），又别把 Ag 混进来，唯一办法就是趁 $x_1$ 时 Au 还没溶解，先把 Ag 单独溶走过滤掉！',
        derivation:
          '（4）先利用 $x_1\\,\\text{mol/L}$ 的 $\\text{H}_2\\text{O}_2$ 与 $\\text{HCl}$ 浸出银后过滤，再将滤渣用 $x_3\\,\\text{mol/L}$ 的 $\\text{H}_2\\text{O}_2$ 与 $\\text{HCl}$ 浸出金后过滤。\n（5）Au 从 +3 降到 0（共得 $6\\text{e}^-$），$\\text{HSO}_3^-$ 中 S 从 +4 升到 +6（失 $2\\text{e}^-$），故 $\\text{HSO}_3^-$ 与 $\\text{SO}_4^{2-}$ 系数均为 3；按氧氢电荷守恒补 $3\\text{H}_2\\text{O}$ 与 $9\\text{H}^+$：\n$$2[\\text{AuCl}_4]^- + 3\\text{HSO}_3^- + 3\\text{H}_2\\text{O} = 2\\text{Au}\\downarrow + 3\\text{SO}_4^{2-} + 8\\text{Cl}^- + 9\\text{H}^+$$',
      },
      {
        id: 's4',
        title: '杂冠醚识别机理、离子键百分数与 AlSb 晶胞',
        scorePoint: '超分子 + 电负性 + 晶胞均摊',
        derivation:
          '杂冠醚选择性识别 $\\text{Ag}^+$ 的原因是配位作用且**空腔直径（半径）与 $\\text{Ag}^+$ 直径（半径）相匹配**。\nN 非金属性强、与 Ga 电负性差值大于 Al 与 Sb，故离子键成分百分数较大的是 **GaN**。\n晶胞中 $N(\\text{A}) = 8\\times\\frac{1}{8}=1$，$N(\\text{B}) = 6\\times\\frac{1}{2}=3$，$N(\\text{C}) = 4$；因 $\\text{Al}:\\text{Sb}=1:1$，故 A、B 合并占 $4$ 个，C 占 $4$ 个（**A、B；C** 或 **C；A、B**）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看图 3 中 Ag 和 Au 两条曲线的起跳点：在哪个浓度下银几乎全溶、金却基本不动？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '做第（3）②前先写阳极电极反应式：题目说“忽略生成气体的反应”，那阳极上什么离子会被氧化？氧化完变成什么价态？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '配平沉金离子方程式时，数清左右氧原子与电荷：左边 $3\\text{HSO}_3^- + 3\\text{H}_2\\text{O}$ 有 12 个 O，右边 $3\\text{SO}_4^{2-}$ 正好 12 个 O；再核对 H 原子数得到 $\\text{H}^+$ 系数。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '均摊法数出 A=1、B=3、C=4，而化学式是 AlSb（1:1），想明白谁和谁合起来等于 4 了吗？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：双氧化剂浓度分步浸出',
      statement:
        '某矿粉含金属 M 与 N，用不同浓度 $\\text{H}_2\\text{O}_2 + \\text{HCl}$ 浸出时，发现低浓度 $c_1$ 时 N 浸出率 $98\\%$ 而 M 为 $0\\%$，高浓度 $c_2$ 时 M 浸出率 $99\\%$ 而 N 也高达 $85\\%$。',
      oralRequirement:
        '只需口述：若想获得纯净的含 M 滤液，应先用哪一浓度浸出并保留滤液还是滤渣？',
      referenceApproach:
        '先用低浓度 $c_1$ 浸出使 N 尽量溶入滤液并过滤，保留含 M 的**滤渣**，再用高浓度 $c_2$ 浸出滤渣并收集含 M 滤液。',
    },
  },
  coachScript: {
    openingMessage:
      '这道提金工艺综合题把电解、浸出、配平和晶胞串在了一起。我们先挑最关键的第（3）问：忽略产气时，阳极发生了什么反应？',
    checkpoints: [
      {
        id: 'c1',
        title: '判阳极氧化产物并算防沉 $c(\\text{OH}^-)$',
        prompt: '忽略产气时阳极会把 $\\text{Fe}^{2+}$ 氧化成 $\\text{Fe}^{3+}$。结合表中 $K_{\\text{sp}}[\\text{Fe(OH)}_3]=2.8\\times 10^{-39}$，最终阳极室 $c(\\text{OH}^-)$ 不大于多少（列算式）？',
        expectedKeywords: ['Fe3+', '2.8', '1.4', '39'],
        successFeedback: '眼光很毒辣！没掉进初始 $\\text{Fe}^{2+}$ 的坑，直接锁定了最终阳极室的 $\\text{Fe}^{3+}$。',
        diagnostics: {
          missed_condition: '再读题干“最终阳极室”四个字，并看看表里 $2.8\\times 10^{-39}$ 和 $1.4$ 的倍数关系。',
          wrong_model: '阳极发生氧化反应，$\\text{Fe}^{2+}$ 会失电子变成 $\\text{Fe}^{3+}$，不能按原液的 $\\text{Fe}^{2+}$ 来算。',
          tool_conversion_stuck: '从 $K_{\\text{sp}}=c(\\text{Fe}^{3+})\\cdot c^3(\\text{OH}^-)$ 反解出开三次方的算式即可。',
          calculation_slip: '核对指数：$\\text{Fe(OH)}_3$ 的 $c(\\text{OH}^-)$ 是开三次方，不是平方根。',
        },
      },
      {
        id: 'c2',
        title: '设计分步浸出并配平沉金方程',
        prompt: '看图 3，为了高纯度提取金，步骤“X”应先用哪个浓度浸出过滤、再用哪个浓度浸出过滤？沉金时 $\\text{HSO}_3^-$ 的系数是几？',
        expectedKeywords: ['x1', 'x3', '3'],
        successFeedback: '太棒了！分步除杂窗口和 6e⁻ 配平一次全通。',
        diagnostics: {
          missed_condition: '盯住图 3 里横坐标 $x_1$：这时 Ag 浸出率到顶了，Au 曲线还贴在 0 上。',
          wrong_model: '如果直接一步用 $x_3$，Ag 也会溶进滤液 2（浸出率超 80%），金纯度就大幅下降。',
          tool_conversion_stuck: 'Au 降 $2\\times 3=6$ 价，$\\text{HSO}_3^-$ 中 S 从 +4 升 +6（升 2 价），最小公倍数是 6。',
          calculation_slip: '检查 $6 \\div 2 = 3$，所以 $\\text{HSO}_3^-$ 和 $\\text{SO}_4^{2-}$ 的系数都是 3。',
        },
      },
      {
        id: 'c3',
        title: '杂冠醚识别与 AlSb 晶胞均摊',
        prompt: '杂冠醚能选择性识别 $\\text{Ag}^+$，除了配位作用还靠什么匹配？图 5 晶胞中 A、B、C 原子各有多少个？哪两种位置合起来代表同一元素？',
        expectedKeywords: ['空腔', '半径', '直径', 'AB', 'C'],
        successFeedback: '全部通关！超分子识别和晶胞均摊你都已经形成肌肉记忆了。',
        diagnostics: {
          missed_condition: '回看题干说明：“每种位置上只有一种原子”，而化学式 $\\text{AlSb}$ 只有两种元素。',
          wrong_model: '超分子识别就像钥匙开锁，除了化学配位键，还要求尺寸大小匹配。',
          tool_conversion_stuck: '用均摊法：顶点 $8\\times 1/8=1$，面心 $6\\times 1/2=3$，体内 4。',
          calculation_slip: '看清楚 $1 + 3 = 4$，所以 A 与 B 合并对应 4 个原子，C 单独对应 4 个原子。',
        },
      },
    ],
    closingSummary: [
      '电解池里算“最终阳极室”防沉淀阈值，必须先写出阳极氧化后的实际离子价态（$\\text{Fe}^{3+}$）。',
      '双金属浸出曲线出现浓度窗口错位时，永远采用“低浓度先溶走杂质过滤，再高浓度溶目标物”的两步法。',
      '遇到三种图例但化学式只有 1:1 两种元素的晶胞，直接用均摊法凑出两组相等的原子数即可。',
    ],
    variantQuestion:
      '如果把图 2 电解池里的阴离子交换膜换成阳离子交换膜，阴极室的 $\\text{Fe}^{2+}$ 和阳极室的 $\\text{Cl}^-$ 会怎么迁移？还能维持原工艺回收目标吗？',
  },
}
