/**
 * @file src/data/gaokaoFinale/jiangsu/2026-jiangsu-chem-16.ts
 * @description 2026 年江苏卷化学第 16 题（综合实验与定量 · 粗盐水精制、离子膜电解与硫酸根测定）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026JiangsuChem16: FinaleProblem = {
  id: '2026-jiangsu-chem-16',
  subject: 'chemistry',
  province: 'jiangsu',
  provinceLabel: '江苏卷',
  year: 2026,
  paper: '江苏卷',
  questionNumber: 16,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '粗盐水精制与氯碱电解：EDTA 滴定选浓、阳膜堵塞机理与硫酸根定量测定',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与定量',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一）',
  sourceDoc: '高考真题/2026/2026_化学_江苏_含参考答案.pdf',
  sourcePages: '原卷第 8–9 页 / 参考答案第 13 页',
  stem: [
    '（1）**粗盐水的检验和精制**。',
    '① 用洗净的铂丝蘸取粗盐水进行焰色试验，焰色为黄色，没有观察到（$\\text{Ca}^{2+}$）的砖红色，不能确定粗盐水中是否有 $\\text{Ca}^{2+}$，理由是 _______。',
    '② 准确量取 $100.00\\,\\text{mL}$ $\\text{Ca}^{2+}$ 浓度约 $160\\,\\text{mg}\\cdot\\text{L}^{-1}$ 的粗盐水置于锥形瓶中，调节至碱性，加入指示剂用 $\\text{EDTA}$（$\\text{Na}_2\\text{H}_2\\text{Y}$）标准溶液滴定至终点（$\\text{Ca}^{2+} + \\text{Y}^{4-} = \\text{CaY}^{2-}$），如图 1 所示，用 $\\text{EDTA}$ 标准溶液浓度应选择 _______。',
    'A. $0.0100\\,\\text{mol}\\cdot\\text{L}^{-1}$　　B. $0.0200\\,\\text{mol}\\cdot\\text{L}^{-1}$',
    '③ 用 $\\text{CaO}$ 和 $\\text{Na}_2\\text{CO}_3$ 作沉淀剂可将粗盐水中的 $\\text{Ca}^{2+}$、$\\text{Mg}^{2+}$ 转化为 $\\text{CaCO}_3$ 和 $\\text{Mg(OH)}_2$ 除去，粗盐水中，钙镁离子的物质的量浓度之比为 $1:2$，则沉淀剂中 $\\text{CaO}$ 与 $\\text{Na}_2\\text{CO}_3$ 物质的量比为 _______。',
    '（2）**离子膜法电解食盐水模拟氯碱工业生产进行的实验如图 2**。',
    '① 一段时间后，阴极室 $\\text{NaOH}$ 溶液浓度增大，从电解原理角度分析原因 _______。',
    '② 相同电压下，电解相同时间，饱和粗盐水溶液比精制食盐水的电流表读数下降更多，可能原因是 _______。',
    '（3）**净化粗盐水和测定 $\\text{SO}_4^{2-}$**。用 $\\text{Na}_2\\text{SO}_3$ 溶液除去电解后食盐水（$\\text{pH} \\approx 3$）中含有的 $\\text{Cl}_2$ 和 $\\text{HClO}$ 并测定处理后溶液中的 $\\text{SO}_4^{2-}$，实现 $\\text{NaCl}$ 的循环使用。',
    '① $\\text{Na}_2\\text{SO}_3$ 与 $\\text{HClO}$ 反应的离子方程式：_______。',
    '② 请补充完实验方案：取 $100\\,\\text{mL}$ 电解后食盐水，边搅拌边缓慢滴加 $0.5\\,\\text{mol}\\cdot\\text{L}^{-1}$ 稀 $\\text{Na}_2\\text{SO}_3$ 溶液 _______，冷却，恒重后称量质量，计算得到 $m(\\text{SO}_4^{2-})$。已知：$800\\,^\\circ\\text{C}$ 灼烧定量滤纸不留任何残渣；$\\text{BaSO}_4$ 不分解。（需使用的试剂：$0.5\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{BaCl}_2$ 溶液，$\\text{KI}$–淀粉试纸，定量滤纸，已知质量的坩埚）',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/jiangsu/2026/q16-titration.svg',
      alt: '2026 江苏卷第 16 题 EDTA 滴定粗盐水 Ca2+ 装置图',
      caption: '图 1：25 mL 滴定管盛装 EDTA 标准溶液滴定粗盐水示意图',
    },
    {
      src: 'gaokao-papers/jiangsu/2026/q16-electrolysis.svg',
      alt: '2026 江苏卷第 16 题离子膜法电解食盐水模拟装置图',
      caption: '图 2：离子膜法电解食盐水模拟氯碱工业装置示意图',
    },
  ],
  officialAnswer: [
    '（1）① 粗盐水中含大量 $\\text{Na}^+$，$\\text{Na}^+$ 的黄色焰色掩盖了 $\\text{Ca}^{2+}$ 的砖红色焰色；② B；③ $2:3$',
    '（2）① 阴极发生 $2\\text{H}_2\\text{O} + 2\\text{e}^- = \\text{H}_2\\uparrow + 2\\text{OH}^-$ 生成 $\\text{OH}^-$，阳极室中的 $\\text{Na}^+$ 通过阳离子交换膜迁入阴极室，使阴极室 $\\text{NaOH}$ 浓度增大；② 粗盐水中的 $\\text{Ca}^{2+}$、$\\text{Mg}^{2+}$ 迁移至阳离子交换膜附近与 $\\text{OH}^-$ 结合生成 $\\text{Mg(OH)}_2$、$\\text{Ca(OH)}_2$ 沉淀堵塞膜孔道，增大电阻（阻碍离子迁移），导致电流表读数下降更多',
    '（3）① $\\text{HClO} + \\text{SO}_3^{2-} = \\text{SO}_4^{2-} + \\text{H}^+ + \\text{Cl}^-$；② 同时用玻璃棒蘸取少量反应液滴在 $\\text{KI}$–淀粉试纸上，直至试纸恰好不变蓝，停止滴加 $\\text{Na}_2\\text{SO}_3$ 溶液；再边搅拌边滴加 $0.5\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{BaCl}_2$ 溶液至沉淀完全（静置，向上层清液中滴加 $\\text{BaCl}_2$ 溶液无白色沉淀生成）；用定量滤纸过滤，用蒸馏水洗涤滤渣 2–3 次；将滤渣连同定量滤纸放入已知质量的坩埚中，在 $800\\,^\\circ\\text{C}$ 下充分灼烧',
  ].join('\n'),
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '已对照 2026_化学_江苏_含参考答案.pdf（原卷第 8–9 页 / 参考答案第 13 页）核验并修正两处排版 OCR 笔误：题干中“Na₂HY”修正为规范化学式“Na₂H₂Y”，“标量质量”修正为“称量质量”。第(1)②验算：m(Ca²⁺)=160 mg/L×0.1000 L=16.0 mg，n(Ca²⁺)=0.0160/40=4.0×10⁻⁴ mol；A 需 40.00 mL 超出 25 mL 滴定管量程，B 需 20.00 mL 合理；第(1)③验算：设 n(Ca²⁺)=1 mol、n(Mg²⁺)=2 mol，加 2 mol CaO 沉淀 Mg²⁺ 并新引入 2 mol Ca²⁺，共 3 mol Ca²⁺ 需 3 mol Na₂CO₃，故 n(CaO):n(Na₂CO₃)=2:3；第(3)①原子与电荷守恒完全通过。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '阳离子交换膜电解池与离子迁移',
          textbookModule: '选择性必修一',
          coreIdea: '阴极水电离出 $\\text{H}_2$ 与 $\\text{OH}^-$，阳离子 $\\text{Na}^+$ 跨膜迁入维持电中性并富集 $\\text{NaOH}$；二价碱土金属离子遇 $\\text{OH}^-$ 沉淀堵膜。',
          relatedRoute: '/gaokao-tool/model-electrochemical-twin',
          relatedRouteLabel: '打开双池对比母题',
        },
        {
          name: '滴定管量程匹配与定量计算',
          textbookModule: '选择性必修一',
          coreIdea: '依据待测物物质的量与 $25\\,\\text{mL}$ 滴定管有效量程反选最佳标准液浓度，防止单次滴定超过最大刻度。',
          relatedRoute: '/gaokao-tool/model-titration-error-purity',
          relatedRouteLabel: '打开滴定误差母题',
        },
        {
          name: '沉淀过滤洗涤灼烧规范实验方案',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '除尽干扰氧化剂（$\\text{KI}$–淀粉试纸判终点）→ 沉淀完全检验 → 过滤洗涤 → $800\\,^\\circ\\text{C}$ 恒重灼烧称量。',
          relatedRoute: '/gaokao-tool/model-flash-cards',
          relatedRouteLabel: '打开实验规范模板',
        },
      ],
      stitchingPoints: [
        '把“先加 $\\text{CaO}$ 除 $\\text{Mg}^{2+}$”与“新引入 $\\text{Ca}^{2+}$ 必须一并由 $\\text{Na}_2\\text{CO}_3$ 除去”挂钩，考查动态物料守恒。',
        '用电解阳极液中残留 $\\text{Cl}_2$、$\\text{HClO}$ 作为干扰点，借助 $\\text{KI}$–淀粉试纸恰好监测除尽后再进行 $\\text{BaCl}_2$ 重量法沉淀。',
      ],
      disguises: [
        '用工业水处理指标与电流衰减现象包装经典粗盐提纯与离子膜电解池原理。',
        '测定 $\\text{SO}_4^{2-}$ 方案题把终点判据藏在试剂表里的“$\\text{KI}$–淀粉试纸”上，需要倒推它用来监测 $\\text{Cl}_2$、$\\text{HClO}$ 是否恰好除尽。',
      ],
    },
    conditionTable: [
      {
        signal: '图 1 为 $25\\,\\text{mL}$ 滴定管，$100.00\\,\\text{mL}$ 含 $160\\,\\text{mg}\\cdot\\text{L}^{-1}\\,\\text{Ca}^{2+}$ 粗盐水',
        triggeredModel: '滴定管量程匹配选浓',
        hiddenTrap: '选 A 需 $40.00\\,\\text{mL}$，超出 $25\\,\\text{mL}$ 滴定管量程',
        firstAction: '先算 $n(\\text{Ca}^{2+}) = \\frac{16.0\\times 10^{-3}}{40} = 4.0\\times 10^{-4}\\,\\text{mol}$，再算 A 需 40 mL、B 需 20 mL，选 B',
      },
      {
        signal: '粗盐水 $c(\\text{Ca}^{2+}):c(\\text{Mg}^{2+})=1:2$，用 $\\text{CaO}$ 和 $\\text{Na}_2\\text{CO}_3$ 沉淀',
        triggeredModel: '除杂试剂叠加物料守恒',
        hiddenTrap: '忘记 $\\text{CaO}$ 本身会引入等物质的量的新 $\\text{Ca}^{2+}$，误算为 $2:1$',
        firstAction: '写出总账：原有 $1\\,\\text{mol Ca}^{2+}$ + 新生成 $2\\,\\text{mol Ca}^{2+}$ = 共需 $3\\,\\text{mol Na}_2\\text{CO}_3$',
      },
      {
        signal: '未精制粗盐水电解，电流表读数下降更多',
        triggeredModel: '离子交换膜附近 $\\text{OH}^-$ 富集与堵膜增阻',
        hiddenTrap: '只答“杂质离子导电性差”，没写 $\\text{Ca(OH)}_2$、$\\text{Mg(OH)}_2$ 沉淀堵塞交换膜',
        firstAction: '追踪 $\\text{Ca}^{2+}$、$\\text{Mg}^{2+}$ 迁移途中遭遇 $\\text{OH}^-$，生成沉淀堵塞膜孔道增大内阻',
      },
      {
        signal: '需使用试剂：$0.5\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{BaCl}_2$、$\\text{KI}$–淀粉试纸、定量滤纸、坩埚',
        triggeredModel: '重量法测 $\\text{SO}_4^{2-}$ 闭环模板',
        hiddenTrap: '漏掉“至试纸恰好不变蓝”或漏写沉淀完全检验、$800\\,^\\circ\\text{C}$ 灼烧动作',
        firstAction: '按“除干扰（试纸判终点）→ 沉完全 → 过滤洗涤 → 800℃ 灼烧”逐一对接题给试剂',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '焰色干扰排查、滴定选浓与精制计量比',
        scorePoint: '实验基础 + 物料守恒计算',
        derivation:
          '① 粗盐水中含大量 $\\text{Na}^+$，其黄色焰色强烈掩盖 $\\text{Ca}^{2+}$ 的砖红色焰色。\n② $m(\\text{Ca}^{2+}) = 160\\,\\text{mg}\\cdot\\text{L}^{-1} \\times 0.1000\\,\\text{L} = 16.0\\,\\text{mg}$，故 $n(\\text{Ca}^{2+}) = \\frac{16.0\\times 10^{-3}}{40} = 4.0\\times 10^{-4}\\,\\text{mol}$。A 项需 $40.00\\,\\text{mL}$（超 $25\\,\\text{mL}$ 量程）；B 项恰需 $20.00\\,\\text{mL}$，故选 **B**。\n③ 设 $n(\\text{Ca}^{2+})=1\\,\\text{mol}$、$n(\\text{Mg}^{2+})=2\\,\\text{mol}$：需 $2\\,\\text{mol CaO}$ 沉淀 $\\text{Mg}^{2+}$，同时引入 $2\\,\\text{mol Ca}^{2+}$，溶液中 $\\text{Ca}^{2+}$ 总计 $3\\,\\text{mol}$，故需 $3\\,\\text{mol Na}_2\\text{CO}_3$，$n(\\text{CaO}):n(\\text{Na}_2\\text{CO}_3)=2:3$。',
      },
      {
        id: 's2',
        title: '阳离子交换膜富碱与堵膜降流机理',
        scorePoint: '电解电极反应 + 离子膜作用',
        isDecisiveMove: true,
        motivation:
          '解释电流表读数下降，要立刻联想到电流 $I = U/R$：电压不变时电流暴跌一定是内阻激增。未精制粗盐水中的 $\\text{Ca}^{2+}$、$\\text{Mg}^{2+}$ 在膜内/膜面遇到阴极区 $\\text{OH}^-$ 产生难溶沉淀，物理堵塞离子通道才是核心病因。',
        derivation:
          '① 精制食盐水电解时，阴极反应为 $2\\text{H}_2\\text{O} + 2\\text{e}^- = \\text{H}_2\\uparrow + 2\\text{OH}^-$，阳极室 $\\text{Na}^+$ 透过阳离子交换膜迁入阴极室，使阴极室 $\\text{NaOH}$ 浓度不断增大。\n② 未精制粗盐水中 $\\text{Ca}^{2+}$、$\\text{Mg}^{2+}$ 迁移至交换膜处与 $\\text{OH}^-$ 结合生成 $\\text{Ca(OH)}_2$、$\\text{Mg(OH)}_2$ 沉淀，堵塞交换膜孔道、阻碍离子迁移、增大内阻，因此电流表读数下降更多。',
      },
      {
        id: 's3',
        title: '消除 $\\text{HClO}$ 干扰与重量法测定 $\\text{SO}_4^{2-}$ 规范方案',
        scorePoint: '氧化还原配平 + 重量法四步模板',
        isDecisiveMove: true,
        motivation:
          '为什么题目偏偏给了 $\\text{KI}$–淀粉试纸？因为 $\\text{Na}_2\\text{SO}_3$ 用来还原除去 $\\text{Cl}_2$ 和 $\\text{HClO}$，用 $\\text{KI}$–淀粉试纸精准监控“氧化剂恰好除尽不变蓝”就能立刻停止滴加，避免过量引入副反应！',
        derivation:
          '① 除 $\\text{HClO}$ 离子方程式：\n$$\\text{HClO} + \\text{SO}_3^{2-} = \\text{SO}_4^{2-} + \\text{H}^+ + \\text{Cl}^-$$\n② 实验方案完整步骤：\n1. [除干扰] 边搅拌边缓慢滴加 $\\text{Na}_2\\text{SO}_3$ 溶液，同时用玻璃棒蘸取少量反应液滴在 $\\text{KI}$–淀粉试纸上，至试纸恰好不变蓝时停止滴加；\n2. [沉淀] 边搅拌边滴加 $0.5\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{BaCl}_2$ 溶液至沉淀完全（静置，向上层清液滴加 $\\text{BaCl}_2$ 无白色沉淀）；\n3. [过滤洗涤] 用定量滤纸过滤，用蒸馏水洗涤滤渣 2–3 次；\n4. [灼烧] 将滤渣连同定量滤纸置于已知质量的坩埚中，在 $800\\,^\\circ\\text{C}$ 下充分灼烧。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '计算第（1）③ 比例时，画一张“账本”：$\\text{CaO}$ 除去 $\\text{Mg}^{2+}$ 的同时，自己往溶液里多塞进了几个 $\\text{Ca}^{2+}$？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '为什么第（2）② 未精制盐水电解电流会掉得更厉害？从“$\\text{Ca}^{2+}$、$\\text{Mg}^{2+}$ 遇 $\\text{OH}^-$ 生成什么”来分析内阻变化。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '题干明确给出的试剂是 $\\text{KI}$–淀粉试纸、$\\text{BaCl}_2$、定量滤纸和坩埚：别漏掉“至试纸恰好不变蓝”和“$800\\,^\\circ\\text{C}$ 充分灼烧”。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查重量法实验步骤是否包含“沉淀完全检验”与“蒸馏水洗涤滤渣”，并用 $\\text{HClO}+\\text{SO}_3^{2-}$ 核对电荷守恒。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：改用 $\\text{NaOH}$ 代替 $\\text{CaO}$ 除 $\\text{Mg}^{2+}$',
      statement:
        '若第（1）③ 中粗盐水 $c(\\text{Ca}^{2+}):c(\\text{Mg}^{2+})=1:2$，将沉淀剂 $\\text{CaO}$ 改用 $\\text{NaOH}$ 除去 $\\text{Mg}^{2+}$，再加 $\\text{Na}_2\\text{CO}_3$ 除去 $\\text{Ca}^{2+}$，此时所需 $n(\\text{NaOH}) : n(\\text{Na}_2\\text{CO}_3)$ 为多少？',
      oralRequirement:
        '只需口述：（1）$2\\,\\text{mol Mg}^{2+}$ 需要多少摩尔 $\\text{NaOH}$；（2）改用 $\\text{NaOH}$ 后是否还会新引入 $\\text{Ca}^{2+}$，比例变为多少？',
      referenceApproach:
        '$2\\,\\text{mol Mg}^{2+}$ 需 $4\\,\\text{mol NaOH}$；因为不再引入额外 $\\text{Ca}^{2+}$，只需沉淀原本的 $1\\,\\text{mol Ca}^{2+}$，故需 $1\\,\\text{mol Na}_2\\text{CO}_3$，比例为 $4:1$。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先做个快速算账：取 $100.00\\,\\text{mL}$ 含 $160\\,\\text{mg}\\cdot\\text{L}^{-1}\\,\\text{Ca}^{2+}$ 的粗盐水，用 $25\\,\\text{mL}$ 滴定管该选 A 还是 B？',
    checkpoints: [
      {
        id: 'c1',
        title: '滴定浓度选择与精制试剂比',
        prompt: '算出 A、B 两种浓度各需要多少 mL，该选哪项？若 $c(\\text{Ca}^{2+}):c(\\text{Mg}^{2+})=1:2$，精制时 $n(\\text{CaO}):n(\\text{Na}_2\\text{CO}_3)$ 是多少？',
        expectedKeywords: ['B', '2:3', '20'],
        successFeedback: '算得很稳！量程匹配和新引入 Ca²⁺ 的账本都算清了。',
        diagnostics: {
          missed_condition: '注意图 1 滴定管量程只有 $25\\,\\text{mL}$，而且 $\\text{CaO}$ 会新引入 $\\text{Ca}^{2+}$。',
          wrong_model: '选 A 需要 $40.00\\,\\text{mL}$ 超出滴定管最大刻度，必须选能一次滴完的 B（$20.00\\,\\text{mL}$）。',
          tool_conversion_stuck: '设原 $\\text{Ca}^{2+}=1\\,\\text{mol}$、$\\text{Mg}^{2+}=2\\,\\text{mol}$，先算 $\\text{CaO}$ 用量，再累加所有 $\\text{Ca}^{2+}$。',
          calculation_slip: '$1 + 2 = 3\\,\\text{mol Ca}^{2+}$，所以 $\\text{Na}_2\\text{CO}_3$ 需要 3 mol，比例是 $2:3$。',
        },
      },
      {
        id: 'c2',
        title: '阐释阳离子交换膜堵塞降流机理',
        prompt: '电解未精制粗盐水时，电流表读数比精制盐水下降更多，请说明离子在膜附近的微观变化和结果。',
        expectedKeywords: ['Ca(OH)2', 'Mg(OH)2', '堵塞', '电阻'],
        successFeedback: '因果链完整！沉淀堵膜 → 阻碍迁移 → 电阻增大 → 电流下降。',
        diagnostics: {
          missed_condition: '电解池阴极持续生成大量 $\\text{OH}^-$，这是导致沉淀的关键环境。',
          wrong_model: '电流下降主因不是离子本身导电差，而是膜孔道被难溶沉淀物理堵塞。',
          tool_conversion_stuck: '按“谁和谁沉淀 → 堵哪里 → 影响哪个电学量”三步连成一句话。',
          calculation_slip: '无需计算，确认写准 $\\text{Mg(OH)}_2$、$\\text{Ca(OH)}_2$ 化学式即可。',
        },
      },
      {
        id: 'c3',
        title: '补全重量法测定硫酸根的试剂衔接',
        prompt: '写出 $\\text{HClO}$ 与 $\\text{SO}_3^{2-}$ 的离子方程式，并说明如何用 $\\text{KI}$–淀粉试纸判断停止滴加 $\\text{Na}_2\\text{SO}_3$ 以及后续灼烧温度。',
        expectedKeywords: ['SO42-', 'Cl-', 'H+', '不变蓝', '800'],
        successFeedback: '三关全部打通！实验操作模板和试剂角色非常清晰。',
        diagnostics: {
          missed_condition: '注意 $\\text{HClO}$ 是弱酸不能拆写，而 $\\text{Na}_2\\text{SO}_3$ 反应后氧化生成 $\\text{SO}_4^{2-}$。',
          wrong_model: '当 $\\text{Cl}_2$ 和 $\\text{HClO}$ 恰好反应完，溶液不再能氧化 $\\text{KI}$，试纸恰好不变蓝。',
          tool_conversion_stuck: '先写离子方程式，再按“试纸不变蓝 → 滴 BaCl₂ 沉完全 → 定量滤纸过滤洗涤 → 800℃ 灼烧”。',
          calculation_slip: '检查方程式左边总电荷 $-2$，右边 $\\text{SO}_4^{2-}+\\text{H}^++\\text{Cl}^-$ 总电荷也是 $-2$。',
        },
      },
    ],
    closingSummary: [
      '选滴定液浓度要以滴定管量程为锚点（$25\\,\\text{mL}$ 管不能超刻度），除杂计量要把前面试剂新引入的离子计入总账。',
      '解释电解池电流骤降，第一时间排查交换膜附近 $\\text{Ca}^{2+}$、$\\text{Mg}^{2+}$ 遇 $\\text{OH}^-$ 沉淀堵膜导致内阻增大。',
      '重量法实验题只要按“消干扰 → 沉完全 → 滤洗净 → 灼烧”对接题给试剂，每个采分点都能稳稳拿全。',
    ],
    variantQuestion:
      '如果将步骤②中“用蒸馏水洗涤滤渣 2–3 次”漏掉直接灼烧，测得的 $\\text{SO}_4^{2-}$ 含量会偏大还是偏小？先口述原因。',
  },
}
