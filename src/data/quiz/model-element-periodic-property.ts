import type { ModelQuizData } from './types'

export const modelElementPeriodicProperty: ModelQuizData = {
  modelId: 'model-element-periodic-property',
  scoringSteps: [
    {
      id: 'step-1',
      title: '步骤 1：基态原子价层电子排布式规范书写',
      type: 'fill-in',
      questionText: '24号元素 Cr 的基态原子价层电子排布式为：',
      placeholder: '如：3dⁿ 4sᵐ',
      correctAnswer: ['3d⁵ 4s¹'],
      explanation: '踩分点：Cr 遵循洪特规则半充满特例，价层电子排布式为 3d⁵ 4s¹，而非 3d⁴ 4s²。',
    },
    {
      id: 'step-2',
      title: '步骤 2：第一电离能 (I₁) 反常排序踩分要点',
      type: 'keywords',
      questionText: '比较同周期 N 与 O 的第一电离能大小，并给出规范的考场理由。',
      correctAnswer: ['N>O', '半充满'],
      explanation:
        '踩分点：第一电离能 N > O；理由是基态 N 原子的 2p 轨道为 2p³ 半充满极稳状态，失电子比 2p⁴ 的 O 吸收更多能量。',
    },
    {
      id: 'step-3',
      title: '步骤 3：核外电子排布相同微粒半径比较法',
      type: 'keywords',
      questionText: '比较 O²⁻、F⁻、Na⁺、Mg²⁺、Al³⁺ 简单离子半径由大到小的顺序。',
      correctAnswer: ['O²⁻>F⁻>Na⁺>Mg²⁺>Al³⁺'],
      explanation:
        '踩分点：电子层结构相同（均为 10 电子简单离子），核电荷数越大，原子核对核外电子引力越强，离子半径越小。',
    },
    {
      id: 'step-4',
      title: '步骤 4：逐级电离能突跃与最外层价电子数推断',
      type: 'fill-in',
      questionText:
        '某第三周期元素 X 的逐级电离能 (kJ/mol) 为 I₁=496, I₂=4562, I₃=6910，则 X 的最外层电子数为：',
      placeholder: '请输入整数',
      correctAnswer: ['1', '1个'],
      explanation:
        '踩分点：I₂ / I₁ 倍率高达 9.2 倍，出现剧烈突跃，表明从第 2 个电子起剥离内层电子，最外层价电子数为 1 (Na 元素)。',
    },
    {
      id: 'step-5',
      title: '步骤 5：过渡金属阳离子价层电子排布（先失 4s 再失 3d）',
      type: 'fill-in',
      questionText: '26号元素 Fe 失去 3 个电子形成 Fe³⁺，其基态价层电子排布式为：',
      placeholder: '如：3dⁿ',
      correctAnswer: ['3d⁵'],
      explanation:
        '踩分点：Fe 基态价层为 3d⁶ 4s²，形成 Fe³⁺ 时先失去 2 个 4s 电子，再失去 1 个 3d 电子，价层为 3d⁵（半充满稳定结构）。',
    },
  ],
  variantQuizzes: [
    {
      id: 'var-elem-1',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-element-periodic-property',
      title: '短周期元素 X、Y、Z、W 的"位-构-性"逻辑推断',
      contextDescription:
        '短周期主族元素 X、Y、Z、W 的原子序数依次增大。X 的基态原子 p 轨道电子数等于 s 轨道电子数，Y 的电负性在同周期中最强，Z 的简单离子在同周期阴阳离子中半径最小，W 的价层电子 3p 轨道半充满。',
      questionText: '下列关于这些元素及其化合物的说法正确的是？',
      options: [
        { label: 'A', text: '简单离子半径：W > Z > Y > X', isCorrect: false },
        { label: 'B', text: '第一电离能：Y > X > Z', isCorrect: true },
        { label: 'C', text: '最高价氧化物对应水化物的酸性：X > Z', isCorrect: false },
        { label: 'D', text: '基态 Z 原子的未成对电子数为 0', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：考查电子排布特征推断（p=s 的 O、3p³ 半充满的 P）、10 电子与 18 电子简单离子半径比较及同周期/跨周期第一电离能大小排序。',
      detailedExplanation:
        '推断过程：X (p=s) ➔ O (1s²2s²2p⁴, 4=4)；Y (第二周期电负性最强) ➔ F (4.0)；Z (简单离子半径最小) ➔ Al (13号，Al³⁺ 为第三周期离子中半径最小者)；W (3p³ 半充满) ➔ P (15号)。原子序数 8 < 9 < 13 < 15，与题设“依次增大”一致。简单离子半径：P³⁻(3层) > O²⁻ > F⁻ > Al³⁺，A 错；第一电离能：F(1681) > O(1314) > Al(578)，B 正确；O 无正价最高价含氧酸，C 错；Al 价层 3s²3p¹ 有 1 个未成对电子，D 错。',
    },
    {
      id: 'var-elem-2',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-element-periodic-property',
      title: '第四周期过渡元素 Cr、Mn、Cu 电子排布与电离能',
      contextDescription:
        '第四周期 d 区与 ds 区过渡元素在工业催化中应用广泛。Cr (24号) 与 Cu (29号) 的基态原子核外电子排布具有特殊性。',
      questionText: '下列关于 Cr、Mn、Cu 的核外电子排布与性质说法错误的是？',
      options: [
        { label: 'A', text: '基态 Cr 原子的价层电子排布式为 3d⁵ 4s¹，未成对电子数为 6', isCorrect: false },
        { label: 'B', text: '基态 Cu 原子的 3d 轨道处于全充满稳定状态 (3d¹⁰)', isCorrect: false },
        { label: 'C', text: '第一电离能：I₁(Mn) > I₁(Cr)，因为 Mn 的 4s² 轨道处于全充满', isCorrect: false },
        { label: 'D', text: 'Cr³⁺ 的价层电子排布式为 3d¹ 4s²', isCorrect: true },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：考查洪特规则特例 (Cr: 3d⁵4s¹, Cu: 3d¹⁰4s¹) 与过渡元素阳离子失电子顺序（先失 4s 再失 3d）。',
      detailedExplanation:
        'Cr 形成 Cr³⁺ 阳离子时，先失去 4s 轨道的 1 个电子，再失去 3d 轨道的 2 个电子，故 Cr³⁺ 的价层电子排布式应为 3d³，D 选项错误。',
    },
    {
      id: 'var-elem-3',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-element-periodic-property',
      title: '第一电离能 I₁ 同周期反常特例 (Mg > Al, P > S, N > O)',
      contextDescription:
        '第三周期主族元素从左到右，其第一电离能 I₁ 的变化呈现整体递增但局部反常锯齿状特征。',
      questionText: '下列关于 Mg 与 Al、P 与 S 第一电离能大小比较的说法正确的是：',
      options: [
        { label: 'A', text: 'I₁(Mg) < I₁(Al)，因为 Mg 的核电荷数小于 Al', isCorrect: false },
        { label: 'B', text: 'I₁(Mg) > I₁(Al)，因为基态 Mg 的 3s 轨道为 3s² 全充满稳定状态', isCorrect: true },
        { label: 'C', text: 'I₁(P) < I₁(S)，因为 S 的核电荷数大于 P', isCorrect: false },
        { label: 'D', text: '电负性：Mg < Al，但第一电离能 Al > Mg', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：洪特规则全充满/半充满稳定性：IIA (3s²) > IIIA (3s²3p¹)，VA (3p³) > VIA (3p⁴)。故 Mg > Al，P > S。',
      detailedExplanation:
        '基态 Mg 的价电子排布为 3s²，处于全充满稳定状态；Al 为 3s²3p¹，失 3p¹ 吸收能量比 Mg 失 3s 电子小。故 I₁(Mg) > I₁(Al)，B 项正确。',
    },
    {
      id: 'var-elem-4',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-element-periodic-property',
      title: '核外电子排布相同微粒半径核电荷数反比律 (O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺)',
      contextDescription:
        '具有相同电子层结构的 10 电子微粒，其离子半径随核电荷数的改变而呈现规律性变化。',
      questionText: '关于 O²⁻、F⁻、Na⁺、Mg²⁺、Al³⁺ 五种微粒半径大小的比较，正确的是：',
      options: [
        { label: 'A', text: 'Al³⁺ > Mg²⁺ > Na⁺ > F⁻ > O²⁻', isCorrect: false },
        { label: 'B', text: 'O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺', isCorrect: true },
        { label: 'C', text: 'Na⁺ > Mg²⁺ > Al³⁺ > O²⁻ > F⁻', isCorrect: false },
        { label: 'D', text: '五种微粒半径完全相等', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：核外电子排布相同微粒“核大半径小”原则：核电荷数 Z(Al)=13 > Z(Mg)=12 > Z(Na)=11 > Z(F)=9 > Z(O)=8，故半径 O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺。',
      detailedExplanation:
        '这五种离子核外均有 10 个电子（2, 8），核电荷数越大，原子核对核外电子的吸引力越强，离子半径越小。故 B 项正确。',
    },
    {
      id: 'var-elem-5',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-element-periodic-property',
      title: '基态原子核外电子排布与三大原理判断',
      contextDescription:
        '基态原子的核外电子排布必须遵循三大基本物理原理：能量最低原理、泡利不相容原理和洪特规则。',
      questionText: '下列关于基态原子电子排布表示式违反原理的说法正确的是：',
      options: [
        { label: 'A', text: 'N 原子的轨道表示式中 2p 轨道写为两个自旋同向、一个自旋反向，违反了能量最低原理', isCorrect: false },
        { label: 'B', text: 'N 原子的轨道表示式中 2p 轨道写为两个自旋同向、一个自旋反向，违反了洪特规则', isCorrect: true },
        { label: 'C', text: '同一个轨道中容纳了 2 个自旋同向的电子，违反了能量最低原理', isCorrect: false },
        { label: 'D', text: '2p 轨道未填满就填 3s 轨道，违反了泡利不相容原理', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：洪特规则：电子分布在同一能级的不同轨道时，优先以自旋平行且单占的方式排布；同一个轨道容纳 2 个自旋相同的电子违反泡利原理。',
      detailedExplanation:
        '洪特规则要求简并轨道中的电子自旋方向必须相同（自旋平行）。若 2p³ 中的电子出现反向自旋，则违反了洪特规则。故 B 项正确。',
    },
    {
      id: 'var-elem-6',
      yearProvince: '新高考主流 · 结构式成键数推断',
      modelId: 'model-element-periodic-property',
      title: '配位阴离子结构式成键数推断与电负性/电离能对比',
      contextDescription:
        '某用于锂电池电解质的阴离子 [X(ZW)₄]⁻ 中，W、X、Y、Z 为原子序数依次增大的短周期主族元素。结构式显示：X 形成 4 条单键并带 1 个单位负电荷，Z 分别与 X 和 W 各形成 1 条单键，W 只形成 1 条共价键且原子序数最小；Y 位于 X 和 Z 之间，其中性简单氢化物呈三角锥形。',
      questionText: '下列说法正确的是？',
      options: [
        { label: 'A', text: '第一电离能：Z > Y > X', isCorrect: false },
        { label: 'B', text: '电负性：Z > Y > W > X', isCorrect: true },
        { label: 'C', text: '原子半径：Z > Y > X', isCorrect: false },
        { label: 'D', text: 'X 的最高价氧化物对应的水化物为强酸', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：考查新高考高频“结构式成键数推断法”（1 键最小为 H，负一价 4 键中心为 B，2 键桥连为 O，三角锥氢化物为 N）与电负性单调递增 vs 第一电离能反常辨析。',
      detailedExplanation:
        '由题设推断：W=H (1键且序数最小)、X=B (带 -1 电荷的第 2 周期 4 键中心，如 [B(OH)₄]⁻)、Z=O (2键)、Y=N (NH₃ 呈三角锥形)。原子序数 H(1) < B(5) < N(7) < O(8)。电负性：O(3.5) > N(3.0) > H(2.1) > B(2.0)，故 B 正确；第一电离能因 N(2p³) 半充满反常大于 O，即 N > O > B，A 错；同周期原子半径 B > N > O，C 错；H₃BO₃ 为弱酸，D 错。',
    },
    {
      id: 'var-elem-7',
      yearProvince: '选必二综合 · 第四周期 p 区与过渡元素',
      modelId: 'model-element-periodic-property',
      title: '第四周期 p 区 As/Se 与过渡离子 Fe³⁺/Cu⁺ 综合判断',
      contextDescription:
        '第四周期元素 ₂₆Fe、₂₉Cu、₃₃As、₃₄Se 在光电材料与催化剂中具有重要作用。',
      questionText: '下列关于这四种元素及其微粒的说法正确的是？',
      options: [
        { label: 'A', text: '第一电离能：I₁(Se) > I₁(As)', isCorrect: false },
        { label: 'B', text: 'Fe²⁺ 失去 1 个电子转化为 Fe³⁺，是因为 Fe³⁺ 达到 3d⁵ 半充满稳定结构', isCorrect: true },
        { label: 'C', text: 'Cu⁺ 的价层电子排布式为 3d⁹ 4s¹', isCorrect: false },
        { label: 'D', text: '基态 As 原子的 4p 轨道有 1 个未成对电子', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：考查 1~36 号前四周期元素排布规律、4p³ 半充满引起的 I₁(As) > I₁(Se) 反常，及先失 4s 再失 3d 的过渡离子电子排布。',
      detailedExplanation:
        'As 的价层为 4s²4p³，4p 轨道半充满稳定且有 3 个未成对电子，因此 I₁(As) > I₁(Se)，A、D 错；Cu 基态为 3d¹⁰4s¹，失 4s¹ 后 Cu⁺ 价层为 3d¹⁰，C 错；Fe²⁺ (3d⁶) 失 1 个电子变为 Fe³⁺ (3d⁵ 半充满)，B 正确。',
    },
  ],
}
