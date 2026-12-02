import type { ModelQuizData } from './types'

export const modelIonMatrix: ModelQuizData = {
  modelId: 'model-ion-matrix',
  scoringSteps: [
    {
      id: 'step-1',
      title: '第一步：离子检验规范答题四部曲',
      type: 'keywords',
      questionText: '写出高考试卷中检验未知溶液中是否含有硫酸根离子 (SO₄²⁻) 的标准操作、现象与结论。',
      correctAnswer: ['取少量待测液于试管中', '加过量稀盐酸酸化', '滴加氯化钡溶液产生白色沉淀'],
      explanation:
        '标准四部曲：“取少量待测液于试管中” ➔ “加入过量稀盐酸排除 Ag⁺/CO₃²⁻/SO₃²⁻ 干扰” ➔ “滴加 BaCl₂ 溶液” ➔ “产生白色沉淀，证明含 SO₄²⁻”。',
    },
    {
      id: 'step-2',
      title: '第二步：Fe³⁺ 共存条件下检验 Fe²⁺',
      type: 'keywords',
      questionText: '当待测液中同时存在 Fe³⁺ 时，应选何种特效试剂检验 Fe²⁺？现象是什么？',
      correctAnswer: ['铁氰化钾', 'K₃[Fe(CN)₆]', '蓝色沉淀'],
      explanation:
        'Fe³⁺ 会掩盖 KSCN + 氯水法；此时必须改用铁氰化钾 K₃[Fe(CN)₆] 溶液，生成特征蓝色沉淀 KFe[Fe(CN)₆]↓，直接证明含 Fe²⁺。',
    },
    {
      id: 'step-3',
      title: '第三步：强酸性条件下离子共存互斥判断',
      type: 'fill-in',
      questionText: '在含有大量 H⁺ 和 NO₃⁻ 的强酸性溶液中，Fe²⁺、I⁻、SO₃²⁻ 无法大量共存的原因是发生了什么反应？',
      correctAnswer: '氧化还原反应',
      explanation:
        '硝酸根在酸性条件下具备强氧化性，会与 Fe²⁺、I⁻、SO₃²⁻ 发生剧烈氧化还原反应。',
    },
    {
      id: 'step-4',
      title: '第四步：弱酸酸式酸根在酸碱介质中的互斥本质',
      type: 'keywords',
      questionText: '说明为什么 HCO₃⁻、HSO₃⁻、HS⁻ 在强碱性（含大量 OH⁻）溶液中也不能大量共存。',
      correctAnswer: ['中和', 'CO₃²⁻', 'SO₃²⁻'],
      explanation:
        '多元弱酸的酸式酸根既能与 H⁺ 反应放出气体，又能与 OH⁻ 发生酸碱中和反应（如 OH⁻ + HCO₃⁻ = CO₃²⁻ + H₂O）转化为正盐阴离子与水，故在酸碱介质中均排斥。',
    },
  ],
  variantQuizzes: [
    {
      id: 'quiz-1',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-ion-matrix',
      title: '考点变式一：溶液中离子共存与隐含条件突破',
      contextDescription: '25℃ 时，在指定微粒大量存在的特定水溶液体系中。',
      questionText: '下列各组离子在指定溶液中一定能够大量共存的是？',
      options: [
        { label: 'A', text: '在使甲基橙变红的溶液中：Fe²⁺、Na⁺、NO₃⁻、SO₄²⁻', isCorrect: false },
        { label: 'B', text: '在由水电离出的 c(OH⁻)=1×10⁻¹³ mol/L 的溶液中：Al³⁺、NH₄⁺、Cl⁻、SO₄²⁻', isCorrect: false },
        { label: 'C', text: '在澄清透明溶液中：Cu²⁺、Fe³⁺、Ba²⁺、NO₃⁻、Cl⁻', isCorrect: true },
        { label: 'D', text: '在含有大量 Fe³⁺ 的溶液中：K⁺、NH₄⁺、I⁻、SCN⁻', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '运用离子共存四大维度排查：颜色限制、酸碱介质限制、氧化还原互斥、络合与双水解互斥。',
      detailedExplanation:
        'A 项：使甲基橙变红为酸性环境，H⁺ 与 NO₃⁻ 构成强氧化性体系，会氧化 Fe²⁺；B 项：由水电离出的 c(OH⁻)=1×10⁻¹³ mol/L 表明水的电离受抑制，溶液可能显强酸性(pH=1)或强碱性(pH=13)，若为强碱性则 Al³⁺ 与 NH₄⁺ 均不能大量共存；C 项：各离子间不反应，虽然 Cu²⁺、Fe³⁺ 有颜色但符合“澄清透明”要求，能大量共存；D 项：Fe³⁺ 能氧化 I⁻ 且与 SCN⁻ 络合变血红。',
    },
    {
      id: 'quiz-2',
      yearProvince: '新高考高频 · 无色与酸碱介质',
      modelId: 'model-ion-matrix',
      title: '考点变式二：无色透明与强碱性介质双重筛查',
      contextDescription: '某无色透明溶液中能大量存在 OH⁻（pH=13）。',
      questionText: '下列离子组在该无色强碱性溶液中能够大量共存的是？',
      options: [
        { label: 'A', text: 'Na⁺、K⁺、[Al(OH)₄]⁻、NO₃⁻、CO₃²⁻', isCorrect: true },
        { label: 'B', text: 'K⁺、Na⁺、HCO₃⁻、Cl⁻、SO₄²⁻', isCorrect: false },
        { label: 'C', text: 'Na⁺、CrO₄²⁻、SO₄²⁻、Cl⁻', isCorrect: false },
        { label: 'D', text: 'NH₄⁺、Ba²⁺、NO₃⁻、Cl⁻', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '先筛“无色”（排除 CrO₄²⁻ 等有色离子），再筛强碱性介质 OH⁻（排除 NH₄⁺ 与酸式根 HCO₃⁻）。',
      detailedExplanation:
        'A 项：各离子均无色，且 [Al(OH)₄]⁻ 与 CO₃²⁻ 在强碱性溶液中稳定共存；B 项：OH⁻ 与 HCO₃⁻ 发生中和反应生成 CO₃²⁻ 与 H₂O；C 项：CrO₄²⁻ 显黄色，不符合“无色溶液”；D 项：NH₄⁺ 与 OH⁻ 结合生成弱电解质 NH₃·H₂O。',
    },
    {
      id: 'quiz-3',
      yearProvince: '新高考压轴 · Fe²⁺/Fe³⁺ 混存检验',
      modelId: 'model-ion-matrix',
      title: '考点变式三：混合体系中 Fe²⁺ 与 Fe³⁺ 的精准鉴别',
      contextDescription: '某工业浸出液中已证实含有较多 Fe³⁺，需进一步确认是否同时残留 Fe²⁺。',
      questionText: '下列实验操作与现象能够准确证明原浸出液中含有 Fe²⁺ 的是？',
      options: [
        { label: 'A', text: '直接滴加 KSCN 溶液，观察溶液是否变红', isCorrect: false },
        { label: 'B', text: '先加 KSCN 溶液，再加新制氯水，观察溶液显血红色', isCorrect: false },
        { label: 'C', text: '取少量浸出液，滴加 K₃[Fe(CN)₆] 溶液，产生特征蓝色沉淀', isCorrect: true },
        { label: 'D', text: '滴加过量 NaOH 溶液，观察红褐色沉淀生成', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '抓“Fe³⁺ 共存掩蔽”关键条件：KSCN 已被原液 Fe³⁺ 显血红掩盖，必须用 K₃[Fe(CN)₆] 特效检验 Fe²⁺。',
      detailedExplanation:
        'A、B 项：原液已含大量 Fe³⁺，加入 KSCN 直接显血红色，无法判断 Fe²⁺ 是否存在；C 项：K₃[Fe(CN)₆] 与 Fe²⁺ 专一生成特征蓝色沉淀 KFe[Fe(CN)₆]↓，不受 Fe³⁺ 干扰；D 项：红褐色 Fe(OH)₃ 沉淀会彻底掩盖白色 Fe(OH)₂ 沉淀。',
    },
    {
      id: 'quiz-4',
      yearProvince: '新高考实验 · 阴离子排除干扰',
      modelId: 'model-ion-matrix',
      title: '考点变式四：PO₄³⁻ 与 SO₃²⁻/CO₃²⁻ 的鉴别序列',
      contextDescription: '某无色待测液可能含 CO₃²⁻、SO₃²⁻、PO₄³⁻、SO₄²⁻ 中的一种。',
      questionText: '下列检验方案、现象与结论均符合高中化学实验规范的是？',
      options: [
        { label: 'A', text: '直接滴加 BaCl₂ 产生白色沉淀，证明一定含 SO₄²⁻', isCorrect: false },
        { label: 'B', text: '直接滴加稀盐酸产生无色气体使石灰水浑浊，证明含 CO₃²⁻', isCorrect: false },
        { label: 'C', text: '先在中性下加 AgNO₃ 生成黄色沉淀，再加稀硝酸沉淀溶解，证明含 PO₄³⁻', isCorrect: true },
        { label: 'D', text: '先加足量稀硝酸酸化，再加 AgNO₃ 溶液检验 PO₄³⁻ 黄色沉淀', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '严格核对“干扰排除顺序”：强酸性下 PO₄³⁻ 与 H⁺ 结合生成 H₃PO₄ 等，会阻碍 Ag₃PO₄ 析出，必须在中性生成沉淀后再加稀硝酸验证其溶解。',
      detailedExplanation:
        'A 项：未先加稀盐酸酸化，无法排除 CO₃²⁻/SO₃²⁻/Ag⁺ 干扰；B 项：HCO₃⁻ 及 SO₃²⁻ 也会产生使石灰水变浑浊的气体；C 项：中性产生黄色 Ag₃PO₄↓ 后加稀硝酸溶解，可与不溶于酸的 AgI 严格区分；D 项：先加过量稀硝酸酸化会导致 PO₄³⁻ 转化为 H₃PO₄，无法析出 Ag₃PO₄ 沉淀。',
    },
  ],
}
