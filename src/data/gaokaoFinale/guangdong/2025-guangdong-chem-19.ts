/**
 * @file src/data/gaokaoFinale/guangdong/2025-guangdong-chem-19.ts
 * @description 2025 年广东卷化学第 19 题（化学反应原理 · 钛卤化物多相平衡与肼分解选择性推导）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025GuangdongChem19: FinaleProblem = {
  id: '2025-guangdong-chem-19',
  subject: 'chemistry',
  province: 'guangdong',
  provinceLabel: '广东卷',
  year: 2025,
  paper: '广东卷',
  questionNumber: 19,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '钛卤化物多相平衡与肼分解选择性：元素守恒求 K 与双反应产气消元',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修一/二）',
  sourceDoc: '高考真题/广东/2025年高考化学试卷（广东卷）（解析卷）.docx',
  sourcePages: '原卷第 20–24 页',
  stem: [
    '钛单质及其化合物在航空、航天、催化等领域应用广泛。',
    '（1）基态 $\\text{Ti}$ 原子的价层电子排布式为 _______。',
    '（2）$298\\,\\text{K}$ 下，反应 $\\text{TiO}_2(\\text{s}) + 2\\text{C}(\\text{s}) + 2\\text{Cl}_2(\\text{g}) = \\text{TiCl}_4(\\text{g}) + 2\\text{CO}(\\text{g})$ 的 $\\Delta H < 0$、$\\Delta S > 0$，则 $298\\,\\text{K}$ 下该反应 _______（填“能”或“不能”）自发进行。',
    '（3）以 $\\text{TiCl}_4$ 为原料可制备 $\\text{TiCl}_3$。将 $5.0\\,\\text{mol}$ $\\text{TiCl}_4$ 与 $10.0\\,\\text{mol}$ $\\text{Ti}$ 放入容积为 $V_0\\,\\text{L}$ 的恒容密闭容器中，反应体系存在下列过程：',
    '(a) $\\text{Ti}(\\text{s}) + \\text{TiCl}_4(\\text{g}) \\rightleftharpoons 2\\text{TiCl}_2(\\text{s}) \\quad \\Delta H_1$',
    '(b) $\\text{TiCl}_2(\\text{s}) + \\text{TiCl}_4(\\text{g}) \\rightleftharpoons 2\\text{TiCl}_3(\\text{g}) \\quad \\Delta H = +200.1\\,\\text{kJ/mol}$',
    '(c) $\\text{Ti}(\\text{s}) + 3\\text{TiCl}_4(\\text{g}) \\rightleftharpoons 4\\text{TiCl}_3(\\text{g}) \\quad \\Delta H = +132.4\\,\\text{kJ/mol}$',
    '(d) $\\text{TiCl}_3(\\text{g}) \\rightleftharpoons \\text{TiCl}_3(\\text{s}) \\quad \\Delta H_2$',
    '① $\\Delta H_1 =$ _______ $\\text{kJ/mol}$。',
    '② 不同温度下，平衡时反应体系的组成如图 1 所示。曲线Ⅰ对应的物质为 _______。',
    '③ 温度 $T_0\\,\\text{K}$ 下，$n[\\text{TiCl}_4(\\text{g})] =$ _______ $\\text{mol}$，反应 (c) 的平衡常数 $K =$ _______（列出算式，无须化简）。',
    '（4）钛基催化剂可以催化储氢物质肼（$\\text{N}_2\\text{H}_4$）的分解反应：',
    '(e) $\\text{N}_2\\text{H}_4 = \\text{N}_2 + 2\\text{H}_2$　　(f) $3\\text{N}_2\\text{H}_4 = \\text{N}_2 + 4\\text{NH}_3$',
    '为研究某钛基催化剂对上述反应的影响，以肼的水溶液为原料（含 $\\text{N}_2\\text{H}_4$ 的物质的量为 $n_0$），进行实验，得到 $n_1/n_0$、$n_2/n_0$ 随时间 $t$ 变化的曲线如图 2 所示。其中，$n_1$ 为 $\\text{H}_2$ 与 $\\text{N}_2$ 的物质的量之和；$n_2$ 为剩余 $\\text{N}_2\\text{H}_4$ 的物质的量。设 $n_e$ 为 $0\\sim t$ 时间段内反应 (e) 消耗 $\\text{N}_2\\text{H}_4$ 的物质的量，该时间段内，本体系中催化剂的选择性用 $\\frac{n_e}{n_0 - n_2} \\times 100\\%$ 表示。',
    '① $0\\sim t_0\\,\\text{min}$ 内，$\\text{N}_2\\text{H}_4$ 的转化率为 _______（用含 $y_2$ 的代数式表示）。',
    '② $0\\sim t_0\\,\\text{min}$ 内，催化剂的选择性为 _______（用含 $y_1$ 与 $y_2$ 的代数式表示，写出推导过程）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/guangdong/2025/q19-temp-eq.png',
      alt: '2025 广东卷第 19 题不同温度下 TiCl₄ 与 Ti 反应平衡组成图',
      caption: '图 1：不同温度下平衡体系中各含钛物质的物质的量变化曲线',
    },
    {
      src: 'gaokao-papers/guangdong/2025/q19-hydrazine.png',
      alt: '2025 广东卷第 19 题肼分解 n1/n0 与 n2/n0 随时间变化曲线',
      caption: '图 2：肼分解过程中 n₁/n₀、n₂/n₀ 随时间 t 变化的曲线',
    },
  ],
  officialAnswer: [
    '（1）$3\\text{d}^2 4\\text{s}^2$',
    '（2）能',
    '（3）① $-267.8$　② $\\text{TiCl}_2(\\text{s})$　③ $0.5$；$\\frac{(6.0/V_0)^4}{(0.5/V_0)^3}$',
    '（4）① $(1 - y_2) \\times 100\\%$（或 $1 - y_2$）　② $\\frac{3y_1 + y_2 - 1}{8(1 - y_2)} \\times 100\\%$（或 $\\frac{3y_1 + y_2 - 1}{8 - 8y_2} \\times 100\\%$）',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2025 广东卷解析卷并直接核验 DOCX 表格内全部 4 个反应的 WMF 原图：（3）① $132.4 - 2\\times 200.1 = -267.8\\,\\text{kJ/mol}$；③ Ti 守恒得 $n[\\text{TiCl}_4(\\text{g})]=10.0+5.0-8.5-6.0=0.5\\,\\text{mol}$，并用 Cl 守恒交叉验算（$6.0\\times 3+0.5\\times 4=20.0=5.0\\times 4$）；（4）② 代入极值检验：若 100% 走反应(e)，则 $y_1 = 3(1-y_2)$，代入分子分母得 $\\frac{9-9y_2+y_2-1}{8-8y_2}=1$，完全自洽。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '基态过渡金属价层电子排布与反应自发性',
          textbookModule: '选择性必修二 / 选择性必修一',
          coreIdea: '22 号 Ti 为 $[\\text{Ar}]3\\text{d}^2 4\\text{s}^2$；化学反应方向复合判据 $\\Delta G = \\Delta H - T\\Delta S < 0$ 时反应能自发进行。',
          relatedRoute: '/gaokao-tool/model-element-periodic-property',
          relatedRouteLabel: '打开电子排布母题',
        },
        {
          name: '盖斯定律与多平衡元素守恒求 $K$',
          textbookModule: '选择性必修一',
          coreIdea: '通过 (c) − 2×(b) 消去 $\\text{TiCl}_3(\\text{g})$ 求 $\\Delta H_1$；多平衡共存时跳过繁琐三段式，直接用 **Ti / Cl 元素守恒** 求解未知气量并排除纯固体写 $K$。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开盖斯定律母题',
        },
        {
          name: '双平行反应代数消元（产气系数法）',
          textbookModule: '选择性必修一',
          coreIdea: '设两条反应分别消耗的反应物量为 $n_e$ 与 $n_f$，按总消耗与总产气（$\\text{N}_2 + \\text{H}_2$）列二元一次方程组直接解出 $n_e$。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开平衡与选择性母题',
        },
      ],
      stitchingPoints: [
        '在（3）③ 中故意把反应 (a)(b)(c)(d) 四个平衡叠在一起，但只要看出 $T_0$ 时 $\\text{TiCl}_2(\\text{s})$ 和 $\\text{TiCl}_3(\\text{s})$ 均已降为 $0$，立刻就能用一行 **Ti 守恒** 秒杀 $n[\\text{TiCl}_4(\\text{g})]$。',
        '（4）② 不给任何具体数字，纯考查符号代数建模与极限校验（令选择性 $=100\\%$ 或 $0\\%$ 秒验结果）。',
      ],
      disguises: [
        '图 1 中用“各物质的量”画出了 5 条线，实际上曲线Ⅰ和Ⅱ一个下降到 0、一个升到 6.0，结合热效应一秒即可认出。',
        '（4）② 故意把 $n_1$ 定义为“$\\text{H}_2$ 与 $\\text{N}_2$ 之和”（不含 $\\text{NH}_3$），如果直接用总气体摩尔数列式就会踩大坑。',
      ],
    },
    conditionTable: [
      {
        signal: '$\\text{Ti}(\\text{s})$ 与 $\\text{TiCl}_4(\\text{g})$ 生成 $\\text{TiCl}_2(\\text{s})$，已知 (b) 和 (c)',
        triggeredModel: '盖斯定律消元',
        hiddenTrap: '把反应 (b) 乘以 2 的方向写反',
        firstAction: '目标式右侧无 $\\text{TiCl}_3(\\text{g})$，故写 **(a) = (c) − 2×(b)**，算 $132.4 - 2\\times 200.1 = -267.8$',
      },
      {
        signal: '图 1 中 $T_0$ 时 $n[\\text{Ti}]=8.5$、$n[\\text{II}]=6.0$，其余两条曲线 $\\text{TiCl}_3(\\text{s})$ 与Ⅰ均为 0',
        triggeredModel: '多相体系元素守恒与平衡常数',
        hiddenTrap: '写 $K$ 时误把纯固体 $\\text{Ti}(\\text{s})$ 也写进分母，或忘记除以容器体积 $V_0$',
        firstAction: '用 Ti 守恒：$10.0+5.0-8.5-6.0=0.5\\,\\text{mol}$，再按气相计量数写 $K = \\frac{(6.0/V_0)^4}{(0.5/V_0)^3}$',
      },
      {
        signal: '平行反应 (e) $\\text{N}_2\\text{H}_4=\\text{N}_2+2\\text{H}_2$、(f) $3\\text{N}_2\\text{H}_4=\\text{N}_2+4\\text{NH}_3$；$n_1$ 仅含 $\\text{N}_2+\\text{H}_2$',
        triggeredModel: '二元一次方程组“产气系数法”',
        hiddenTrap: '把生成的 $\\text{NH}_3$ 也误算进 $n_1$，或忽略 (f) 中每消耗 $1\\,\\text{mol}$ 肼只产 $\\frac{1}{3}\\,\\text{mol}$ $\\text{N}_2$',
        firstAction: '列方程：① $n_e + n_f = n_0(1-y_2)$；② $3n_e + \\frac{1}{3}n_f = n_0 y_1$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '电子排布、自发性与盖斯定律、曲线归属',
        scorePoint: '基础概念 + 热力学分析',
        derivation:
          '① Ti（22 号）价层电子排布为 **$3\\text{d}^2 4\\text{s}^2$**；$\\Delta H < 0, \\Delta S > 0$ 时，化学反应方向复合判据 $\\Delta G = \\Delta H - T\\Delta S < 0$，故 $298\\,\\text{K}$ 下**能**自发进行。\n② 盖斯定律：反应 (a) = (c) − $2\\times$(b)，故 $\\Delta H_1 = 132.4 - 2 \\times 200.1 = \\mathbf{-267.8}\\,\\text{kJ/mol}$。\n③ 升温时放热反应 (a) 逆移、吸热反应 (b)(c) 正移，故 $\\text{TiCl}_2(\\text{s})$ 减少、$\\text{TiCl}_3(\\text{g})$ 增多，下降的**曲线Ⅰ**对应 **$\\text{TiCl}_2(\\text{s})$**。',
      },
      {
        id: 's2',
        title: '用 Ti / Cl 双守恒秒杀 $T_0$ 平衡量与 $K$ 算式',
        scorePoint: '元素守恒 + 平衡常数表达',
        isDecisiveMove: true,
        motivation:
          '图 1 中同时存在 4 个反应，列三段式设 4 个未知数必死无疑！但注意到 $T_0$ 虚线上 $\\text{TiCl}_2(\\text{s})$ 和 $\\text{TiCl}_3(\\text{s})$ 都掉到了 0，只剩 $\\text{Ti}(\\text{s})$、$\\text{TiCl}_3(\\text{g})$、$\\text{TiCl}_4(\\text{g})$ 三种含钛物种，直接用 **Ti 守恒** 一行算出 $0.5\\,\\text{mol}$，还能用 Cl 守恒验算。',
        derivation:
          '① Ti 元素守恒：$n[\\text{TiCl}_4(\\text{g})] = (10.0 + 5.0) - 8.5 - 6.0 = \\mathbf{0.5}\\,\\text{mol}$。\n交叉验算 Cl 守恒：反应前 $5.0\\times 4 = 20.0\\,\\text{mol}$，反应后 $6.0\\times 3 + 0.5\\times 4 = 20.0\\,\\text{mol}$，完全吻合！\n② 反应 (c) 中纯固体 $\\text{Ti}(\\text{s})$ 不计入浓度平衡常数，故：\n$$K = \\frac{c^4[\\text{TiCl}_3(\\text{g})]}{c^3[\\text{TiCl}_4(\\text{g})]} = \\frac{(6.0/V_0)^4}{(0.5/V_0)^3}$$',
      },
      {
        id: 's3',
        title: '用“产气系数法”四行推导催化剂选择性',
        scorePoint: '双平行反应代数建模',
        isDecisiveMove: true,
        motivation:
          '直接按原解析绕去算 $n(\\text{NH}_3)$ 容易晕头转向。最利索的方法是直接用题目定义好的 $n_e$ 和 $n_f$ 列出“总消耗”与“$n_1$（$\\text{N}_2 + \\text{H}_2$）总产出”两个方程：每消耗 $1\\,\\text{mol}$ 肼，反应 (e) 产 $3\\,\\text{mol}$ $\\text{N}_2+\\text{H}_2$，反应 (f) 产 $\\frac{1}{3}\\,\\text{mol}$ $\\text{N}_2$（无 $\\text{H}_2$）！',
        derivation:
          '① 转化率：起始 $n_0$，剩余 $n_2 = n_0 y_2$，故转化率为 **$(1 - y_2)\\times 100\\%$**。\n② 设反应 (e)、(f) 消耗肼分别为 $n_e$、$n_f$：\n- 总消耗：$n_e + n_f = n_0(1 - y_2)$\n- $n_1$（$\\text{N}_2 + \\text{H}_2$）：$3n_e + \\frac{1}{3}n_f = n_0 y_1$\n第二式乘 $3$ 减第一式：$8n_e = n_0(3y_1 + y_2 - 1) \\Rightarrow n_e = \\frac{n_0(3y_1 + y_2 - 1)}{8}$。\n故选择性 $= \\frac{n_e}{n_0(1-y_2)} \\times 100\\% = \\mathbf{\\frac{3y_1 + y_2 - 1}{8(1 - y_2)} \\times 100\\%}$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '做（3）① 盖斯定律时，先盯住反应 (a) 里没有出现的物种 $\\text{TiCl}_3(\\text{g})$，怎么用 (b) 和 (c) 把它消掉？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '求 $T_0$ 时的 $n[\\text{TiCl}_4(\\text{g})]$ 别列三段式！数一数起始总共有多少摩尔 Ti 原子，平衡时已经被 $\\text{Ti}(\\text{s})$ 和 $\\text{TiCl}_3(\\text{g})$ 占走了多少？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '推导（4）② 时注意 $n_1$ 只包含 $\\text{N}_2$ 和 $\\text{H}_2$（不包含 $\\text{NH}_3$）！反应 (f) 每消耗 1 mol 肼贡献几摩尔 $n_1$？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '把特例代入你的代数式自检：如果 100% 都走反应 (e)，此时 $y_1 = 3(1-y_2)$，代入结果等于 $100\\%$ 吗？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：极限校验法速判选择性公式',
      statement:
        '假设在某超烂催化剂下，肼 100% 发生副反应 (f) $3\\text{N}_2\\text{H}_4 = \\text{N}_2 + 4\\text{NH}_3$。',
      oralRequirement:
        '只需口述：此时 $y_1$ 与 $y_2$ 满足什么关系？代入本题公式 $\\frac{3y_1+y_2-1}{8(1-y_2)}$ 结果是否为 $0$？',
      referenceApproach:
        '全部走反应 (f) 时每消耗 $1\\,\\text{mol}$ 肼只产 $\\frac{1}{3}\\,\\text{mol}$ $\\text{N}_2$，故 $y_1 = \\frac{1}{3}(1-y_2)$，即 $3y_1 = 1 - y_2$，代入分子恰好为 $0$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道钛卤化物+肼分解综合题，关键在于少设未知数、善用元素守恒。先热身：反应 (a) = (c) − 2×(b)，算出的 $\\Delta H_1$ 是多少？曲线Ⅰ代表哪种物质？',
    checkpoints: [
      {
        id: 'c1',
        title: '盖斯定律与曲线Ⅰ归属',
        prompt: '请算出反应 (a) 的 $\\Delta H_1$（$\\text{kJ/mol}$），并说明图 1 中随温度升高而下降的曲线Ⅰ对应什么物质？',
        expectedKeywords: ['-267.8', 'TiCl2'],
        successFeedback: '非常敏锐！反应 (a) 放热，升温逆移，曲线Ⅰ秒锁 $\\text{TiCl}_2(\\text{s})$。',
        diagnostics: {
          missed_condition: '反应 (b) 有 $2\\,\\text{TiCl}_3(\\text{g})$，(c) 有 $4\\,\\text{TiCl}_3(\\text{g})$，消元必须用 (c) − $2\\times$(b)。',
          wrong_model: '放热反应升温平衡逆向移动，产物物质的量下降。',
          tool_conversion_stuck: '算式：$\\Delta H_1 = 132.4 - 2 \\times 200.1$。',
          calculation_slip: '检查减法：$132.4 - 400.2 = -267.8$，别漏了负号。',
        },
      },
      {
        id: 'c2',
        title: '元素守恒求 TiCl₄ 平衡量与 K',
        prompt: '$T_0$ 时 $\\text{Ti}(\\text{s})=8.5\\,\\text{mol}$、$\\text{TiCl}_3(\\text{g})=6.0\\,\\text{mol}$，其余为 0。用 Ti 守恒算 $n[\\text{TiCl}_4(\\text{g})]$，写出反应 (c) 的 $K$。',
        expectedKeywords: ['0.5', '6.0', 'V0'],
        successFeedback: '漂亮！一行 Ti 守恒秒杀，记得排除了纯固体 $\\text{Ti}$。',
        diagnostics: {
          missed_condition: '起始总 Ti 原子 $= 10.0 + 5.0 = 15.0\\,\\text{mol}$。',
          wrong_model: '写平衡常数 $K$ 时，纯固体 $\\text{Ti}(\\text{s})$ 的浓度视为常数不写入分母。',
          tool_conversion_stuck: '用 $15.0 - 8.5 - 6.0$ 直接得 $n[\\text{TiCl}_4(\\text{g})]$。',
          calculation_slip: '记得把物质的量除以容器容积 $V_0$ 换成浓度，分子 4 次方、分母 3 次方。',
        },
      },
      {
        id: 'c3',
        title: '产气系数法推导催化剂选择性',
        prompt: '设反应 (e) 消耗 $n_e$、反应 (f) 消耗 $n_f$。用 $n_0$、$y_1$、$y_2$ 写出两个方程，并给出选择性的最终表达式。',
        expectedKeywords: ['3y1', 'y2', '8'],
        successFeedback: '全部通关！用产气系数法解平行反应真是干净利落。',
        diagnostics: {
          missed_condition: '注意 $n_1$ 只算 $\\text{N}_2 + \\text{H}_2$，不算 $\\text{NH}_3$！',
          wrong_model: '每消耗 1 mol 肼，(e) 贡献 3 mol 气体，(f) 仅贡献 $\\frac{1}{3}$ mol $\\text{N}_2$。',
          tool_conversion_stuck: '方程组：$n_e+n_f=n_0(1-y_2)$ 且 $3n_e+\\frac{1}{3}n_f=n_0 y_1$，二式乘 3 减一式消 $n_f$。',
          calculation_slip: '最终结果为 $\\frac{3y_1+y_2-1}{8(1-y_2)}\\times 100\\%$，可用极限值验算一遍。',
        },
      },
    ],
    closingSummary: [
      '多反应共存体系求某一平衡量，优先想到“元素守恒”，往往比列三段式快一个数量级。',
      '双平行反应求选择性，直接设各路径消耗量为 $n_e, n_f$，按“总消耗 + 目标气体总产率”两行消元最不易错。',
      '推完字母代数式后，立刻代入“100% 走主反应”和“100% 走副反应”两个特例，10 秒完成验算。',
    ],
    variantQuestion:
      '如果第（3）题中反应 (c) 的平衡常数在升温后增大还是减小？先根据 $\\Delta H = +132.4\\,\\text{kJ/mol}$ 口述判断。',
  },
}
