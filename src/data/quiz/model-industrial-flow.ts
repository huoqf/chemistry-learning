/**
 * src/data/quiz/model-industrial-flow.ts
 * 实验二：无机工艺流程与沉淀调 pH 工具 - 踩分卡与考点变式题库数据
 */

import type { ModelQuizData } from './types'

export const modelIndustrialFlow: ModelQuizData = {
  modelId: 'model-industrial-flow',
  scoringSteps: [
    {
      id: 'step-0',
      title: '踩分点一：软锰矿“还原酸浸”机理与离子方程式',
      type: 'fill-in',
      questionText: '工业上用软锰矿 (主要成分 MnO₂) 提纯 MnSO₄ 时，单纯加稀 H₂SO₄ 无法浸出 Mn²⁺，必须加入 FeSO₄ / 草酸 / H₂O₂。其作用是什么？请写出加入 FeSO₄ 时的离子方程式：',
      formulaLatex: 'MnO_2 + 2Fe^{2+} + 4H^+ = Mn^{2+} + 2Fe^{3+} + 2H_2O',
      correctAnswer: '作还原剂，将 +4 价不溶性 MnO₂ 还原为可溶性 Mn²⁺；MnO₂ + 2Fe²⁺ + 4H⁺ = Mn²⁺ + 2Fe³⁺ + 2H₂O',
      explanation: 'MnO₂ 具有强氧化性且不溶于稀硫酸，加入 Fe²⁺/草酸/H₂O₂ 将 Mn 还原为可溶的 Mn²⁺ 溶出；同时引入的 Fe²⁺/Fe³⁺ 杂质可在工序二中氧化并调 pH 沉淀除去。',
    },
    {
      id: 'step-1',
      title: '踩分点二：双氧水 (H₂O₂) 氧化剂的作用与离子方程式',
      type: 'fill-in',
      questionText: '在酸浸液中加入 H₂O₂ 溶液的目的是什么？请写出发生反应的离子方程式：',
      formulaLatex: '2Fe^{2+} + H_2O_2 + 2H^+ = 2Fe^{3+} + 2H_2O',
      correctAnswer: '将 Fe²⁺ 氧化为 Fe³⁺；2Fe²⁺ + H₂O₂ + 2H⁺ = 2Fe³⁺ + 2H₂O',
      explanation: 'Fe³⁺ 的 Ksp (4×10⁻³⁸) 远小于 Fe²⁺ (8×10⁻¹⁶)，转化为 Fe³⁺ 后可在较低 pH (约 3.2) 下完全沉淀，避免与 Mn²⁺ (开始沉淀 pH ≈ 8.1，见变式题变式一计算) 发生共沉淀。',
    },
    {
      id: 'step-2',
      title: '踩分点三：调节 pH 试剂的选择与理由 (不增杂原则)',
      type: 'fill-in',
      questionText: '在软锰矿提纯 MnSO₄ 工艺中，调节溶液 pH 以沉淀 Fe³⁺ 和 Al³⁺ 时，可选用的试剂为 ____ (填化学式)。理由是：____。',
      correctAnswer: 'MnO (或 MnCO₃ / Mn(OH)₂)；能消耗 H⁺ 提高溶液 pH，使 Fe³⁺ 和 Al³⁺ 完全沉淀，且不引入新杂质。',
      explanation: '标准答题规范（三要素）：1. 消耗 H⁺ 提高溶液 pH；2. 使 Fe³⁺、Al³⁺ 形成氢氧化物沉淀完全除去；3. 引入的阳离子恰好为 Mn²⁺，不引入新杂质。',
    },
    {
      id: 'step-3',
      title: '踩分点四：深度除杂 (加 NaF 沉淀 Ca²⁺/Mg²⁺ 或加 MnS 沉淀转化)',
      type: 'fill-in',
      questionText: '除去 Fe³⁺ 和 Al³⁺ 后的滤液中仍含有 Ca²⁺、Mg²⁺ 或 Cu²⁺ 杂质，加入 NaF 或 MnS 的目的及反应原理是：____。',
      formulaLatex: 'Cu^{2+} + MnS(s) = CuS(s) + Mn^{2+}',
      correctAnswer: '加入 NaF 形成 MgF₂/CaF₂ 沉淀；加入 MnS 发生沉淀转化将 Cu²⁺ 转化为 Ksp 更小的 CuS 沉淀',
      explanation: '调 pH 只能除去易水解的高价离子，Ca²⁺/Mg²⁺ 沉淀 pH 极高，须用 F⁻ 形成难溶氟化物（注意 F⁻ 需控制用量——过量 F⁻ 会残留于溶液成为新杂质）；重金属 Cu²⁺/Zn²⁺ 须利用 Ksp(CuS) < Ksp(MnS) 进行沉淀转化。',
    },
    {
      id: 'step-4',
      title: '踩分点五：检验沉淀洗涤干净的高考标准四步法',
      type: 'keywords',
      questionText: '如何检验滤渣 [Fe(OH)₃/Al(OH)₃] 已经洗涤干净？（高考标准四步法答题模板）',
      correctAnswer: ['取少许最后一次洗涤滤液', '滴加 BaCl₂ 溶液', '若无白色沉淀生成', '说明沉淀已洗涤干净'],
      explanation: '高考标准四步法：1. 取样：取少许最后一次洗涤滤液于试管中；2. 试剂：滴加稀 HNO₃ 酸化的 BaCl₂ 溶液（或 AgNO₃ 溶液）；3. 现象：若无白色沉淀生成；4. 结论：则说明沉淀已洗涤干净。',
    },
    {
      id: 'step-5',
      title: '踩分点六：使用“无水乙醇”洗涤晶体的目的',
      type: 'keywords',
      questionText: '在结晶提纯 MnSO₄·H₂O 晶体时，采用“无水乙醇洗涤”晶体的目的是：____。',
      correctAnswer: ['减少晶体溶解损耗', '洗去晶体表面杂质', '无水乙醇易挥发快速干燥'],
      explanation: '标准答题语：1. 洗去晶体表面可溶性杂质；2. 降低晶体在洗涤剂中的溶解度，减少溶解损失；3. 无水乙醇易挥发，便于晶体快速干燥。',
    },
    {
      id: 'step-6',
      title: '踩分点七：“趁热过滤”的目的',
      type: 'keywords',
      questionText: '在蒸发浓缩结晶后，采用“趁热过滤”操作的原因是：____。',
      correctAnswer: ['防止目标产物析出', '防止杂质结晶', '提高纯度与产率'],
      explanation: '趁热过滤能防止目标溶质随着温度降低而结晶析出造成损失；或防止某些溶解度随温度降低显著减小的杂质随之析出影响产物纯度。',
    },
    {
      id: 'step-7',
      title: '踩分点八：铬铁矿碱熔氧化与重铬酸盐酸化禁选盐酸',
      type: 'fill-in',
      questionText: '铬铁矿 (FeCr₂O₄) 与 Na₂CO₃、O₂ 高温碱熔得到 Na₂CrO₄，水浸除杂后需加酸转化为 Cr₂O₇²⁻。为什么必须用稀硫酸而严禁使用盐酸？',
      formulaLatex: '2CrO_4^{2-} + 2H^+ \\rightleftharpoons Cr_2O_7^{2-} + H_2O',
      correctAnswer: '酸性条件下 Cr₂O₇²⁻ 具有强氧化性，会将 Cl⁻ 氧化生成有毒 Cl₂ 并使主产物损失为 Cr³⁺',
      explanation: '稀硫酸具有非还原性，只提供 H⁺ 使转化平衡正移；盐酸会引发副反应 Cr₂O₇²⁻ + 6Cl⁻ + 14H⁺ = 2Cr³⁺ + 3Cl₂↑ + 7H₂O。',
    },
    {
      id: 'step-8',
      title: '踩分点九：萃取-反萃取酸度平衡与易水解盐 HCl 气流脱水',
      type: 'keywords',
      questionText: '【信息题素材】用有机萃取剂 HR 分离 Cu²⁺/Ni²⁺（Cu²⁺ + 2HR ⇌ CuR₂ + 2H⁺）如何实现反萃取？由 NiCl₂·6H₂O 制无水 NiCl₂ 为什么要通入干燥 HCl 气流？',
      correctAnswer: ['加入强酸', '平衡逆移', '抑制水解', '带走水蒸气'],
      explanation: '反萃取时加入一定浓度的稀硫酸或盐酸（如 1~2 mol/L H₂SO₄），增大 c(H⁺) 使平衡逆移，Cu²⁺ 回到水相且有机相循环；干燥 HCl 气流可抑制 Ni²⁺ 水解并带走生成的水蒸气。',
    },
  ],
  variantQuizzes: [
    {
      id: 'var-industrial-1',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-industrial-flow',
      title: '软锰矿 (主要含 MnO₂，含 Fe₂O₃、Al₂O₃、SiO₂ 杂质) 提纯高纯 MnSO₄ 工艺',
      contextDescription:
        '常温下，25℃ 时各金属氢氧化物的溶度积与 lg c - pH 沉淀分布曲线如图所示。已知：当离子浓度 c ≤ 1.0×10⁻⁵ mol/L 时认为沉淀完全。',
      questionText:
        '若还原酸浸液中 c(Fe³⁺)=0.05 mol/L, c(Al³⁺)=0.04 mol/L, c(Mn²⁺)=0.10 mol/L。为了使 Fe³⁺ 和 Al³⁺ 完全沉淀，而 Mn²⁺ 不析出，溶液的 pH 控制区间应为：',
      diagramType: 'precipitation-curve',
      diagramConfig: {
        title: '25℃ 时金属离子 lg c - pH 沉淀分布曲线图',
      },
      options: [
        { label: 'A', text: 'pH < 3.2', isCorrect: false },
        { label: 'B', text: '3.2 ≤ pH < 4.7', isCorrect: false },
        { label: 'C', text: '4.7 ≤ pH < 8.1', isCorrect: true },
        { label: 'D', text: 'pH ≥ 8.1', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【盲盒剖析：沉淀完全 pH 判定】\n1. 计算 Fe³⁺ 完全沉淀 pH: Ksp[Fe(OH)₃]=4.0×10⁻³⁸, c(OH⁻)=∛(Ksp/10⁻⁵)=1.59×10⁻¹¹, pOH=10.8 ⇒ pH=3.2。\n2. 计算 Al³⁺ 完全沉淀 pH: Ksp[Al(OH)₃]=1.0×10⁻³³, c(OH⁻)=∛(Ksp/10⁻⁵)=2.15×10⁻¹⁰, pOH=9.67 ⇒ pH=4.7。\n3. 计算 Mn²⁺ 开始沉淀 pH: Ksp[Mn(OH)₂]=1.9×10⁻¹³, c(OH⁻)=√(Ksp/0.10)=1.38×10⁻⁶, pOH=5.86 ⇒ pH = 8.14 ≈ 8.1。\n因此安全沉淀 pH 区间为 4.7 ≤ pH < 8.1。',
      detailedExplanation:
        '选 C。杂质 Al³⁺ 完全沉淀所需 pH 为 4.7（若 pH<4.7，Al³⁺ 未完全沉淀）；而 Mn²⁺ 开始沉淀的 pH 为 8.1（若 pH≥8.1，主产物 Mn²⁺ 将沉淀损失）。故溶液 pH 须控制在 4.7 至 8.1 之间。',
    },
    {
      id: 'var-industrial-2',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-industrial-flow',
      title: '黄铜废渣 (主要含 ZnO、CuO，含 Fe₂O₃、Al₂O₃ 杂质) 制备高纯 ZnSO₄·7H₂O 工艺',
      contextDescription:
        '在硫酸酸浸液中加入 H₂O₂ 充分氧化后，加入 ZnO 调节溶液 pH，沉淀除去 Fe³⁺ 和 Al³⁺；随后滤液中加入锌粉除去 Cu²⁺ 杂质。已知 25℃ 时 lg c - pH 沉淀分布曲线如图所示。',
      questionText:
        '调节溶液 pH 沉淀除去 Fe³⁺ 和 Al³⁺ 时，最佳 pH 控制区间以及后续“置换除铜”步骤加入锌粉的化学反应方程式为：',
      diagramType: 'precipitation-curve',
      diagramConfig: {
        title: '25℃ 时 Fe³⁺、Al³⁺、Cu²⁺、Zn²⁺ 的 lg c - pH 沉淀分布曲线',
      },
      options: [
        { label: 'A', text: '3.2 ≤ pH < 4.7；Cu + Zn²⁺ = Zn + Cu²⁺', isCorrect: false },
        { label: 'B', text: '4.7 ≤ pH < 6.2；Zn + Cu²⁺ = Zn²⁺ + Cu↓', isCorrect: true },
        { label: 'C', text: '6.2 ≤ pH < 9.0；Zn + Cu²⁺ = Zn²⁺ + Cu↓', isCorrect: false },
        { label: 'D', text: 'pH ≥ 6.2；Zn + Fe³⁺ = Zn²⁺ + Fe', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【盲盒剖析：沉淀 pH 区间与置换反应】\n1. 杂质 Al³⁺ 完全沉淀 pH 为 4.7；主离子 Zn²⁺ 开始沉淀 pH 为 6.2，因此调 pH 最佳区间为 4.7 ≤ pH < 6.2。\n2. 调 pH≈4.8 除尽 Fe³⁺/Al³⁺ 时 Cu²⁺ 虽刚开始起沉，但完全沉淀需 pH≈6.7（高于 Zn²⁺ 析出点），滤液仍残留 Cu²⁺，故必须加入过量锌粉利用还原性强弱进行深度置换：Zn + Cu²⁺ = Zn²⁺ + Cu↓。',
      detailedExplanation:
        '选 B。Al³⁺ 完全沉淀需 pH ≥ 4.7，而 Zn²⁺ 在 pH=6.2 时开始沉淀损失，故调 pH 最佳区间为 [4.7, 6.2)。后续利用金属性 Zn > Cu，加入锌粉发生置换反应 Zn + Cu²⁺ = Zn²⁺ + Cu↓ 除去铜。',
    },
    {
      id: 'var-industrial-3',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-industrial-flow',
      title: '钛铁矿 (主要成分 FeTiO₃，含 Fe₂O₃、Al₂O₃ 杂质) 制钛白粉 (TiO₂) 并副产绿矾工艺',
      contextDescription:
        '钛铁矿经浓硫酸酸解后生成 TiOSO₄ 和 FeSO₄。在浸出液中必须加入“铁屑”，将少量 Fe³⁺ 还原为 Fe²⁺，再经结晶分离绿矾，滤液加热水解制得 H₂TiO₃ 沉淀。',
      questionText:
        '工序中“加入铁屑将 Fe³⁺ 还原为 Fe²⁺”的根本目的是：____；加热水解生成钛酸沉淀的反应方程式为：____。',
      diagramType: 'precipitation-curve',
      diagramConfig: {
        title: 'TiO²⁺ 与 Fe³⁺/Fe²⁺ 水解沉淀 pH 分布对比图',
      },
      options: [
        {
          label: 'A',
          text: '防止 Fe³⁺ 水解混入 H₂TiO₃ 沉淀；$TiOSO_4 + 2H_2O \\xlongequal{\\Delta} H_2TiO_3\\downarrow + H_2SO_4$',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '促进 TiO²⁺ 水解；$TiOSO_4 + H_2O = TiO_2\\downarrow + H_2SO_4$',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '提高铁的浸出率；$Fe + H_2SO_4 = FeSO_4 + H_2\\uparrow$',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '防止 Ti⁴⁺ 被氧化；$Ti^{4+} + Fe = Ti^{3+} + Fe^{2+}$',
          isCorrect: false,
        },
      ],
      modelAlignmentAnalysis:
        '【盲盒剖析：逆向思维还原考点】\n1. Fe³⁺ 的 Ksp 极小 (4×10⁻³⁸)，在 pH<2 时即强烈水解生成 Fe(OH)₃，若不还原为 Fe²⁺，在加热水解制钛酸时 Fe(OH)₃ 会混入沉淀降低钛白粉纯度。\n2. Fe²⁺ 完全沉淀需 pH ≥ 8.95（远高于 Fe³⁺ 的 3.2），在酸性条件下不水解，留在滤液中通过冷却结晶以 FeSO₄·7H₂O (绿矾) 析出。\n3. 加热水解方程式：$TiOSO_4 + 2H_2O \\xlongequal{\\Delta} H_2TiO_3\\downarrow + H_2SO_4$。',
      detailedExplanation:
        '选 A。加入铁屑将 Fe³⁺ 还原为 Fe²⁺ 属于极具代表性的“逆向思维考点”，能防止 Fe³⁺ 水解产生的 Fe(OH)₃ 污染钛酸沉淀。TiOSO₄ 遇热强烈水解生成 H₂TiO₃ 沉淀。',
    },
    {
      id: 'var-industrial-4',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-industrial-flow',
      title: '废旧三元锂电池正极材料 (含 LiNiₓCoᵧMn₁₋ₓ₋ᵧO₂ 及 Al、Fe 杂质) 回收高纯钴/镍盐工艺',
      contextDescription:
        '废旧三元正极经稀 H₂SO₄ 和 H₂O₂ 还原酸浸后，加入 Na₂CO₃ 调 pH 至 5.0~5.2 沉淀除去 Fe³⁺ 和 Al³⁺；随后向滤液中加入 NaF 溶液除去 Ca²⁺ 和 Mg²⁺。',
      questionText:
        '关于该回收工艺，下列说法正确的是：',
      diagramType: 'precipitation-curve',
      diagramConfig: {
        title: '三元锂电池回收各离子沉淀 lg c - pH 分布曲线',
      },
      options: [
        { label: 'A', text: '酸浸时 H₂O₂ 作氧化剂，将 Co³⁺/Ni³⁺ 氧化为最高价态', isCorrect: false },
        { label: 'B', text: '加入 NaF 主要是利用 Ksp(MgF₂) 和 Ksp(CaF₂) 极小的性质深度除杂', isCorrect: true },
        { label: 'C', text: '调 pH 至 5.0~5.2 时，Co²⁺ 和 Ni²⁺ 将大量沉淀损失', isCorrect: false },
        { label: 'D', text: '可以改用过量 NaOH 代替 Na₂CO₃ 调 pH，效果完全一致', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【盲盒剖析：还原酸浸与氟化物深度除杂】\n1. 三元正极中 Co/Ni 为高价态不溶物，H₂O₂ 在此作“还原剂”，将 Co³⁺/Ni³⁺ 还原为可溶的 Co²⁺/Ni²⁺。\n2. 调 pH 至 5.0~5.2 可使 Fe³⁺ (pH 3.2) 和 Al³⁺ (pH 4.7) 完全沉淀，而 Co²⁺/Ni²⁺ 开始沉淀 pH > 7.0，不会沉淀损失。\n3. Ca²⁺/Mg²⁺ 沉淀 pH 极高，调 pH 无法除去，加入 NaF 生成 CaF₂/MgF₂ (Ksp[CaF₂]=5.3×10⁻⁹、Ksp[MgF₂]=6.5×10⁻⁹) 沉淀除去；F⁻ 须控制用量，过量残留会引入新杂质。',
      detailedExplanation:
        '选 B。H₂O₂ 作还原剂把高价 Co/Ni 还原为 +2 价；调 pH 至 5.0~5.2 仅沉淀铁铝；加入 NaF 利用难溶氟化物深度除去 Ca²⁺/Mg²⁺ 杂质。不能用过量 NaOH，否则 Al(OH)₃ 会溶解且 Co²⁺/Ni²⁺ 沉淀损失。',
    },
    {
      id: 'var-industrial-5',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-industrial-flow',
      title: '盐湖卤水 (含 Mg²⁺、Ca²⁺、Fe³⁺、Al³⁺) 制备高纯氧化镁 (MgO) 工艺',
      contextDescription:
        '向盐湖卤水酸浸液中加入 MgO 调节 pH 至 5.0~8.5，完全除去 Fe³⁺ 和 Al³⁺；过滤后向滤液中加入 (NH₄)₂C₂O₄ (草酸铵) 溶液沉淀分离 Ca²⁺。',
      questionText:
        '下列关于盐湖卤水提纯高纯 MgO 的说法中，错误的是：',
      diagramType: 'precipitation-curve',
      diagramConfig: {
        title: '盐湖卤水 Mg²⁺、Ca²⁺、Fe³⁺、Al³⁺ lg c - pH 分布曲线',
      },
      options: [
        { label: 'A', text: '选用 MgO 调 pH 遵循“不引入新杂质”原则', isCorrect: false },
        { label: 'B', text: '调 pH 控制在 5.0~8.5 之间，Mg²⁺ 和 Ca²⁺ 均不沉淀', isCorrect: false },
        { label: 'C', text: '加入 (NH₄)₂C₂O₄ 主要是利用 Ksp(CaC₂O₄) 远小于草酸镁实现钙镁分离', isCorrect: false },
        { label: 'D', text: '调 pH 时也可以加入过量 NaOH 试剂，沉淀效果更好', isCorrect: true },
      ],
      modelAlignmentAnalysis:
        '【盲盒剖析：草酸盐分离与不增杂原则】\n1. MgO 消耗 H⁺ 提高 pH，引入 Mg²⁺ 恰好为主产物离子，不增杂质。\n2. Mg²⁺ 开始沉淀 pH 为 8.9（Ksp[Mg(OH)₂]=5.6×10⁻¹²，c(Mg²⁺)≈0.1 mol/L），故 pH 5.0~8.5 下 Mg²⁺ 和 Ca²⁺ 完全保留在滤液中。\n3. CaC₂O₄ 沉淀溶解积极小 (Ksp=2.3×10⁻⁹)，可与 Mg²⁺ 彻底分离。\n4. 若加过量 NaOH，会导致 Mg²⁺ 在 pH>8.9 时提前大量沉淀损失，D 项说法错误。',
      detailedExplanation:
        '选 D。题目要求选错误的选项。加入过量 NaOH 会导致主目标离子 Mg²⁺ 生成 Mg(OH)₂ 沉淀析出造成严重损失，违反流程设计原则。故 D 选项说法错误，符合题意。',
    },
    {
      id: 'var-industrial-6',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-industrial-flow',
      title: '铝土矿 (主要含 Al₂O₃，含 Fe₂O₃、SiO₂ 杂质) 拜耳法制备高纯氧化铝工艺',
      contextDescription:
        '铝土矿经足量过量 NaOH 溶液碱浸后，过滤除去赤泥滤渣 (主要含 Fe₂O₃ 及水合铝硅酸钠)；滤液中通入过量 CO₂ 气流，析出 Al(OH)₃ 白色沉淀，经高温煅烧得到高纯 α-Al₂O₃。',
      questionText:
        '下列关于该工艺流程各工序的化学分析中，正确的是：',
      options: [
        { label: 'A', text: '赤泥主要成分仅有未反应的 SiO₂，Fe₂O₃ 溶于强碱进入滤液', isCorrect: false },
        { label: 'B', text: '通入过量 CO₂ 析出 Al(OH)₃ 的离子方程式为：2[Al(OH)₄]⁻ + CO₂ = 2Al(OH)₃↓ + CO₃²⁻ + H₂O', isCorrect: false },
        { label: 'C', text: '酸化沉淀时若改用过量盐酸代替 CO₂，Al(OH)₃ 沉淀量基本不变', isCorrect: false },
        { label: 'D', text: '通入过量 CO₂ 酸化不仅使 Al(OH)₃ 沉淀完全，且由于碳酸酸性弱，Al(OH)₃ 绝不会重新溶解', isCorrect: true },
      ],
      modelAlignmentAnalysis:
        '【盲盒剖析：拜耳法两性溶解与酸化通 CO₂ 规范】\n1. 碱浸原理：Al₂O₃ 具有两性溶于强碱，Fe₂O₃ 为碱性氧化物不溶于强碱进入赤泥，实现铁铝彻底分离。\n2. 通 CO₂ 酸化核心得分点：CO₂ 过量时生成 HCO₃⁻，反应为 [Al(OH)₄]⁻ + CO₂ = Al(OH)₃↓ + HCO₃⁻；B 项方程式产物错写成 CO₃²⁻。\n3. 若加盐酸，盐酸过量会导致两性 Al(OH)₃ 重新溶解为 Al³⁺，不能保证沉淀产率。\n4. 弱酸 CO₂ 过量不会溶解 Al(OH)₃，操作容错率极高，产率最高。',
      detailedExplanation:
        '选 D。CO₂ 酸性较弱，过量时沉淀物 Al(OH)₃ 不会发生两性反溶，能确保铝元素全部沉淀析出；过量 CO₂ 反应产物为 HCO₃⁻ 而非 CO₃²⁻（B 错）；Fe₂O₃ 不溶于强碱留在赤泥中（A 错）；过量盐酸会导致沉淀溶解（C 错）。',
    },
    {
      id: 'var-industrial-7',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-industrial-flow',
      title: '退役磷酸铁锂电池正极材料 (主要含 LiFePO₄，含碳黑杂质) 回收电池级碳酸锂工艺',
      contextDescription:
        '正极黑粉经稀硫酸和 H₂O₂ 氧化酸浸后，过滤除去不溶导电炭黑；滤液调 pH 沉淀回收高纯 FePO₄；随后向富锂母液中加入饱和 Na₂CO₃ 溶液，加热至 90℃ 析出白色 Li₂CO₃ 晶体，并进行“趁热过滤”和“热水洗涤”。已知：Li₂CO₃ 的溶解度随温度升高而显著减小 (0℃: 1.54g; 100℃: 0.72g)，副产物 Na₂SO₄ 溶解度随温度升高而增大。',
      questionText:
        '关于沉淀 Li₂CO₃ 过程中采用“90℃ 加热”、“趁热过滤”和“热水洗涤”的原因，分析最为准确的是：',
      options: [
        { label: 'A', text: '升高温度可以加快结晶速率，防止 Li₂CO₃ 晶型发生剧烈转变', isCorrect: false },
        { label: 'B', text: 'Li₂CO₃ 溶解度随温度升高而降低，90℃ 加热析出率高；趁热过滤和热水洗涤可防止降温溶解损耗，同时洗去易溶的 Na₂SO₄ 杂质', isCorrect: true },
        { label: 'C', text: '热水洗涤的主要目的是将 Li₂CO₃ 晶体表面的水分子彻底蒸发干燥', isCorrect: false },
        { label: 'D', text: '若改用 0℃ 冰水洗涤晶体，洗涤效果更佳且损失更小', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【盲盒剖析：反常溶解度与趁热过滤/热水洗涤满分采分点】\n1. 反常溶解度特性：Li₂CO₃ 具有特殊的负温度溶解度效应，温度越高溶解度越小；因此 80~90℃ 高温下析出率最高。\n2. 趁热过滤与热水洗涤目的：若降温过滤或用冷水洗涤，由于低温下 Li₂CO₃ 溶解度变大，会造成大量产品溶解损失！\n3. 纯化分离本质：副产物 Na₂SO₄ 在高温下溶解度极高，留在热母液中，热水洗涤能迅速洗去表面残留硫酸钠且不损耗碳酸锂。',
      detailedExplanation:
        '选 B。Li₂CO₃ 的溶解度随温度升高而减小（反常溶解度），90℃ 高温析晶产率最大；趁热过滤能避免降温导致产品重新溶解；热水洗涤既能充分洗去附着在晶体表面的 Na₂SO₄，又能大幅度减少 Li₂CO₃ 的溶解损失（低温下溶解度反而变大），故 B 项分析最准确。',
    },
    {
      id: 'var-industrial-8',
      yearProvince: '核心考点 · 火法焙烧与铬体系',
      modelId: 'model-industrial-flow',
      title: '铬铁矿 (主要含 FeCr₂O₄，含 Al₂O₃、SiO₂ 杂质) 碱熔氧化制备重铬酸钾工艺',
      contextDescription:
        '铬铁矿与 Na₂CO₃、O₂ 高温焙烧后水浸过滤除去 Fe₂O₃，调节 pH 7~8 除去 Al、Si；再用稀硫酸酸化使 CrO₄²⁻ 转化为 Cr₂O₇²⁻；最后加入 KCl 复分解结晶得到橙红色 K₂Cr₂O₇ 晶体（K₂Cr₂O₇ 溶解度随温陡增，NaCl 平缓）。',
      questionText:
        '关于该工艺的说法正确的是：',
      options: [
        { label: 'A', text: '酸化时可用浓盐酸代替稀硫酸，效果完全相同', isCorrect: false },
        { label: 'B', text: '焙烧温度越高越好，不会产生任何负面影响', isCorrect: false },
        { label: 'C', text: '加入 KCl 后，应蒸发浓缩、趁热过滤除去 NaCl，再冷却结晶析出 K₂Cr₂O₇', isCorrect: true },
        { label: 'D', text: '向 Na₂Cr₂O₇ 溶液中加入 NaOH 可提高 Cr₂O₇²⁻ 的浓度', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【盲盒剖析：火法碱熔氧化与复分解结晶】\n1. 浓盐酸具有还原性，酸性条件下 Cr₂O₇²⁻ 会将其氧化为有毒 Cl₂（A 错）。\n2. 焙烧温度过高会导致物料烧结、能耗增大并加剧炉体腐蚀（B 错）。\n3. K₂Cr₂O₇ 溶解度随温度陡增而 NaCl 平缓，蒸发浓缩后趁热过滤除去 NaCl，再降温析出 K₂Cr₂O₇（C 正确）。\n4. 加 NaOH 会使 $2CrO_4^{2-} + 2H^+ \\rightleftharpoons Cr_2O_7^{2-} + H_2O$ 逆向移动（D 错）。',
      detailedExplanation:
        '选 C。稀硫酸酸化可避免氧化 Cl⁻；加入 KCl 后利用溶解度随温度变化差异，蒸发浓缩趁热过滤除 NaCl，再冷却结晶得到重铬酸钾。',
    },
    {
      id: 'var-industrial-9',
      yearProvince: '核心考点 · 沉淀转化与萃取',
      modelId: 'model-industrial-flow',
      title: '含铜镍废液沉淀转化与【信息题素材】有机萃取剂 HR 分离工艺',
      contextDescription:
        '已知 25℃ 时 Ksp(MnS) = 2.5×10⁻¹³，Ksp(CuS) = 6.3×10⁻³⁶。工业上可加入 MnS 发生沉淀转化 Cu²⁺ + MnS(s) ⇌ CuS(s) + Mn²⁺，也可使用【信息题素材】有机萃取剂 HR（Cu²⁺ + 2HR ⇌ CuR₂ + 2H⁺）进行萃取与反萃取分离。',
      questionText:
        '下列有关计算与操作判断正确的是：',
      options: [
        { label: 'A', text: '沉淀转化平衡常数 K = Ksp(MnS)/Ksp(CuS) ≈ 4.0×10²²，转化极彻底；反萃取应加入强酸', isCorrect: true },
        { label: 'B', text: '沉淀转化平衡常数 K = Ksp(CuS)/Ksp(MnS) ≈ 2.5×10⁻²³，转化难以进行', isCorrect: false },
        { label: 'C', text: '反萃取时应加入 NaOH 溶液，提高 pH 使 Cu²⁺ 回到水相', isCorrect: false },
        { label: 'D', text: '改用过量 Na₂S 代替 MnS 沉淀除铜更环保且不会引起 Ni²⁺ 共沉淀', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【盲盒剖析：沉淀转化 K 计算与萃取平衡】\n1. $K = c(Mn^{2+})/c(Cu^{2+}) = K_{sp}(MnS)/K_{sp}(CuS) = 2.5\\times 10^{-13}/(6.3\\times 10^{-36}) \\approx 4.0\\times 10^{22} \\gg 10^5$，反应极彻底。\n2. 萃取平衡 $Cu^{2+} + 2HR \\rightleftharpoons CuR_2 + 2H^+$，加入强酸增大 c(H⁺) 可使平衡逆移实现反萃取（A 正确，C 错）。\n3. 过量 Na₂S 会导致 Ni²⁺ 共沉淀并在酸性下释放有毒 H₂S（D 错）。',
      detailedExplanation:
        '选 A。沉淀转化常数为溶度积之比（反应物难溶物 Ksp 在分子），数值高达 4.0×10²²；反萃取加酸使萃取平衡逆向移动。',
    },
    {
      id: 'var-industrial-10',
      yearProvince: '核心考点 · 热重分析与控水解',
      modelId: 'model-industrial-flow',
      title: '氢氧化物热重 (TG) 失重计算与易水解氯化物气流脱水',
      contextDescription:
        '在化工流程最终提取阶段，常需通过煅烧 Al(OH)₃、Mg(OH)₂ 制备高纯氧化物，或由 MgCl₂·6H₂O / NiCl₂·6H₂O 加热脱水制备无水氯化物。',
      questionText:
        '下列说法正确的是：',
      options: [
        { label: 'A', text: 'Al(OH)₃ 完全煅烧为 Al₂O₃ 后，理论固体残留质量分数约为 34.6%', isCorrect: false },
        { label: 'B', text: '直接将 NiCl₂·6H₂O 在空气中灼烧即可得到纯净的无水 NiCl₂', isCorrect: false },
        { label: 'C', text: 'Mg(OH)₂ 完全煅烧为 MgO 的理论固体残留质量分数约为 69.1%；制备无水 NiCl₂ 需在干燥 HCl 气流中加热', isCorrect: true },
        { label: 'D', text: '在 HCl 气流中加热脱水的主要目的是加快结晶水蒸发，与水解平衡无关', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【盲盒剖析：TG 失重比与抑制水解】\n1. $2Al(OH)_3 \\xlongequal{\\text{高温}} Al_2O_3 + 3H_2O$，残留率 = 102/156 ≈ 65.4%，失重 34.6%（A 错）。\n2. $Mg(OH)_2 \\xlongequal{\\text{高温}} MgO + H_2O$，残留率 = 40.3/58.3 ≈ 69.1%（C 正确）。\n3. 直接加热 NiCl₂·6H₂O 会发生水解生成 Ni(OH)₂ 甚至 NiO（B 错），干燥 HCl 气流可抑制水解并带走水蒸气（D 错）。',
      detailedExplanation:
        '选 C。热重分析中固体残留率等于产物与反应物的总摩尔质量之比；易水解氯化物结晶水合物须在干燥 HCl 气流中加热以抑制水解平衡。',
    },
  ],
}
