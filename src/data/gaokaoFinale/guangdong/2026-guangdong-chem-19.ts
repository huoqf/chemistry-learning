/**
 * @file src/data/gaokaoFinale/guangdong/2026-guangdong-chem-19.ts
 * @description 2026 年广东卷化学第 19 题（化学反应原理 · 盖斯定律、催化速率与低共熔溶剂吸收平衡）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026GuangdongChem19: FinaleProblem = {
  id: '2026-guangdong-chem-19',
  subject: 'chemistry',
  province: 'guangdong',
  provinceLabel: '广东卷',
  year: 2026,
  paper: '广东卷',
  questionNumber: 19,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '硫氯转化与低共熔溶剂吸收 HCl：盖斯定律、速率图与双变量平衡常数',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修一/二）',
  sourceDoc: '高考真题/2026/2026_化学_广东_扫描版含参考答案(网络收集版).pdf',
  sourcePages: '原卷第 3–5、8 页',
  stem: [
    '硫、氯单质及其化合物在科研和生产中均具有重要作用。',
    '（1）基态 $\\text{S}$ 原子的价层电子轨道表示式为 _______。',
    '（2）我国科学家在深海发现化能合成生物群落，硫化物的氧化可为生物活动提供能量。',
    '反应 1：$2\\text{H}_2\\text{S}(\\text{aq}) + \\text{O}_2(\\text{aq}) = 2\\text{S}(\\text{s}) + 2\\text{H}_2\\text{O}(\\text{l}) \\quad \\Delta H_1$',
    '反应 2：$2\\text{S}(\\text{s}) + 3\\text{O}_2(\\text{aq}) + 2\\text{H}_2\\text{O}(\\text{l}) = 2\\text{SO}_4^{2-}(\\text{aq}) + 4\\text{H}^+(\\text{aq}) \\quad \\Delta H_2$',
    '反应 3：$\\text{SO}_4^{2-}(\\text{aq}) + 3\\text{H}_2\\text{S}(\\text{aq}) + 2\\text{H}^+(\\text{aq}) = 4\\text{S}(\\text{s}) + 4\\text{H}_2\\text{O}(\\text{l}) \\quad \\Delta H_3$',
    '则 $\\Delta H_3 =$ _______（用 $\\Delta H_1$ 和 $\\Delta H_2$ 表示）。',
    '（3）$\\text{H}_2\\text{S}$ 的氧化可在卟啉铁配合物 $[\\text{FeL}(\\text{H}_2\\text{O})]$（用 Z 表示）催化下进行，其中的一步反应为 $[\\text{FeL}(\\text{H}_2\\text{O})] + \\text{HS}^- \\rightleftharpoons [\\text{FeL}(\\text{HS})]^- + \\text{H}_2\\text{O}$。为研究不同因素对该反应的影响，进行 4 组实验：Ⅰ～Ⅲ组仅初始 $c_0(\\text{HS}^-)$ 不同；Ⅳ与Ⅱ组仅温度不同。$0 \\sim t$ 时间内的实验数据如图 1。',
    '① 下列说法正确的有 _______。',
    'A. $0 \\sim t$ 内反应速率：Ⅰ $>$ Ⅱ $>$ Ⅲ    B. Z 的平衡转化率：Ⅰ $<$ Ⅱ $<$ Ⅲ',
    'C. 实验温度：Ⅱ $>$ Ⅳ    D. 平衡时 Z 的浓度：Ⅱ 和 Ⅳ 相等',
    '② Ⅰ、Ⅱ 和 Ⅲ 的数据点分布在一条直线上，且 $(c_\\mathrm{III} - c_\\mathrm{II})/(c_\\mathrm{II} - c_\\mathrm{I}) = 1.2$，则 $y =$ _______。',
    '（4）$\\text{S}_2\\text{Cl}_2(\\text{l})$ 可用于橡胶的硫化。其在潮湿空气中水解生成 $\\text{SO}_2(\\text{g})$、$\\text{S}(\\text{s})$ 和 $\\text{HCl}(\\text{g})$，该水解反应的熵变 _______ $0$（填“$>$”“$=$”或“$<$”）。',
    '（5）某低共熔溶剂（D）可用于吸收 $\\text{HCl}(\\text{g})$，其吸收过程可表示为：',
    '$\\text{HCl}(\\text{g}) \\rightleftharpoons \\text{HCl}(\\text{sol})$',
    '$x\\text{HCl}(\\text{sol}) + \\text{D}(\\text{l}) \\rightleftharpoons \\text{D}\\cdot x\\text{HCl}(\\text{sol})$',
    '在一定 $T$ 和 $\\text{HCl}(\\text{g})$ 压强（$p$）下，吸收至饱和时，每摩尔 D 吸收 $\\text{HCl}(\\text{g})$ 的量为 $\\alpha + \\beta$，相关信息见图 2，$\\alpha$ 或 $\\beta$ 随 $p$ 的变化如图 3。',
    '① $1\\,\\text{mol}$ D 在 $303\\,\\text{K}$、$p = 100\\,\\text{kPa}$ 下吸收 $\\text{HCl}(\\text{g})$ 至饱和，再升温至 $350\\,\\text{K}$、降压至 $p = 40\\,\\text{kPa}$，达平衡后可释放 _______ $\\text{mol}$ $\\text{HCl}(\\text{g})$。',
    '② 形成 $\\text{D}\\cdot x\\text{HCl}(\\text{sol})$ 的总过程表示为 $x\\text{HCl}(\\text{g}) + \\text{D}(\\text{l}) \\rightleftharpoons \\text{D}\\cdot x\\text{HCl}(\\text{sol})$，其平衡常数 $K$ 可表示为 $K = \\frac{n(\\text{DH})}{n(\\text{D})\\cdot(p/100\\,\\text{kPa})^x}$。已知：$350\\,\\text{K}$ 时，$K = 1.0$，则在 $350\\,\\text{K}$、$p = 64\\,\\text{kPa}$ 下，$1\\,\\text{mol}$ D 最多可吸收 _______ $\\text{mol}$ $\\text{HCl}(\\text{g})$。（写出计算过程，结果保留两位有效数字）',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/guangdong/2026/q19-fig1.svg',
      alt: '2026 广东卷第 19 题图 1 卟啉铁催化速率图',
      caption: '图 1：不同初始 c₀(HS⁻) 与温度下 Z 的平均消耗速率',
    },
    {
      src: 'gaokao-papers/guangdong/2026/q19-fig23.svg',
      alt: '2026 广东卷第 19 题图 2 信息卡片与图 3 吸收曲线',
      caption: '图 2：α、β 定义信息卡片；图 3：不同温度与压强下 α 或 β 曲线',
    },
  ],
  officialAnswer: [
    '（1）见下方轨道表示式图（$3\\text{s}^2 3\\text{p}^4$，3p 轨道遵守洪特规则含 1 对成对电子与 2 个单电子）',
    '（2）$\\frac{3}{2}\\Delta H_1 - \\frac{1}{2}\\Delta H_2$',
    '（3）① BCD；② $3.2$',
    '（4）$>$',
    '（5）① $0.82$；② $0.22$',
  ].join('\n'),
  answerImages: [
    {
      src: 'gaokao-papers/guangdong/2026/q19-ans-orbital.png',
      alt: '基态 S 原子价层电子轨道表示式',
      caption: '解析图 1：第（1）问基态 S 原子价层电子轨道表示式',
    },
  ],
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '原 PDF 为第三方教辅重排版（《5·3》收集版，以省考试院官方评分细则为准），已独立验算全部数值：（5）② 在 350 K 下 $\\alpha=0$，由 $100\\,\\text{kPa}$ 时 $\\beta=0.25$、$K=1.0$ 精确解得 $x=0.5$；再代 $p=64\\,\\text{kPa}$ 得 $n(\\text{DH})=4/9\\,\\text{mol}$，总吸收量 $\\beta=0.5\\times 4/9\\approx 0.22\\,\\text{mol}$。注：（3）① 原卷参考答案给出 BCD，但 Ⅱ 与 Ⅳ 的变量为温度而非催化剂；若严格仅针对题给单步配位平衡，温度变化会改变平衡常数 $K$，平衡时 $c(\\text{Z})$ 并不必然相等，此项学理存在口径争议。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '基态原子价层电子轨道表示式',
          textbookModule: '选择性必修二',
          coreIdea: '16 号元素 S 价层为 $3\\text{s}^2 3\\text{p}^4$，书写时必须严格遵守泡利原理和洪特规则。',
          relatedRoute: '/gaokao-tool/model-element-periodic-property',
          relatedRouteLabel: '打开电子排布母题',
        },
        {
          name: '盖斯定律与斜率比例计算',
          textbookModule: '选择性必修一',
          coreIdea: '瞄准唯一出现在反应 1 的 $\\text{H}_2\\text{S}$ 与唯一出现在反应 2 的 $\\text{SO}_4^{2-}$ 直接锁定系数，再用直线斜率相等求 $y$。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开盖斯定律母题',
        },
        {
          name: '平衡常数 $K$ 跨状态求解未知系数',
          textbookModule: '选择性必修一',
          coreIdea: '同温下平衡常数 $K$ 恒定不变；先利用已知饱和点（$100\\,\\text{kPa}$）反解出 $x$，再代新压强（$64\\,\\text{kPa}$）求吸收量。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开平衡常数与曲线母题',
        },
      ],
      stitchingPoints: [
        '把“$\\text{HCl}$ 物理溶解 $\\alpha$”与“化学络合 $\\beta$”拆成两条曲线叠加读图，再用“$K$ 仅随温度改变”把 $100\\,\\text{kPa}$ 已知点与 $64\\,\\text{kPa}$ 待求点锁在一起。',
        '用“$\\text{D}\\cdot x\\text{HCl}$ 的未知系数 $x$”制造代数障碍，实则只要利用 $(p/100\\,\\text{kPa})^x = 1^x = 1$ 瞬间就能消去指数。',
      ],
      disguises: [
        '信息卡片给出 $\\alpha$、$\\beta$ 两个新符号，容易让考生在做 (5)② 时忘了最终问的是吸收的 $\\text{HCl}(\\text{g})$ 物质的量（即 $\\beta$），误停在 $n(\\text{DH})=4/9$。',
        '第（2）问同时含 3 种物质变化，只要盯住 $\\text{H}_2\\text{S}$ 和 $\\text{SO}_4^{2-}$ 就无需盲目试凑 $\\text{O}_2$。',
      ],
    },
    conditionTable: [
      {
        signal: '反应 3 中有 $3\\text{H}_2\\text{S}$（左）和 $1\\text{SO}_4^{2-}$（左）',
        triggeredModel: '盖斯定律独有物种定系数法',
        hiddenTrap: '先配 $\\text{S}$ 或 $\\text{H}_2\\text{O}$ 导致反复试凑算错正负号',
        firstAction: '只看 $\\text{H}_2\\text{S}$ 定反应 1 系数为 $\\frac{3}{2}$，只看 $\\text{SO}_4^{2-}$ 定反应 2 系数为 $-\\frac{1}{2}$',
      },
      {
        signal: 'Ⅰ、Ⅱ、Ⅲ 在一条直线上，$(c_\\mathrm{III}-c_\\mathrm{II})/(c_\\mathrm{II}-c_\\mathrm{I})=1.2$',
        triggeredModel: '两点式直线斜率相等',
        hiddenTrap: '把 $y$ 直接算成 $1.2 \\times 2.0$，忘记加上纵坐标起点 $2.0$',
        firstAction: '列 $\\frac{y - 2.0}{2.0 - 1.0} = \\frac{c_\\mathrm{III}-c_\\mathrm{II}}{c_\\mathrm{II}-c_\\mathrm{I}} = 1.2$ 解得 $y = 3.2$',
      },
      {
        signal: '$303\\,\\text{K}, 100\\,\\text{kPa} \\to 350\\,\\text{K}, 40\\,\\text{kPa}$',
        triggeredModel: '双曲线 $\\alpha+\\beta$ 差值读图',
        hiddenTrap: '只读 $\\beta$ 曲线差值，漏掉物理溶解项 $\\alpha$（$0.15 \\to 0.00$）',
        firstAction: '先算始态 $\\alpha+\\beta = 0.15+0.86=1.01$，再算终态 $0.00+0.19=0.19$，相减得 $0.82$',
      },
      {
        signal: '$350\\,\\text{K}$ 下 $K=1.0$，$100\\,\\text{kPa}$ 时 $\\alpha=0,\\,\\beta=0.25$，求 $64\\,\\text{kPa}$ 吸收量',
        triggeredModel: '同温 $K$ 恒定两步方程求解',
        hiddenTrap: '算出 $n(\\text{DH})=4/9$ 后直接当作吸收 $\\text{HCl}$ 的量，漏乘化学计量系数 $x=0.5$',
        firstAction: '先在 $p=100\\,\\text{kPa}$ 下令 $(p/100)^x = 1$ 秒解 $x=0.5$，再代 $p=64\\,\\text{kPa}$ 解 $n(\\text{DH})$ 与 $\\beta$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '价层轨道表示式、盖斯定律与熵变',
        scorePoint: '电子排布 + 热化学 + 熵变',
        derivation:
          '（1）S 为 16 号元素，价层电子排布为 $3\\text{s}^2 3\\text{p}^4$，轨道表示式见解析图 1。\n（2）仅看 $\\text{H}_2\\text{S}$ 定反应 1 乘 $\\frac{3}{2}$；仅看 $\\text{SO}_4^{2-}$ 定反应 2 乘 $-\\frac{1}{2}$。验证 $\\text{O}_2$ 刚好 $\\frac{3}{2}-\\frac{3}{2}=0$ 消去，故 $\\Delta H_3 = \\frac{3}{2}\\Delta H_1 - \\frac{1}{2}\\Delta H_2$。\n（4）$\\text{S}_2\\text{Cl}_2(\\text{l})$ 水解方程式为 $2\\text{S}_2\\text{Cl}_2(\\text{l}) + 2\\text{H}_2\\text{O}(\\text{l}) = \\text{SO}_2(\\text{g}) + 3\\text{S}(\\text{s}) + 4\\text{HCl}(\\text{g})$，由液态生成大量气体，熵增 $\\Delta S > 0$。',
      },
      {
        id: 's2',
        title: '图 1 催化速率分析与直线斜率求 $y$',
        scorePoint: '速率与平衡图像',
        derivation:
          '① 随 $c_0(\\text{HS}^-)$ 增大，速率 Ⅰ $<$ Ⅱ $<$ Ⅲ（A 错），Z 平衡转化率 Ⅰ $<$ Ⅱ $<$ Ⅲ（B 对）；Ⅱ 与 Ⅳ 初始浓度相同而 Ⅱ 速率更高，故温度 Ⅱ $>$ Ⅳ（C 对）。关于 D 项：原卷参考答案给出 **BCD**（将其归为催化剂 Z 的总反应口径），但需特别注意 Ⅱ 与 Ⅳ 的变量是**温度**而非催化剂，若严格仅针对题给单步可逆配位平衡，温度变化会改变平衡常数 $K$，平衡时 $c(\\text{Z})$ 并不必然相等，切忌把“催化剂不影响平衡”错误套用于变温对比。\n② 由斜率相等：$\\frac{y - 2.0}{2.0 - 1.0} = \\frac{c_\\mathrm{III} - c_\\mathrm{II}}{c_\\mathrm{II} - c_\\mathrm{I}} = 1.2$，解得 $y = \\mathbf{3.2}$。',
      },
      {
        id: 's3',
        title: '双曲线读差值与利用 $p=100\\,\\text{kPa}$ 秒解未知系数 $x$',
        scorePoint: '新信息建模 + 平衡常数计算',
        isDecisiveMove: true,
        motivation:
          '面对带有未知指数 $x$ 的平衡常数分式，直接代入 $64\\,\\text{kPa}$ 根本无从下手。回头看图 3 中 $350\\,\\text{K}$、$p=100\\,\\text{kPa}$ 这个“送分锚点”——那里 $(p/100\\,\\text{kPa})^x = 1^x = 1$，指数项瞬间蒸发，一个简单的一元方程就能把 $x=0.5$ 抓出来！',
        derivation:
          '① $303\\,\\text{K},\\,100\\,\\text{kPa}$ 时 $\\alpha + \\beta = 0.15 + 0.86 = 1.01\\,\\text{mol}$；$350\\,\\text{K},\\,40\\,\\text{kPa}$ 时 $\\alpha + \\beta = 0.00 + 0.19 = 0.19\\,\\text{mol}$。释放 $\\text{HCl}$ 的量为 $1.01 - 0.19 = \\mathbf{0.82\\,\\text{mol}}$。\n② $350\\,\\text{K}$ 时 $\\alpha=0$，在 $p=100\\,\\text{kPa}$ 处 $\\beta=0.25$，即 $n(\\text{DH})=\\frac{0.25}{x}\\,\\text{mol}$、$n(\\text{D}) = 1 - \\frac{0.25}{x}$：\n$$K = \\frac{0.25/x}{(1 - 0.25/x)\\cdot 1^x} = 1.0 \\Rightarrow \\frac{0.25}{x} = 0.5 \\Rightarrow x = 0.5$$\n再在 $p = 64\\,\\text{kPa}$ 处（温度不变，$K=1.0$ 不变）：\n$$\\frac{n(\\text{DH})}{[1 - n(\\text{DH})]\\cdot 0.64^{0.5}} = 1.0 \\Rightarrow \\frac{n(\\text{DH})}{1 - n(\\text{DH})} = 0.8 \\Rightarrow n(\\text{DH}) = \\frac{4}{9}\\,\\text{mol}$$\n因 $\\alpha=0$，总吸收量等于 $\\beta = x\\cdot n(\\text{DH}) = 0.5 \\times \\frac{4}{9} \\approx \\mathbf{0.22\\,\\text{mol}}$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '做（2）盖斯定律时，别去管 S 和 $\\text{O}_2$，先分别找出 $\\text{H}_2\\text{S}$ 和 $\\text{SO}_4^{2-}$ 只出现在哪一个已知反应里？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '做（5）①时记得每摩尔 D 吸收的 $\\text{HCl}$ 总量是 $\\alpha + \\beta$，去图 3 上把实线和虚线的 $\\alpha$、$\\beta$ 全部读出来。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '做（5）②时在图 3 上找 $350\\,\\text{K}$、$p=100\\,\\text{kPa}$ 那一点：代入 $K=1.0$ 公式时 $(p/100)^x$ 变成了什么？先解出 $x$ 再算 $64\\,\\text{kPa}$！',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '算出 $n(\\text{DH}) = 4/9$ 后停一秒自检：题目问的是生成多少 $\\text{DH}$，还是吸收了多少 $\\text{HCl}(\\text{g})$？别忘了乘 $x=0.5$ 并保留两位有效数字。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：吸收压强降为 25 kPa 核算',
      statement:
        '沿用本题（5）②相同溶剂 D、$350\\,\\text{K}$ 条件（$K = 1.0$，$x = 0.5$，$\\alpha = 0$），若将 $\\text{HCl}$ 压强从 $64\\,\\text{kPa}$ 进一步降至 $25\\,\\text{kPa}$。',
      oralRequirement:
        '只需口述：平衡常数 $K$ 是否变化？算出 $n(\\text{DH})$ 与 $\\beta$ 的分步算式是什么？',
      referenceApproach:
        '温度仍为 $350\\,\\text{K}$，平衡常数 $K$ 仍为 $1.0$ 不变；代入 $(25/100)^{0.5}=0.5$ 得 $n(\\text{DH}) = 1/3\\,\\text{mol}$，再乘 $x=0.5$ 得吸收量 $\\beta = 1/6 \\approx 0.17\\,\\text{mol}$。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先做个速算热身：盖斯定律反应 3 中 $\\text{H}_2\\text{S}$ 系数是 3、$\\text{SO}_4^{2-}$ 在左边系数是 1。用 $\\Delta H_1$ 和 $\\Delta H_2$ 怎么表示 $\\Delta H_3$？',
    checkpoints: [
      {
        id: 'c1',
        title: '盖斯定律与直线斜率求 $y$',
        prompt: '写出 $\\Delta H_3$ 的表达式，并利用图 1 中 Ⅰ、Ⅱ、Ⅲ 共线的条件求出 $y$ 的数值。',
        expectedKeywords: ['3/2', '1/2', '3.2'],
        successFeedback: '很利落！独有物种定系数和斜率方程都拿捏住了。',
        diagnostics: {
          missed_condition: '反应 3 里 $\\text{SO}_4^{2-}$ 在左边，而反应 2 里 $\\text{SO}_4^{2-}$ 在右边，所以反应 2 必须取负号。',
          wrong_model: 'Ⅰ、Ⅱ、Ⅲ 三点共线意味着两段纵坐标增幅与横坐标增幅之比相等。',
          tool_conversion_stuck: '先写 $(y-2.0)/(2.0-1.0) = (c_\\mathrm{III}-c_\\mathrm{II})/(c_\\mathrm{II}-c_\\mathrm{I}) = 1.2$。',
          calculation_slip: '别漏掉把 2.0 加回去：$1.2 + 2.0$ 等于多少？',
        },
      },
      {
        id: 'c2',
        title: '图 3 双曲线读释放量',
        prompt: '把 1 mol D 从 303 K、100 kPa 变到 350 K、40 kPa，释放出多少摩尔 $\\text{HCl}(\\text{g})$？',
        expectedKeywords: ['0.82'],
        successFeedback: '精准！物理溶解 $\\alpha$ 和化学吸收 $\\beta$ 一点没漏。',
        diagnostics: {
          missed_condition: '题干明确写了“每摩尔 D 吸收的量为 $\\alpha + \\beta$”，不能只读 $\\beta$ 曲线。',
          wrong_model: '实线是 303 K、虚线是 350 K，看清虚线在 40 kPa 处的 $\\alpha$ 已经降到 0.00。',
          tool_conversion_stuck: '始态读数 $0.15 + 0.86$，终态读数 $0.00 + 0.19$，两者相减即可。',
          calculation_slip: '再核对一下算术：$1.01 - 0.19$ 等于多少？',
        },
      },
      {
        id: 'c3',
        title: '同温 $K$ 恒定解 $x$ 与最终吸收量',
        prompt: '350 K、100 kPa 时 $\\beta=0.25$ 且 $K=1.0$，先解出 $x$；再在同温 64 kPa 下算出 1 mol D 最多吸收多少 mol HCl？',
        expectedKeywords: ['0.5', '0.22'],
        successFeedback: '全部通关！用 100 kPa 消指数再反算吸收量，这套思路无敌了。',
        diagnostics: {
          missed_condition: '温度不变（都是 350 K），所以压强改成 64 kPa 时平衡常数 $K$ 仍然等于 1.0。',
          wrong_model: '算出 $n(\\text{DH})=4/9$ 后，还要记得 $1\\,\\text{mol}$ DH 只对应 $x\\,\\text{mol}$ HCl。',
          tool_conversion_stuck: '先在 100 kPa 下令 $0.25/x = 0.5$ 得 $x=0.5$，再算 $0.64^{0.5} = 0.8$ 代入求解 $n(\\text{DH})$。',
          calculation_slip: '计算 $0.5 \\times 4/9 = 2/9 \\approx 0.222$，保留两位有效数字是多少？',
        },
      },
    ],
    closingSummary: [
      '盖斯定律优先锁定“只出现在一个已知反应里的物质”，能一秒定出系数与正负号。',
      '读“吸收总量 $\\alpha+\\beta$”双曲线图时，物理溶解 $\\alpha$ 和化学络合 $\\beta$ 缺一不可。',
      '遇到未知指数 $(p/100)^x$，先找 $p=100$ 的数据点消掉指数求出 $x$，最后记得用 $x\\cdot n(\\text{DH})$ 换算吸收量。',
    ],
    variantQuestion:
      '观察图 3，为什么在相同压强 $100\\,\\text{kPa}$ 下，温度从 $303\\,\\text{K}$ 升到 $350\\,\\text{K}$ 时 $\\alpha$ 和 $\\beta$ 都显著下降？先口述热效应方向。',
  },
}
