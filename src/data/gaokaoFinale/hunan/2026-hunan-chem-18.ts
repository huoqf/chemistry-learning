/**
 * @file src/data/gaokaoFinale/hunan/2026-hunan-chem-18.ts
 * @description 2026 年湖南卷化学第 18 题（化学反应原理 · 双催化剂能垒、盖斯定律与氢原子经济性）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026HunanChem18: FinaleProblem = {
  id: '2026-hunan-chem-18',
  subject: 'chemistry',
  province: 'hunan',
  provinceLabel: '湖南卷',
  year: 2026,
  paper: '湖南卷',
  questionNumber: 18,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: 'CO 加氢直接制烯烃：双催化剂能垒、ln K-T 判别与氢原子经济性',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修一）',
  sourceDoc: '高考真题/2026/2026年高考化学试卷（湖南卷）（解析卷）.docx',
  sourcePages: '原卷第 22–25 页',
  stem: [
    '烯烃是重要的化工原料，可用 $\\text{CO}$ 和 $\\text{H}_2$ 为原料直接合成，其原理：$n\\text{CO}(\\text{g}) + 2n\\text{H}_2(\\text{g}) \\xrightarrow{\\text{催化剂}} \\text{C}_n\\text{H}_{2n}(\\text{g}) + n\\text{H}_2\\text{O}(\\text{g})$。回答下列问题：',
    '（1）该反应的关键在于 $\\text{CO}$ 活化路径的调控。图Ⅰ是 $\\text{M}_1$、$\\text{M}_2$（$\\text{M}_1$、$\\text{M}_2$ 分别是 $\\text{Co}_2\\text{C}$ 和 $\\text{Co}_x\\text{Mn}_{1-x}\\text{O}$）两种催化剂活化 $\\text{CO}$ 的机理，其中催化效率较高的是 _______（填“$\\text{M}_1$”或“$\\text{M}_2$”）。催化剂为 $\\text{M}_2$ 时，反应历程中决速步（速率最慢）的反应方程式为 _______。',
    '（2）恒压条件下，该反应若改用 $\\text{M}_3$（$\\text{Na}/\\text{FeC}_x@\\text{Fe}_3\\text{O}_4$）作催化剂，产物中的 $\\text{H}_2\\text{O}$ 还可与 $\\text{CO}$ 反应。以生成 $\\text{C}_3\\text{H}_6$ 为例，相关反应如下：',
    'i. $\\text{CO}(\\text{g}) + 2\\text{H}_2(\\text{g}) \\rightleftharpoons \\frac{1}{3}\\text{C}_3\\text{H}_6(\\text{g}) + \\text{H}_2\\text{O}(\\text{g}) \\quad \\Delta H_1 = -124.6\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
    'ii. $y\\text{CO}(\\text{g}) + y\\text{H}_2\\text{O}(\\text{g}) \\rightleftharpoons y\\text{CO}_2(\\text{g}) + y\\text{H}_2(\\text{g}) \\quad \\Delta H_2 = -41.2y\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
    'iii. $(1+y)\\text{CO}(\\text{g}) + (2-y)\\text{H}_2(\\text{g}) \\rightleftharpoons \\frac{1}{3}\\text{C}_3\\text{H}_6(\\text{g}) + (1-y)\\text{H}_2\\text{O}(\\text{g}) + y\\text{CO}_2(\\text{g}) \\quad \\Delta H_3$',
    '① 当 $y = 0.5$ 时，反应 iii 的 $\\Delta H_3 =$ _______ $\\text{kJ}\\cdot\\text{mol}^{-1}$。',
    '② 已知反应的平衡常数 $K$ 与温度 $T$ 之间符合：$\\ln K = -\\frac{\\Delta H}{RT} + C$（$R$ 为摩尔气体常数，$C$ 为常数）。当 $y = 1$ 时，反应 ii 和 iii 的 $\\ln K$ 与温度 $T$ 的数据如表所示（$423\\,\\text{K}$/$623\\,\\text{K}$/$723\\,\\text{K}$：a 为 $6.7$/$2.9$/$1.8$；b 为 $20.3$/$5.2$/$0.7$），反应 iii 对应表中数据 _______（填“a”或“b”）。',
    '③ 反应近似达到平衡时，加入少量无水 $\\text{MgCl}_2$，$\\text{CO}$ 的平衡转化率和 $\\text{CO}_2$ 的选择性均减小，其可能原因是 _______（$\\text{选择性} = \\frac{\\text{转化为目的产物所消耗}\\,\\text{CO}\\,\\text{的量}}{\\text{已转化的}\\,\\text{CO}\\,\\text{总量}} \\times 100\\%$）。',
    '④ $y$ 增大，烯烃的氢原子经济性将 _______（填“增大”或“减小”），理由是 _______（$\\text{氢原子经济性} = \\frac{\\text{目的产物中氢原子的总质量}}{\\text{参加反应的氢原子的总质量}} \\times 100\\%$）。',
    '⑤ 图Ⅱ为 $\\text{CO}$ 转化率和 $\\text{CO}_2$ 选择性分别与 $\\text{H}_2/\\text{CO}$ 投料比之间的关系，$\\text{H}_2/\\text{CO}$ 投料比为 $1.5$ 时，副产物甲烷的选择性为 $10\\%$，烯烃的氢原子经济性 $=$ _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hunan/2026/q18-fig1.svg',
      alt: '2026 湖南卷第 18 题图Ⅰ 双催化剂活化 CO 能量历程图',
      caption: '图Ⅰ：M₁、M₂ 两种催化剂活化 CO 的相对能量历程图',
    },
    {
      src: 'gaokao-papers/hunan/2026/q18-fig2.svg',
      alt: '2026 湖南卷第 18 题图Ⅱ CO 转化率与 CO₂ 选择性曲线',
      caption: '图Ⅱ：CO 转化率与 CO₂ 选择性随 H₂/CO 投料比的变化曲线',
    },
  ],
  officialAnswer: [
    '（1）① $\\text{M}_1$；② $*\\text{HCOH} = *\\text{CH} + *\\text{OH}$',
    '（2）① $-145.2$；② b；③ $\\text{MgCl}_2$ 吸水，使反应体系中水蒸气浓度降低，导致反应 ii 的平衡逆向移动（或抑制了反应 ii 的进行）；④ 增大；$y$ 增大，水煤气变换反应参与程度增大，生成等量 $\\text{C}_3\\text{H}_6$ 时净消耗的 $\\text{H}_2$ 减少，而目的产物 $\\text{C}_3\\text{H}_6$ 中的氢原子数不变，因此目的产物中氢原子占参加反应氢原子的比例增大；⑤ $50\\%$',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026 湖南卷解析卷（.docx，学科网第三方解析卷，以省考试院官方评分细则为准）逐字核对全部小问答案与解析完全一致（已替代此前存在严重矛盾的网络 PDF）；⑤ 经独立原子守恒验算：烯烃占 H $1.08\\,\\text{mol}$，总耗 H（烯烃+水+甲烷）$= 1.08 + 0.72 + 0.36 = 2.16\\,\\text{mol}$，比值 $1.08/2.16 = 50\\%$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '反应历程能垒与决速步',
          textbookModule: '选择性必修一',
          coreIdea: '多步反应中能垒差（过渡态 − 紧邻中间态）最大的一步为决速步；最高能垒越低，催化剂效率越高。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开反应历程与平衡母题',
        },
        {
          name: '盖斯定律与范特霍夫斜率判别',
          textbookModule: '选择性必修一',
          coreIdea: '由 $\\text{iii} = \\text{i} + \\text{ii}$ 求 $\\Delta H_3$；$\\ln K = -\\frac{\\Delta H}{RT} + C$ 中放热越剧烈，升温时 $\\ln K$ 降幅越大。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开盖斯定律母题',
        },
      ],
      stitchingPoints: [
        '将水煤气变换反应（ii）耦合进合成烯烃主反应（i），既解释了无水 $\\text{MgCl}_2$ 吸水引发的逆向移动，又从化学计量上推导出“氢原子经济性 $= \\frac{1}{2-y}$”的定量结论。',
        '第（2）⑤用“C 守恒定烯烃与 $\\text{CO}_2$、$\\text{CH}_4$ → O 守恒定 $\\text{H}_2\\text{O}$ → H 守恒定总耗氢”三连守恒一次破局。',
      ],
      disguises: [
        '图Ⅰ把两条曲线画得很密集，要求学生逐段量出垂直落差（而非只看最高峰纵坐标），$\\text{M}_2$ 的最大垂直落差出现在 $*\\text{HCOH} \\to \\text{TS4}$。',
        '第（2）⑤未直接给出烯烃种类，需利用通式 $\\text{C}_n\\text{H}_{2n}$ 中“$\\text{C}:\\text{H} = 1:2$”巧妙跳过具体分子式！',
      ],
    },
    conditionTable: [
      {
        signal: '图Ⅰ中 $\\text{M}_1$、$\\text{M}_2$ 曲线对比，求决速步反应方程式',
        triggeredModel: '基元反应最大能垒判别',
        hiddenTrap: '只比曲线最高点的绝对高度，忽略是从紧邻前一谷底算起的高度差',
        firstAction: '逐段算 $\\text{TS} - \\text{中间体}$：$\\text{M}_2$ 中 $*\\text{HCOH} \\to \\text{TS4}$ 跨度最大',
      },
      {
        signal: '$\\ln K = -\\frac{\\Delta H}{RT} + C$，$y=1$ 时 ii 与 iii 数据对比',
        triggeredModel: '温度对放热反应 $\\ln K$ 降幅的影响',
        hiddenTrap: '未算 $y=1$ 时 $\\Delta H_3 = -165.8$ 对比 $\\Delta H_2 = -41.2$',
        firstAction: '对比 $423 \\to 723\\,\\text{K}$ 降幅：b 降 $19.6$、a 降 $4.9$，降幅更大的 b 对应 iii',
      },
      {
        signal: '近似达平衡时加入少量无水 $\\text{MgCl}_2$',
        triggeredModel: '无水盐吸水 + 勒夏特列移动',
        hiddenTrap: '忽略 $\\text{MgCl}_2$ 强吸水性直接降低水蒸气浓度',
        firstAction: '写“吸水 → $c(\\text{H}_2\\text{O})$ 降 → 反应 ii 逆移 → CO 转化率与 $\\text{CO}_2$ 选择性均降”',
      },
      {
        signal: '投料比 $1.5$：CO 转化率 $90\\%$、$\\text{CO}_2$ 选择性 $30\\%$、$\\text{CH}_4$ 选择性 $10\\%$',
        triggeredModel: 'C—O—H 三元素守恒求氢原子经济性',
        hiddenTrap: '不知烯烃碳数卡壳，或漏算副产物 $\\text{H}_2\\text{O}$ 与 $\\text{CH}_4$ 消耗的氢原子',
        firstAction: '设 $n_0(\\text{CO})=1\\,\\text{mol}$，利用 $\\text{C}_n\\text{H}_{2n}$ 中 $n(\\text{H}) = 2n(\\text{C})$ 直接算氢量',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '双催化剂能垒对比与决速步锁定',
        scorePoint: '反应历程能量图',
        derivation:
          '比较图Ⅰ各步过渡态与前一反应中间体的能量差：$\\text{M}_1$ 最高能垒明显小于 $\\text{M}_2$（$\\text{M}_2$ 在 $*\\text{HCOH} \\to \\text{TS4}$ 处能垒高达约 $2.4\\,\\text{eV}$），故催化效率较高的是 **$\\text{M}_1$**；$\\text{M}_2$ 催化时决速步方程式为 **$*\\text{HCOH} = *\\text{CH} + *\\text{OH}$**。',
      },
      {
        id: 's2',
        title: '盖斯叠加、ln K-T 数据归属与吸水影响',
        scorePoint: '热化学 + 平衡常数 + 平衡移动',
        isDecisiveMove: true,
        motivation:
          '面对 $\\ln K$ 数据表，不用代入 $R$ 死算斜率！只需抓住 $\\Delta H$ 越负、温度升高时 $\\ln K$ 掉得越猛，一眼就能把暴跌 $19.6$ 的 **b** 匹配给放热大得多的反应 iii。',
        derivation:
          '① 反应 iii = i + ii，当 $y = 0.5$ 时：$\\Delta H_3 = -124.6 + 0.5 \\times (-41.2) = \\mathbf{-145.2\\,\\text{kJ}\\cdot\\text{mol}^{-1}}$。\n② $y = 1$ 时，$\\Delta H_3 = -165.8\\,\\text{kJ}\\cdot\\text{mol}^{-1}$、$\\Delta H_2 = -41.2\\,\\text{kJ}\\cdot\\text{mol}^{-1}$。由 $\\ln K = -\\frac{\\Delta H}{RT} + C$ 知，$|\\Delta H|$ 越大，升温 $\\ln K$ 降幅越大，表中 **b** 降幅更大，对应反应 iii。\n③ 加入无水 $\\text{MgCl}_2$ 吸水使体系中水蒸气浓度降低，导致反应 ii 逆向移动，消耗 CO 减少，故 CO 转化率与 $\\text{CO}_2$ 选择性均减小。\n④ 以反应 iii 为基准，生成 $\\frac{1}{3}\\,\\text{mol}$ $\\text{C}_3\\text{H}_6$ 含 H 原子 $2\\,\\text{mol}$，参与反应的 $\\text{H}_2$ 含 H 原子 $2(2-y)\\,\\text{mol}$，氢原子经济性 $= \\frac{1}{2-y}\\times 100\\%$；随 $y$ **增大**，分母减小，氢原子经济性**增大**。',
      },
      {
        id: 's3',
        title: 'C—O—H 三守恒秒杀氢原子经济性',
        scorePoint: '元素守恒与选择性计算',
        isDecisiveMove: true,
        motivation:
          '很多同学看到“烯烃”没写死是乙烯还是丙烯就慌了，其实所有单烯烃通式都是 $\\text{C}_n\\text{H}_{2n}$——不管 $n$ 是几，进入烯烃的氢原子物质的量永远是对应碳原子的 **2 倍**！',
        derivation:
          '设起始 $n(\\text{CO}) = 1\\,\\text{mol}$。由图Ⅱ知投料比 $1.5$ 时 CO 转化率 $90\\%$、$\\text{CO}_2$ 选择性 $30\\%$，已知 $\\text{CH}_4$ 选择性 $10\\%$，故烯烃选择性 $= 1 - 30\\% - 10\\% = 60\\%$：\n- 转化 CO 总量 $= 0.9\\,\\text{mol}$，剩余 $0.1\\,\\text{mol}$；\n- 烯烃中 C $= 0.9 \\times 60\\% = 0.54\\,\\text{mol} \\Rightarrow$ 烯烃中 H $= 2 \\times 0.54 = 1.08\\,\\text{mol}$；\n- $n(\\text{CO}_2) = 0.9 \\times 30\\% = 0.27\\,\\text{mol}$，$n(\\text{CH}_4) = 0.9 \\times 10\\% = 0.09\\,\\text{mol}$；\n- 由 O 守恒：$n(\\text{H}_2\\text{O}) = 1 - 0.1 - 2 \\times 0.27 = 0.36\\,\\text{mol}$；\n- 参加反应的 H 原子总量 $= 1.08 + 0.36 \\times 2 + 0.09 \\times 4 = 2.16\\,\\text{mol}$；\n- 氢原子经济性 $= \\frac{1.08}{2.16} \\times 100\\% = \\mathbf{50\\%}$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '做（1）时拿尺子在图Ⅰ里量每一个“谷底到紧邻波峰”的垂直落差，看看 $\\text{M}_2$ 哪一步爬坡最陡？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '做（2）④把“氢原子经济性”写成关于 $y$ 的分式：分子是 $\\frac{1}{3}\\times 6 = 2$，分母是反应 iii 左边的 $2(2-y)$，化简就一目了然。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '做（2）⑤卡在“不知烯烃是几碳”时，想想单烯烃通式 $\\text{C}_n\\text{H}_{2n}$：它的 H 原子数永远是 C 原子数的几倍？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '最后算总参加反应的 H 原子时，检查有没有同时加上三处的 H：烯烃（$1.08$）、水（$0.72$）和甲烷（$0.36$）。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：CO₂ 选择性升至 40% 时的氧守恒',
      statement:
        '沿用（2）⑤设起始 $n(\\text{CO})=1\\,\\text{mol}$、转化率 $90\\%$、$\\text{CH}_4$ 选择性 $10\\%$，若 $\\text{CO}_2$ 选择性升至 $40\\%$。',
      oralRequirement:
        '只需口述：此时生成 $\\text{H}_2\\text{O}$ 的物质的量会变为多少（用 O 守恒列式）？',
      referenceApproach:
        '剩余 $n(\\text{CO})=0.1\\,\\text{mol}$，$n(\\text{CO}_2)=0.9\\times 40\\%=0.36\\,\\text{mol}$，由 O 守恒得 $n(\\text{H}_2\\text{O})=1 - 0.1 - 2\\times 0.36 = 0.18\\,\\text{mol}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道原理压轴题非常精彩！先看图Ⅰ：$\\text{M}_1$ 和 $\\text{M}_2$ 谁的最高能垒更低、催化效率更高？$\\text{M}_2$ 的决速步是哪一步？',
    checkpoints: [
      {
        id: 'c1',
        title: '判催化效率、决速步与 ΔH₃',
        prompt: '写出催化效率更高的催化剂名称、$\\text{M}_2$ 决速步方程式，以及 $y=0.5$ 时反应 iii 的 $\\Delta H_3$。',
        expectedKeywords: ['M1', 'HCOH', 'CH', 'OH', '-145.2'],
        successFeedback: '非常漂亮！图Ⅰ最大落差抓得准，盖斯定律也一次算对。',
        diagnostics: {
          missed_condition: '比能垒要算“过渡态能量 − 前一中间体能量”的垂直高度差，不是只看纵坐标峰值。',
          wrong_model: '最高能垒越大反应越慢，所以催化效率高的是能垒更低的 $\\text{M}_1$。',
          tool_conversion_stuck: '反应 iii = i + ii，直接算 $-124.6 + 0.5\\times(-41.2)$ 即可。',
          calculation_slip: '核对算术：$-124.6 - 20.6 = -145.2$。',
        },
      },
      {
        id: 'c2',
        title: 'ln K-T 匹配与氢原子经济性趋势',
        prompt: '$y=1$ 时反应 iii 对应表中 a 还是 b？随 $y$ 增大，烯烃的氢原子经济性增大还是减小？',
        expectedKeywords: ['b', '增大'],
        successFeedback: '直觉很准！抓住了放热越多降幅越大，以及 $\\frac{1}{2-y}$ 随 $y$ 增大而增大的规律。',
        diagnostics: {
          missed_condition: '先分别算出 $y=1$ 时的 $\\Delta H_3=-165.8$ 和 $\\Delta H_2=-41.2$。',
          wrong_model: '放热反应 $|\\Delta H|$ 越大，温度升高时 $\\ln K$ 下降幅度越大，故应选降幅更大的 b。',
          tool_conversion_stuck: '把经济性写成 $\\frac{2}{2(2-y)} = \\frac{1}{2-y}$，看 $y$ 增大时分母变大还是变小。',
          calculation_slip: '表里 a 从 6.7 降到 1.8（降 4.9），b 从 20.3 降到 0.7（降 19.6）。',
        },
      },
      {
        id: 'c3',
        title: '三守恒计算氢原子经济性',
        prompt: '设起始 CO 为 1 mol，投料比 1.5 时转化率 90%、$\\text{CO}_2$ 选择性 30%、$\\text{CH}_4$ 选择性 10%，用 C/O/H 守恒算出烯烃的氢原子经济性（百分数）。',
        expectedKeywords: ['50%', '50'],
        successFeedback: '全部通关！用 $\\text{C}_n\\text{H}_{2n}$ 通式避开未知碳数并三守恒闭环，满分思路！',
        diagnostics: {
          missed_condition: '烯烃选择性 $= 100\\% - 30\\% - 10\\% = 60\\%$，且所有单烯烃都满足 $\\text{C}:\\text{H}=1:2$。',
          wrong_model: '计算总耗 H 时除了烯烃和甲烷，绝不能漏掉副产物 $\\text{H}_2\\text{O}$ 里的氢。',
          tool_conversion_stuck: '用 O 守恒算水：$n(\\text{H}_2\\text{O}) = 1 - 0.1 - 2\\times 0.27 = 0.36\\,\\text{mol}$。',
          calculation_slip: '核对总 H：$1.08 + 0.72 + 0.36 = 2.16\\,\\text{mol}$，再算 $1.08 / 2.16 \\times 100\\%$。',
        },
      },
    ],
    closingSummary: [
      '判断催化能垒永远看“过渡态减去紧邻谷底”的相对高度差，而非只盯曲线最高点。',
      '$\\ln K = -\\frac{\\Delta H}{RT} + C$ 表明放热越剧烈，升温时 $\\ln K$ 降幅越陡峭，无需死算就能瞬间配对数据表。',
      '面对未知碳数的烯烃选择性题，利用通式 $\\text{C}_n\\text{H}_{2n}$ 的 $\\text{H}=2\\text{C}$ 关系配合 C—O—H 守恒就能一气呵成。',
    ],
    variantQuestion:
      '如果将第（2）⑤中副产物改为乙烷（$\\text{C}_2\\text{H}_6$）而选择性仍为 $10\\%$，在相同 CO 转化率与 $\\text{CO}_2$ 选择性下，烯烃氢原子经济性会变大还是变小？口述理由。',
  },
}
