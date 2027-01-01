/**
 * @file src/data/gaokaoFinale/hubei/2021-hubei-chem-19.ts
 * @description 2021 年湖北卷化学第 19 题（化学反应原理 · 丙烷直接脱氢与氧化脱氢：键能、恒压 Kp 三段式、分压速率图像与速率方程分析）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2021HubeiChem19: FinaleProblem = {
  id: '2021-hubei-chem-19',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2021,
  paper: '湖北卷',
  questionNumber: 19,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '丙烷脱氢制丙烯：键能、恒压平衡 Kp 与氧化脱氢竞争反应',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修一）',
  sourceDoc: '高考真题/湖北自主命题·化学/2021年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 8–9 页 / 解析第 17–19 页',
  stem: [
    '丙烯是一种重要的化工原料，可以在催化剂作用下，由丙烷直接脱氢或氧化脱氢制备。',
    '反应Ⅰ（直接脱氢）：$\\text{C}_3\\text{H}_8(\\text{g}) = \\text{C}_3\\text{H}_6(\\text{g}) + \\text{H}_2(\\text{g})\\quad \\Delta H_1 = +125\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
    '反应Ⅱ（氧化脱氢）：$\\text{C}_3\\text{H}_8(\\text{g}) + \\dfrac{1}{2}\\text{O}_2(\\text{g}) = \\text{C}_3\\text{H}_6(\\text{g}) + \\text{H}_2\\text{O}(\\text{g})\\quad \\Delta H_2 = -118\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
    '（1）已知键能：$E(\\text{C—H}) = 416\\,\\text{kJ}\\cdot\\text{mol}^{-1}$，$E(\\text{H—H}) = 436\\,\\text{kJ}\\cdot\\text{mol}^{-1}$，由此计算生成 $1\\,\\text{mol}$ 碳碳 π 键放出的能量为 _______ kJ。',
    '（2）对于反应Ⅰ，总压恒定为 $100\\,\\text{kPa}$，在密闭容器中通入 $\\text{C}_3\\text{H}_8$ 和 $\\text{N}_2$ 的混合气体（$\\text{N}_2$ 不参与反应），从平衡移动的角度判断，达到平衡后“通入 $\\text{N}_2$”的作用是 _______。在温度为 $T_1$ 时，$\\text{C}_3\\text{H}_8$ 的平衡转化率与通入气体中 $\\text{C}_3\\text{H}_8$ 的物质的量分数的关系如图 a 所示，计算 $T_1$ 时反应Ⅰ的平衡常数 $K_p =$ _______ kPa（以分压表示，分压 = 总压 × 物质的量分数，保留一位小数）。',
    '（3）在温度为 $T_2$ 时，通入气体分压比为 $p(\\text{C}_3\\text{H}_8):p(\\text{O}_2):p(\\text{N}_2) = 10:5:85$ 的混合气体，各组分气体的分压随时间的变化关系如图 b 所示。$0\\sim 1.2\\,\\text{s}$ 生成 $\\text{C}_3\\text{H}_6$ 的平均速率为 _______ $\\text{kPa}\\cdot\\text{s}^{-1}$；在反应一段时间后，$\\text{C}_3\\text{H}_8$ 和 $\\text{O}_2$ 的消耗速率比小于 $2:1$ 的原因为 _______。',
    '（4）恒温刚性密闭容器中通入气体分压比为 $p(\\text{C}_3\\text{H}_8):p(\\text{O}_2):p(\\text{N}_2) = 2:13:85$ 的混合气体，已知某反应条件下只发生如下反应（$k$、$k\'$ 为速率常数）：',
    '反应Ⅱ：$2\\text{C}_3\\text{H}_8(\\text{g}) + \\text{O}_2(\\text{g}) = 2\\text{C}_3\\text{H}_6(\\text{g}) + 2\\text{H}_2\\text{O}(\\text{g})\\quad k$',
    '反应Ⅲ：$2\\text{C}_3\\text{H}_6(\\text{g}) + 9\\text{O}_2(\\text{g}) = 6\\text{CO}_2(\\text{g}) + 6\\text{H}_2\\text{O}(\\text{g})\\quad k\'$',
    '实验测得丙烯的净生成速率方程为 $v(\\text{C}_3\\text{H}_6) = k\\,p(\\text{C}_3\\text{H}_8) - k\'\\,p(\\text{C}_3\\text{H}_6)$，可推测丙烯的浓度随时间的变化趋势为 _______，其理由是 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2021/q19-fig-a.svg',
      alt: '2021 湖北卷第 19 题图 a：C₃H₈ 平衡转化率与通入气体中 C₃H₈ 物质的量分数的关系曲线',
      caption: '图 a：T₁ 时反应Ⅰ中 C₃H₈ 平衡转化率随进料 C₃H₈ 物质的量分数增大而减小，曲线上标出点 (0.4, 50)',
    },
    {
      src: 'gaokao-papers/hubei/2021/q19-fig-b.svg',
      alt: '2021 湖北卷第 19 题图 b：各组分气体分压随时间的变化曲线',
      caption: '图 b：T₂ 时 p(C₃H₈):p(O₂):p(N₂)=10:5:85 体系中各组分分压随时间变化，C₃H₆ 在 t=1.2 s 时分压为 2.4 kPa',
    },
  ],
  officialAnswer: [
    '（1）271',
    '（2）减小气体浓度，使平衡右移，提高 $\\text{C}_3\\text{H}_8(\\text{g})$ 转化率；16.7',
    '（3）2；$\\text{H}_2$ 和 $\\text{C}_3\\text{H}_6$ 都消耗 $\\text{O}_2$',
    '（4）先增大后减小；反应开始时，体系中主要发生反应Ⅱ，$c(\\text{C}_3\\text{H}_6)$ 逐渐增大，随着反应进行，$p(\\text{C}_3\\text{H}_8)$ 减小，$p(\\text{C}_3\\text{H}_6)$ 增大，$v(\\text{C}_3\\text{H}_6)$ 减小，体系中主要发生反应Ⅲ，$c(\\text{C}_3\\text{H}_6)$ 逐渐减小',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2021 湖北卷解析卷并独立验算：（1）反应Ⅰ断裂 2 mol C—H、形成 1 mol 碳碳 π 键和 1 mol H—H（C=C 的 σ 骨架不变），故 $2\\times 416 - E(\\pi) - 436 = +125$，解得 $E(\\pi) = 271\\,\\text{kJ}\\cdot\\text{mol}^{-1}$；（2）恒压 100 kPa 下再通入 N₂，容器体积增大、各组分分压减小，反应Ⅰ向气体分子数增大的正向移动，$\\text{C}_3\\text{H}_8$ 转化率提高；由图 a，$x(\\text{C}_3\\text{H}_8)=0.4$ 时平衡转化率为 50%，设起始 1 mol 混合气含 $\\text{C}_3\\text{H}_8$ 0.4 mol、N₂ 0.6 mol，平衡时 $\\text{C}_3\\text{H}_8$、$\\text{C}_3\\text{H}_6$、$\\text{H}_2$ 各 0.2 mol、N₂ 0.6 mol，总 1.2 mol，三者分压均为 $100\\times 0.2/1.2 = 16.7\\,\\text{kPa}$，$K_p = (16.7\\times 16.7)/16.7 = 16.7\\,\\text{kPa}$；（3）$0\\sim 1.2\\,\\text{s}$ 内 $p(\\text{C}_3\\text{H}_6)$ 由 0 增至 2.4 kPa，平均速率 $2.4/1.2 = 2\\,\\text{kPa}\\cdot\\text{s}^{-1}$；图 b 中出现 CO₂ 且 H₂、C₃H₆ 分压先升后降，说明 H₂、C₃H₆ 还与 O₂ 发生燃烧，额外消耗 O₂，故 $n(\\text{C}_3\\text{H}_8)_{\\text{耗}}:n(\\text{O}_2)_{\\text{耗}} < 2:1$；（4）$v = k\\,p(\\text{C}_3\\text{H}_8) - k\'\\,p(\\text{C}_3\\text{H}_6)$，起始 $p(\\text{C}_3\\text{H}_6)=0$ 时 v 最大为正，随反应进行 $p(\\text{C}_3\\text{H}_8)$ 减小、$p(\\text{C}_3\\text{H}_6)$ 增大，v 减小并变为负值，故 c(C₃H₆) 先增大后减小。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '键能与反应热：$\\Delta H =$ 断键吸收 − 成键放出',
          textbookModule: '选择性必修一',
          coreIdea: '反应Ⅰ中断裂 2 mol C—H、形成 1 mol 碳碳 π 键与 1 mol H—H（C—C σ 键未变），列键能方程求 $E(\\text{C=C}\\ \\pi)$。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开反应热母题',
        },
        {
          name: '恒压体系平衡移动与 $K_p$ 三段式',
          textbookModule: '选择性必修一',
          coreIdea: '总压恒定时充入不反应气体 N₂，体积增大、各组分分压减小，平衡向气体分子数增大的方向移动；由图像读出起始比与转化率后列三段式，求平衡分压与 $K_p$。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开反应原理综合母题',
        },
        {
          name: '分压—时间图像与速率方程：竞争反应与连续反应分析',
          textbookModule: '选择性必修一',
          coreIdea: '由图 b 判断各物质分压变化与反应快慢，结合 $v(\\text{C}_3\\text{H}_6) = k p(\\text{C}_3\\text{H}_8) - k\' p(\\text{C}_3\\text{H}_6)$ 解释丙烯浓度先增大后减小。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开反应速率与平衡母题',
        },
      ],
      stitchingPoints: [
        '全题围绕“丙烷脱氢的两个竞争路线”展开：反应Ⅰ直接脱氢（吸热、气体分子数增大），反应Ⅱ氧化脱氢（放热、消耗 O₂ 且气体分子数增大）；氧化脱氢中 O₂ 还会把生成的 H₂、C₃H₆ 进一步燃烧，形成反应Ⅲ的竞争消耗。',
        '四问层层递进：第（1）问从微观键能定量 $\\Delta H$；第（2）问用恒压充 N₂ 与图像点 (0.4, 50) 求 $K_p$；第（3）问从图 b 读速率、找“额外耗氧”的证据；第（4）问把竞争反应写成净速率方程，判断 c(C₃H₆) 的极值趋势。',
      ],
      disguises: [
        '以“丙烷脱氢制丙烯”化工情境包装恒压充惰气、分压 $K_p$ 与净速率方程，信息横跨热化学、平衡、速率三个模块。',
        '第（2）问“总压恒定”是隐藏前提：恒压下充 N₂ 与恒容下充 N₂ 对平衡的影响相反（恒容不移动），若不抓住“总压恒定”就会答错。',
        '第（3）问“消耗速率比小于 2:1”表面像平衡移动问题，实际要从图 b 中找“有 CO₂ 生成、H₂ 和 C₃H₆ 先升后降”的证据，判断发生了 H₂、C₃H₆ 的燃烧耗氧。',
        '第（4）问给出“只发生反应Ⅱ和反应Ⅲ”与速率方程，容易把 v 当成常数或只看正反应项，忽略 −k′p(C₃H₆) 会随 C₃H₆ 积累而增大到主导。',
      ],
    },
    conditionTable: [
      {
        signal: '反应Ⅰ：$\\text{C}_3\\text{H}_8(\\text{g}) = \\text{C}_3\\text{H}_6(\\text{g}) + \\text{H}_2(\\text{g})$，$\\Delta H_1 = +125\\,\\text{kJ}\\cdot\\text{mol}^{-1}$，求生成 1 mol 碳碳 π 键放出的能量',
        triggeredModel: '键能计算反应热',
        hiddenTrap: '把“碳碳 π 键键能”当成整个 C=C 双键键能，或忘记 C=C 的 σ 键原本就存在',
        firstAction: '断 2 mol C—H 与成 1 mol H—H、1 mol π 键：$2\\times 416 - E(\\pi) - 436 = +125$，解得 $E(\\pi) = 271\\,\\text{kJ}\\cdot\\text{mol}^{-1}$',
      },
      {
        signal: '“总压恒定为 100 kPa”，通入 $\\text{C}_3\\text{H}_8$ 与 $\\text{N}_2$ 混合气，达平衡后“通入 $\\text{N}_2$”',
        triggeredModel: '恒压充惰性气体对平衡的影响',
        hiddenTrap: '按恒容充 N₂ 处理，答“各物质浓度不变，平衡不移动”',
        firstAction: '恒压充入 N₂ 使容器体积增大，各组分浓度/分压减小，平衡向气体分子数增大的正向（生成 C₃H₆+H₂）移动，提高 C₃H₈ 转化率',
      },
      {
        signal: '图 a 中点 (0.4, 50)：$x(\\text{C}_3\\text{H}_8)=0.4$ 时平衡转化率 50%，总压 100 kPa，求 $K_p$',
        triggeredModel: '三段式 + 分压 $K_p$',
        hiddenTrap: '忘记把 N₂ 计入平衡总物质的量，或把 $K_p$ 单位写成 kPa²',
        firstAction: '设起始 1 mol 混合气：$\\text{C}_3\\text{H}_8$ 0.4、N₂ 0.6；平衡时 $\\text{C}_3\\text{H}_8$ 0.2、$\\text{C}_3\\text{H}_6$ 0.2、$\\text{H}_2$ 0.2、N₂ 0.6，总 1.2；三者分压均 $100\\times\\frac{0.2}{1.2}=16.7\\,\\text{kPa}$，$K_p = \\frac{p(\\text{C}_3\\text{H}_6)p(\\text{H}_2)}{p(\\text{C}_3\\text{H}_8)} = 16.7\\,\\text{kPa}$',
      },
      {
        signal: '图 b：$0\\sim 1.2\\,\\text{s}$ 内 $p(\\text{C}_3\\text{H}_6)$ 由 0 增至 2.4 kPa',
        triggeredModel: '分压速率计算',
        hiddenTrap: '把 2.4 kPa 当作 1.2 s 时的总压或不除以时间，或把速率写成 2.4 kPa·s⁻¹',
        firstAction: '$\\bar{v}(\\text{C}_3\\text{H}_6) = \\Delta p/\\Delta t = 2.4\\,\\text{kPa}/1.2\\,\\text{s} = 2\\,\\text{kPa}\\cdot\\text{s}^{-1}$',
      },
      {
        signal: '一段时间后“$\\text{C}_3\\text{H}_8$ 和 $\\text{O}_2$ 的消耗速率比小于 2:1”，图 b 中出现 CO₂ 且 H₂、C₃H₆ 分压先升后降',
        triggeredModel: '竞争/连续反应耗氧分析',
        hiddenTrap: '答“平衡右移”或“O₂ 过量”，没有指出 H₂、C₃H₆ 与 O₂ 的燃烧反应',
        firstAction: '除反应Ⅱ按 2:1 消耗 $\\text{C}_3\\text{H}_8$ 与 $\\text{O}_2$ 外，生成的 H₂、C₃H₆ 还能被 O₂ 氧化生成 H₂O、CO₂，额外耗氧，故消耗比小于 2:1',
      },
      {
        signal: '反应Ⅱ（2C₃H₈+O₂→2C₃H₆+2H₂O）与反应Ⅲ（2C₃H₆+9O₂→6CO₂+6H₂O）共存，$v(\\text{C}_3\\text{H}_6) = k p(\\text{C}_3\\text{H}_8) - k\'p(\\text{C}_3\\text{H}_6)$',
        triggeredModel: '净速率方程与浓度极值判断',
        hiddenTrap: '只看第一项 $k p(\\text{C}_3\\text{H}_8)$ 认为速率一直减小所以浓度一直增大，忽略 −k′p(C₃H₆) 最终占优',
        firstAction: '起始 $p(\\text{C}_3\\text{H}_6)=0$，v>0 最大；随反应进行 $p(\\text{C}_3\\text{H}_8)$ 减小、$p(\\text{C}_3\\text{H}_6)$ 增大，v 减小到 0 后变负（反应Ⅲ为主），故 c(C₃H₆) 先增大后减小',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '第（1）问：用键能求碳碳 π 键键能',
        scorePoint: '键能与反应热关系',
        derivation:
          '反应Ⅰ $\\text{C}_3\\text{H}_8(\\text{g}) = \\text{C}_3\\text{H}_6(\\text{g}) + \\text{H}_2(\\text{g})$ 中，丙烷变成丙烯时 C—C 骨架未变，只断裂 2 mol C—H 键，形成 1 mol 碳碳 π 键和 1 mol H—H 键（原有 C—C σ 键保留）。\n$\\Delta H_1 = \\sum E(\\text{断}) - \\sum E(\\text{成})$：\n$$+125 = 2\\times 416 - E(\\text{C=C}\\ \\pi) - 436$$\n解得 $E(\\text{C=C}\\ \\pi) = 832 - 436 - 125 = 271\\,\\text{kJ}\\cdot\\text{mol}^{-1}$，即生成 1 mol 碳碳 π 键放出 **271** kJ 能量。',
      },
      {
        id: 's2',
        title: '第（2）问：恒压充 N₂ 与 $K_p$ 三段式',
        scorePoint: '平衡移动判断 + 分压平衡常数计算',
        isDecisiveMove: true,
        motivation:
          '第一空的关键限定词是“总压恒定”：恒压下充入 N₂，为保持总压不变容器必须膨胀，各组分分压都变小，平衡才向气体分子数增大的方向移动；第二空要用图 a 给出的点 (0.4, 50) 自行设定起始物质的量列三段式，最容易漏的是把 N₂ 也算进平衡总物质的量。',
        derivation:
          '恒压（100 kPa）下通入 N₂：容器体积增大，各组分的浓度与分压减小，反应Ⅰ正向气体分子数增多，平衡向正反应方向移动，作用为 **减小气体浓度，使平衡右移，提高 C₃H₈(g) 转化率**。\n由图 a，T₁ 时 $x(\\text{C}_3\\text{H}_8)=0.4$ 对应平衡转化率 50%。设起始混合气体共 1 mol（C₃H₈ 0.4 mol、N₂ 0.6 mol），列三段式（单位：mol）：\n起始：C₃H₈ 0.4、C₃H₆ 0、H₂ 0、N₂ 0.6\n转化：C₃H₈ 0.2、C₃H₆ 0.2、H₂ 0.2、N₂ 0\n平衡：C₃H₈ 0.2、C₃H₆ 0.2、H₂ 0.2、N₂ 0.6\n\n平衡总物质的量 $= 0.2+0.2+0.2+0.6 = 1.2\\,\\text{mol}$，总压 100 kPa：\n$$p(\\text{C}_3\\text{H}_8) = p(\\text{C}_3\\text{H}_6) = p(\\text{H}_2) = 100\\times\\frac{0.2}{1.2} = \\frac{50}{3} \\approx 16.7\\,\\text{kPa}$$\n$$K_p = \\frac{p(\\text{C}_3\\text{H}_6)\\cdot p(\\text{H}_2)}{p(\\text{C}_3\\text{H}_8)} = \\frac{16.67\\times 16.67}{16.67} = 16.67 \\approx 16.7\\,\\text{kPa}$$',
      },
      {
        id: 's3',
        title: '第（3）问：由图 b 求平均速率并解释耗氧比',
        scorePoint: '图像读速率、竞争反应耗氧分析',
        isDecisiveMove: true,
        motivation:
          '速率空直接读图计算：0～1.2 s 内 C₃H₆ 的分压从 0 到 2.4 kPa。解释空不能凭感觉，要回到图 b 找“除按 2:1 耗氧外还有别的耗氧途径”的证据链：有 CO₂ 生成说明发生了燃烧，H₂、C₃H₆ 先升后降说明它们生成后又作为反应物被消耗，这些都会额外消耗 O₂。',
        derivation:
          '（1）$0\\sim 1.2\\,\\text{s}$ 内 C₃H₆ 分压由 0 增至 2.4 kPa：\n$$\\bar{v}(\\text{C}_3\\text{H}_6) = \\frac{\\Delta p(\\text{C}_3\\text{H}_6)}{\\Delta t} = \\frac{2.4\\,\\text{kPa}}{1.2\\,\\text{s}} = 2\\,\\text{kPa}\\cdot\\text{s}^{-1}$$\n（2）若只发生反应Ⅱ（2C₃H₈ + O₂ → 2C₃H₆ + 2H₂O），C₃H₈ 与 O₂ 的消耗速率比应为 2:1。但图 b 中：\n- 出现了 CO₂，说明 C₃H₆ 被深度氧化：$2\\text{C}_3\\text{H}_6 + 9\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O}$；\n- H₂ 分压先升高后降低，说明生成的 H₂ 又发生 $2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$。\n因此 **H₂ 和 C₃H₆ 都消耗 O₂**，使 O₂ 的消耗量大于按 2:1 所对应的量，消耗速率比小于 2:1。',
      },
      {
        id: 's4',
        title: '第（4）问：由净速率方程判断丙烯浓度趋势',
        scorePoint: '速率方程分析与竞争反应',
        derivation:
          '净生成速率 $v(\\text{C}_3\\text{H}_6) = k\\,p(\\text{C}_3\\text{H}_8) - k\'\\,p(\\text{C}_3\\text{H}_6)$。\n- 反应开始时：$p(\\text{C}_3\\text{H}_8)$ 最大、$p(\\text{C}_3\\text{H}_6)=0$，$v>0$ 且最大，以反应Ⅱ为主，$c(\\text{C}_3\\text{H}_6)$ 逐渐增大；\n- 随着反应进行：$p(\\text{C}_3\\text{H}_8)$ 减小使正项 $k\\,p(\\text{C}_3\\text{H}_8)$ 减小，$p(\\text{C}_3\\text{H}_6)$ 增大使负项 $k\'\\,p(\\text{C}_3\\text{H}_6)$ 增大，$v$ 逐渐减小；\n- 当 $k\'\\,p(\\text{C}_3\\text{H}_6) > k\\,p(\\text{C}_3\\text{H}_8)$ 后 $v<0$，体系以反应Ⅲ为主，$c(\\text{C}_3\\text{H}_6)$ 逐渐减小。\n因此丙烯浓度随时间的变化趋势为 **先增大后减小**；理由是“反应开始时，体系中主要发生反应Ⅱ，$c(\\text{C}_3\\text{H}_6)$ 逐渐增大；随着反应进行，$p(\\text{C}_3\\text{H}_8)$ 减小、$p(\\text{C}_3\\text{H}_6)$ 增大，$v(\\text{C}_3\\text{H}_6)$ 减小；体系中主要发生反应Ⅲ，$c(\\text{C}_3\\text{H}_6)$ 逐渐减小”。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '第（1）问先把丙烷和丙烯的结构摆出来：丙烷变丙烯，C—C 骨架没变，断的是什么键、新生成的是什么键？2 mol C—H 断键吸收的能量减去成键放出的能量等于 $\\Delta H_1$，列式求解。',
      },
      {
        level: 2,
        stage: '核心模型',
        prompt: '第（2）问先抓“总压恒定”：恒压下充 N₂，体积怎么变？各组分分压怎么变？平衡往哪边移？求 $K_p$ 时从图 a 的 (0.4, 50) 设起始 1 mol 混合气，别忘了 N₂ 也要算进平衡总物质的量。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '第（3）问速率直接用 0～1.2 s 内 C₃H₆ 分压的变化量除以时间；解释“消耗比小于 2:1”时回到图 b 找证据：图中出现了哪种新物质？H₂ 的曲线为什么先升后降？这说明 H₂ 和 C₃H₆ 还能与 O₂ 发生什么反应？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '第（4）问看净速率方程的两项：起始时 p(C₃H₆)=0，v 的符号与大小如何？随着 p(C₃H₈) 减小、p(C₃H₆) 增大，两项分别怎样变化？什么时候 v 变负？由此判断 c(C₃H₆) 的趋势并写全“先…后…”的理由链。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：恒容充 N₂ 与恒压充 N₂ 的对比',
      statement:
        '对于反应Ⅰ $\\text{C}_3\\text{H}_8(\\text{g}) = \\text{C}_3\\text{H}_6(\\text{g}) + \\text{H}_2(\\text{g})$，若把题干中的“总压恒定为 100 kPa”改为“恒容密闭容器”，达到平衡后再通入 N₂，平衡如何移动？C₃H₈ 转化率如何变化？',
      oralRequirement:
        '只需口述：（1）恒容充 N₂ 时各反应组分的浓度/分压是否改变；（2）浓度商 Q 与 K 的关系；（3）与恒压充 N₂ 的结论对比。',
      referenceApproach:
        '恒容容器中充入不参与反应的 N₂，各反应组分的物质的量不变、容器体积不变，因此浓度与分压均不变，$Q = K$，平衡不移动，C₃H₈ 转化率不变。对比：恒压充 N₂ 时体积膨胀、组分分压减小，平衡正向移动、转化率提高。可见“恒压”还是“恒容”是充惰气类平衡题的题眼。',
    },
  },
  coachScript: {
    openingMessage:
      '这题有两条主线：一条是热力学（键能算 $\\Delta H$、恒压求 $K_p$），一条是动力学与竞争反应（图 b 的速率与耗氧比、净速率方程判断趋势）。我们按题号，先算第（1）问的键能。',
    checkpoints: [
      {
        id: 'c1',
        title: '第（1）问：键能计算碳碳 π 键键能',
        prompt: '丙烷变丙烯，哪些键断了？哪些键生成了？C=C 中的 σ 键变了吗？列式求出 E(π)。',
        expectedKeywords: ['2', 'C-H', 'H-H', 'π', '271'],
        successFeedback: '对！断 2 mol C—H、成 1 mol π 键与 1 mol H—H，2×416 − E(π) − 436 = +125，E(π)=271 kJ/mol。',
        diagnostics: {
          missed_condition: '丙烷 C₃H₈ → 丙烯 C₃H₆ + H₂：少了 2 个 H，断 2 mol C—H；多出的 H₂ 含 1 mol H—H；C—C 只新增 π 键。',
          wrong_model: 'π 键不是整个 C=C 双键的键能，计算时 C—C σ 键前后都在，不参与断/成键。',
          tool_conversion_stuck: '列式 $\\Delta H = E(\\text{断}) - E(\\text{成}) = 2E(\\text{C—H}) - [E(\\text{C=C}\\ \\pi) + E(\\text{H—H})]$，代入 125 = 832 − E − 436。',
          calculation_slip: '832 − 436 = 396；396 − 125 = 271，单位 kJ·mol⁻¹，别漏正负号。',
        },
      },
      {
        id: 'c2',
        title: '第（2）问：恒压充 N₂ 与 Kp 计算',
        prompt: '总压恒定时充入 N₂，容器体积和各组分分压怎么变？平衡如何移动？图 a 上 (0.4, 50) 说明起始 C₃H₈ 和 N₂ 各多少？平衡总物质的量是多少？Kp 等于多少？',
        expectedKeywords: ['减小', '右移', '转化率', '0.2', '1.2', '16.7'],
        successFeedback: '很好！恒压充 N₂ 体积增大、分压减小，平衡右移提高转化率；设 1 mol 起始气，平衡时三种气体各 0.2 mol、N₂ 0.6 mol、总 1.2 mol，分压均 16.7 kPa，Kp=16.7 kPa。',
        diagnostics: {
          missed_condition: '题干“总压恒定”四个字决定一切：恒压充惰气体积必然变大，分压变小；若是恒容容器则平衡不移动。',
          wrong_model: '不要把 N₂ 当成“不参与反应所以与总压无关”，总压恒定、总物质的量增加时 N₂ 也要分走一部分体积对应的压力。',
          tool_conversion_stuck: '按“起始—转化—平衡”三段式列物质的量：0.4→0.2 转化 0.2；C₃H₆、H₂ 各 0.2；N₂ 0.6 不变；总 1.2。分压=100×0.2/1.2。',
          calculation_slip: '对反应Ⅰ，$K_p = p(\\text{C}_3\\text{H}_6)p(\\text{H}_2)/p(\\text{C}_3\\text{H}_8)$，数值上等于 16.7 kPa，注意单位是 kPa 而不是 kPa²。',
        },
      },
      {
        id: 'c3',
        title: '第（3）（4）问：图 b 速率、耗氧比与净速率方程',
        prompt: '0～1.2 s 内 C₃H₆ 分压变化了多少？平均速率多少？图 b 中出现 CO₂ 且 H₂ 先升后降说明什么？为什么 C₃H₈ 和 O₂ 的消耗比小于 2:1？由 v = kp(C₃H₈) − k′p(C₃H₆) 看，c(C₃H₆) 随时间怎样变化？理由是什么？',
        expectedKeywords: ['2.4', '1.2', '2', 'CO2', 'H2', 'C3H6', '消耗O2', '先增大后减小', '减小', '反应Ⅲ'],
        successFeedback: '完整！速率 2.4/1.2=2 kPa/s；H₂ 和 C₃H₆ 都会被 O₂ 氧化（生成 H₂O、CO₂），额外耗氧使消耗比小于 2:1；起始 v>0，随 p(C₃H₈)↓、p(C₃H₆)↑，v 减小到负，c(C₃H₆) 先增大后减小。',
        diagnostics: {
          missed_condition: '速率空只读图：C₃H₆ 在 1.2 s 时为 2.4 kPa，起点为 0，Δp=2.4 kPa，Δt=1.2 s。',
          wrong_model: '“耗氧比小于 2:1”不是平衡移动问题：图中有 CO₂ 说明 C₃H₆ 被氧化、H₂ 曲线先升后降说明 H₂ 也被氧化，二者都额外消耗 O₂。',
          tool_conversion_stuck: '第（4）问把 v 拆成两项看：正项 kp(C₃H₈) 随时间减小，负项 k′p(C₃H₆) 从 0 开始增大；v 从最大正值降到 0 再变负，c(C₃H₆) 先增后减，对应体系由反应Ⅱ为主转为反应Ⅲ为主。',
          calculation_slip: '速率：2.4 ÷ 1.2 = 2（kPa·s⁻¹）；第（4）问理由要按“开始以Ⅱ为主 → p(C₃H₈)↓、p(C₃H₆)↑ → v 减小 → 后以Ⅲ为主”四步写全。',
        },
      },
    ],
    closingSummary: [
      '键能算反应热抓住“断什么键、成什么键”：丙烷脱氢只断 2 个 C—H、成 1 个 π 键和 1 个 H—H，C—C σ 键不变。',
      '恒压充惰气体积增大、分压减小，平衡向气体分子数增大的方向移动；求 Kp 时用三段式并把 N₂ 计入平衡总物质的量。',
      '分压图像题先读关键点的坐标算速率，再找“新物质生成、中间产物先升后降”的证据判断竞争反应；净速率方程看两项消长，判断浓度先增后减。',
    ],
    variantQuestion:
      '若把图 b 体系中的 N₂ 换成等体积的 Ar，起始分压比仍为 $p(\\text{C}_3\\text{H}_8):p(\\text{O}_2):p(\\text{Ar})=10:5:85$，且温度、容器体积不变，各组分分压随时间变化的曲线形状会不会改变？请口述理由。',
  },
}
