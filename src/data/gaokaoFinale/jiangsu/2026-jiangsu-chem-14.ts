/**
 * @file src/data/gaokaoFinale/jiangsu/2026-jiangsu-chem-14.ts
 * @description 2026 年江苏卷化学第 14 题（化工工艺流程 · 黑云母浮选酸浸提取 RbCl）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026JiangsuChem14: FinaleProblem = {
  id: '2026-jiangsu-chem-14',
  subject: 'chemistry',
  province: 'jiangsu',
  provinceLabel: '江苏卷',
  year: 2026,
  paper: '江苏卷',
  questionNumber: 14,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '黑云母浮选酸浸提取氯化铷：界面吸附、硝酸镁协同与热分解守恒',
  topic: 'industrial-flow',
  topicLabel: '化工工艺流程',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一/三）',
  sourceDoc: '高考真题/2026/2026_化学_江苏_含参考答案.pdf',
  sourcePages: '原卷第 6–7 页 / 参考答案第 12 页',
  stem: [
    '含铷（$\\text{Rb}$，$\\text{IA}$ 族元素）矿物黑云母生产的 $\\text{RbCl}$，可用于航空航天领域。黑云母化学式为 $\\text{MFe}_3\\text{Si}_3\\text{AlO}_{10}(\\text{OH})_x$，其中 $\\text{M}$ 为 $\\text{Rb}$ 或 $\\text{K}$。',
    '（1）**浮选分离**。黑云母与十二胺（$\\text{C}_{12}\\text{H}_{25}\\text{NH}_2$）结合后会上浮，与其他矿物分离后回收，浮选示意如图 1。已知：黑云母在水中表面带负电荷。',
    '① 黑云母上浮，是因为十二胺中的 _______（填“烃基”或“氨基”）具有疏水性。',
    '② 黑云母的回收率随浮选时水的 $\\text{pH}$ 变化如图 2 所示。酸性条件下浮选时，$\\text{pH}$ 越低黑云母回收率越大的原因是 _______。',
    '（2）**硫酸酸浸**。黑云母具有层状结构，与硫酸反应得到硫酸盐和 $\\text{SiO}_2$，酸浸时加入 $\\text{Mg}^{2+}$ 等金属离子进入层间，能将 $\\text{Rb}^+$ 交换出来，产生的空隙有利于 $\\text{H}^+$ 进入，提升酸浸效果。',
    '① 某黑云母的化学式中 $x = 3$，酸浸液中主要金属阳离子有 $\\text{Rb}^+$、$\\text{K}^+$、$\\text{Al}^{3+}$、$\\text{Mg}^{2+}$、_______（填离子符号）。',
    '② 其他条件不变，酸浸时添加同浓度的 $\\text{Mg(NO}_3)_2$ 比 $\\text{MgSO}_4$ 浸出效果好，可能的原因是 _______。',
    '（3）**结晶焙烧**。浸出液除杂后得到含 $\\text{Rb}^+$、$\\text{K}^+$、$\\text{Al}^{3+}$、$\\text{SO}_4^{2-}$ 的混合溶液，蒸发浓缩、冷却结晶获得 $\\text{RbAl(SO}_4)_2$ 晶体（相关物质的溶解度曲线如图 3 所示），焙烧后获得 $\\text{Rb}_2\\text{SO}_4$。',
    '① 为提高 $\\text{RbAl(SO}_4)_2$ 的回收率和纯度，结晶后，趁热过滤的适宜温度为 _______ $^\\circ\\text{C}$。',
    '② 将 $\\text{RbAl(SO}_4)_2$ 在 $700\\,^\\circ\\text{C}$ 进行焙烧，分解仅得到 $\\text{Rb}_2\\text{SO}_4$ 和两种氧化物，该反应的化学方程式为 _______。',
    '（4）**萃取转化**。将含 $2.67\\,\\text{g}\\,\\text{Rb}_2\\text{SO}_4$ 和 $6.96\\,\\text{g}\\,\\text{K}_2\\text{SO}_4$ 的混合溶液多次萃取转化，获得 $\\text{RbCl}$ 和 $\\text{KCl}$ 混合溶液。已知：$\\text{Rb}$ 元素回收率为 $96\\%$，$\\text{K}$ 元素回收率为 $40\\%$［$\\text{回收率} = \\dfrac{n_{\\text{萃取转化所得}}(\\text{M}^+)}{n_{\\text{萃取转化前}}(\\text{M}^+)} \\times 100\\%$］。计算萃取转化所得溶液中的 $\\dfrac{c(\\text{Rb}^+)}{c(\\text{K}^+)} =$ _______（写出计算过程）。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/jiangsu/2026/q14-flotation.svg',
      alt: '2026 江苏卷第 14 题黑云母与十二胺浮选示意图',
      caption: '图 1：黑云母与十二胺结合上浮分离示意图',
    },
    {
      src: 'gaokao-papers/jiangsu/2026/q14-recovery.svg',
      alt: '2026 江苏卷第 14 题黑云母回收率随 pH 变化曲线',
      caption: '图 2：黑云母浮选回收率随水的 pH 变化曲线',
    },
    {
      src: 'gaokao-papers/jiangsu/2026/q14-solubility.svg',
      alt: '2026 江苏卷第 14 题 KAl(SO4)2 与 RbAl(SO4)2 溶解度曲线',
      caption: '图 3：KAl(SO₄)₂ 与 RbAl(SO₄)₂ 在水中的溶解度–温度曲线',
    },
  ],
  officialAnswer: [
    '（1）① 烃基；② 酸性条件下 $\\text{pH}$ 越低，$c(\\text{H}^+)$ 越大，十二胺中氨基结合 $\\text{H}^+$ 转化为带正电的 $\\text{C}_{12}\\text{H}_{25}\\text{NH}_3^+$ 的比例越高，与表面带负电荷的黑云母静电引力增强，结合更充分，回收率增大',
    '（2）① $\\text{Fe}^{2+}$、$\\text{Fe}^{3+}$；② 酸性条件下 $\\text{NO}_3^-$ 可将黑云母中的 $\\text{Fe}^{2+}$ 氧化为 $\\text{Fe}^{3+}$，破坏层状硅酸盐结构促进 $\\text{Rb}^+$ 溶出；且加入 $\\text{Mg(NO}_3)_2$ 不额外引入 $\\text{SO}_4^{2-}$，避免同离子效应使 $\\text{RbAl(SO}_4)_2$ 提前析出损失',
    '（3）① $40$（允许范围约 $35\\text{–}40$）；② $2\\text{RbAl(SO}_4)_2 \\xlongequal{700\\,^\\circ\\text{C}} \\text{Rb}_2\\text{SO}_4 + \\text{Al}_2\\text{O}_3 + 3\\text{SO}_3\\uparrow$',
    '（4）$0.6$（或 $3:5$）',
  ].join('\n'),
  answerAnchorStatus: 'docx_typo_fixed',
  answerAnchorNote:
    '已对照原 PDF（2026_化学_江苏_含参考答案.pdf 第 6–7 页 / 参考答案第 12 页）复核并修正第三方参考答案中的 3 处明显化学错误：(1) 第(2)①原答案仅写 Fe³⁺，但按 MFe₃Si₃AlO₁₀(OH)₃ 电中性验算：(+1)+3(Fe)+3(+4)+(+3)+10(-2)+3(-1)=0 → 3 个 Fe 总价态必为 +7=2(+2)+1(+3)，同时含 Fe²⁺ 和 Fe³⁺；(2) 第(3)①原答案误写“约 60℃（溶解度最小）”，与图 3 曲线完全相反（60℃ 为最大值≈5.5 g），40℃ 处 RbAl(SO₄)₂ 溶解度仍极低且平缓（≈1.2 g）、高于 40℃ 后陡升，同时 KAl(SO₄)₂ 已达约 13 g，适宜温度应为约 40℃；(3) 第(3)②原答案写 4SO₃↑（S 原子左 4 右 5 不守恒），修正为 3SO₃↑。第(4)问严格按原卷给出的 2.67 g Rb₂SO₄（M=267 g/mol）和 6.96 g K₂SO₄（M=174 g/mol）验算：n₀(Rb⁺)=2×0.010=0.020 mol → 0.0192 mol，n₀(K⁺)=2×0.040=0.080 mol → 0.032 mol，c(Rb⁺)/c(K⁺)=0.0192/0.032=0.6。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '化工工艺流程与酸浸—结晶分离',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '结合酸碱平衡调控界面吸附、利用氧化剂破坏难溶矿物晶格，并根据溶解度拐点精确选温分离。',
          relatedRoute: '/gaokao-tool/model-industrial-flow',
          relatedRouteLabel: '打开化工流程母题',
        },
        {
          name: '同离子效应与沉淀溶解平衡调控',
          textbookModule: '选择性必修一',
          coreIdea: '控制 $\\text{SO}_4^{2-}$ 浓度防止 $\\text{RbAl(SO}_4)_2$ 提前共析损失，保证后续提纯产率。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开沉淀调控母题',
        },
        {
          name: '元素化合价电中性计算与氧化还原',
          textbookModule: '必修一',
          coreIdea: '由复杂硅酸盐化学式电中性反推混价金属铁同时含 $+2$ 与 $+3$ 价，严防惯性思维漏写 $\\text{Fe}^{2+}$。',
          relatedRoute: '/gaokao-tool/model-valence-matrix',
          relatedRouteLabel: '打开价类二维图工具',
        },
      ],
      stitchingPoints: [
        '把有机胺的碱性（质子化成阳离子）与表面带负电的无机矿物静电吸引嫁接，考查“分子结构—溶液 pH—浮选宏观回收率”因果链。',
        '用图 3 溶解度拐点（$40\\,^\\circ\\text{C}$）与第（3）②焙烧热分解原子守恒串联，检验学生对“读图选温 + 配平验算”的双重严谨度。',
      ],
      disguises: [
        '使用“浮选捕收剂”“层状硅酸盐黑云母”等选矿工程概念外壳。',
        '最隐蔽的陷阱藏在化学式 $\\text{MFe}_3\\text{Si}_3\\text{AlO}_{10}(\\text{OH})_3$ 里，如果不动笔算总化合价，极易误判 3 个 Fe 全是 +3 价或全是 +2 价。',
      ],
    },
    conditionTable: [
      {
        signal: '黑云母颗粒表面带负电荷，十二胺含 $-\\text{NH}_2$',
        triggeredModel: '胺的碱性与静电吸附',
        hiddenTrap: '只答“pH 降低有利于溶解”，没把 $-\\text{NH}_2 + \\text{H}^+ \\rightleftharpoons -\\text{NH}_3^+$ 与静电吸引连起来',
        firstAction: '写出氨基质子化生成带正电阳离子，再对应表面负电荷增强吸附',
      },
      {
        signal: '$x = 3$，$\\text{MFe}_3\\text{Si}_3\\text{AlO}_{10}(\\text{OH})_3$（$\\text{M}$ 为 $+1$ 价）',
        triggeredModel: '化合物电中性规则与混价离子',
        hiddenTrap: '惯性写成只有 $\\text{Fe}^{3+}$ 或只有 $\\text{Fe}^{2+}$',
        firstAction: '动笔列电荷方程：$1 + 3v + 3(4) + 3 - 2(10) - 3 = 0 \\implies 3v = 7$，判定含 $\\text{Fe}^{2+}$ 与 $\\text{Fe}^{3+}$',
      },
      {
        signal: '酸浸添加同浓度 $\\text{Mg(NO}_3)_2$ 比 $\\text{MgSO}_4$ 效果好',
        triggeredModel: '酸性硝酸根氧化 + 避免同离子效应',
        hiddenTrap: '漏答“不引入额外 $\\text{SO}_4^{2-}$，防止硫酸铝铷提前析出”',
        firstAction: '分别从阴离子 $\\text{NO}_3^-$（氧化 $\\text{Fe}^{2+}$ 破晶格）和未引入 $\\text{SO}_4^{2-}$ 两个维度作答',
      },
      {
        signal: '图 3 趁热过滤分离 $\\text{RbAl(SO}_4)_2$',
        triggeredModel: '溶解度拐点选温判据',
        hiddenTrap: '误以为温度越高越好，忽略高于 $40\\,^\\circ\\text{C}$ 时 $\\text{RbAl(SO}_4)_2$ 溶解度陡升',
        firstAction: '找出 $\\text{RbAl(SO}_4)_2$ 曲线开始明显上扬的拐点温度 $40\\,^\\circ\\text{C}$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '十二胺浮选机理与 pH 调控因果链',
        scorePoint: '两亲分子结构 + 质子化平衡',
        derivation:
          '十二胺分子中长链烷基（**烃基**）具有疏水性，可携带结合的矿物上浮；极性端氨基（$-\\text{NH}_2$）在酸性条件下结合 $\\text{H}^+$ 转化为带正电的 $-\\text{NH}_3^+$，与表面带负电荷的黑云母产生静电引力。\n因此酸性条件下 $\\text{pH}$ 越低，$c(\\text{H}^+)$ 越大，十二胺质子化程度越高，静电吸附越强，回收率增大。',
      },
      {
        id: 's2',
        title: '由化学式电中性反推混价铁与硝酸镁优势',
        scorePoint: '化合价守恒 + 氧化浸出',
        isDecisiveMove: true,
        motivation:
          '看到黑云母里写着 $\\text{Fe}_3$，千万不要凭直觉猜单一价态。动笔算一遍总电荷会发现 3 个铁合计 $+7$ 价，只能由 2 个 $\\text{Fe}^{2+}$ 和 1 个 $\\text{Fe}^{3+}$ 组成——这一算既拿下了第（2）①分，又直接解释了为什么加 $\\text{Mg(NO}_3)_2$ 比 $\\text{MgSO}_4$ 效果更好！',
        derivation:
          '按 $\\text{MFe}_3\\text{Si}_3\\text{AlO}_{10}(\\text{OH})_3$ 电中性计算：$(+1) + 3\\bar{v}(\\text{Fe}) + 3(+4) + (+3) + 10(-2) + 3(-1) = 0$，得 $3\\bar{v}(\\text{Fe}) = +7 = 2(+2) + 1(+3)$。故酸浸液含 $\\text{Fe}^{2+}$ 与 $\\text{Fe}^{3+}$。\n添加 $\\text{Mg(NO}_3)_2$ 优于 $\\text{MgSO}_4$ 的原因：① 酸性条件下 $\\text{NO}_3^-$ 可将 $\\text{Fe}^{2+}$ 氧化为 $\\text{Fe}^{3+}$，破坏层状硅酸盐结构促进 $\\text{Rb}^+$ 溶出；② 不额外引入 $\\text{SO}_4^{2-}$，避免同离子效应使 $\\text{RbAl(SO}_4)_2$ 提前析出损失。',
      },
      {
        id: 's3',
        title: '依据溶解度拐点选温与焙烧方程式守恒配平',
        scorePoint: '图像拐点判读 + 原子守恒配平',
        isDecisiveMove: true,
        motivation:
          '选过滤温度必须同时兼顾“杂质尽量溶”和“产品尽量不溶”两个目标。图 3 中 $40\\,^\\circ\\text{C}$ 正是 $\\text{RbAl(SO}_4)_2$ 的平缓拐点：低于 $40\\,^\\circ\\text{C}$ 杂质 $\\text{KAl(SO}_4)_2$ 溶解度偏小影响纯度，高于 $40\\,^\\circ\\text{C}$ 产品本身溶解度陡升降低回收率。',
        derivation:
          '适宜温度约为 $40\\,^\\circ\\text{C}$（此时 $\\text{RbAl(SO}_4)_2$ 溶解度仍很小约 $1.2\\,\\text{g}$，而 $\\text{KAl(SO}_4)_2$ 溶解度已达约 $13\\,\\text{g}$）。\n$700\\,^\\circ\\text{C}$ 下 $\\text{RbAl(SO}_4)_2$ 分解为 $\\text{Rb}_2\\text{SO}_4$、$\\text{Al}_2\\text{O}_3$ 和 $\\text{SO}_3$，按 Rb、Al、S、O 四原子守恒配平：\n$$2\\text{RbAl(SO}_4)_2 \\xlongequal{700\\,^\\circ\\text{C}} \\text{Rb}_2\\text{SO}_4 + \\text{Al}_2\\text{O}_3 + 3\\text{SO}_3\\uparrow$$\n核对：左 4 S、16 O；右 $1+3=4$ S、$4+3+9=16$ O，完全守恒。',
      },
      {
        id: 's4',
        title: '由 $\\text{Rb}_2\\text{SO}_4$ 与 $\\text{K}_2\\text{SO}_4$ 核算 $c(\\text{Rb}^+) : c(\\text{K}^+)$',
        scorePoint: '物质的量比例与回收率折算',
        derivation:
          '混合溶液中：$M(\\text{Rb}_2\\text{SO}_4) = 267\\,\\text{g}\\cdot\\text{mol}^{-1}$，$n(\\text{Rb}_2\\text{SO}_4) = \\frac{2.67}{267} = 0.010\\,\\text{mol}$，故 $n_0(\\text{Rb}^+) = 2 \\times 0.010 = 0.020\\,\\text{mol}$；\n$M(\\text{K}_2\\text{SO}_4) = 174\\,\\text{g}\\cdot\\text{mol}^{-1}$，$n(\\text{K}_2\\text{SO}_4) = \\frac{6.96}{174} = 0.040\\,\\text{mol}$，故 $n_0(\\text{K}^+) = 2 \\times 0.040 = 0.080\\,\\text{mol}$。\n萃取转化后同一溶液中体积相等，浓度比等于物质的量比：\n$$\\frac{c(\\text{Rb}^+)}{c(\\text{K}^+)} = \\frac{0.020 \\times 96\\%}{0.080 \\times 40\\%} = \\frac{0.0192}{0.032} = 0.6 \\quad (3:5)$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先用化合价代数和为 0 算一算 $x=3$ 时 $\\text{MFe}_3\\text{Si}_3\\text{AlO}_{10}(\\text{OH})_3$ 里 3 个 Fe 原子的总价态是多少？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '回看图 3 中 $\\text{RbAl(SO}_4)_2$ 曲线：哪一个温度点之后它的溶解度突然开始明显变陡？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '配平 $2\\text{RbAl(SO}_4)_2$ 分解方程式时，务必数清左边共有几个 S 原子，右边 $\\text{Rb}_2\\text{SO}_4$ 已经占了 1 个！',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '自检第（4）问：$1\\,\\text{mol Rb}_2\\text{SO}_4$ 含 $2\\,\\text{mol Rb}^+$，算出 $n_0(\\text{Rb}^+)$ 和 $n_0(\\text{K}^+)$ 后别忘了分别乘回收率 $96\\%$ 和 $40\\%$。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：黑云母组成中 $x$ 变化',
      statement:
        '若另一种黑云母化学式为 $\\text{MFe}_3\\text{Si}_3\\text{AlO}_{10}(\\text{OH})_2$（即 $x = 2$），其余元素价态不变，则酸浸液中主要含有哪一种铁离子？',
      oralRequirement:
        '只需口述：（1）$x=2$ 时 3 个 Fe 的总价态；（2）据此判定酸浸液中的铁离子组成。',
      referenceApproach:
        '按电中性计算：$(+1) + 3\\bar{v}(\\text{Fe}) + 12 + 3 - 20 - 2 = 0 \\implies 3\\bar{v}(\\text{Fe}) = +6$，即平均价态为 $+2$，故 3 个 Fe 均为 $+2$ 价，酸浸液主要含 $\\text{Fe}^{2+}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道题里最隐蔽的陷阱藏在矿石化学式 $\\text{MFe}_3\\text{Si}_3\\text{AlO}_{10}(\\text{OH})_3$ 里。你先动笔算一算，3 个 Fe 的总价态是多少？',
    checkpoints: [
      {
        id: 'c1',
        title: '电中性反推铁离子价态',
        prompt: '已知 M 为 +1 价，Si 为 +4、Al 为 +3、O 为 -2、OH⁻ 为 -1。3 个 Fe 总价态是多少？酸浸液含哪些铁离子？',
        expectedKeywords: ['7', 'Fe2+', 'Fe3+'],
        successFeedback: '算得非常准！总价 +7 说明必是 Fe²⁺ 与 Fe³⁺ 共存，这也解释了硝酸镁氧化破晶格的优势。',
        diagnostics: {
          missed_condition: '别漏掉末尾还有 3 个 -1 价的羟基 $(\\text{OH})_3$。',
          wrong_model: '不要凭经验默认矿物里的铁全是 +3 价，必须严格按电中性方程计算。',
          tool_conversion_stuck: '列式：$1 + 3v + 12 + 3 - 20 - 3 = 0$，解出 $3v$ 即可。',
          calculation_slip: '核对负电荷总数：$10\\times(-2) + 3\\times(-1) = -23$，正电荷（不含 Fe）为 $+16$。',
        },
      },
      {
        id: 'c2',
        title: '读图 3 选定适宜温度并配平分解方程',
        prompt: '图 3 中哪一温度兼顾高纯度与高回收率？写出 $2\\,\\text{mol RbAl(SO}_4)_2$ 焙烧分解为 $\\text{Rb}_2\\text{SO}_4$、$\\text{Al}_2\\text{O}_3$ 和 $\\text{SO}_3$ 的配平方程式。',
        expectedKeywords: ['40', '2RbAl(SO4)2', '3SO3'],
        successFeedback: '抓住了 40 ℃ 拐点且 S、O 守恒完全正确！',
        diagnostics: {
          missed_condition: '要同时看两条曲线：超过 $40\\,^\\circ\\text{C}$ 后 $\\text{RbAl(SO}_4)_2$ 自己也会大量溶解。',
          wrong_model: '趁热过滤是要把 $\\text{RbAl(SO}_4)_2$ 留在滤渣里，所以它的溶解度必须维持很低。',
          tool_conversion_stuck: '数清左边 2 个 $\\text{RbAl(SO}_4)_2$ 共有 4 个 S 原子，减去 $\\text{Rb}_2\\text{SO}_4$ 中的 1 个。',
          calculation_slip: '检查 $4 - 1 = 3$，所以 $\\text{SO}_3$ 系数必须是 3 而不是 4。',
        },
      },
      {
        id: 'c3',
        title: '计算萃取转化后 c(Rb⁺)/c(K⁺)',
        prompt: '含 $2.67\\,\\text{g Rb}_2\\text{SO}_4$（$M=267$，Rb 回收率 $96\\%$）和 $6.96\\,\\text{g K}_2\\text{SO}_4$（$M=174$，K 回收率 $40\\%$），求最终 $c(\\text{Rb}^+)/c(\\text{K}^+)$。',
        expectedKeywords: ['0.6', '3:5'],
        successFeedback: '通关完成！计算干脆利落，整道流程大题全线打通。',
        diagnostics: {
          missed_condition: '别忘了分别乘以题目给出的回收率 $96\\%$ 和 $40\\%$。',
          wrong_model: '同一混合溶液中体积相等，浓度比直接等于回收后各自的物质的量之比。',
          tool_conversion_stuck: '先算 $n_0(\\text{Rb}^+)=0.020$、$n_0(\\text{K}^+)=0.080$，再分别乘 $0.96$ 与 $0.40$。',
          calculation_slip: '算一下 $0.0192 / 0.032 = 192 / 320$，约分后是多少？',
        },
      },
    ],
    closingSummary: [
      '面对复杂硅酸盐化学式，先动笔列电中性方程，就能第一时间揪出 $\\text{Fe}^{2+}$ 与 $\\text{Fe}^{3+}$ 共存的隐蔽信息。',
      '双盐溶解度分离要找“目标盐将要陡升之前的平缓拐点”（本题为 $40\\,^\\circ\\text{C}$），绝不能盲目选高温。',
      '热分解配平一定要回头复核每一种元素的原子个数，计算浓度比时务必看清盐的化学式角标（$1\\,\\text{mol M}_2\\text{SO}_4$ 含 $2\\,\\text{mol M}^+$）。',
    ],
    variantQuestion:
      '如果将焙烧后的固体产物溶于水，所得溶液的酸碱性如何？为什么？（提示：想一想 $\\text{Al}_2\\text{O}_3$ 是否溶于水）',
  },
}
