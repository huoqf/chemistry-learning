/**
 * @file src/data/gaokaoFinale/guangdong/2025-guangdong-chem-17.ts
 * @description 2025 年广东卷化学第 17 题（综合实验与定量 · 苯甲酸重结晶与酸碱电离常数探究）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025GuangdongChem17: FinaleProblem = {
  id: '2025-guangdong-chem-17',
  subject: 'chemistry',
  province: 'guangdong',
  provinceLabel: '广东卷',
  year: 2025,
  paper: '广东卷',
  questionNumber: 17,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '苯甲酸重结晶与电离常数测定：电位滴定求 Ka、取代基效应与 HClO 方案',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与定量',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修一/三）',
  sourceDoc: '高考真题/广东/2025年高考化学试卷（广东卷）（解析卷）.docx',
  sourcePages: '原卷第 13–16 页',
  stem: [
    '酸及盐在生活生产中应用广泛。',
    '（1）甲苯氧化可生成苯甲酸。向盛有 $2\\,\\text{mL}$ 甲苯的试管中，加入几滴酸性 $\\text{KMnO}_4$ 溶液，振荡，观察到体系颜色 _______。',
    '（2）某苯甲酸粗品含少量泥沙和氯化钠。用重结晶法提纯该粗品过程中，需要的操作及其顺序为：加热溶解、_______（填图 1 操作编号）。',
    '（3）兴趣小组测定常温下苯甲酸饱和溶液的浓度 $c_0$ 和苯甲酸的 $K_a$，实验如下：取 $50.00\\,\\text{mL}$ 苯甲酸饱和溶液，用 $0.1000\\,\\text{mol/L}$ $\\text{NaOH}$ 溶液滴定，用 pH 计测得体系的 pH 随滴入 $\\text{NaOH}$ 溶液体积 $V$ 变化的曲线如图 2 所示。据图可得：',
    '① $c_0 =$ _______ $\\text{mol/L}$。',
    '② 苯甲酸的 $K_a =$ _______（列出算式，水的电离可忽略）。',
    '（4）该小组继续探究取代基对芳香酸酸性的影响。',
    '① 知识回顾：羧酸酸性可用 $K_a$ 衡量。下列羧酸 $K_a$ 的变化顺序为：$\\text{CH}_3\\text{COOH} < \\text{CH}_2\\text{ClCOOH} < \\text{CCl}_3\\text{COOH} < \\text{CF}_3\\text{COOH}$。随着卤原子电负性 _______，羧基中的羟基 _______ 增大，酸性增强。',
    '② 提出假设：甲同学根据①中规律推测三种芳香酸（图 3）的酸性强弱顺序为 $\\mathrm{I} > \\mathrm{II} > \\mathrm{III}$。',
    '③ 验证假设：甲同学测得常温下三种酸的饱和溶液的 pH 大小顺序为 $\\mathrm{III} > \\mathrm{II} > \\mathrm{I}$，据此推断假设成立。但乙同学认为该推断依据不足，不能用所测得的 pH 直接判断 $K_a$ 大小顺序，因为 _______。',
    '乙同学用（3）中方法测定了上述三种酸的 $K_a$，其顺序为 $\\mathrm{II} > \\mathrm{I} > \\mathrm{III}$。',
    '（5）该小组尝试测弱酸 $\\text{HClO}$ 的 $K_a$。',
    '① 丙同学认为不宜按照（3）中方法进行实验，其原因之一是次氯酸易分解。该分解反应的离子方程式为 _______。',
    '② 小组讨论后，选用 $0.100\\,\\text{mol/L}$ $\\text{NaClO}$ 溶液（含少量 $\\text{NaCl}$）进行实验，以获得 $\\text{HClO}$ 的 $K_a$。简述该方案 _______（包括所用仪器及数据处理思路）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/guangdong/2025/q17-ops.png',
      alt: '2025 广东卷第 17 题重结晶操作示意图 a-d',
      caption: '图 1：操作示意图（a. 冷却结晶、b. 常温过滤、c. 蒸馏、d. 趁热过滤）',
    },
    {
      src: 'gaokao-papers/guangdong/2025/q17-titration.png',
      alt: '2025 广东卷第 17 题苯甲酸饱和溶液滴定曲线图',
      caption: '图 2：50.00 mL 苯甲酸饱和溶液的 NaOH 电位滴定 pH–V 曲线',
    },
    {
      src: 'gaokao-papers/guangdong/2025/q17-acids.png',
      alt: '2025 广东卷第 17 题三种芳香酸结构对比图',
      caption: '图 3：芳香酸 Ⅰ（邻氟苯甲酸）、Ⅱ（邻溴苯甲酸）、Ⅲ（苯甲酸）',
    },
  ],
  officialAnswer: [
    '（1）褪色（或由紫色变为无色）',
    '（2）dab',
    '（3）① $0.0280$（或 $0.028$）　② $\\frac{10^{-2.89} \\times 10^{-2.89}}{0.0280 - 10^{-2.89}}$（或利用半中和点 $V=7.00\\,\\text{mL},\\,\\text{pH}=4.20$ 得 $10^{-4.20} \\times \\frac{\\frac{0.1000\\times 7.00}{57.00}+10^{-4.20}}{\\frac{0.1000\\times 7.00}{57.00}-10^{-4.20}}$，近似约等于 $10^{-4.20}$）',
    '（4）① 增大；极性　③ 常温下三种酸的饱和溶液浓度（溶解度）不同',
    '（5）① $2\\text{HClO} \\xlongequal{\\text{光照}} 2\\text{H}^+ + 2\\text{Cl}^- + \\text{O}_2\\uparrow$',
    '② 用 **pH 计**测定 $25\\,^\\circ\\text{C}$ 时 $0.100\\,\\text{mol/L}$ $\\text{NaClO}$ 溶液的 pH（不可用 pH 试纸，防漂白）；由 $c(\\text{OH}^-) = 10^{\\text{pH}-14}$ 计算水解常数 $K_h = \\frac{c^2(\\text{OH}^-)}{0.100 - c(\\text{OH}^-)}$，再利用 $K_a = \\frac{K_w}{K_h}$ 求得 $\\text{HClO}$ 的 $K_a$。',
  ].join('\n'),
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '已对照 2025 广东卷解析卷并独立验算，修正第三方解析两处偏差：①（2）原解析漏写常温过滤步骤 `b`（仅写 `da`），重结晶除泥沙和 $\\text{NaCl}$ 必须完成趁热过滤（d）→ 冷却结晶（a）→ 常温过滤分离晶体（b），正确顺序为 **`dab`**；②（3）② 原解析直接写 $\\frac{10^{-2.89}\\times 10^{-2.89}}{0.028}$，忽略了分母电离消耗项（$10^{-2.89}\\approx 1.29\\times 10^{-3}$ 占 $0.0280$ 约 $4.6\\%$），已补全精确式 $\\frac{10^{-2.89}\\times 10^{-2.89}}{0.0280 - 10^{-2.89}}$ 与半中和点等效式（两者数值均约为 $6.2\\times 10^{-5} \\approx 10^{-4.20}$）。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '重结晶提纯苯甲酸标准操作序列',
          textbookModule: '选择性必修三',
          coreIdea: '利用苯甲酸在热水中溶解度远大于冷水的特点，趁热过滤除不溶泥沙，冷却结晶后常温过滤分离可溶 $\\text{NaCl}$。',
          relatedRoute: '/gaokao-tool/model-titration-error-purity',
          relatedRouteLabel: '打开提纯与定量母题',
        },
        {
          name: '酸碱电位滴定曲线与 $K_a$ 计算',
          textbookModule: '选择性必修一',
          coreIdea: '用滴定突跃终点体积求酸的总浓度 $c_0$，再借起始点 pH 或半中和点 pH 计算电离平衡常数 $K_a$。',
          relatedRoute: '/gaokao-tool/model-titration-balance',
          relatedRouteLabel: '打开滴定平衡母题',
        },
        {
          name: '吸电子诱导效应与羟基极性',
          textbookModule: '选择性必修二 / 选择性必修三',
          coreIdea: '卤原子电负性增大增强吸电子能力，增大羧基 $\\text{O}-\\text{H}$ 键极性使 $\\text{H}^+$ 更易电离；对比饱和溶液 pH 时必须先控浓度变量。',
          relatedRoute: '/gaokao-tool/model-structure-property-chain',
          relatedRouteLabel: '打开构性因果链母题',
        },
      ],
      stitchingPoints: [
        '将有机实验（甲苯氧化、重结晶提纯）自然导入分析化学电位滴定（$c_0$ 与 $K_a$），再用同一套实验逻辑去检验“取代基规律”并迁出 $\\text{HClO}$ 的间接水解测法。',
        '（5）② 巧妙考查“强氧化/易分解弱酸不能直接滴定”的痛点，倒逼学生切换为测共轭碱盐 $\\text{NaClO}$ 的 pH 反算 $K_a = K_w / K_h$。',
      ],
      disguises: [
        '图 2 特意同时标出了 $V=0.00\\,\\text{mL}$ 处的 $\\text{pH}=2.89$ 和半中和点 $V=7.00\\,\\text{mL}$ 处的 $\\text{pH}=4.20$，检验学生能否用任一点写出**不漏电离消耗项**的严谨算式。',
        '（5）② 括号里写“含少量 $\\text{NaCl}$”，既干扰判断又提示 $\\text{NaCl}$ 呈中性不影响 pH 测定。',
      ],
    },
    conditionTable: [
      {
        signal: '苯甲酸粗品含少量泥沙（难溶）和 $\\text{NaCl}$（易溶且溶解度受温度影响小）',
        triggeredModel: '重结晶三步操作顺序',
        hiddenTrap: '漏掉最后的“常温过滤 b”，仅填 `da`',
        firstAction: '逐一去除杂质：除泥沙→趁热过滤(d)，析苯甲酸→冷却结晶(a)，甩掉母液 NaCl→常温过滤(b)',
      },
      {
        signal: '$50.00\\,\\text{mL}$ 饱和酸，终点消耗 $14.00\\,\\text{mL}$ $0.1000\\,\\text{mol/L}$ $\\text{NaOH}$，初始 $\\text{pH}=2.89$',
        triggeredModel: '滴定定量与弱酸电离平衡',
        hiddenTrap: '计算 $K_a$ 时分母漏减 $c(\\text{H}^+) = 10^{-2.89}$',
        firstAction: '先算 $c_0 = \\frac{0.1000\\times 14.00}{50.00} = 0.0280\\,\\text{mol/L}$，再写严谨电离式',
      },
      {
        signal: '常温下三种芳香酸**饱和溶液** $\\text{pH}$ 为 $\\mathrm{III} > \\mathrm{II} > \\mathrm{I}$',
        triggeredModel: '控制变量法辨析',
        hiddenTrap: '误以为 pH 小就一定酸性强（$K_a$ 大）',
        firstAction: '指出三种酸在水中的溶解度不同，饱和溶液初始浓度 $c_0$ 不相等，缺乏可比性',
      },
      {
        signal: '测弱酸 $\\text{HClO}$ 的 $K_a$，改用 $0.100\\,\\text{mol/L}$ $\\text{NaClO}$ 溶液',
        triggeredModel: '盐类水解常数与 $K_a$ 换算',
        hiddenTrap: '误写用“pH 试纸”测 $\\text{NaClO}$ 溶液（会被漂白）',
        firstAction: '锁定 **pH 计**测定 $\\text{pH} \\to c(\\text{OH}^-) \\to K_h \\to K_a = K_w/K_h$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '甲苯氧化现象与重结晶完整序列 `dab`',
        scorePoint: '有机实验现象 + 提纯操作',
        derivation:
          '① 甲苯侧链甲基被酸性 $\\text{KMnO}_4$ 氧化为羧基，观察到体系颜色**褪色（由紫色变为无色）**。\n② 重结晶提纯顺序：加热溶解 → **d. 趁热过滤**（除去难溶泥沙并防苯甲酸提前析出）→ **a. 冷却结晶**（苯甲酸大量析出，NaCl 留在母液）→ **b. 常温过滤**（收集苯甲酸晶体），故填 **`dab`**。',
      },
      {
        id: 's2',
        title: '从电位滴定曲线读取 $c_0$ 与严谨 $K_a$ 算式',
        scorePoint: '滴定计算 + 弱酸电离平衡',
        isDecisiveMove: true,
        motivation:
          '很多同学套用近似式直接写 $\\frac{c^2(\\text{H}^+)}{c_0}$，但这道题 $c(\\text{H}^+) = 10^{-2.89} \\approx 0.00129\\,\\text{mol/L}$ 已经接近 $c_0 = 0.0280\\,\\text{mol/L}$ 的 $5\\%$，且题干明确只说“水的电离可忽略”，并没有说“酸的电离消耗可忽略”，因此分母必须老实减去 $10^{-2.89}$！',
        derivation:
          '① 滴定终点 $V(\\text{NaOH})=14.00\\,\\text{mL}$：\n$$c_0 = \\frac{0.1000\\,\\text{mol/L} \\times 14.00\\,\\text{mL}}{50.00\\,\\text{mL}} = 0.0280\\,\\text{mol/L}$$\n② 由起点 $\\text{pH}=2.89$ 知平衡时 $c(\\text{H}^+) \\approx c(\\text{A}^-) = 10^{-2.89}\\,\\text{mol/L}$，$c(\\text{HA}) = 0.0280 - 10^{-2.89}\\,\\text{mol/L}$：\n$$K_a = \\frac{10^{-2.89} \\times 10^{-2.89}}{0.0280 - 10^{-2.89}}$$\n（也可由半中和点 $V=7.00\\,\\text{mL},\\,\\text{pH}=4.20$ 按物料与电荷守恒列精确式，数值同样约为 $10^{-4.20}$。）',
      },
      {
        id: 's3',
        title: '取代基效应控制变量辨析与 HClO 的间接测定方案',
        scorePoint: '控制变量法 + 水解换算方案设计',
        isDecisiveMove: true,
        motivation:
          '直接滴定 $\\text{HClO}$ 不仅受见光分解干扰，还无法避开 $\\text{HClO}$ 浓度不稳定；反过来利用共轭碱盐 $\\text{NaClO}$ 配制已知浓度溶液、用耐漂白的 **pH 计**测 pH，再通过 $K_a = K_w / K_h$ 一步换算，完美避开了直接测量的所有坑。',
        derivation:
          '① 卤原子电负性**增大**，吸电子能力增强，羧基中羟基**极性**增大，酸性增强。\n② 饱和溶液 pH 无法直接比 $K_a$，因为**常温下三种酸的饱和溶液浓度（溶解度）不同**。\n③ 次氯酸光照分解：$2\\text{HClO} \\xlongequal{\\text{光照}} 2\\text{H}^+ + 2\\text{Cl}^- + \\text{O}_2\\uparrow$（注意 $\\text{HClO}$ 为弱酸写化学式，$\\text{HCl}$ 为强酸拆离子）。\n④ 间接测定方案：取适量 $0.100\\,\\text{mol/L}$ $\\text{NaClO}$ 溶液于烧杯中，$25\\,^\\circ\\text{C}$ 下用 **pH 计**测得 pH；由 $c(\\text{OH}^-)=10^{\\text{pH}-14}$ 算出 $K_h = \\frac{c^2(\\text{OH}^-)}{0.100 - c(\\text{OH}^-)}$，再按 $K_a = \\frac{K_w}{K_h}$ 求得 $K_a(\\text{HClO})$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '重结晶“冷却结晶”后，苯甲酸晶体还泡在含 $\\text{NaCl}$ 的母液里呢！接下来必须补哪一步操作才能把晶体捞出来？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '算完 $c_0 = 0.0280\\,\\text{mol/L}$ 后，题干只允许忽略“水的电离”。写 $K_a$ 分母时，未电离的苯甲酸浓度应该等于 $c_0$ 还是 $c_0 - c(\\text{H}^+)$？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '测 $\\text{NaClO}$ 溶液 pH 时，千万别拿普通 pH 试纸去沾！应该换成什么仪器？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查（5）① 离子方程式：$\\text{HClO}$ 是弱酸能不能拆？生成的 $\\text{HCl}$ 能不能拆？条件和气体符号齐全吗？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：测 H₂SO₃ 二级电离常数 Ka2 的间接思路',
      statement:
        '实验室想用 $0.100\\,\\text{mol/L}$ $\\text{Na}_2\\text{SO}_3$ 溶液在 $25\\,^\\circ\\text{C}$ 下估算亚硫酸的 $K_{a2}$。',
      oralRequirement:
        '只需口述：（1）选用什么仪器测 pH；（2）测出 $c(\\text{OH}^-)$ 后先算哪个平衡常数，再怎么换算成 $K_{a2}$？',
      referenceApproach:
        '用 pH 计测出溶液 pH 得 $c(\\text{OH}^-)$，先算 $\\text{SO}_3^{2-}$ 的一级水解常数 $K_{h1} = \\frac{c^2(\\text{OH}^-)}{0.100 - c(\\text{OH}^-)}$，再利用 $K_{a2} = \\frac{K_w}{K_{h1}}$ 换算。',
    },
  },
  coachScript: {
    openingMessage:
      '这道广东实验题把重结晶、滴定算 $K_a$ 和方案设计串成了一整条线。先查基本功：苯甲酸粗品含泥沙和 $\\text{NaCl}$，加热溶解后按图 1 编号应该选哪几个字母、按什么顺序操作？',
    checkpoints: [
      {
        id: 'c1',
        title: '重结晶操作序列与终点浓度计算',
        prompt: '请写出加热溶解后的操作顺序（图 1 编号），并算出 $50.00\\,\\text{mL}$ 饱和苯甲酸溶液的浓度 $c_0$（$\\text{mol/L}$）。',
        expectedKeywords: ['dab', '0.028'],
        successFeedback: '非常扎实！没有漏掉最后的常温过滤 b，终点浓度也算得很准。',
        diagnostics: {
          missed_condition: '冷却结晶后晶体还泡在含 $\\text{NaCl}$ 的母液里，必须再做一步常温过滤 b。',
          wrong_model: '趁热过滤（d）是除泥沙，冷却结晶（a）是析出苯甲酸，蒸馏（c）不适合固体提纯。',
          tool_conversion_stuck: '按 $c_0 \\times 50.00 = 0.1000 \\times 14.00$ 计算即可。',
          calculation_slip: '核对小数点：$1.4 \\div 50 = 0.0280\\,\\text{mol/L}$。',
        },
      },
      {
        id: 'c2',
        title: '严谨 Ka 算式与饱和溶液 pH 辨析',
        prompt: '用起点 $\\text{pH}=2.89$ 列出苯甲酸 $K_a$ 算式（分母注意什么？），并说明为何不能仅凭饱和溶液 pH 判断三种酸 $K_a$ 大小？',
        expectedKeywords: ['0.028', '2.89', '浓度', '不同'],
        successFeedback: '太棒了！分母减电离项和控制变量意识都非常精准。',
        diagnostics: {
          missed_condition: '题干只说了忽略水的电离，没有忽略苯甲酸自身的电离消耗。',
          wrong_model: '比较弱酸电离能力（$K_a$）必须保证各酸初始浓度相同。',
          tool_conversion_stuck: '平衡时未电离苯甲酸浓度 $= 0.0280 - 10^{-2.89}$。',
          calculation_slip: '三种酸的溶解度不同，导致饱和溶液浓度不同，所以不能只比 pH。',
        },
      },
      {
        id: 'c3',
        title: '设计 NaClO 间接测定 HClO 的 Ka 方案',
        prompt: '用 $0.100\\,\\text{mol/L}$ $\\text{NaClO}$ 测 $\\text{HClO}$ 的 $K_a$，应该用什么仪器测 pH？算出 $K_h$ 后怎么得到 $K_a$？',
        expectedKeywords: ['pH计', 'Kh', 'Kw'],
        successFeedback: '全部通关！用 pH 计防漂白，再由 $K_a = K_w / K_h$ 完美收尾。',
        diagnostics: {
          missed_condition: '$\\text{NaClO}$ 溶液具有漂白性，不能使用普通 pH 试纸。',
          wrong_model: '$\\text{ClO}^-$ 水解产生 $\\text{OH}^-$，其水解常数与 $\\text{HClO}$ 的电离常数乘积等于 $K_w$。',
          tool_conversion_stuck: '先写 $K_h = c^2(\\text{OH}^-)/(0.100 - c(\\text{OH}^-))$，再用 $K_a = K_w / K_h$。',
          calculation_slip: '检查仪器名称：必须写“pH 计”。',
        },
      },
    ],
    closingSummary: [
      '重结晶提纯牢记“加热溶解→趁热过滤(除不溶物)→冷却结晶→常温过滤(分离母液)”，切忌漏掉最后一步过滤。',
      '弱酸电离常数计算时若只说“忽略水电离”，分母务必保留 $c_0 - c(\\text{H}^+)$，养成严谨列式习惯。',
      '遇强氧化性/易分解弱酸测 $K_a$，优先转为用 **pH 计**测其钠盐溶液 pH，再按 $K_a = K_w / K_h$ 间接求解。',
    ],
    variantQuestion:
      '如果第（5）② 中 $\\text{NaClO}$ 溶液长时间暴露在空气中吸收了少量 $\\text{CO}_2$，会导致测出的 pH 偏小还是偏大？先口述判断依据。',
  },
}
