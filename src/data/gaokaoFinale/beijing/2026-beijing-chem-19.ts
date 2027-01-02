/**
 * @file src/data/gaokaoFinale/beijing/2026-beijing-chem-19.ts
 * @description 2026 年北京卷化学第 19 题（综合实验探究 · KMnO4 制备、MnO2 成因对照探究与纯度产率测定）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026BeijingChem19: FinaleProblem = {
  id: '2026-beijing-chem-19',
  subject: 'chemistry',
  province: 'beijing',
  provinceLabel: '北京卷',
  year: 2026,
  paper: '北京卷',
  questionNumber: 19,
  totalScore: 12,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '高锰酸钾制备与副产物成因探究：对照实验排干扰与草酸滴定算产率',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与定量',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一）',
  sourceDoc: '高考真题/2026/2026_化学_北京_解析版.pdf',
  sourcePages: '原卷第 8–9 页 / 解析第 19–20 页',
  stem: [
    '某小组利用以下反应流程制备 $\\text{KMnO}_4$，并对提纯时产生少量棕黑色固体（经检验为 $\\text{MnO}_2$）的原因进行探究。',
    '已知资料：i. $\\text{K}_2\\text{MnO}_4$ 为墨绿色固体，可溶于水，强碱性条件下稳定，一定条件下发生的歧化反应为 $3\\text{MnO}_4^{2-} + 2\\text{H}_2\\text{O} = 2\\text{MnO}_4^- + \\text{MnO}_2\\downarrow + 4\\text{OH}^-$；ii. 浓碱性条件下，$\\text{MnO}_4^-$ 可被 $\\text{OH}^-$ 还原为 $\\text{MnO}_4^{2-}$；iii. $\\text{KMnO}_4$ 的溶解度随温度升高而增大。',
    '（1）**制备 $\\text{KMnO}_4$**',
    '| 步骤 | 实验 |',
    '| :--- | :--- |',
    '| I | 制备 $\\text{K}_2\\text{MnO}_4$：将 $0.015\\,\\text{mol}\\,\\text{KClO}_3$、$0.030\\,\\text{mol}\\,\\text{MnO}_2$ 和 $0.080\\,\\text{mol}\\,\\text{KOH}$ 三种固体，在熔融状态下充分反应，得到墨绿色固体 $X$。 |',
    '| II | 制备 $\\text{KMnO}_4$：将 $X$ 用水溶解后，滴加 $3\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{CH}_3\\text{COOH}$ 至 $\\text{pH} = 10$（约 $20\\,\\text{mL}$），溶液由绿色变为紫红色，过滤，得到约 $100\\,\\text{mL}$ 紫红色溶液 $Y$ 和棕黑色固体。 |',
    '| III | 提纯 $\\text{KMnO}_4$：将 $Y$ 转移至蒸发皿中，$90\\,^\\circ\\text{C}$ 水浴浓缩，冷却结晶，过滤，洗涤，干燥，得到紫红色固体 $Z$。 |',
    '① 补全步骤 I 中反应的化学方程式：$\\square\\,\\text{KClO}_3 + \\square\\,\\text{MnO}_2 + \\square$_______ $\\xlongequal{\\text{高温}}$ $\\square\\,\\text{KCl} + \\square\\,\\text{K}_2\\text{MnO}_4 + \\square$_______。',
    '② 步骤 II 中 $\\text{K}_2\\text{MnO}_4$ 歧化的原因：随 $\\text{pH}$ 降低，$\\text{MnO}_4^{2-}$ 的还原性不变，氧化性 _______。',
    '③ 取步骤 III 中少量 $Z$ 溶解，得紫红色 $\\text{KMnO}_4$ 溶液和少量棕黑色固体（检验为 $\\text{MnO}_2$）。',
    '（2）**对步骤 III 中产生 $\\text{MnO}_2$ 的原因进行分析和探究**',
    '① 甲认为 $\\text{CH}_3\\text{COO}^-$ 将 $\\text{MnO}_4^-$ 还原，设计实验 i 验证：用含 $0.2\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{KMnO}_4$ 和 $0.6\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{CH}_3\\text{COOK}$ 的溶液（$\\text{pH} = 10$）代替 $Y$ 重复 III 的操作，所得固体含 $\\text{MnO}_2$。乙认为该现象不能证明 $\\text{CH}_3\\text{COO}^-$ 还原了 $\\text{MnO}_4^-$，理由是 _______。',
    '② 乙设计和实施了实验 ii：用 _______ 代替 $Y$ 重复 III 的操作，所得固体不含 $\\text{MnO}_2$，实验 i 和 ii 证实了甲的观点。',
    '③ 丙用 $0.15\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{KCl}$ 代替 $\\text{CH}_3\\text{COOK}$ 重复实验 i，证实 III 中 $\\text{Cl}^-$ 不能还原 $\\text{MnO}_4^-$。',
    '**实验优化**：为提高产品纯度，改进 III 的操作：将 $Y$ 转移至蒸发皿中，$90\\,^\\circ\\text{C}$ 水浴浓缩，洗涤，干燥。',
    '（3）**测定 $\\text{KMnO}_4$ 纯度并计算产率**',
    '按 I 中投料，经优化步骤制得产品，取 $1/4$ 配制成 $250\\,\\text{mL}$ 待测液。酸性条件下，用待测液滴定 $\\text{H}_2\\text{C}_2\\text{O}_4$ 标准溶液，$\\text{MnO}_4^-$ 被还原为 $\\text{Mn}^{2+}$，测得 $c(\\text{KMnO}_4) = a\\,\\text{mol}\\cdot\\text{L}^{-1}$。',
    '① 滴定反应的离子方程式是 _______（$\\text{H}_2\\text{C}_2\\text{O}_4$ 是二元弱酸）。',
    '② $\\text{KMnO}_4$ 的产率是 _______［$\\text{产率} = (\\text{实际产量} / \\text{理论产量}) \\times 100\\%$］。',
  ].join('\n'),
  officialAnswer: [
    '（1）① $1\\text{KClO}_3 + 3\\text{MnO}_2 + 6\\text{KOH} \\xlongequal{\\text{高温}} 1\\text{KCl} + 3\\text{K}_2\\text{MnO}_4 + 3\\text{H}_2\\text{O}$；② 增强',
    '（2）① 实验 i 溶液呈碱性（$\\text{pH}=10$），加热浓缩过程中碱浓度增大，未排除 $\\text{OH}^-$ 还原 $\\text{MnO}_4^-$（后续歧化生成 $\\text{MnO}_2$）或 $\\text{KMnO}_4$ 溶液加热自身分解产生 $\\text{MnO}_2$ 的干扰；② 含 $0.2\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{KMnO}_4$ 且用 $\\text{KOH}$ 调节 $\\text{pH} = 10$ 的溶液',
    '（3）① $5\\text{H}_2\\text{C}_2\\text{O}_4 + 2\\text{MnO}_4^- + 6\\text{H}^+ = 2\\text{Mn}^{2+} + 10\\text{CO}_2\\uparrow + 8\\text{H}_2\\text{O}$；② $5000a\\%$',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026_化学_北京_解析版.pdf（原卷第 8–9 页 / 解析第 19–20 页）逐字核验全部答案：（1）① K 1+6=7=1+6、Cl 1=1、Mn 3=3、O 3+6+6=15=12+3、H 6=6 全部守恒；（3）① C 10=10、Mn 2=2、H 10+6=16=16、O 20+8=28=20+8，电荷 -2+6=+4=+4 完全守恒；（3）② 投料 MnO₂ 0.030 mol 完全转化为 K₂MnO₄ 0.030 mol（KClO₃ 0.015 mol 需 0.045 mol MnO₂ 过量，KOH 0.080 mol 需 0.060 mol 亦过量），歧化理论得 KMnO₄ 0.030×2/3 = 0.020 mol；实际 n(KMnO₄)=4×0.25 L×a = a mol；产率 = (a/0.020)×100% = 5000a%。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '锰的价类转化与歧化反应调控',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '掌握 +4、+6、+7 价锰在熔融强碱、弱碱、酸性三种介质下的稳定区与转化规律，理解 pH 改变氧化还原相对强弱。',
          relatedRoute: '/gaokao-tool/model-valence-matrix',
          relatedRouteLabel: '打开价类二维图工具',
        },
        {
          name: '控制变量空白对照实验设计',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '验证某一离子的还原性时，必须固定其他所有影响因素（浓度、pH、温度、加热方式），单独剔除待测离子作空白对照。',
          relatedRoute: '/gaokao-tool/model-flash-cards',
          relatedRouteLabel: '打开实验规范模板',
        },
        {
          name: '氧化还原滴定配平与限量试剂产率计算',
          textbookModule: '选择性必修一',
          coreIdea: '依据投料比锁定限量试剂求理论产量，再把分取倍数（$1/4$ 取样）准确还原后计算产率。',
          relatedRoute: '/gaokao-tool/model-titration-error-purity',
          relatedRouteLabel: '打开滴定误差母题',
        },
      ],
      stitchingPoints: [
        '将“资料 ii：浓碱中 $\\text{OH}^-$ 可还原 $\\text{MnO}_4^-$”直接埋作实验 i 的致命漏洞，逼学生从资料中揪出干扰因子并构造空白对照实验 ii。',
        '把步骤 I 的三种固体投料量（$0.015$、$0.030$、$0.080\\,\\text{mol}$）藏进第（3）②问求理论产率，检验学生是否做“过量判断”。',
      ],
      disguises: [
        '用 $\\text{KMnO}_4$ 实验室制备中不起眼的“少量棕黑色固体”作侦探线索，逐一排查 $\\text{CH}_3\\text{COO}^-$、$\\text{OH}^-$、$\\text{Cl}^-$ 三位嫌疑人。',
        '第（3）②问只给待测液浓度 $a\\,\\text{mol}\\cdot\\text{L}^{-1}$ 和“取 $1/4$”，需自己回到步骤 I 核对谁才是限量试剂。',
      ],
    },
    conditionTable: [
      {
        signal: '资料 ii：浓碱性条件下 $\\text{MnO}_4^-$ 可被 $\\text{OH}^-$ 还原为 $\\text{MnO}_4^{2-}$',
        triggeredModel: '控制变量与干扰因素排查',
        hiddenTrap: '忘记水浴浓缩时溶剂蒸发会导致碱浓度升高，直接把锅甩给 $\\text{CH}_3\\text{COO}^-$',
        firstAction: '立刻对照实验 i 中的 $\\text{pH}=10$ 与 $90\\,^\\circ\\text{C}$ 浓缩条件，指出未排除 $\\text{OH}^-$ 还原及受热分解干扰',
      },
      {
        signal: '实验 ii：证实甲的观点（$\\text{CH}_3\\text{COO}^-$ 确实还原 $\\text{MnO}_4^-$）',
        triggeredModel: '唯一变量空白对照设计',
        hiddenTrap: '配制对照液时忘了维持 $0.2\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{KMnO}_4$ 或忘了用 $\\text{KOH}$ 调回 $\\text{pH}=10$',
        firstAction: '照抄实验 i 所有条件，只删去 $\\text{CH}_3\\text{COOK}$，其余（浓度、$\\text{pH}=10$、$90\\,^\\circ\\text{C}$）一字不变',
      },
      {
        signal: '步骤 I 投料：$0.015\\,\\text{KClO}_3$、$0.030\\,\\text{MnO}_2$、$0.080\\,\\text{KOH}$',
        triggeredModel: '化学计量过量判断与理论产量',
        hiddenTrap: '误以为 $\\text{KClO}_3$ 是限量试剂而多算了理论产量',
        firstAction: '按 $1:3:6$ 核对需求：$0.015\\,\\text{mol KClO}_3$ 需 $0.045\\,\\text{mol MnO}_2$，故 $\\text{MnO}_2$ 不足（限量试剂）',
      },
      {
        signal: '酸性滴定 $\\text{H}_2\\text{C}_2\\text{O}_4$（二元弱酸）',
        triggeredModel: '离子方程式弱酸不拆写原则',
        hiddenTrap: '把草酸错拆成 $\\text{C}_2\\text{O}_4^{2-}$',
        firstAction: '保留分子形式 $\\text{H}_2\\text{C}_2\\text{O}_4$，再按 $2\\,\\text{MnO}_4^- \\sim 5\\,\\text{H}_2\\text{C}_2\\text{O}_4$ 配平',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '配平熔融制锰酸钾并分析歧化驱动力',
        scorePoint: '氧化还原配平 + 氧化还原强弱分析',
        derivation:
          '① $\\text{Cl}$ 从 +5 降至 -1（得 $6\\text{e}^-$），$\\text{Mn}$ 从 +4 升至 +6（失 $2\\text{e}^-$），按电子守恒得 $\\text{KClO}_3 : \\text{MnO}_2 = 1:3$；结合碱熔环境补 $\\text{KOH}$ 和 $\\text{H}_2\\text{O}$：\n$$\\text{KClO}_3 + 3\\text{MnO}_2 + 6\\text{KOH} \\xlongequal{\\text{高温}} \\text{KCl} + 3\\text{K}_2\\text{MnO}_4 + 3\\text{H}_2\\text{O}$$\n② 歧化反应中 $\\text{MnO}_4^{2-}$ 既是氧化剂又是还原剂；题设还原性不变，则促成歧化的唯一原因必是其氧化性随 $\\text{pH}$ 降低而**增强**。',
      },
      {
        id: 's2',
        title: '基于资料 ii 设计空白对照排除 $\\text{OH}^-$ 干扰',
        scorePoint: '控制变量法与空白对照',
        isDecisiveMove: true,
        motivation:
          '北京实验探究题的拿分铁律是“凡给已知资料，必有对照考点”。资料 ii 白纸黑字写了浓碱下 $\\text{OH}^-$ 能还原 $\\text{MnO}_4^-$，而实验 i 正好是 $\\text{pH}=10$ 的碱性浓缩液——浓缩时水跑了碱变浓，所以只要做一个“去掉 $\\text{CH}_3\\text{COO}^-$ 但保留相同 $\\text{KMnO}_4$ 浓度和 $\\text{pH}=10$”的空白对照，就能一锤定音。',
        derivation:
          '① 乙的理由：实验 i 中溶液为 $\\text{pH}=10$ 的碱性环境，未排除 $\\text{OH}^-$ 还原 $\\text{MnO}_4^-$（进而歧化产生 $\\text{MnO}_2$）或 $\\text{KMnO}_4$ 溶液受热自身分解产生 $\\text{MnO}_2$ 的干扰。\n② 实验 ii 试剂：含 $0.2\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{KMnO}_4$ 且用 $\\text{KOH}$ 调节 $\\text{pH} = 10$ 的溶液（无 $\\text{CH}_3\\text{COOK}$ 条件下加热浓缩不产生 $\\text{MnO}_2$，与实验 i 形成唯一变量对比，证实甲的观点）。',
      },
      {
        id: 's3',
        title: '书写草酸滴定离子方程式并核算产率',
        scorePoint: '弱酸不拆写 + 限量试剂与取样倍数',
        isDecisiveMove: true,
        motivation:
          '算产率最怕掉进两个坑：一是把 $\\text{KClO}_3$ 当限量试剂，二是在取 $1/4$ 配成 $250\\,\\text{mL}$ 时漏乘 4 或漏乘 $0.25\\,\\text{L}$。先把每一步的物质的量单独标出来，再代入公式分子分母相除，稳准不出错。',
        derivation:
          '① $\\text{H}_2\\text{C}_2\\text{O}_4$ 为弱酸写化学式，配平得：\n$$5\\text{H}_2\\text{C}_2\\text{O}_4 + 2\\text{MnO}_4^- + 6\\text{H}^+ = 2\\text{Mn}^{2+} + 10\\text{CO}_2\\uparrow + 8\\text{H}_2\\text{O}$$\n② 理论产量：由反应 I 比例 $1:3:6$ 可知，$0.030\\,\\text{mol MnO}_2$ 为限量试剂，生成 $0.030\\,\\text{mol K}_2\\text{MnO}_4$；再由歧化 $3\\text{MnO}_4^{2-} \\sim 2\\text{MnO}_4^-$ 得：\n$$n_{\\text{理论}}(\\text{KMnO}_4) = 0.030 \\times \\frac{2}{3} = 0.020\\,\\text{mol}$$\n实际产量：取 $1/4$ 配成 $0.25\\,\\text{L}$，则总量为 $n_{\\text{实际}} = 4 \\times 0.25\\,\\text{L} \\times a\\,\\text{mol}\\cdot\\text{L}^{-1} = a\\,\\text{mol}$。\n$$\\text{产率} = \\frac{a}{0.020} \\times 100\\% = 5000a\\%$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '回头重读资料 ii：实验 i 在 $90\\,^\\circ\\text{C}$ 浓缩时，除了 $\\text{CH}_3\\text{COO}^-$ 之外，溶液中还有什么微粒可能还原 $\\text{MnO}_4^-$？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '设计实验 ii 时，要把实验 i 中的哪些条件“锁死不变”，只把哪一个变量“拿掉”？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '计算理论产量前，用反应 I 的系数 $1:3:6$ 检查一下：$0.015\\,\\text{mol KClO}_3$、$0.030\\,\\text{mol MnO}_2$、$0.080\\,\\text{mol KOH}$ 里谁最先反应完？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '核对两处数字：$1/4$ 产品配成 $250\\,\\text{mL}$ 时，总产品物质的量等于 $a\\,\\text{mol}$ 还是 $0.25a\\,\\text{mol}$？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：步骤 II 改用通入 $\\text{CO}_2$ 调节 pH',
      statement:
        '若在工业或优化实验中，步骤 II 不再用 $\\text{CH}_3\\text{COOH}$，而是改用通入过量 $\\text{CO}_2$ 使 $\\text{K}_2\\text{MnO}_4$ 歧化并过滤，此时步骤 III 蒸发浓缩时产生 $\\text{MnO}_2$ 的风险会怎样变化？',
      oralRequirement:
        '只需口述：（1）少了哪种还原性干扰离子；（2）改通 $\\text{CO}_2$ 生成的盐是否具有还原 $\\text{MnO}_4^-$ 的能力。',
      referenceApproach:
        '改用 $\\text{CO}_2$ 调节 pH 后不再引入具有还原性的 $\\text{CH}_3\\text{COO}^-$；生成的 $\\text{K}_2\\text{CO}_3$ / $\\text{KHCO}_3$ 中碳元素已处于最高价 +4，不能还原 $\\text{MnO}_4^-$，因此可显著减少提纯时 $\\text{MnO}_2$ 副产物的生成。',
    },
  },
  coachScript: {
    openingMessage:
      '这道北京实验探究题把破案线索全写在了“资料 ii”里。你先看看实验 i 的条件（$\\text{pH}=10$、$90\\,^\\circ\\text{C}$ 浓缩），乙为什么说不能证明是 $\\text{CH}_3\\text{COO}^-$ 还原了 $\\text{MnO}_4^-$？',
    checkpoints: [
      {
        id: 'c1',
        title: '揪出实验 i 的干扰因素并设计实验 ii',
        prompt: '实验 i 未排除哪个离子的还原干扰？实验 ii 该配制什么溶液来作严格空白对照（写清浓度与 pH 调节剂）？',
        expectedKeywords: ['OH-', '0.2', 'KMnO4', 'KOH', '10'],
        successFeedback: '非常精准！固定 0.2 mol/L 和 pH=10，只去掉 CH₃COOK，就是满分空白对照。',
        diagnostics: {
          missed_condition: '重读资料 ii：浓碱性条件下 $\\text{OH}^-$ 能还原 $\\text{MnO}_4^-$。',
          wrong_model: '做空白对照不能用蒸馏水直接替代，必须维持相同的 $\\text{KMnO}_4$ 浓度和碱性 pH。',
          tool_conversion_stuck: '把实验 i 里的溶液配方照抄一遍，删掉 $\\text{CH}_3\\text{COOK}$，用 $\\text{KOH}$ 调到 $\\text{pH}=10$。',
          calculation_slip: '核对浓度数值：实验 i 中 $\\text{KMnO}_4$ 是 $0.2\\,\\text{mol}\\cdot\\text{L}^{-1}$，pH 是 10。',
        },
      },
      {
        id: 'c2',
        title: '配平步骤 I 与草酸滴定离子方程式',
        prompt: '写出步骤 I 制 $\\text{K}_2\\text{MnO}_4$ 的配平化学方程式，以及步骤（3）①酸性 $\\text{KMnO}_4$ 氧化 $\\text{H}_2\\text{C}_2\\text{O}_4$ 的离子方程式。',
        expectedKeywords: ['3MnO2', '6KOH', '5H2C2O4', '2MnO4-', '10CO2'],
        successFeedback: '两个方程式一次全对！弱酸不拆写和电子守恒都抓得很稳。',
        diagnostics: {
          missed_condition: '题目特别提醒了“$\\text{H}_2\\text{C}_2\\text{O}_4$ 是二元弱酸”，写离子方程式不能拆写。',
          wrong_model: '步骤 I 是碱性熔融环境，反应物补 $\\text{KOH}$、生成物补 $\\text{H}_2\\text{O}$；滴定是酸性环境，补 $\\text{H}^+$。',
          tool_conversion_stuck: '草酸中 2 个 C 从 +3 升 +4 失 2e⁻，Mn 从 +7 降 +2 得 5e⁻，系数比为 5:2。',
          calculation_slip: '数一下步骤 I 氧原子：左边 $3+6+6=15$，右边 $3\\times 4+3=15$，确保配平。',
        },
      },
      {
        id: 'c3',
        title: '锁定限量试剂并计算 KMnO₄ 产率',
        prompt: '步骤 I 投料 $0.015\\,\\text{KClO}_3$、$0.030\\,\\text{MnO}_2$、$0.080\\,\\text{KOH}$，理论最多得多少 mol $\\text{KMnO}_4$？最终产率表达式是什么？',
        expectedKeywords: ['0.02', '5000a%'],
        successFeedback: '通关完成！限量试剂、歧化折算和 1/4 取样倍数一分不差。',
        diagnostics: {
          missed_condition: '别忘了歧化反应是 $3\\text{MnO}_4^{2-} \\to 2\\text{MnO}_4^-$，理论产量还要乘以 $\\frac{2}{3}$。',
          wrong_model: '按 $1:3:6$ 计算，$0.015\\,\\text{mol KClO}_3$ 需要 $0.045\\,\\text{mol MnO}_2$，所以 $\\text{MnO}_2$ 才是限量试剂。',
          tool_conversion_stuck: '实际产品总量 $= 4 \\times 0.25\\,\\text{L} \\times a = a\\,\\text{mol}$，再除以理论量 $0.020\\,\\text{mol}$ 乘 $100\\%$。',
          calculation_slip: '检查除法：$\\frac{a}{0.020} \\times 100\\% = 50a \\times 100\\% = 5000a\\%$。',
        },
      },
    ],
    closingSummary: [
      '北京实验探究题的“漏洞”往往直接写在资料里（本题为碱性条件下 $\\text{OH}^-$ 还原 $\\text{MnO}_4^-$），看到浓缩条件就立刻查 pH 变化。',
      '构造空白对照实验只需要“锁死其他所有变量，单独删除待测物种（$\\text{CH}_3\\text{COO}^-$）”。',
      '计算产率务必走稳三步：按系数判断限量试剂 → 经反应链折算理论产量 → 乘回取样倍数求实际产量。',
    ],
    variantQuestion:
      '如果步骤（3）配制待测液时，取出的不是产品的 $1/4$ 而是 $1/5$，配成 $250\\,\\text{mL}$ 后测得浓度仍为 $a\\,\\text{mol}\\cdot\\text{L}^{-1}$，产率表达式会变为多少？',
  },
}
