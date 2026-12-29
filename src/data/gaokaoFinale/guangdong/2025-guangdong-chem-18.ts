/**
 * @file src/data/gaokaoFinale/guangdong/2025-guangdong-chem-18.ts
 * @description 2025 年广东卷化学第 18 题（化工工艺流程 · 多金属精矿绿色冶炼、反钙钛矿晶胞与电解池设计）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025GuangdongChem18: FinaleProblem = {
  id: '2025-guangdong-chem-18',
  subject: 'chemistry',
  province: 'guangdong',
  provinceLabel: '广东卷',
  year: 2025,
  paper: '广东卷',
  questionNumber: 18,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '多金属精矿绿色冶铁：高压沉铁、控 pH 沉铝、疏水萃取与反钙钛矿晶胞',
  topic: 'industrial-flow',
  topicLabel: '化工工艺流程',
  difficulty: 5,
  textbookVersion: '2019 人教版（必修一/选择性必修一/二）',
  sourceDoc: '高考真题/广东/2025年高考化学试卷（广东卷）（解析卷）.docx',
  sourcePages: '原卷第 16–20 页',
  stem: [
    '我国是金属材料生产大国，绿色生产是必由之路。一种从多金属精矿中提取 $\\text{Fe}$、$\\text{Cu}$、$\\text{Ni}$ 等并探究新型绿色冶铁方法的工艺如下（见图 1）。',
    '已知：多金属精矿中主要含有 $\\text{Fe}$、$\\text{Al}$、$\\text{Cu}$、$\\text{Ni}$、$\\text{O}$ 等元素。$298\\,\\text{K}$ 时溶度积常数：$K_{\\text{sp}}[\\text{Fe(OH)}_3] = 2.8\\times 10^{-39}$、$K_{\\text{sp}}[\\text{Al(OH)}_3] = 1.3\\times 10^{-33}$、$K_{\\text{sp}}[\\text{Cu(OH)}_2] = 2.2\\times 10^{-20}$、$K_{\\text{sp}}[\\text{Ni(OH)}_2] = 5.5\\times 10^{-16}$。',
    '（1）“酸浸”中，提高浸取速率的措施有 _______（写一条）。',
    '（2）“高压加热”时，生成 $\\text{Fe}_2\\text{O}_3$ 的离子方程式为：_______。',
    '（3）“沉铝”时，pH 最高可调至 _______（溶液体积变化可忽略）。已知：“滤液 1”中 $c(\\text{Cu}^{2+}) = 0.022\\,\\text{mol/L}$，$c(\\text{Ni}^{2+}) = 0.042\\,\\text{mol/L}$。',
    '（4）“选择萃取”中，镍形成如图 2 所示的配合物。镍易进入有机相的原因有 _______（填标号）。',
    'A. 镍与 N、O 形成配位键　　B. 配位时 $\\text{Ni}^{2+}$ 被还原　　C. 配合物与水能形成分子间氢键　　D. 烷基链具有疏水性',
    '（5）$\\text{Ni}_x\\text{Cu}_y\\text{N}_z$ 晶体的立方晶胞中原子所处位置如图 3 所示。已知：同种位置原子相同，相邻原子间的最近距离之比 $d_{\\text{Ni}-\\text{Cu}} : d_{\\text{Ni}-\\text{N}} = \\sqrt{2} : 1$，则 $x : y : z =$ _______；晶体中与 $\\text{Cu}$ 原子最近且等距离的原子的数目为 _______。',
    '（6）① “$700\\,^\\circ\\text{C}$ 加热”步骤中，混合气体中仅加少量 $\\text{H}_2$，但借助工业合成氨的逆反应，可使 $\\text{Fe}$ 不断生成。该步骤发生反应的化学方程式为 _______ 和 _______。',
    '② “电解”时，$\\text{Fe}_2\\text{O}_3$ 颗粒分散于溶液中，以 $\\text{Fe}$ 片、石墨棒为电极，画出电解池示意图并做相应标注。',
    '③ 与传统高炉炼铁工艺相比，上述两种新型冶铁方法所体现“绿色化学”思想的共同点是 _______（写一条）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/guangdong/2025/q18-flow.png',
      alt: '2025 广东卷第 18 题多金属精矿提取工艺流程图',
      caption: '图 1：多金属精矿提取 Fe、Cu、Ni 及绿色冶铁工艺流程',
    },
    {
      src: 'gaokao-papers/guangdong/2025/q18-ni-complex.png',
      alt: '2025 广东卷第 18 题 Ni 配合物结构图',
      caption: '图 2：“选择萃取”中形成的 Ni 配合物结构',
    },
    {
      src: 'gaokao-papers/guangdong/2025/q18-crystal.png',
      alt: '2025 广东卷第 18 题 NixCuyNz 立方晶胞图',
      caption: '图 3：NixCuyNz 立方晶胞原子位置示意图',
    },
  ],
  officialAnswer: [
    '（1）搅拌（或粉碎多金属精矿、适当升温、增大酸浓度等）',
    '（2）$4\\text{Fe}^{2+} + \\text{O}_2 + 4\\text{H}_2\\text{O} \\xlongequal[\\Delta]{\\text{高压}} 2\\text{Fe}_2\\text{O}_3\\downarrow + 8\\text{H}^+$',
    '（3）$5$（或 $5.0$）',
    '（4）AD',
    '（5）$3:1:1$；$12$',
    '（6）① $2\\text{NH}_3 \\xrightleftharpoons[\\text{催化剂}]{700\\,^\\circ\\text{C}} \\text{N}_2 + 3\\text{H}_2$；$\\text{Fe}_2\\text{O}_3 + 3\\text{H}_2 \\xlongequal{700\\,^\\circ\\text{C}} 2\\text{Fe} + 3\\text{H}_2\\text{O}$',
    '② 见下方解析图（石墨棒接电源正极作阳极，Fe 片接电源负极作阴极，电解液为分散有 $\\text{Fe}_2\\text{O}_3$ 颗粒的 $\\text{NaOH}$ 溶液）',
    '③ 不产生 $\\text{CO}_2$、$\\text{CO}$ 等含碳污染物（无污染物产生，低碳环保）',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/guangdong/2025/q18-ans-electrolysis.png',
      alt: '电解 Fe₂O₃ 颗粒分散于 NaOH 溶液的电解池示意图',
      caption: '解析图 1：第（6）② 问新型电解冶铁池参考装置图',
    },
  ],
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2025 广东卷解析卷并直接从 DOCX 嵌入公式 WMF 核实原卷表格 4 个精确 $K_{\\text{sp}}$ 值：（2）原子（Fe 4=4、O 6=6、H 8=8）与电荷（+8=+8）守恒；（3）由 $K_{\\text{sp}}[\\text{Cu(OH)}_2]=2.2\\times 10^{-20}$ 算得 $c(\\text{OH}^-)=\\sqrt{2.2\\times 10^{-20}/0.022}=10^{-9}\\,\\text{mol/L}$，对应 $\\text{pH}=5$；（5）面心到顶点 $\\frac{\\sqrt{2}}{2}a$，面心到体心 $\\frac{1}{2}a$，距离比恰好为 $\\sqrt{2}:1$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '化工流程浸出、氧化沉铁与分步沉淀',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '利用 $\\text{SO}_2$ 还原酸浸将铁转化为 $\\text{Fe}^{2+}$，再经高压通氧氧化为 $\\text{Fe}_2\\text{O}_3$；沉铝上限由溶度积最小的 $\\text{Cu}^{2+}$ 开始沉淀临界点决定。',
          relatedRoute: '/gaokao-tool/model-industrial-flow',
          relatedRouteLabel: '打开化工流程母题',
        },
        {
          name: '反钙钛矿立方晶胞几何与配位数',
          textbookModule: '选择性必修二',
          coreIdea: '通过相邻原子最近距离比反推各元素在顶点、面心、体心的占位，再用均摊法算组成比和配位数。',
          relatedRoute: '/gaokao-tool/model-crystal-3d-split',
          relatedRouteLabel: '打开 3D 晶胞拆解母题',
        },
        {
          name: '电解池电极极性设计',
          textbookModule: '选择性必修一',
          coreIdea: '要把 $\\text{Fe}_2\\text{O}_3$ 还原为 $\\text{Fe}$，须让 $\\text{Fe}$ 片作阴极接电源负极，惰性石墨棒作阳极接电源正极。',
          relatedRoute: '/gaokao-tool/model-electrochemical-twin',
          relatedRouteLabel: '打开电化学双生母题',
        },
      ],
      stitchingPoints: [
        '将“选择萃取”中 Ni 的疏水长链配合物直接衔接终端产品 $\\text{Ni}_x\\text{Cu}_y\\text{N}_z$ 的反钙钛矿立方晶胞分析，实现溶液化学与晶体几何无缝切换。',
        '用 $\\text{Fe}_2\\text{O}_3$ 分叉出“氢还原 + 氨分解耦合”与“碱性悬浮液电解”两条绿色冶铁新路径，对比传统高炉 CO 还原。',
      ],
      disguises: [
        '图 1 “酸浸”特意通入 $\\text{SO}_2$，暗示浸取液里的铁主要以 **$\\text{Fe}^{2+}$** 存在，从而在（2）问中让 $\\text{O}_2$ 把 $\\text{Fe}^{2+}$ 氧化为 $\\text{Fe}_2\\text{O}_3$。',
        '（5）问晶胞图不直接标注哪个球代表什么元素，而是给出距离比 $d_{\\text{Ni}-\\text{Cu}} : d_{\\text{Ni}-\\text{N}} = \\sqrt{2} : 1$ 作为几何密码。',
      ],
    },
    conditionTable: [
      {
        signal: '酸浸通入 $\\text{SO}_2$，后续在 $\\text{pH}=3.0$ 通空气高压加热得 $\\text{Fe}_2\\text{O}_3$',
        triggeredModel: '还原性酸浸与高压氧化沉铁配平',
        hiddenTrap: '把反应物写成 $\\text{Fe}^{3+}$（未考虑 $\\text{SO}_2$ 还原作用）',
        firstAction: '锁定 $\\text{Fe}^{2+}$ 为铁源，按 $\\text{Fe}^{2+}\\to\\text{Fe}^{3+}$ 失 1e⁻、$\\text{O}_2$ 得 4e⁻ 配平 $4\\text{Fe}^{2+}+\\text{O}_2+4\\text{H}_2\\text{O}=2\\text{Fe}_2\\text{O}_3\\downarrow+8\\text{H}^+$',
      },
      {
        signal: '沉铝防 $\\text{Cu}^{2+}$($0.022\\,\\text{mol/L}$)、$\\text{Ni}^{2+}$($0.042\\,\\text{mol/L}$) 沉淀',
        triggeredModel: '溶度积开始沉淀 pH 上限',
        hiddenTrap: '错用 $\\text{Ni(OH)}_2$ 的 $K_{\\text{sp}}$ 计算',
        firstAction: '先比两者：$\\text{Cu(OH)}_2$ $K_{\\text{sp}}$ 小 4 个数量级先沉淀，代 $0.022\\times c^2(\\text{OH}^-)=2.2\\times 10^{-20}$ 得 $\\text{pH}=5$',
      },
      {
        signal: 'Ni 配合物含两个吡啶环、两个磺酸根与多条 $\\text{C}_9\\text{H}_{19}/\\text{C}_{10}\\text{H}_{21}$ 链',
        triggeredModel: '配合物电中性与相似相溶（疏水性）',
        hiddenTrap: '误选“C. 与水形成氢键有利于进入有机相”',
        firstAction: '判断正负电荷抵消（$\\text{Ni}^{2+}$ 未被还原，排除 B），选配位键稳定（A）与长烷基疏水（D）',
      },
      {
        signal: '晶胞中距离比 $d_{\\text{Ni}-\\text{Cu}} : d_{\\text{Ni}-\\text{N}} = \\sqrt{2} : 1$',
        triggeredModel: '立方晶胞几何距离与均摊法',
        hiddenTrap: '把顶点和体心互换（两者对面心距离不同）',
        firstAction: '记距离：面心—顶点 $= \\frac{\\sqrt{2}}{2}a$，面心—体心 $= \\frac{1}{2}a$，比值恰好 $\\sqrt{2}:1$ → 面心 Ni、顶点 Cu、体心 N',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '高压氧化沉铁配平与“沉铝”最高 pH 计算',
        scorePoint: '氧化还原配平 + 溶度积计算',
        derivation:
          '① 酸浸通入还原剂 $\\text{SO}_2$ 后，溶液中铁主要以 $\\text{Fe}^{2+}$ 存在；通空气高压加热发生：\n$$4\\text{Fe}^{2+} + \\text{O}_2 + 4\\text{H}_2\\text{O} \\xlongequal[\\Delta]{\\text{高压}} 2\\text{Fe}_2\\text{O}_3\\downarrow + 8\\text{H}^+$$\n② 比较 $\\text{Cu}^{2+}$ 与 $\\text{Ni}^{2+}$ 开始沉淀的 pH：$K_{\\text{sp}}[\\text{Cu(OH)}_2]$ 更小，故由 $\\text{Cu}^{2+}$ 决定上限：\n$$c(\\text{OH}^-) = \\sqrt{\\frac{2.2 \\times 10^{-20}}{0.022}} = 10^{-9}\\,\\text{mol/L} \\Rightarrow \\text{pH} = \\mathbf{5}$$',
      },
      {
        id: 's2',
        title: '萃取配合物分析与反钙钛矿晶胞解码',
        scorePoint: '配合物性质 + 晶胞几何计算',
        isDecisiveMove: true,
        motivation:
          '看到距离比 $\\sqrt{2}:1$ 时，立刻把它放进边长为 $a$ 的立方体里找一对同公共原子（Ni）相连的边长：面心到顶点是半条面对角线 $\\frac{\\sqrt{2}}{2}a$，面心到体心是半条棱长 $\\frac{1}{2}a$，二者一除恰好是 $\\sqrt{2}:1$！三个原子的座位瞬间锁死。',
        derivation:
          '① 萃取配合物中两个磺酸根带 2 个负电荷与 $\\text{Ni}^{2+}$ 恰好电中性（未被还原，B 错）；与水形成氢键会增大水溶性（C 错），故易入有机相原因为 **AD**。\n② 晶胞解码：公共原子 **Ni 在面心**（$6\\times \\frac{1}{2}=3$），**Cu 在顶点**（$8\\times \\frac{1}{8}=1$），**N 在体心**（$1$），故 $x:y:z = \\mathbf{3:1:1}$。\n③ 顶点 Cu 周围被 8 个相邻晶胞共享，每个晶胞内与其最近（距离 $\\frac{\\sqrt{2}}{2}a$）的面心 Ni 有 3 个，每个面心被 2 个晶胞共享，故最近等距原子数为 $8 \\times 3 \\times \\frac{1}{2} = \\mathbf{12}$。',
      },
      {
        id: 's3',
        title: '两条绿色冶铁新路径与电解池绘制',
        scorePoint: '化学方程式 + 电解池装置设计',
        isDecisiveMove: true,
        motivation:
          '画电解池时只盯住一个铁律：**金属阳离子/氧化物得电子被还原一定发生在阴极（接电源负极）**！因此把目标产物 $\\text{Fe}$ 片接短线（负极），惰性电极石墨棒接长线（正极），电解质容器标明 $\\text{Fe}_2\\text{O}_3$、$\\text{NaOH}$ 即可满分。',
        derivation:
          '① $700\\,^\\circ\\text{C}$ 耦合反应：$2\\text{NH}_3 \\xrightleftharpoons[\\text{催化剂}]{700\\,^\\circ\\text{C}} \\text{N}_2 + 3\\text{H}_2$、$\\text{Fe}_2\\text{O}_3 + 3\\text{H}_2 \\xlongequal{700\\,^\\circ\\text{C}} 2\\text{Fe} + 3\\text{H}_2\\text{O}$。\n② 电解池示意图见解析图 1：电源短线（负极）连 Fe 片，长线（正极）连石墨棒，电解质标注 $\\text{Fe}_2\\text{O}_3$、$\\text{NaOH}$。\n③ 绿色化学共同点：相比传统高炉炼铁，**不产生 $\\text{CO}_2$、$\\text{CO}$ 等含碳污染物**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '看流程左端“酸浸”时通入了还原性气体 $\\text{SO}_2$，那么浸取液里的铁主要是 $\\text{Fe}^{2+}$ 还是 $\\text{Fe}^{3+}$？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '算“沉铝”最高 pH 前先比较 $K_{\\text{sp}}[\\text{Cu(OH)}_2]=2.2\\times 10^{-20}$ 和 $K_{\\text{sp}}[\\text{Ni(OH)}_2]=5.5\\times 10^{-16}$，谁先沉淀？用谁算？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '立方晶胞里，面心到顶点的距离和面心到体心的距离分别是多少 $a$？哪个比哪个等于 $\\sqrt{2}:1$？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '画电解池示意图时核对三要素：① 电源长正短负画对了吗？② Fe 片接负极了吗？③ 电解质标清 $\\text{Fe}_2\\text{O}_3$ 与 $\\text{NaOH}$ 了吗？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：Cu₃N 型（反 ReO₃ 型）晶胞配位数',
      statement:
        '某立方晶胞中，N 原子位于顶点，Cu 原子位于棱心，体心空缺。',
      oralRequirement:
        '只需口述：（1）晶胞化学式；（2）与顶点 N 原子最近且等距离的 Cu 原子数目。',
      referenceApproach:
        'N 为 $8\\times 1/8=1$，Cu 为 $12\\times 1/4=3$，化学式为 $\\text{Cu}_3\\text{N}$；与顶点 N 最近（距离 $a/2$）的 Cu 沿三维 $\\pm x, \\pm y, \\pm z$ 方向共 **6** 个。',
    },
  },
  coachScript: {
    openingMessage:
      '这道绿色冶铁综合题融合了流程、萃取和晶胞。先看（2）和（3）：高压氧化沉铁前通了 $\\text{SO}_2$，所以反应物是什么离子？沉铝时最高 pH 不能超过多少？',
    checkpoints: [
      {
        id: 'c1',
        title: '沉铁离子方程式与沉铝最高 pH',
        prompt: '请写出“高压加热”时生成 $\\text{Fe}_2\\text{O}_3$ 的离子方程式，并算出“沉铝”最高可调到的 pH（以 $\\text{Cu(OH)}_2$ 临界为准）。',
        expectedKeywords: ['4Fe2+', 'O2', '2Fe2O3', '5'],
        successFeedback: '非常精准！既没漏 $\\text{SO}_2$ 的还原作用，也一眼算出了 $\\text{pH}=5$。',
        diagnostics: {
          missed_condition: '酸浸通入了 $\\text{SO}_2$，铁是以 $\\text{Fe}^{2+}$ 形态进入高压加热炉的。',
          wrong_model: '同时含 $\\text{Cu}^{2+}$ 和 $\\text{Ni}^{2+}$ 时，先沉淀的 $\\text{Cu}^{2+}$ 决定 pH 上限。',
          tool_conversion_stuck: '算 $c(\\text{OH}^-) = \\sqrt{2.2\\times 10^{-20} / 0.022} = 10^{-9}\\,\\text{mol/L}$。',
          calculation_slip: '$c(\\text{OH}^-)=10^{-9}$ 对应 $c(\\text{H}^+)=10^{-5}$，所以 pH 是多少？',
        },
      },
      {
        id: 'c2',
        title: '萃取原因与反钙钛矿晶胞解码',
        prompt: '镍配合物易入有机相选什么（ABCD 多选）？晶胞中 $d_{\\text{Ni-Cu}}:d_{\\text{Ni-N}}=\\sqrt{2}:1$，$x:y:z$ 是多少？Cu 的配位数呢？',
        expectedKeywords: ['AD', '3:1:1', '12'],
        successFeedback: '漂亮！距离比秒杀三原子占位，配位数 12 也一次算对。',
        diagnostics: {
          missed_condition: '两个磺酸根带 $-2$ 价刚好平衡 $\\text{Ni}^{2+}$，所以 Ni 没有被还原。',
          wrong_model: '与水形成氢键会更亲水而不是亲有机相，所以 C 错。',
          tool_conversion_stuck: '面心到顶点 $=\\frac{\\sqrt{2}}{2}a$，面心到体心 $=\\frac{1}{2}a$，公共原子 Ni 必在面心。',
          calculation_slip: '顶点 Cu 与周围面心 Ni 等距，就像金属立方最密堆积一样共有 12 个。',
        },
      },
      {
        id: 'c3',
        title: '绿色冶铁电解池极性与环保共同点',
        prompt: '电解 $\\text{Fe}_2\\text{O}_3$/$\\text{NaOH}$ 制铁时，Fe 片应该接电源正极还是负极？两种新方法相比高炉炼铁有什么共同环保优点？',
        expectedKeywords: ['负', 'CO', '污染'],
        successFeedback: '全部通关！电极极性和绿色化学立意都拿捏得死死的。',
        diagnostics: {
          missed_condition: '目标是要把 $\\text{Fe}_2\\text{O}_3$ 中的 $+3$ 价铁还原成 $0$ 价铁单质。',
          wrong_model: '还原反应发生在电解池的阴极，阴极必须连接电源负极。',
          tool_conversion_stuck: '想想传统高炉炼铁是用焦炭还原，会产生什么有害或温室气体？',
          calculation_slip: '直接答“不产生 CO / CO₂ 等含碳污染物”即可。',
        },
      },
    ],
    closingSummary: [
      '流程题中出现 $\\text{SO}_2$ 酸浸，要第一时间想到铁已被还原为 $\\text{Fe}^{2+}$，后续氧化沉铁配平绝不会写错。',
      '立方晶胞遇到距离比 $\\sqrt{2}:1$，立即锁定“面心—顶点 vs 面心—体心”，均摊得 $3:1:1$ 且顶点配位数为 12。',
      '画制备金属的电解池牢记“金属片作阴极接电源负极（短线）”，惰性石墨棒作阳极接正极（长线）。',
    ],
    variantQuestion:
      '如果第（3）问“沉铝”时不小心把 pH 调到了 $6.0$，滤液 1 中的 $\\text{Cu}^{2+}$ 浓度最多还能剩下多少 $\\text{mol/L}$？先口述计算。',
  },
}
