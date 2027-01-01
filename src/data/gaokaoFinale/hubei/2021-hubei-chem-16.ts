/**
 * @file src/data/gaokaoFinale/hubei/2021-hubei-chem-16.ts
 * @description 2021 年湖北卷化学第 16 题（化工流程 · 废旧 CIGS 太阳能电池回收：焙烧—酸浸氧化—分步沉淀与 GaN 制备）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2021HubeiChem16: FinaleProblem = {
  id: '2021-hubei-chem-16',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2021,
  paper: '湖北卷',
  questionNumber: 16,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '废旧 CIGS 太阳能电池回收：焙烧—酸浸氧化—分步沉淀与 GaN 制备',
  topic: 'industrial-flow',
  topicLabel: '化工工艺流程',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/必修二/选择性必修一/二）',
  sourceDoc: '高考真题/湖北自主命题·化学/2021年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 5–6 页 / 解析第 11–13 页',
  stem: [
    '废旧太阳能电池 CIGS 具有较高的回收利用价值，其主要组成为 $\\text{CuIn}_{0.5}\\text{Ga}_{0.5}\\text{Se}_2$。某探究小组回收处理流程如图 1：',
    '回答下列问题：',
    '（1）硒(Se)与硫为同族元素，Se 的最外层电子数为 _______；镓(Ga)和铟(In)位于元素周期表第 IIIA 族，$\\text{CuIn}_{0.5}\\text{Ga}_{0.5}\\text{Se}_2$ 中 Cu 的化合价为 _______。',
    '（2）“酸浸氧化”发生的主要氧化还原反应的化学方程式为 _______。',
    '（3）$25\\,^\\circ\\text{C}$ 时，已知 $K_b(\\text{NH}_3\\cdot\\text{H}_2\\text{O}) \\approx 2.0\\times 10^{-5}$，$K_{\\text{sp}}[\\text{Ga(OH)}_3] \\approx 1.0\\times 10^{-35}$，$K_{\\text{sp}}[\\text{In(OH)}_3] \\approx 1.0\\times 10^{-33}$，$K_{\\text{sp}}[\\text{Cu(OH)}_2] \\approx 1.0\\times 10^{-20}$，“浸出液”中 $c(\\text{Cu}^{2+}) = 0.01\\,\\text{mol}\\cdot\\text{L}^{-1}$。当金属阳离子浓度小于 $1.0\\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$ 时沉淀完全，$\\text{In}^{3+}$ 恰好完全沉淀时溶液的 pH 约为 _______（保留一位小数）；若继续加入 $6.0\\,\\text{mol}\\cdot\\text{L}^{-1}$ 氨水至过量，观察到的实验现象是先有蓝色沉淀，然后 _______；为探究 $\\text{Ga(OH)}_3$ 在氨水中能否溶解，计算反应 $\\text{Ga(OH)}_3 + \\text{NH}_3\\cdot\\text{H}_2\\text{O} \\rightleftharpoons [\\text{Ga(OH)}_4]^- + \\text{NH}_4^+$ 的平衡常数 $K =$ _______。',
    '（已知：$\\text{Ga}^{3+} + 4\\text{OH}^- \\rightleftharpoons [\\text{Ga(OH)}_4]^-$ 的 $K\' = \\dfrac{c([\\text{Ga(OH)}_4]^-)}{c(\\text{Ga}^{3+})\\cdot c^4(\\text{OH}^-)} \\approx 1.0\\times 10^{34}$）',
    '（4）“滤渣”与 $\\text{SOCl}_2$ 混合前需要洗涤、干燥，检验滤渣中 $\\text{SO}_4^{2-}$ 是否洗净的试剂是 _______；“回流过滤”中 $\\text{SOCl}_2$ 的作用是将氢氧化物转化为氯化物和 _______。',
    '（5）“高温气相沉积”过程中发生的化学反应方程式为 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2021/q16-flow.svg',
      alt: '2021 湖北卷第 16 题废旧 CIGS 回收处理流程图',
      caption: '图 1：废旧 CIGS 经高温焙烧（空气）除硒、酸浸氧化（H₂SO₄–H₂O₂）溶出、氨水调 pH 分步沉淀、SOCl₂ 回流氯化，最终由 GaCl₃ 与 NH₃ 高温气相沉积制得 GaN',
    },
  ],
  officialAnswer: [
    '（1）6；+1',
    '（2）$\\text{Cu}_2\\text{O} + \\text{H}_2\\text{O}_2 + 2\\text{H}_2\\text{SO}_4 = 2\\text{CuSO}_4 + 3\\text{H}_2\\text{O}$',
    '（3）4.7；蓝色沉淀溶解，溶液变成深蓝色；$2.0\\times 10^{-6}$',
    '（4）$\\text{HCl}$ 溶液、$\\text{BaCl}_2$ 溶液；作溶剂',
    '（5）$\\text{GaCl}_3 + \\text{NH}_3 \\xlongequal{\\text{高温}} \\text{GaN} + 3\\text{HCl}$',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2021 湖北卷解析卷并独立验算：（1）Se 与 S 同主族，最外层 6 个电子；$\\text{Se}$ 为 $-2$ 价、$\\text{In}$ 与 $\\text{Ga}$ 均为 $+3$ 价，由化合价代数和为 0：$+3\\times 0.5 + 3\\times 0.5 - 2\\times 2 = -1$，故 Cu 为 $+1$ 价；（2）烧渣中 $\\text{Cu}_2\\text{O}$ 被 $\\text{H}_2\\text{O}_2$ 氧化为 $\\text{Cu}^{2+}$，$\\text{H}_2\\text{O}_2$ 中 $-1$ 价氧被还原为 $-2$ 价水，配平为 $\\text{Cu}_2\\text{O} + \\text{H}_2\\text{O}_2 + 2\\text{H}_2\\text{SO}_4 = 2\\text{CuSO}_4 + 3\\text{H}_2\\text{O}$（Cu 2、S 2、O 11、H 6 守恒）；（3）$\\text{In}^{3+}$ 完全沉淀时 $c(\\text{In}^{3+}) = 1.0\\times 10^{-5}$，由 $K_{\\text{sp}}[\\text{In(OH)}_3] = c(\\text{In}^{3+})\\cdot c^3(\\text{OH}^-) = 1.0\\times 10^{-33}$ 得 $c(\\text{OH}^-) = 10^{-28/3} \\approx 10^{-9.33}$，pOH ≈ 9.33，pH ≈ 4.67 ≈ 4.7；过量氨水与 $\\text{Cu}^{2+}$ 生成 $[\\text{Cu(NH}_3)_4]^{2+}$ 使蓝色沉淀溶解为深蓝色溶液；目标反应 = 沉淀溶解（$K_{\\text{sp}}$）+ 配位（$K\'$）+ 氨水电离（$K_b$），$K = 1.0\\times 10^{-35}\\times 1.0\\times 10^{34}\\times 2.0\\times 10^{-5} = 2.0\\times 10^{-6}$，$K \\ll 1$ 说明 $\\text{Ga(OH)}_3$ 难溶于氨水；（4）取最后一次洗涤液先加盐酸酸化再加 $\\text{BaCl}_2$ 溶液，无白色沉淀即洗净；$\\text{SOCl}_2$ 与氢氧化物反应生成氯化物，过量 $\\text{SOCl}_2$ 兼作溶剂；（5）$\\text{GaCl}_3$ 与 $\\text{NH}_3$ 高温反应生成 GaN 和 HCl，原子守恒：Ga 1、Cl 3、N 1、H 3。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '流程主线与试剂作用：焙烧—酸浸氧化—调 pH 分步沉淀—氯化—气相沉积',
          textbookModule: '必修一 / 必修二',
          coreIdea: '高温焙烧把 Se 转化为挥发性 $\\text{SeO}_2$ 分离；酸浸氧化把 Cu(I) 氧化为 Cu(II) 并溶出金属离子；氨水调 pH 分步沉淀；$\\text{SOCl}_2$ 把氢氧化物转化为氯化物；最后气相沉积得 GaN。',
          relatedRoute: '/gaokao-tool/model-industrial-flow',
          relatedRouteLabel: '打开化工流程母题',
        },
        {
          name: '元素周期表位置与化合价代数和',
          textbookModule: '必修一 / 选择性必修二',
          coreIdea: 'Se 与 S 同主族，最外层 6 个电子；Ga、In 均显 +3 价，利用 $\\text{CuIn}_{0.5}\\text{Ga}_{0.5}\\text{Se}_2$ 中化合价代数和为 0 求 Cu 为 +1 价。',
          relatedRoute: '/gaokao-tool/model-element-periodic-property',
          relatedRouteLabel: '打开元素周期律母题',
        },
        {
          name: '沉淀溶解平衡与多平衡常数整合（$K_{\\text{sp}}$、$K\'$、$K_b$）',
          textbookModule: '选择性必修一',
          coreIdea: '由 $K_{\\text{sp}}$ 与“完全沉淀”浓度求 pH；由 $\\text{Cu}^{2+}$ 与过量氨水配位解释沉淀溶解；把沉淀溶解、配位、氨水电离三个平衡相加得到目标平衡常数 $K = K_{\\text{sp}}\\cdot K\'\\cdot K_b$。',
          relatedRoute: '/gaokao-tool/model-reagent-step',
          relatedRouteLabel: '打开沉淀溶解平衡母题',
        },
      ],
      stitchingPoints: [
        '整条流程用“元素去向”串起来：Se 在焙烧时成 $\\text{SeO}_2$ 凝华离开；Cu、In、Ga 在酸浸氧化时进入浸出液；调 pH 时 In、Ga（及 Cu）氢氧化物进入滤渣，滤液 I 带走可溶性盐；$\\text{SOCl}_2$ 回流把滤渣转化为 In、Ga 的氯化物，InCl₃ 留在滤渣、$\\text{GaCl}_3$ 进入滤液 II，浓缩结晶后与 $\\text{NH}_3$ 气相沉积得 GaN。',
        '计算主线是“选对常数、消去中间微粒”：$\\text{In}^{3+}$ 完全沉淀只用 $K_{\\text{sp}}[\\text{In(OH)}_3]$；$\\text{Ga(OH)}_3$ 在氨水中是否溶解则要把 $K_{\\text{sp}}$（出 $\\text{OH}^-$）与 $K\'$（耗 $\\text{OH}^-$）、$K_b$（出 $\\text{OH}^-$）相乘，最终 $\\text{OH}^-$ 恰好消去，得 $K = K_{\\text{sp}}\\cdot K\'\\cdot K_b$。',
      ],
      disguises: [
        '以“废旧 CIGS 太阳能电池回收”陌生情境包装熟知的焙烧除杂、酸浸氧化与分步沉淀，流程中出现“凝华”“回流过滤”等陌生操作术语。',
        '第（3）问一次给出 $K_b$、三个 $K_{\\text{sp}}$ 与配位常数 $K\'$ 共五个常数，真正用到的只有 $K_{\\text{sp}}[\\text{In(OH)}_3]$、$[\\text{Cu(NH}_3)_4]^{2+}$ 配位与 $K_{\\text{sp}}[\\text{Ga(OH)}_3]\\cdot K\'\\cdot K_b$，其余为干扰数据。',
        '第（4）问“$\\text{SOCl}_2$ 的作用”容易被误答成“氧化剂”或“干燥剂”，实际是氯化剂且过量时作溶剂。',
      ],
    },
    conditionTable: [
      {
        signal: '废旧 CIGS 在空气中“高温焙烧”，流程旁注“凝华 → $\\text{SeO}_2$”',
        triggeredModel: '焙烧—凝华分离挥发性氧化物',
        hiddenTrap: '把凝华产物写成 Se 单质或将“凝华”误认为溶解',
        firstAction: 'Se 与 S 同族，焙烧时被氧化为 $\\text{SeO}_2$，$\\text{SeO}_2$ 沸点低、升华后冷凝为固体（凝华）而与烧渣分离',
      },
      {
        signal: '“酸浸氧化”加入 $\\text{H}_2\\text{SO}_4$、$\\text{H}_2\\text{O}_2$ 混合溶液，浸出液含 $\\text{Cu}^{2+}$',
        triggeredModel: '氧化还原方程式书写：$\\text{H}_2\\text{O}_2$ 作氧化剂',
        hiddenTrap: '写成 $\\text{H}_2\\text{O}_2$ 分解放出 $\\text{O}_2$，或把 $\\text{Cu}_2\\text{O}$ 当成 CuO 处理',
        firstAction: '$\\text{Cu}_2\\text{O}$ 中 Cu 为 $+1$ 价，被 $\\text{H}_2\\text{O}_2$ 氧化为 $\\text{Cu}^{2+}$，$\\text{H}_2\\text{O}_2$ 中 $-1$ 价 O 被还原为水，配平得 $\\text{Cu}_2\\text{O} + \\text{H}_2\\text{O}_2 + 2\\text{H}_2\\text{SO}_4 = 2\\text{CuSO}_4 + 3\\text{H}_2\\text{O}$',
      },
      {
        signal: '“$\\text{In}^{3+}$ 恰好完全沉淀”，金属阳离子浓度小于 $1.0\\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$',
        triggeredModel: '$K_{\\text{sp}}$ 表达式与 pH 换算',
        hiddenTrap: '把 $c(\\text{OH}^-)$ 直接开平方，或求出 pOH 后漏掉 $14 - \\text{pOH}$',
        firstAction: '令 $c(\\text{In}^{3+}) = 1.0\\times 10^{-5}$，由 $K_{\\text{sp}} = c(\\text{In}^{3+})\\cdot c^3(\\text{OH}^-)$ 解得 $c(\\text{OH}^-) = 10^{-28/3}\\,\\text{mol}\\cdot\\text{L}^{-1}$，pOH ≈ 9.33，pH ≈ 4.7',
      },
      {
        signal: '“继续加入 $6.0\\,\\text{mol}\\cdot\\text{L}^{-1}$ 氨水至过量”，浸出液中 $c(\\text{Cu}^{2+}) = 0.01\\,\\text{mol}\\cdot\\text{L}^{-1}$',
        triggeredModel: '过量氨水与 $\\text{Cu}^{2+}$ 的配位溶解',
        hiddenTrap: '只写“沉淀溶解”而漏写“溶液变深蓝色”，或误认为 $\\text{Cu(OH)}_2$ 具有两性溶于强碱',
        firstAction: '先析出蓝色 $\\text{Cu(OH)}_2$ 沉淀，氨水过量生成 $[\\text{Cu(NH}_3)_4]^{2+}$，现象为“蓝色沉淀溶解，溶液变成深蓝色”',
      },
      {
        signal: '计算 $\\text{Ga(OH)}_3 + \\text{NH}_3\\cdot\\text{H}_2\\text{O} \\rightleftharpoons [\\text{Ga(OH)}_4]^- + \\text{NH}_4^+$ 的 $K$，已知 $K_{\\text{sp}}[\\text{Ga(OH)}_3]$、$K\'$、$K_b$',
        triggeredModel: '多平衡常数相加：$K = K_{\\text{sp}}\\cdot K\'\\cdot K_b$',
        hiddenTrap: '把 $K\'$ 与 $K_{\\text{sp}}$ 相除，或丢掉 $K_b$ 中的 $K_w$ 换算、错把 $K_b$ 写成 $1/K_b$',
        firstAction: '目标反应 = ① $\\text{Ga(OH)}_3(s) \\rightleftharpoons \\text{Ga}^{3+} + 3\\text{OH}^-$（$K_{\\text{sp}}$）+ ② $\\text{Ga}^{3+} + 4\\text{OH}^- \\rightleftharpoons [\\text{Ga(OH)}_4]^-$（$K\'$）+ ③ $\\text{NH}_3\\cdot\\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$（$K_b$），相加得 $K = 1.0\\times 10^{-35}\\times 1.0\\times 10^{34}\\times 2.0\\times 10^{-5} = 2.0\\times 10^{-6}$',
      },
      {
        signal: '“滤渣”与 $\\text{SOCl}_2$ 混合前需洗涤、干燥；检验 $\\text{SO}_4^{2-}$ 是否洗净',
        triggeredModel: '沉淀洗涤与离子检验',
        hiddenTrap: '直接在滤渣上加 $\\text{BaCl}_2$，或只加 $\\text{BaCl}_2$ 不加盐酸酸化',
        firstAction: '取最后一次洗涤液，先加盐酸酸化（排除 $\\text{CO}_3^{2-}$、$\\text{SO}_3^{2-}$ 等干扰），再加 $\\text{BaCl}_2$ 溶液，若无白色沉淀则已洗净',
      },
      {
        signal: '“回流过滤”中 $\\text{SOCl}_2$ 将氢氧化物转化为氯化物，流程分出滤液 II 与滤渣 $\\text{InCl}_3$',
        triggeredModel: '试剂的双重作用：反应剂 + 溶剂',
        hiddenTrap: '只答“氯化剂”而漏答“溶剂”，或误答成“氧化剂/干燥剂”',
        firstAction: '液态 $\\text{SOCl}_2$ 与氢氧化物反应生成无水氯化物，过量的 $\\text{SOCl}_2$ 同时作为溶剂溶解/分散反应物',
      },
      {
        signal: '“高温气相沉积”由 $\\text{GaCl}_3$ 与 $\\text{NH}_3$ 反应生成 GaN',
        triggeredModel: '无机气相反应方程式配平',
        hiddenTrap: '把产物写成 $\\text{NH}_4\\text{Cl}$ 或漏写 HCl 气体，或配平错误',
        firstAction: 'GaCl₃ 与 NH₃ 在高温下发生取代/消除反应：$\\text{GaCl}_3 + \\text{NH}_3 \\xlongequal{\\text{高温}} \\text{GaN} + 3\\text{HCl}$，各元素原子守恒',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '第（1）问：最外层电子数与 Cu 的化合价',
        scorePoint: '元素周期表位置、化合价代数和',
        derivation:
          'Se 与 S 同主族（第 VIA 族），最外层电子数为 **6**。$\\text{CuIn}_{0.5}\\text{Ga}_{0.5}\\text{Se}_2$ 中 In、Ga 均位于第 IIIA 族、显 $+3$ 价，Se 显 $-2$ 价。设 Cu 为 $x$ 价，由化合价代数和为 0：$x + 0.5\\times(+3) + 0.5\\times(+3) + 2\\times(-2) = 0$，即 $x + 3 - 4 = 0$，解得 $x =$ **+1**。',
      },
      {
        id: 's2',
        title: '第（2）问：“酸浸氧化”的主要氧化还原方程式',
        scorePoint: '氧化还原判断与配平',
        derivation:
          '烧渣中铜以 $\\text{Cu}_2\\text{O}$ 存在（Cu 为 $+1$ 价），浸出液中铜为 $\\text{Cu}^{2+}$。$\\text{H}_2\\text{O}_2$ 作氧化剂，其中 $-1$ 价氧被还原为 $-2$ 价水，本身不放出 $\\text{O}_2$。$1\\,\\text{mol}\\,\\text{Cu}_2\\text{O}$ 含 2 mol $+1$ 价 Cu，失去 2 mol 电子；$1\\,\\text{mol}\\,\\text{H}_2\\text{O}_2$ 得 2 mol 电子，故二者按 1:1 反应；$\\text{Cu}^{2+}$ 需 $\\text{SO}_4^{2-}$ 平衡电荷，补 2 个 $\\text{H}_2\\text{SO}_4$，产物水配平：\n$$\\text{Cu}_2\\text{O} + \\text{H}_2\\text{O}_2 + 2\\text{H}_2\\text{SO}_4 = 2\\text{CuSO}_4 + 3\\text{H}_2\\text{O}$$\n核验：Cu 2、S 2、O 11（左 $1+2+8$，右 $8+3$）、H 6（左 $2+4$，右 6）。',
      },
      {
        id: 's3',
        title: '第（3）问：$\\text{In}^{3+}$ 完全沉淀的 pH',
        scorePoint: '$K_{\\text{sp}}$ 表达式与 pH 换算',
        isDecisiveMove: true,
        motivation:
          '题目给出四个 $K_{\\text{sp}}$ 和一个 $K_b$，并给出“完全沉淀”的浓度阈值，这实际是在指定用哪一个 $K_{\\text{sp}}$ 和哪一个浓度代入。要先从“恰好完全沉淀”读出 $c(\\text{In}^{3+}) = 1.0\\times 10^{-5}$，再回到 $K_{\\text{sp}}[\\text{In(OH)}_3]$ 的表达式解 $\\text{OH}^-$，最后才谈 pH。',
        derivation:
          '$\\text{In}^{3+}$ 恰好完全沉淀时 $c(\\text{In}^{3+}) = 1.0\\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$。由 $\\text{In(OH)}_3(s) \\rightleftharpoons \\text{In}^{3+} + 3\\text{OH}^-$：\n$$K_{\\text{sp}} = c(\\text{In}^{3+})\\cdot c^3(\\text{OH}^-) = 1.0\\times 10^{-33}$$\n$$c^3(\\text{OH}^-) = \\frac{1.0\\times 10^{-33}}{1.0\\times 10^{-5}} = 1.0\\times 10^{-28} \\Rightarrow c(\\text{OH}^-) = 10^{-28/3} \\approx 10^{-9.33}\\,\\text{mol}\\cdot\\text{L}^{-1}$$\npOH ≈ 9.33，pH = 14 − 9.33 = 4.67 ≈ **4.7**（保留一位小数）。',
      },
      {
        id: 's4',
        title: '第（3）问：过量氨水的现象与 $\\text{Ga(OH)}_3$ 在氨水中的平衡常数',
        scorePoint: '配位溶解、多平衡常数相加',
        isDecisiveMove: true,
        motivation:
          '题目没有直接给出目标反应的任何一个平衡常数，而是把 $K_{\\text{sp}}$、配位常数 $K\'$ 与 $K_b$ 并排给出，这是在提示把目标反应拆成“沉淀溶解 + 配位 + 氨水电离”三步。关键卡点是：$K_{\\text{sp}}$ 释放的 3 个 $\\text{OH}^-$ 与 $K\'$ 消耗的 4 个 $\\text{OH}^-$ 相抵后净消耗 1 个 $\\text{OH}^-$，恰好由 1 个 $\\text{NH}_3\\cdot\\text{H}_2\\text{O}$ 电离提供。',
        derivation:
          '① 先有蓝色 $\\text{Cu(OH)}_2$ 沉淀；$6.0\\,\\text{mol}\\cdot\\text{L}^{-1}$ 氨水过量时生成四氨合铜离子：$\\text{Cu(OH)}_2 + 4\\text{NH}_3\\cdot\\text{H}_2\\text{O} \\rightleftharpoons [\\text{Cu(NH}_3)_4]^{2+} + 2\\text{OH}^- + 4\\text{H}_2\\text{O}$，现象为 **蓝色沉淀溶解，溶液变成深蓝色**。\n② 求目标平衡常数：\n① $\\text{Ga(OH)}_3(s) \\rightleftharpoons \\text{Ga}^{3+} + 3\\text{OH}^-\\quad K_1 = K_{\\text{sp}} = 1.0\\times 10^{-35}$\n② $\\text{Ga}^{3+} + 4\\text{OH}^- \\rightleftharpoons [\\text{Ga(OH)}_4]^-\\quad K_2 = K\' = 1.0\\times 10^{34}$\n③ $\\text{NH}_3\\cdot\\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-\\quad K_3 = K_b = 2.0\\times 10^{-5}$\n①+②+③ 中，$K_{\\text{sp}}$ 放出的 3 个 $\\text{OH}^-$ 与 $K_b$ 电离出的 1 个 $\\text{OH}^-$（共 4 个）恰被 $K\'$ 消耗的 4 个 $\\text{OH}^-$ 抵消，消去 $\\text{Ga}^{3+}$ 与全部 $\\text{OH}^-$，得目标反应，故\n$$K = K_{\\text{sp}}\\cdot K\'\\cdot K_b = 1.0\\times 10^{-35}\\times 1.0\\times 10^{34}\\times 2.0\\times 10^{-5} = 2.0\\times 10^{-6}$$\n$K \\ll 1$ 表明该反应程度极小，$\\text{Ga(OH)}_3$ 难溶于氨水。',
      },
      {
        id: 's5',
        title: '第（4）（5）问：洗涤检验、$\\text{SOCl}_2$ 的作用与 GaN 的制备',
        scorePoint: '离子检验、试剂作用、气相反应方程式',
        derivation:
          '检验 $\\text{SO}_4^{2-}$ 是否洗净：取最后一次洗涤液，先加 **HCl 溶液**酸化排除 $\\text{CO}_3^{2-}$、$\\text{SO}_3^{2-}$ 等干扰，再加 **$\\text{BaCl}_2$ 溶液**，若不再产生白色沉淀说明已洗净。$\\text{SOCl}_2$ 与金属氢氧化物反应生成无水氯化物，过量的 $\\text{SOCl}_2$ 还起 **溶剂** 作用，使反应物分散并形成可回流的液相体系。高温气相沉积中 $\\text{GaCl}_3$ 与 $\\text{NH}_3$ 反应：\n$$\\text{GaCl}_3 + \\text{NH}_3 \\xlongequal{\\text{高温}} \\text{GaN} + 3\\text{HCl}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先把流程按“进出”读一遍：废旧 CIGS 进去，哪些物质被赶走（焙烧尾气/凝华物）、哪些进入溶液、哪些留在滤渣？先把 Se、Cu、In、Ga 四种元素的去向标在流程旁。',
      },
      {
        level: 2,
        stage: '核心计算',
        prompt: '“$\\text{In}^{3+}$ 恰好完全沉淀”对应 $c(\\text{In}^{3+})$ 等于多少？把它代入 $K_{\\text{sp}}[\\text{In(OH)}_3] = c(\\text{In}^{3+})\\cdot c^3(\\text{OH}^-)$，$c(\\text{OH}^-)$ 要开几次方？得到的是 pOH 还是 pH？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '目标反应是 $\\text{Ga(OH)}_3 + \\text{NH}_3\\cdot\\text{H}_2\\text{O} \\rightleftharpoons [\\text{Ga(OH)}_4]^- + \\text{NH}_4^+$：它能不能拆成“$\\text{Ga(OH)}_3$ 溶解”“$\\text{Ga}^{3+}$ 配位”“氨水电离”三步相加？把三个 $K$ 乘起来前，先逐个核对 $\\text{OH}^-$ 与电荷有没有消平。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检验 $\\text{SO}_4^{2-}$ 取的是“滤渣”还是“最后一次洗涤液”？加 $\\text{BaCl}_2$ 之前为什么要先加盐酸？$\\text{SOCl}_2$ 除把氢氧化物变成氯化物外，流程里它过量存在还起什么作用？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：把 $\\text{In(OH)}_3$ 换成 $\\text{Fe(OH)}_3$ 求完全沉淀 pH',
      statement:
        '已知 $K_{\\text{sp}}[\\text{Fe(OH)}_3] = 4.0\\times 10^{-38}$。若浸出液中 $\\text{Fe}^{3+}$ 浓度较大，加入碱调 pH 使 $c(\\text{Fe}^{3+}) \\le 1.0\\times 10^{-5}\\,\\text{mol}\\cdot\\text{L}^{-1}$ 视为沉淀完全，试求此时溶液的 pH（保留一位小数）。',
      oralRequirement:
        '只需口述：（1）所选的 $K_{\\text{sp}}$ 表达式与代入的 $c(\\text{Fe}^{3+})$；（2）$c(\\text{OH}^-)$ 的计算与开三次方；（3）由 pOH 换算 pH 的步骤。',
      referenceApproach:
        '由 $K_{\\text{sp}} = c(\\text{Fe}^{3+})\\cdot c^3(\\text{OH}^-) = 4.0\\times 10^{-38}$，代入 $c(\\text{Fe}^{3+}) = 1.0\\times 10^{-5}$，得 $c^3(\\text{OH}^-) = 4.0\\times 10^{-33}$，$c(\\text{OH}^-) \\approx 1.59\\times 10^{-11}$，pOH ≈ 10.8，pH ≈ 3.2。注意 $\\text{Fe}^{3+}$ 完全沉淀的 pH 比 $\\text{In}^{3+}$ 更小，说明 $\\text{Fe(OH)}_3$ 应先沉淀，可用于分步沉淀分离。',
    },
  },
  coachScript: {
    openingMessage:
      '先别急着算数。看流程主线：废旧 CIGS 先在空气里焙烧，旁边写着“凝华 → SeO₂”；烧渣再用 H₂SO₄、H₂O₂ 混合液酸浸氧化；然后加氨水调 pH 过滤。每一步都在把不同元素分到气相、溶液或沉淀里。我们按题号一步一步来。',
    checkpoints: [
      {
        id: 'c1',
        title: 'Se 的最外层电子数、Cu 的化合价与酸浸氧化方程式',
        prompt: 'Se 与 S 同族，最外层有几个电子？Ga、In 都是 +3 价，Se 是 −2 价，那 Cu 是多少价？酸浸氧化时 Cu₂O 变成了什么，H₂O₂ 起什么作用？',
        expectedKeywords: ['6', '+1', 'Cu2O', 'H2O2', 'H2SO4'],
        successFeedback: '对！Se 最外层 6 个电子；由化合价代数和为 0 得 Cu 为 +1 价；Cu₂O 被 H₂O₂ 氧化为 Cu²⁺，方程式为 Cu₂O + H₂O₂ + 2H₂SO₄ = 2CuSO₄ + 3H₂O。',
        diagnostics: {
          missed_condition: 'CuIn₀.₅Ga₀.₅Se₂ 中四种元素的价态：In、Ga 都是 +3，Se 是 −2，列代数和为 0 的方程即可。',
          wrong_model: 'H₂O₂ 在这里是氧化剂，自身被还原成水，不是分解放氧气；Cu₂O 中铜是 +1 价。',
          tool_conversion_stuck: '先写“Cu₂O → Cu²⁺”失 1 个电子/每个 Cu，共 2 个；H₂O₂ → 2H₂O 得 2 个电子，按 1:1 配平，再用 H₂SO₄ 补 SO₄²⁻。',
          calculation_slip: '配平后核验：Cu 2、S 2、O 左 1+2+8=11 / 右 8+3=11、H 左 2+4=6 / 右 6。',
        },
      },
      {
        id: 'c2',
        title: 'In³⁺ 完全沉淀的 pH 与过量氨水的现象',
        prompt: '“恰好完全沉淀”意味着 c(In³⁺) 等于多少？把它代入 Ksp[In(OH)₃] 求出 c(OH⁻)，再换算成 pH 是多少？继续加过量氨水，蓝色沉淀会怎样？',
        expectedKeywords: ['4.7', 'Ksp', '蓝色沉淀溶解', '深蓝色'],
        successFeedback: '准确！c(In³⁺)=1.0×10⁻⁵ mol/L，c(OH⁻)=10⁻²⁸/³≈10⁻⁹·³³，pH≈4.7；过量氨水使 Cu(OH)₂ 溶解生成深蓝色的 [Cu(NH₃)₄]²⁺。',
        diagnostics: {
          missed_condition: '“完全沉淀”的阈值是 c ≤ 1.0×10⁻⁵ mol/L，恰好完全沉淀就取等号。',
          wrong_model: 'Cu(OH)₂ 溶于过量氨水是配位反应生成 [Cu(NH₃)₄]²⁺，不是两性氢氧化物溶于强碱。',
          tool_conversion_stuck: 'Ksp 表达式中 OH⁻ 是三次方，所以 c(OH⁻)=三次根号下 1.0×10⁻²⁸；先得 pOH=9.33，再用 pH=14−pOH。',
          calculation_slip: '14 − 9.33 = 4.67，保留一位小数是 4.7；注意题目要 pH 不是 pOH。',
        },
      },
      {
        id: 'c3',
        title: 'Ga(OH)₃ 在氨水中的平衡常数、洗涤检验与 GaN 制备',
        prompt: '目标反应 Ga(OH)₃ + NH₃·H₂O ⇌ [Ga(OH)₄]⁻ + NH₄⁺ 可以由哪三个平衡相加？K 等于多少？检验滤渣中 SO₄²⁻ 洗净用什么试剂、怎样操作？SOCl₂ 还有什么作用？GaCl₃ 与 NH₃ 高温生成什么？',
        expectedKeywords: ['2.0×10-6', 'Ksp', 'K′', 'Kb', 'BaCl2', '溶剂', 'GaN'],
        successFeedback: '完整！K=Ksp×K′×Kb=2.0×10⁻⁶；取最后一次洗涤液先加盐酸再加 BaCl₂，无沉淀即洗净；SOCl₂ 兼作溶剂；高温 GaCl₃+NH₃→GaN+3HCl。',
        diagnostics: {
          missed_condition: '三个常数缺一不可：沉淀溶解出 Ga³⁺ 与 3 个 OH⁻，配位消耗 Ga³⁺ 与 4 个 OH⁻，氨水电离补 1 个 OH⁻ 和 1 个 NH₄⁺。',
          wrong_model: 'SOCl₂ 不是氧化剂也不是干燥剂，它把氢氧化物转化成无水氯化物，过量时作为溶剂；检验 SO₄²⁻ 不能直接在滤渣上加 BaCl₂。',
          tool_conversion_stuck: '把三式写成 ① Ksp、② K′、③ Kb，相加时逐项消去：Ga³⁺ 消掉，OH⁻ 3+1−4=0，剩下 Ga(OH)₃+NH₃·H₂O⇌[Ga(OH)₄]⁻+NH₄⁺，所以 K 相乘。',
          calculation_slip: 'K=10⁻³⁵×10³⁴×2.0×10⁻⁵=2.0×10⁻⁶；方程式中 HCl 系数为 3 才配平。',
        },
      },
    ],
    closingSummary: [
      '流程题先追元素去向：焙烧去 Se、酸浸氧化溶出 Cu/In/Ga、调 pH 分步沉淀、SOCl₂ 氯化、气相沉积得 GaN。',
      'Ksp 求 pH 先令“完全沉淀”浓度等于 1.0×10⁻⁵，再按 Ksp 表达式的次数开方，最后用 pH=14−pOH 换算；多平衡常数问题把目标反应拆成已知平衡相加、K 相乘。',
      '检验 SO₄²⁻ 取最后一次洗涤液、先酸化后加 BaCl₂；SOCl₂ 既是氯化剂又是溶剂。',
    ],
    variantQuestion:
      '若把第（3）问中的“过量氨水”换成“过量 NaOH 溶液”，Cu(OH)₂ 与 Ga(OH)₃ 的现象会有什么不同？请从配位与两性角度口述理由，并说明为什么不能用 NaOH 过量来检验 Ga(OH)₃ 是否溶于氨水。',
  },
}
