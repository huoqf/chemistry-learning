/**
 * src/data/quiz/model-electrochemical-twin.ts
 * 母题二：原电池 vs 电解池双对比 - 踩分卡与情境变式题库
 */

import type { ModelQuizData } from './types'

export const modelElectrochemicalTwin: ModelQuizData = {
  modelId: 'model-electrochemical-twin',
  scoringSteps: [
    {
      id: 'step-1',
      title: '第一步：辨自发/找电源，判定池型与工作状态',
      type: 'keywords',
      questionText: '无电源且能自发反应的为何种池？有外接直流电源的为何种池？',
      correctAnswer: '原电池；电解池',
      explanation:
        '无电源且自发反应为原电池（化学能转电能）；有外接电源为电解池（电能转化学能）；二次电池放电为原电池，充电为电解池。',
    },
    {
      id: 'step-2',
      title: '第二步：看电子/定电势，确定电极名称与反应类型',
      type: 'keywords',
      questionText: '原电池与电解池中发生氧化反应的电极分别称为什么？',
      correctAnswer: '负极；阳极',
      explanation:
        '牢记口诀：负失氧、正得还（原电池）；阳失氧、阴得还（电解池）。失电子（化合价升高）的电极必发生氧化反应。',
    },
    {
      id: 'step-3',
      title: '第三步：依据电解质介质，准确配平电极反应式',
      type: 'fill-in',
      questionText: '书写电极反应式时，除了电子得失守恒与原子守恒，还必须注意什么？',
      correctAnswer: '电荷守恒与介质守恒（酸性补 H⁺，碱性补 OH⁻）',
      explanation:
        '酸性介质补充 H⁺ 配平电荷，碱性介质补充 OH⁻ 配平电荷，水溶液中不能出现自由 O²⁻。',
    },
    {
      id: 'step-4',
      title: '第四步：离子定向迁移（阳往正阴、阴往负阳）与电子转移守恒链',
      type: 'fill-in',
      questionText: '串联电解池或电解 CuSO₄ 时，转移电子 n(e⁻) 与析出 Cu、O₂、Cl₂ 的物质的量守恒比例链是什么？',
      formulaLatex: 'n(e^-) : n(\\text{Cu}) : n(\\text{O}_2) : n(\\text{Cl}_2) = 4 : 2 : 1 : 2',
      revealFormulaAfterSubmit: true,
      correctAnswer: [
        'n(e⁻) = 2n(Cu) = 4n(O₂) = 2n(Cl₂)',
        '4:2:1:2',
      ],
      explanation:
        '电子只在导线中传递，串联电路中各电极转移电子物质的量 n(e⁻) 守恒相等，即 n(e⁻) = 2n(Cu) = 4n(O₂) = 2n(Cl₂)。【信息题素材】若题干给出电流 I、时间 t 及法拉第常数 F，则通过 n(e⁻) = I·t / F 换算电子物质的量。',
    },
  ],
  variantQuizzes: [
    {
      id: 'quiz-twin-1',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-electrochemical-twin',
      title: '全钒液流电池充放电原理与膜迁移分析【信息题素材】',
      contextDescription:
        '全钒液流电池是一种新型蓄电池，其放电总反应为：V²⁺ + VO₂⁺ + 2H⁺ = V³⁺ + VO²⁺ + H₂O（充电为其逆反应）。电池中间由质子交换膜分隔开。',
      questionText: '下列关于该电池放电与充电过程的说法中，正确的是（ ）',
      options: [
        { label: 'A', text: '放电时，负极反应式为：VO²⁺ + H₂O - e⁻ = VO₂⁺ + 2H⁺', isCorrect: false },
        { label: 'B', text: '放电过程中，溶液中的 H⁺ 经质子交换膜由正极区向负极区迁移', isCorrect: false },
        { label: 'C', text: '充电时，每转移 1 mol e⁻，阴极区溶液的质量减少 1 g', isCorrect: false },
        { label: 'D', text: '充电时，阳极接直流电源的正极，发生氧化反应：VO²⁺ + H₂O - e⁻ = VO₂⁺ + 2H⁺', isCorrect: true },
      ],
      modelAlignmentAnalysis: '本题考查二次电池放电（原电池）与充电（电解池）工作原理转换及质子交换膜透膜方向判定。',
      detailedExplanation:
        '1. 放电时（原电池）：V²⁺ 化合价由 +2 升至 +3，失电子作负极，反应式为 V²⁺ - e⁻ = V³⁺（A 错）；\n' +
        '2. 放电时（原电池），阳离子 H⁺ 向正极区迁移（B 错，原电池中“阳往正”）；\n' +
        '3. 充电时（电解池），阴极反应为 V³⁺ + e⁻ = V²⁺，无沉淀或气体析出，每转移 1 mol e⁻ 有 1 mol H⁺ 由阳极区经质子膜迁入阴极区，阴极区溶液质量增加 1 g（而非减少 1 g，C 错）；\n' +
        '4. 充电时阳极接电源正极发生氧化反应：VO²⁺ + H₂O - e⁻ = VO₂⁺ + 2H⁺，D 项完全正确。',
    },
    {
      id: 'quiz-twin-2',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-electrochemical-twin',
      title: '四室双极膜 (BPM) 电解法制备高纯度烧碱与硫酸【信息题素材】',
      contextDescription:
        '双极膜 (BPM) 在直流电场作用下将中间层水分子解离为 H⁺ 和 OH⁻。现采用“阳极室 | BPM | 酸室 | 阴膜(AEM) | 原料室(Na₂SO₄) | 阳膜(CEM) | 阴极室”四室装置处理 Na₂SO₄ 废水制备 H₂SO₄ 和 NaOH（惰性电极）。',
      questionText: '关于该四室电解池，下列推断正确的是（ ）',
      options: [
        { label: 'A', text: '阳极反应为：2H₂O - 4e⁻ = O₂↑ + 4H⁺，生成的 H⁺ 穿过 BPM 进入酸室', isCorrect: false },
        { label: 'B', text: '双极膜解离出的 OH⁻ 在电场驱动下移向阴极室', isCorrect: false },
        { label: 'C', text: '阴极室出口可获得高浓度的 NaOH 溶液', isCorrect: true },
        { label: 'D', text: '若电路中通过 2 mol 电子，则在阳极产生 22.4 L H₂ 气体（标准状况）', isCorrect: false },
      ],
      modelAlignmentAnalysis: '本题考查多室膜电解池与双极膜 BPM 催化水解离生成 H⁺ 和 OH⁻ 定向迁移制备强酸强碱应用。',
      detailedExplanation:
        '1. 阳极室由 BPM 左侧提供 OH⁻（或水）发生氧化反应生成 O₂↑，BPM 中间解离的 H⁺ 进入酸室，阴离子 SO₄²⁻ 穿 AEM 进入酸室形成 H₂SO₄（A 错，阳离子不能反向穿过 BPM 且阳极本身在碱性侧耗 OH⁻）；\n' +
        '2. 双极膜解离出的 OH⁻ 为阴离子，在电场驱动下移向阳极室（B 错）；\n' +
        '3. 阴极发生还原反应 2H₂O + 2e⁻ = H₂↑ + 2OH⁻，原料室 Na⁺ 穿过 CEM 阳膜进入阴极室与 OH⁻ 结合得高纯 NaOH（C 正确）；\n' +
        '4. 阳极产生的是 O₂ 而非 H₂，转移 2 mol 电子产生 0.5 mol O₂（标况 11.2 L，D 错）。',
    },
    {
      id: 'quiz-twin-3',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-electrochemical-twin',
      title: '锂离子电池 (LiCoO₂ / 石墨 C) 充放电嵌入与脱嵌',
      contextDescription:
        '锂离子电池充放电总反应为：充电时 $\\text{LiCoO}_2 + \\text{C}_6 \\xrightarrow{\\text{充电}} \\text{Li}_{1-x}\\text{CoO}_2 + \\text{Li}_x\\text{C}_6$，放电为其逆反应。',
      questionText: '下列关于该锂电池充放电过程的说法正确的是（ ）',
      options: [
        { label: 'A', text: '放电时，负极材料为 LiCoO₂，Li⁺ 从负极脱嵌', isCorrect: false },
        { label: 'B', text: '放电时，电池内部 Li⁺ 穿过有机电解质向正极 (LiCoO₂) 移动', isCorrect: true },
        { label: 'C', text: '充电时，LiCoO₂ 电极接电源负极发生还原反应', isCorrect: false },
        { label: 'D', text: '电解液可采用水溶液以提高导电率', isCorrect: false },
      ],
      modelAlignmentAnalysis: '考查锂电池二次充放电：放电负极为石墨 $\\text{Li}_x\\text{C}_6$ 脱嵌 Li⁺，正极 $\\text{Li}_{1-x}\\text{CoO}_2$ 嵌入 Li⁺。电池不可用水溶液。',
      detailedExplanation: '放电时负极为 $\\text{Li}_x\\text{C}_6$ 脱嵌 Li⁺ 失去电子，阳离子 Li⁺ 穿过非水电解质移向正极（“阳往正”），B 项正确。充电时 LiCoO₂ 电极作阳极接电源正极发生氧化脱嵌，C 错；锂电池活性物质遇水剧烈反应，严禁使用水溶液电解质，D 错。',
    },
    {
      id: 'quiz-twin-4',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-electrochemical-twin',
      title: '海水电解协同制氢与阳极 Cl⁻ 优先放电',
      contextDescription: '利用太阳能电池电解饱和食盐水制取 H₂（Cl⁻ 放电阶段），阳极产生 Cl₂ 气体，阴极产生 H₂ 气体。',
      questionText: '下列关于该电解反应的说法正确的是（ ）',
      options: [
        { label: 'A', text: '阴极反应式为：2Cl⁻ - 2e⁻ = Cl₂↑', isCorrect: false },
        { label: 'B', text: '阳极附近溶液 pH 显强碱性', isCorrect: false },
        { label: 'C', text: '阴极发生还原反应，2H₂O + 2e⁻ = H₂↑ + 2OH⁻，阴极区 pH 增大', isCorrect: true },
        { label: 'D', text: '电解过程中阴阳极产生的气体体积比始终为 2:1', isCorrect: false },
      ],
      modelAlignmentAnalysis: '考查电解池阴阳极反应优先顺序：阴极 H₂O 得电子还原生成 H₂ 和 OH⁻；阳极 Cl⁻ 优先失电子氧化生成 Cl₂。',
      detailedExplanation: '阴极水得电子还原生成 H₂ 和 OH⁻，使阴极区碱性增强（pH 增大），C 项正确。在 Cl⁻ 放电阶段，阳极生成 Cl₂ 与阴极生成 H₂ 物质的量之比为 1:1（D 错）。',
    },
    {
      id: 'quiz-twin-5',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-electrochemical-twin',
      title: '铜锌原电池 vs 粗铜电解精炼阴阳极极性对比',
      contextDescription: '同屏对比铜锌原电池 (Cu-Zn-CuSO₄) 与粗铜电解精炼池 (粗铜-纯铜-CuSO₄)。',
      questionText: '下列关于两池中电极名称与发生反应的对比正确的是（ ）',
      options: [
        { label: 'A', text: '铜锌原电池中 Zn 为正极，电解精炼中纯铜为阳极', isCorrect: false },
        { label: 'B', text: '铜锌原电池负极与电解精炼阳极均发生氧化反应', isCorrect: true },
        { label: 'C', text: '两池中溶液中的 Cu²⁺ 均向负极/阳极方向移动', isCorrect: false },
        { label: 'D', text: '电解精炼过程中，溶液中 c(Cu²⁺) 始终保持绝对不变', isCorrect: false },
      ],
      modelAlignmentAnalysis: '考查双池对照：原电池负极 (Zn) 与电解池阳极 (粗铜) 均发生失电子氧化反应（“负失氧、阳失氧”）。粗铜中含 Zn、Fe 杂质会先溶解，导致 c(Cu²⁺) 微减。',
      detailedExplanation: '原电池负极（Zn - 2e⁻ = Zn²⁺）与电解池阳极（Cu - 2e⁻ = Cu²⁺）均为失电子氧化反应，B 项正确。两池溶液中阳离子 Cu²⁺ 均向正极/阴极移动，C 错；粗铜含更活泼杂质 Zn/Fe 先失电子，阴极仅 Cu²⁺ 放电，故 c(Cu²⁺) 略微减小，D 错。',
    },
    {
      id: 'quiz-twin-6',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-electrochemical-twin',
      title: '甲烷燃料电池不同介质配平与离子流向对比',
      contextDescription: '分别以碱性 KOH 溶液和熔融碳酸盐（$\\text{Li}_2\\text{CO}_3/\\text{Na}_2\\text{CO}_3$，【信息题素材】）作电解质构建 $\\text{CH}_4$-$\\text{O}_2$ 燃料电池。',
      questionText: '下列关于这两种甲烷燃料电池的说法正确的是（ ）',
      options: [
        { label: 'A', text: '碱性介质中，负极反应为：$\\text{CH}_4 + 8\\text{OH}^- - 8e^- = \\text{CO}_2 + 6\\text{H}_2\\text{O}$', isCorrect: false },
        { label: 'B', text: '碱性介质中，$\\text{OH}^-$ 向正极移动，正极附近 pH 减小', isCorrect: false },
        { label: 'C', text: '熔融碳酸盐中，负极反应为：$\\text{CH}_4 + 4\\text{CO}_3^{2-} - 8e^- = 5\\text{CO}_2 + 2\\text{H}_2\\text{O}$', isCorrect: true },
        { label: 'D', text: '消耗等物质的量的 $\\text{CH}_4$ 时，两种介质中转移电子数不同', isCorrect: false },
      ],
      modelAlignmentAnalysis: '考查燃料电池多介质配平：碱性介质 CO₂ 会与过量 OH⁻ 生成 CO₃²⁻；熔融碳酸盐介质中 CO₃²⁻ 作载流阴离子移向负极。',
      detailedExplanation:
        '1. 碱性介质负极产物为 CO₃²⁻（而非 CO₂），正确式为 CH₄ + 10OH⁻ - 8e⁻ = CO₃²⁻ + 7H₂O（A 错）；\n' +
        '2. 碱性介质中阴离子 OH⁻ 向负极移动，正极生成 OH⁻ 使正极 pH 增大（B 错）；\n' +
        '3. 熔融碳酸盐中负极由 CH₄ 结合 4CO₃²⁻ 失 8e⁻ 生成 5CO₂ 和 2H₂O，电荷与原子严格守恒（C 正确）；\n' +
        '4. 无论何种介质，1 mol CH₄ 彻底氧化为 +4 价碳均转移 8 mol e⁻（D 错）。',
    },
    {
      id: 'quiz-twin-7',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-electrochemical-twin',
      title: '金属电化学腐蚀与双池防护原理对比',
      contextDescription: '海洋工程中常采用“连接锌块”或“外接直流电源”保护钢铁闸门（Fe）。',
      questionText: '下列关于钢铁腐蚀与防护的说法中，正确的是（ ）',
      options: [
        { label: 'A', text: '钢铁在潮湿中性空气中主要发生析氢腐蚀，正极生成 H₂', isCorrect: false },
        { label: 'B', text: '连接锌块保护钢铁属于牺牲阳极法，锌块作原电池负极被氧化', isCorrect: true },
        { label: 'C', text: '外加电流阴极保护法中，钢铁闸门应连接直流电源的正极', isCorrect: false },
        { label: 'D', text: '相同条件下，连接铜块可使钢铁的腐蚀速率明显减慢', isCorrect: false },
      ],
      modelAlignmentAnalysis: '考查钢铁析氢/吸氧腐蚀条件判定，以及牺牲阳极法（原电池）与外加电流法（电解池）电极极性对比。',
      detailedExplanation:
        '1. 潮湿中性空气中钢铁主要发生吸氧腐蚀，正极反应为 O₂ + 2H₂O + 4e⁻ = 4OH⁻（A 错）；\n' +
        '2. Zn 比 Fe 活泼，构成原电池时 Zn 作负极失电子被腐蚀，Fe 作正极受保护（B 正确）；\n' +
        '3. 外加电流法中钢铁必须作阴极连接电源负极，接正极会作阳极加速腐蚀（C 错）；\n' +
        '4. Cu 比 Fe 惰性，Fe-Cu 原电池中 Fe 作负极反而加速腐蚀（D 错）。',
    },
  ],
}
