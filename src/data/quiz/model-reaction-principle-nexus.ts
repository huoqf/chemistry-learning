import type { ModelQuizData } from './types'

export const modelReactionPrincipleNexus: ModelQuizData = {
  modelId: 'model-reaction-principle-nexus',
  scoringSteps: [
    {
      id: 'nexus-step-1',
      title: '一、活化能与反应热计算',
      type: 'keywords',
      questionText:
        '在化学反应势能图谱中，正反应活化能为 Ea(正)，逆反应活化能为 Ea(逆)。请写出反应热 ΔH 的计算公式，并指出当 Ea(正) < Ea(逆) 时反应的吸放热性质：',
      formulaLatex: '\\Delta H = E_{a(\\text{正})} - E_{a(\\text{逆})}',
      placeholder: '输入公式与吸/放热结论...',
      correctAnswer: ['ΔH = Ea(正) - Ea(逆)', '放热', '放热反应'],
      requiredKeywordGroups: [['ΔH = Ea(正) - Ea(逆)', 'Ea(正) - Ea(逆)'], ['放热', '放热反应']],
      explanation:
        '根据能量守恒，反应热等于正反应活化能减去逆反应活化能。当 Ea(正) < Ea(逆) 时，ΔH < 0，反应为放热反应。',
    },
    {
      id: 'nexus-step-2',
      title: '二、多步催化历程与决速步判定',
      type: 'keywords',
      questionText:
        '在多步催化反应历程中，决定整体反应速率的关键步骤被称为“决速步”。请说明决速步在能量图谱上的特征以及催化剂的作用本质：',
      formulaLatex: 'E_a(\\text{决速步}) = \\max(E_{a1}, E_{a2}, \\dots)',
      placeholder: '说明活化能最大与催化剂作用...',
      correctAnswer: ['活化能最大', '降低活化能', '改变反应历程', '决速步'],
      explanation:
        '多步反应中活化能 Ea 最高（即势能垒最陡高）的步骤反应最慢，决定整体反应速率；催化剂通过改变反应路径、降低决速步的活化能来显著加快反应速率。',
    },
    {
      id: 'nexus-step-3',
      title: '三、升温时反应速率与平衡移动的表达',
      type: 'keywords',
      questionText:
        '对于放热反应 (ΔH < 0)，升高温度时正、逆反应速率的变化情况及平衡移动方向的规范化学表达为：',
      placeholder: '写出正逆速率均增大及 v逆 > v正...',
      correctAnswer: [
        '正逆反应速率均增大',
        'v逆大于v正',
        '逆向移动',
        '吸热方向',
      ],
      explanation:
        '升温使正、逆反应速率均增大，但吸热方向（逆反应）速率增大的程度大于放热方向（正反应）速率增大的程度，即 v(逆) > v(正)，平衡向吸热方向（逆向）移动。',
    },
    {
      id: 'nexus-step-4',
      title: '四、惰性气体对平衡移动的影响',
      type: 'keywords',
      questionText:
        '对于反应 2NO₂(g) ⇌ N₂O₄(g)，充入惰性气体 (He) 时：① 恒温恒容条件下，平衡__移动；② 恒温恒压条件下，平衡__移动。',
      placeholder: '不 / 逆向...',
      correctAnswer: ['不移动', '逆向', '逆向移动'],
      requiredKeywordGroups: [['不移动', '不', '无影响'], ['逆向', '逆向移动']],
      explanation:
        '① 恒温恒容：充入 He 气，反应物和生成物的分压/浓度均未改变，v(正) = v(逆)，平衡不移动；② 恒温恒压：充入 He 气导致容器体积膨胀，各组分分压减小（相当于减压），平衡向气体分子数增大的逆反应方向移动。',
    },
    {
      id: 'nexus-step-5',
      title: '五、压强平衡常数 Kp 计算',
      type: 'calculation',
      questionText:
        '在 T K 时，体系总压为 P_tot。若反应 A(g) ⇌ 2B(g) 达平衡时 A 的物质的量分数为 x_A，B 的物质的量分数为 x_B。请给出 Kp 的分压表达式：',
      formulaLatex:
        'K_p = \\frac{p^2(B)}{p(A)} = \\frac{(x_B \\cdot P_{\\text{tot}})^2}{x_A \\cdot P_{\\text{tot}}}',
      placeholder: '输入 Kp 表达式...',
      correctAnswer: ['(xB * P)^2 / (xA * P)', '(xB)^2 * P / xA'],
      explanation:
        '分压等于总压乘以物质的量分数 p(i) = x_i * P_tot。将 p(B) = x_B * P_tot 和 p(A) = x_A * P_tot 代入 Kp = p(B)^2 / p(A) 整理即可得到。',
    },
    {
      id: 'nexus-step-6',
      title: '六、吉布斯自由能 ΔG 与自发反应方向判据',
      type: 'keywords',
      questionText:
        '反应 C(s) + CO₂(g) ⇌ 2CO(g) 的 ΔH > 0、ΔS > 0。请说明该反应能够自发进行的温度条件及公式依据：',
      formulaLatex: '\\Delta G = \\Delta H - T\\Delta S < 0',
      placeholder: '说明高温自发与 ΔG < 0...',
      correctAnswer: ['高温', 'ΔG<0', 'ΔH-TΔS<0'],
      explanation:
        '踩分点：根据 ΔG = ΔH - TΔS，由于 ΔH > 0 且 ΔS > 0，只有当温度足够高（T > ΔH/ΔS）使 TΔS > ΔH 时，ΔG < 0，反应方可自发进行。',
    },
  ],
  variantQuizzes: [
    {
      id: 'nexus-var-1',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: 'CO₂ 加氢合成甲醇反应历程与活化能图谱',
      contextDescription:
        'CO₂ 催化加氢制甲醇的关键加氢历程中，表面中间体依次为 *HCOO 与 *H₂CO（总反应 CO₂(g)+3H₂(g) ⇌ CH₃OH(g)+H₂O(g)，ΔH = -49.5 kJ/mol）：步 1（*CO₂ + *H → *HCOO）过渡态 TS1 活化能 Ea₁ = 45 kJ/mol；步 2（*HCOO + 2*H → *H₂CO + *OH）过渡态 TS2 活化能 Ea₂ = 82 kJ/mol（势能垒最高，后续继续加氢生成 CH₃OH 与 H₂O）。实验同时对比了无催化剂与 Cu/ZnO 催化剂下的势能变化特征。',
      questionText: '下列关于该反应历程与催化机理的说法正确的是（ ）',
      options: [
        {
          label: 'A',
          text: '使用 Cu/ZnO 催化剂降低了整体反应的 ΔH',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '决速步为活化能最大的步骤：*HCOO + 2*H → *H₂CO + *OH',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '升温能同等程度增大 TS1 和 TS2 的生成速率，且平衡不移动',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '加入催化剂后，逆反应的活化能不变',
          isCorrect: false,
        },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：本题考查活化能量山峰与多步过渡态(TS)。催化剂只改变反应途径、降低正逆反应活化能，但不改变反应始态和终态的能量差 ΔH。活化能 Ea 最高的步骤为决速步。',
      detailedExplanation:
        '解析：A项，催化剂不能改变反应热 ΔH，错误；B项，由题干分步活化能数据可知 *HCOO + 2*H → *H₂CO + *OH 对应的势能垒 (Ea₂ = 82 kJ/mol) 最高，为决速步，正确；C项，该反应为放热反应，升温平衡逆向移动，错误；D项，加入催化剂同等降低正、逆反应活化能，逆反应活化能变小，错误。',
    },
    {
      id: 'nexus-var-2',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: 'ln K - 1/T 范特霍夫图谱与热力学推导',
      contextDescription:
        '在密闭容器中研究反应 2A(g) ⇌ B(g) + C(g) 的平衡常数 K 随温度 T 的变化，以 ln K 对 1/T 作图得到一条倾斜直线。',
      questionText: '已知直线斜率 k > 0。下列说法正确的是（ ）',
      options: [
        {
          label: 'A',
          text: '该反应为吸热反应 (ΔH > 0)',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '升高温度，平衡常数 K 增大',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '该反应的 ΔH < 0，升高温度平衡向逆反应方向移动',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '增大压强，直线斜率 k 增大',
          isCorrect: false,
        },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：范特霍夫方程为 ln K = -ΔH / (R * T) + C。以 ln K 对 1/T 作图，斜率为 -ΔH / R。若斜率 > 0，则 -ΔH / R > 0 ⇒ ΔH < 0 (放热反应)。',
      detailedExplanation:
        '解析：斜率 -ΔH / R > 0 说明 ΔH < 0，反应放热。放热反应升高温度 T，1/T 减小，ln K 减小，K 减小，平衡逆向移动。平衡常数 K 仅与温度有关，压强改变不改变斜率。因此 C 正确。',
    },
    {
      id: 'nexus-var-3',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: '2NO₂(g) ⇌ N₂O₄(g) v-t 速率-时间图与勒夏特列移动',
      contextDescription:
        '对于反应 2NO₂(g) (红棕色) ⇌ N₂O₄(g) (无色) ΔH < 0，在 t₁ 时刻改变某一条件，v-t 图像中 v(正) 瞬间不变，v(逆) 瞬间增大，随后二者逐渐靠近并在 t₂ 时刻达到新平衡。',
      questionText: '在 t₁ 时刻改变的条件是（ ）',
      options: [
        {
          label: 'A',
          text: '升高温度',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '增大压强 (压缩体积)',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '增大 N₂O₄ 浓度',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '加入高效催化剂',
          isCorrect: false,
        },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：勒夏特列移动 v-t 图像判断核心：① 若某一速率瞬间不变而另一速率瞬间改变，说明改变的是单一产物/反应物的浓度突变；② 若两速率均瞬间跳跃，说明是温度、压强或催化剂。',
      detailedExplanation:
        '解析：t₁ 时刻 v(正) 瞬间不变，说明反应物 NO₂ 浓度未突变；v(逆) 瞬间增大，说明生成物 N₂O₄ 浓度瞬间增大。随后 v(逆) 逐渐减小，v(正) 逐渐增大，平衡逆向移动。因此改变条件为增大 N₂O₄ 浓度，选 C。',
    },
    {
      id: 'nexus-var-4',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: '压强与温度双因素对平衡转化率 α-T-P 交叉图像解析',
      contextDescription: '对于可逆气体反应 A(g) + 2B(g) ⇌ 2C(g) ΔH < 0，实验测得在压强 P₁ 与 P₂ 条件下 A 的平衡转化率 α 随温度 T 的变化规律为：相同温度下 P₁ 对应的 α 曲线始终位于 P₂ 上方，且随温度升高两条曲线均单调下降。',
      questionText: '下列关于 P₁ 与 P₂ 大小关系及曲线走向的说法正确的是（ ）',
      options: [
        { label: 'A', text: 'P₁ < P₂，升高温度平衡正向移动', isCorrect: false },
        { label: 'B', text: 'P₁ > P₂，升高温度 A 的平衡转化率 α 减小', isCorrect: true },
        { label: 'C', text: 'P₁ = P₂，压强改变对平衡无影响', isCorrect: false },
        { label: 'D', text: '该反应为吸热反应', isCorrect: false },
      ],
      modelAlignmentAnalysis: '【母题模型对齐】：考查“定一议二”读图原则：作垂直于 T 轴的线（同温下），由于正反应气体分子数减小（3➔2），增压平衡右移，α(A) 增大，故 P₁ > P₂。放热反应升温 α(A) 降低。',
      detailedExplanation: '根据正反应气体分子数减少，同温下增大压强平衡正向移动，A 的转化率升高，由已知同温下 P₁ 对应 α 更高，故 P₁ > P₂。放热反应升温平衡逆移，α 减小，B 项正确。',
    },
    {
      id: 'nexus-var-5',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: '压强平衡常数 Kp 分压计算公式代数推导',
      contextDescription: '在 T K、总压为 P 情况下，反应 N₂O₄(g) ⇌ 2NO₂(g) 达到平衡，N₂O₄ 的分解率为 α。',
      questionText: '该反应以平衡分压表示的压强平衡常数 Kp 计算表达式为：',
      options: [
        { label: 'A', text: 'Kp = (4α² · P) / (1 - α²)', isCorrect: true },
        { label: 'B', text: 'Kp = (2α · P) / (1 - α)', isCorrect: false },
        { label: 'C', text: 'Kp = α² · P / (1 - α)', isCorrect: false },
        { label: 'D', text: 'Kp = 4α · P / (1 + α)', isCorrect: false },
      ],
      modelAlignmentAnalysis: '【母题模型对齐】：设初始 n(N₂O₄) = 1，平衡时 n(N₂O₄) = 1-α, n(NO₂) = 2α，总摩尔数 n_tot = 1+α。分压 p(N₂O₄) = [(1-α)/(1+α)]P, p(NO₂) = [(2α)/(1+α)]P。Kp = p(NO²)² / p(N₂O₄) = 4α² P / (1-α²)。',
      detailedExplanation: '代入分压公式：Kp = p(NO₂)² / p(N₂O₄) = [ (2α/1+α)P ]² / [ (1-α/1+α)P ] = (4α² / 1-α²) P。故 A 项完全正确。',
    },
    {
      id: 'nexus-var-6',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: '吉布斯自由能 ΔG 方向判据与平行竞争反应选择性',
      contextDescription: '在催化加氢反应体系中存在两条平行路径：主反应生成目标烯烃 (Ea₁ = 42 kJ/mol, ΔH₁ = -45 kJ/mol)，副反应深度加氢生成烷烃 (Ea₂ = 88 kJ/mol, ΔH₂ = -135 kJ/mol)。',
      questionText: '下列关于该体系反应方向与动力学/热力学控制的说法正确的是：',
      options: [
        { label: 'A', text: '该体系中升高温度能同时提高主产物选择性与催化速率', isCorrect: false },
        { label: 'B', text: '主反应活化能较低，低温与高选择性催化剂条件下动力学主产物占优', isCorrect: true },
        { label: 'C', text: '若某反应 ΔH < 0 且 ΔS < 0，则在任意温度下均可自发进行', isCorrect: false },
        { label: 'D', text: '催化剂可改变副反应的平衡常数 Kp 从而彻底消除副产物', isCorrect: false },
      ],
      modelAlignmentAnalysis: '【母题模型对齐】：统一在“方向 (ΔG) · 速率 (Ea 动力学选择性) · 限度 (平衡与 K)”三维框架下析题。',
      detailedExplanation: '主反应活化能低于副反应，低温下 k₁/k₂ 比值更大（动力学控制）；升温会显著加速高活化能的副反应，使选择性下降。ΔH < 0, ΔS < 0 仅低温自发；催化剂不改变平衡常数，故 B 正确。',
    },
  ],
}
