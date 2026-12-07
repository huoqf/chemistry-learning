import type { ModelQuizData } from './types'

export const modelReactionPrincipleNexus: ModelQuizData = {
  modelId: 'model-reaction-principle-nexus',
  scoringSteps: [
    {
      id: 'nexus-step-1',
      title: '一、活化能与反应热计算',
      type: 'keywords',
      questionText:
        '在化学反应势能图谱中，正反应活化能为 $E_{a(\\text{正})}$，逆反应活化能为 $E_{a(\\text{逆})}$。请写出反应热 $\\Delta H$ 的计算公式，并指出当 $E_{a(\\text{正})} < E_{a(\\text{逆})}$ 时反应的吸放热性质：',
      formulaLatex: '\\Delta H = E_{a(\\text{正})} - E_{a(\\text{逆})}',
      revealFormulaAfterSubmit: true,
      placeholder: '输入公式与吸/放热结论...',
      correctAnswer: ['ΔH = Ea(正) - Ea(逆)', '放热', '放热反应'],
      requiredKeywordGroups: [['ΔH = Ea(正) - Ea(逆)', 'Ea(正) - Ea(逆)'], ['放热', '放热反应']],
      explanation:
        '根据能量守恒，反应热等于正反应活化能减去逆反应活化能。当 $E_{a(\\text{正})} < E_{a(\\text{逆})}$ 时，$\\Delta H < 0$，反应为放热反应。',
    },
    {
      id: 'nexus-step-2',
      title: '二、多步催化历程与决速步判定',
      type: 'keywords',
      questionText:
        '在多步催化反应历程中，决定整体反应速率的关键步骤被称为“决速步”。请说明决速步在能量图谱上的特征以及催化剂的作用本质：',
      formulaLatex: 'E_a(\\text{决速步}) = \\max(\\Delta E_{a1}, \\Delta E_{a2}, \\dots)',
      revealFormulaAfterSubmit: true,
      placeholder: '说明活化能最大与催化剂作用...',
      correctAnswer: ['活化能最大', '降低活化能', '改变反应历程', '决速步'],
      explanation:
        '多步反应中相对能垒 $\\Delta E_a$ 最高（即活化能最大）的步骤反应最慢，决定整体反应速率；催化剂通过改变反应路径、降低决速步的活化能来显著加快反应速率。',
    },
    {
      id: 'nexus-step-3',
      title: '三、升温时反应速率与平衡移动的表达',
      type: 'keywords',
      questionText:
        '对于放热反应 ($\\Delta H < 0$)，升高温度时正、逆反应速率的变化情况及平衡移动方向的规范化学表达为：',
      placeholder: '写出正逆速率均增大及 v逆 > v正...',
      correctAnswer: [
        '正逆反应速率均增大',
        'v逆大于v正',
        '逆向移动',
        '吸热方向',
      ],
      explanation:
        '升温使正、逆反应速率均增大，但吸热方向（逆反应）速率增大的程度大于放热方向（正反应）速率增大的程度，即 $v_{\\text{逆}} > v_{\\text{正}}$，平衡向吸热方向（逆向）移动。',
    },
    {
      id: 'nexus-step-4',
      title: '四、惰性气体对平衡移动的影响',
      type: 'keywords',
      questionText:
        '对于反应 $2\\mathrm{NO_2(g)} \\rightleftharpoons \\mathrm{N_2O_4(g)}$，充入惰性气体 (He) 时：① 恒温恒容条件下，平衡____移动；② 恒温恒压条件下，平衡____移动。',
      placeholder: '不移动 / 逆向移动...',
      correctAnswer: ['不移动', '逆向', '逆向移动'],
      requiredKeywordGroups: [['不移动', '不', '无影响'], ['逆向', '逆向移动']],
      explanation:
        '① 恒温恒容：充入 He 气，反应物和生成物的分压与浓度均未改变，$v_{\\text{正}} = v_{\\text{逆}}$，平衡不移动；② 恒温恒压：充入 He 气导致容器体积膨胀，各组分分压减小（相当于减压），平衡向气体分子数增大的逆反应方向移动。',
    },
    {
      id: 'nexus-step-5',
      title: '五、压强平衡常数 $K_p$ 计算',
      type: 'calculation',
      questionText:
        '在 $T\\text{ K}$ 时，体系总压为 $P_{\\text{总}}$。若反应 $\\mathrm{A(g)} \\rightleftharpoons 2\\mathrm{B(g)}$ 达平衡时 A 的物质的量分数为 $x_A$，B 的物质的量分数为 $x_B$。请给出 $K_p$ 的分压表达式：',
      formulaLatex:
        'K_p = \\frac{p^2(\\mathrm{B})}{p(\\mathrm{A})} = \\frac{(x_B \\cdot P_{\\text{总}})^2}{x_A \\cdot P_{\\text{总}}}',
      revealFormulaAfterSubmit: true,
      placeholder: '输入 Kp 表达式，如 (xB * P总)^2 / (xA * P总)...',
      correctAnswer: [
        '(xB * P总)^2 / (xA * P总)',
        '(xB * P)^2 / (xA * P)',
        '(xB)^2 * P总 / xA',
        '(xB)^2 * P / xA',
        '(xB * P_tot)^2 / (xA * P_tot)',
      ],
      explanation:
        '分压等于总压乘以物质的量分数 $p(i) = x_i \\cdot P_{\\text{总}}$。将 $p(\\mathrm{B}) = x_B \\cdot P_{\\text{总}}$ 和 $p(\\mathrm{A}) = x_A \\cdot P_{\\text{总}}$ 代入 $K_p = p^2(\\mathrm{B}) / p(\\mathrm{A})$ 整理即可得到。',
    },
    {
      id: 'nexus-step-6',
      title: '六、自由能判据 $\\Delta G$ 与自发反应方向',
      type: 'keywords',
      questionText:
        '反应 $\\mathrm{C(s)} + \\mathrm{CO_2(g)} \\rightleftharpoons 2\\mathrm{CO(g)}$ 的 $\\Delta H > 0$、$\\Delta S > 0$。请说明该反应能够自发进行的温度条件及公式依据：',
      formulaLatex: '\\Delta G = \\Delta H - T\\Delta S < 0',
      revealFormulaAfterSubmit: true,
      placeholder: '说明高温自发与 ΔG < 0...',
      correctAnswer: ['高温', 'ΔG<0', 'ΔH-TΔS<0'],
      explanation:
        '踩分点：根据 $\\Delta G = \\Delta H - T\\Delta S$，由于 $\\Delta H > 0$ 且 $\\Delta S > 0$，只有当温度足够高（$T > \\Delta H / \\Delta S$）使 $T\\Delta S > \\Delta H$ 时，$\\Delta G < 0$，反应方可自发进行。',
    },
    {
      id: 'nexus-step-7',
      title: '七、速率常数 $k_{\\text{正}}$、$k_{\\text{逆}}$ 与平衡常数 $K$ 关系',
      type: 'keywords',
      questionText:
        '对于可逆反应 $\\mathrm{A(g)} + \\mathrm{B(g)} \\rightleftharpoons \\mathrm{C(g)}$，正逆反应速率分别为 $v_{\\text{正}} = k_{\\text{正}}c(\\mathrm{A})c(\\mathrm{B})$、$v_{\\text{逆}} = k_{\\text{逆}}c(\\mathrm{C})$（已知信息公式 $\\ln k = -\\frac{E_a}{RT} + C$，其中 $R$、$C$ 为常数）。请写出平衡常数 $K$ 与 $k_{\\text{正}}$、$k_{\\text{逆}}$ 的关系，并说明 $\\ln k$ 对 $1/T$ 图像中斜率绝对值更大者对应的活化能高低：',
      formulaLatex: 'K = \\frac{k_{\\text{正}}}{k_{\\text{逆}}}',
      revealFormulaAfterSubmit: true,
      placeholder: '写出 K = k正/k逆 及活化能更大...',
      correctAnswer: ['K = k正 / k逆', 'k正/k逆', '活化能大', 'Ea大'],
      requiredKeywordGroups: [['K=k正/k逆', 'k正/k逆'], ['活化能大', '活化能更大', '活化能高', 'Ea大']],
      explanation:
        '达平衡时 $v_{\\text{正}} = v_{\\text{逆}}$，故 $K = k_{\\text{正}} / k_{\\text{逆}}$。在 $\\ln k$-$1/T$ 图像中，直线斜率为 $-E_a/R$，斜率绝对值更大代表活化能 $E_a$ 更大、受温度影响更显著。',
    },
    {
      id: 'nexus-step-8',
      title: '八、恒温恒容下密度 $\\rho$ 作为平衡标志的判据',
      type: 'keywords',
      questionText:
        '在恒温恒容密闭容器中，为什么反应 $2\\mathrm{NO_2(g)} \\rightleftharpoons \\mathrm{N_2O_4(g)}$ 的混合气体密度 $\\rho$ 不能作为平衡标志，而 $\\mathrm{C(s)} + \\mathrm{CO_2(g)} \\rightleftharpoons 2\\mathrm{CO(g)}$ 的混合气体密度 $\\rho$ 可以作为平衡标志？',
      placeholder: '说明气体总质量守恒/变化与容积不变...',
      correctAnswer: ['气体质量', '不变', '固体', '变量'],
      requiredKeywordGroups: [['气体质量', 'm气', '质量守恒'], ['固体', 'C(s)', '碳'], ['变量', '不变', '改变', '变化']],
      explanation:
        '根据 $\\rho = m_{\\text{气}}/V$，恒容下 $V$ 不变。全气相反应由质量守恒知 $m_{\\text{气}}$ 恒定，故 $\\rho$ 为恒量；而有固体 $\\mathrm{C(s)}$ 参与时，$m_{\\text{气}}$ 随反应进行改变，故 $\\rho$ 为变量，当 $\\rho$ 不再变化时即达到平衡。',
    },
  ],
  variantQuizzes: [
    {
      id: 'nexus-var-1',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: '$\\mathrm{CO_2}$ 加氢合成甲醇反应历程与活化能图谱',
      contextDescription:
        '$\\mathrm{CO_2}$ 催化加氢制甲醇的关键加氢历程中，表面中间体依次为 $*\\mathrm{HCOO}$ 与 $*\\mathrm{H_2CO}$（总反应 $\\mathrm{CO_2(g)}+3\\mathrm{H_2(g)} \\rightleftharpoons \\mathrm{CH_3OH(g)}+\\mathrm{H_2O(g)}$，$\\Delta H = -49.5\\text{ kJ/mol}$）：步 1（$*\\mathrm{CO_2} + *\\mathrm{H} \\to *\\mathrm{HCOO}$）过渡态 TS1 活化能 $E_{a1} = 45\\text{ kJ/mol}$；步 2（$*\\mathrm{HCOO} + 2*\\mathrm{H} \\to *\\mathrm{H_2CO} + *\\mathrm{OH}$）过渡态 TS2 活化能 $E_{a2} = 82\\text{ kJ/mol}$（相对能垒最高）。',
      questionText: '下列关于该反应历程与催化机理的说法正确的是（ ）',
      options: [
        { label: 'A', text: '使用 Cu/ZnO 催化剂降低了整体反应的 $\\Delta H$', isCorrect: false },
        { label: 'B', text: '决速步为活化能最大的步骤：$*\\mathrm{HCOO} + 2*\\mathrm{H} \\to *\\mathrm{H_2CO} + *\\mathrm{OH}$', isCorrect: true },
        { label: 'C', text: '升温能同等程度增大 TS1 和 TS2 的生成速率，且平衡不移动', isCorrect: false },
        { label: 'D', text: '加入催化剂后，逆反应的活化能不变', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：本题考查活化能山峰与多步过渡态 (TS)。催化剂只改变反应途径、同等降低正逆反应活化能，不改变反应始态和终态的能量差 $\\Delta H$；相对能垒 $E_a$ 最高的步骤为决速步。',
      detailedExplanation:
        '解析：A项，催化剂不能改变反应热 $\\Delta H$，错误；B项，由分步活化能数据可知步 2 相对能垒 ($E_{a2} = 82\\text{ kJ/mol}$) 最高，为决速步，正确；C项，该反应为放热反应，升温平衡逆向移动，错误；D项，加入催化剂同等降低正、逆反应活化能，逆反应活化能变小，错误。',
    },
    {
      id: 'nexus-var-2',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: '$\\ln K - 1/T$ 范特霍夫图谱与热力学推导',
      contextDescription:
        '在密闭容器中研究反应 $2\\mathrm{A(g)} \\rightleftharpoons \\mathrm{B(g)} + \\mathrm{C(g)}$ 的平衡常数 $K$ 随温度 $T$ 的变化，以 $\\ln K$ 对 $1/T$ 作图得到一条倾斜直线。',
      questionText: '已知直线斜率 $k > 0$。下列说法正确的是（ ）',
      options: [
        { label: 'A', text: '该反应为吸热反应 ($\\Delta H > 0$)', isCorrect: false },
        { label: 'B', text: '升高温度，平衡常数 $K$ 增大', isCorrect: false },
        { label: 'C', text: '该反应的 $\\Delta H < 0$，升高温度平衡向逆反应方向移动', isCorrect: true },
        { label: 'D', text: '增大压强，直线斜率 $k$ 增大', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：【信息题素材】范特霍夫线性关系 $\\ln K = -\\Delta H / (RT) + C$，斜率为 $-\\Delta H / R$。若斜率 $> 0$，则 $-\\Delta H / R > 0 \\Rightarrow \\Delta H < 0$（放热反应）。',
      detailedExplanation:
        '解析：斜率 $-\\Delta H / R > 0$ 说明 $\\Delta H < 0$，反应放热。放热反应升高温度 $T$，$1/T$ 减小，$\\ln K$ 减小，$K$ 减小，平衡逆向移动。平衡常数 $K$ 仅与温度有关，压强改变不改变斜率，故选 C。',
    },
    {
      id: 'nexus-var-3',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: '$2\\mathrm{NO_2(g)} \\rightleftharpoons \\mathrm{N_2O_4(g)}$ $v$-$t$ 速率-时间图与勒夏特列移动',
      contextDescription:
        '对于反应 $2\\mathrm{NO_2(g)}$ (红棕色) $\\rightleftharpoons \\mathrm{N_2O_4(g)}$ (无色) $\\Delta H < 0$，在 $t_1$ 时刻改变某一条件，$v$-$t$ 图像中 $v(\\text{正})$ 瞬间不变，$v(\\text{逆})$ 瞬间增大，随后二者逐渐靠近并在 $t_2$ 时刻达到新平衡。',
      questionText: '在 $t_1$ 时刻改变的条件是（ ）',
      options: [
        { label: 'A', text: '升高温度', isCorrect: false },
        { label: 'B', text: '增大压强 (压缩体积)', isCorrect: false },
        { label: 'C', text: '增大 $\\mathrm{N_2O_4}$ 浓度', isCorrect: true },
        { label: 'D', text: '加入高效催化剂', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：勒夏特列移动 $v$-$t$ 图像判断核心：① 若某一速率瞬间不变而另一速率瞬间改变，说明改变的是单一组分浓度突变；② 若两速率均瞬间跳跃，说明是温度、压强或催化剂。',
      detailedExplanation:
        '解析：$t_1$ 时刻 $v(\\text{正})$ 瞬间不变，说明反应物 $\\mathrm{NO_2}$ 浓度未突变；$v(\\text{逆})$ 瞬间增大，说明生成物 $\\mathrm{N_2O_4}$ 浓度瞬间增大。随后 $v(\\text{逆})$ 逐渐减小，$v(\\text{正})$ 逐渐增大，平衡逆向移动，选 C。',
    },
    {
      id: 'nexus-var-4',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: '压强与温度双因素对平衡转化率 $\\alpha$-$T$-$P$ 图像解析',
      contextDescription:
        '对于可逆气体反应 $\\mathrm{A(g)} + 2\\mathrm{B(g)} \\rightleftharpoons 2\\mathrm{C(g)}$ $\\Delta H < 0$，实验测得在压强 $P_1$ 与 $P_2$ 条件下 A 的平衡转化率 $\\alpha$ 随温度 $T$ 的变化规律为：相同温度下 $P_1$ 对应的 $\\alpha$ 曲线始终位于 $P_2$ 上方，且随温度升高两条曲线均单调下降。',
      questionText: '下列关于 $P_1$ 与 $P_2$ 大小关系及曲线走向的说法正确的是（ ）',
      options: [
        { label: 'A', text: '$P_1 < P_2$，升高温度平衡正向移动', isCorrect: false },
        { label: 'B', text: '$P_1 > P_2$，升高温度 A 的平衡转化率 $\\alpha$ 减小', isCorrect: true },
        { label: 'C', text: '$P_1 = P_2$，压强改变对平衡无影响', isCorrect: false },
        { label: 'D', text: '该反应为吸热反应', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：考查“定一议二”读图原则：作垂直于 $T$ 轴的线（同温下），由于正反应气体分子数减小 ($3 \\to 2$)，增压平衡右移，$\\alpha(\\mathrm{A})$ 增大，故 $P_1 > P_2$。放热反应升温 $\\alpha(\\mathrm{A})$ 降低。',
      detailedExplanation:
        '根据正反应气体分子数减少，同温下增大压强平衡正向移动，A 的转化率升高；已知同温下 $P_1$ 对应 $\\alpha$ 更高，故 $P_1 > P_2$。放热反应升温平衡逆移，$\\alpha$ 减小，B 项正确。',
    },
    {
      id: 'nexus-var-5',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: '压强平衡常数 $K_p$ 分压计算公式代数推导',
      contextDescription:
        '在 $T\\text{ K}$、总压为 $P$ 情况下，反应 $\\mathrm{N_2O_4(g)} \\rightleftharpoons 2\\mathrm{NO_2(g)}$ 达到平衡，$\\mathrm{N_2O_4}$ 的分解率为 $\\alpha$。',
      questionText: '该反应以平衡分压表示的压强平衡常数 $K_p$ 计算表达式为（ ）',
      options: [
        { label: 'A', text: '$K_p = \\frac{4\\alpha^2 \\cdot P}{1 - \\alpha^2}$', isCorrect: true },
        { label: 'B', text: '$K_p = \\frac{2\\alpha \\cdot P}{1 - \\alpha}$', isCorrect: false },
        { label: 'C', text: '$K_p = \\frac{\\alpha^2 \\cdot P}{1 - \\alpha}$', isCorrect: false },
        { label: 'D', text: '$K_p = \\frac{4\\alpha \\cdot P}{1 + \\alpha}$', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：设初始 $n(\\mathrm{N_2O_4}) = 1$，平衡时 $n(\\mathrm{N_2O_4}) = 1-\\alpha$，$n(\\mathrm{NO_2}) = 2\\alpha$，总物质的量 $n_{\\text{总}} = 1+\\alpha$。分压 $p(\\mathrm{N_2O_4}) = \\frac{1-\\alpha}{1+\\alpha}P$，$p(\\mathrm{NO_2}) = \\frac{2\\alpha}{1+\\alpha}P$。',
      detailedExplanation:
        '代入分压公式：$K_p = \\frac{p^2(\\mathrm{NO_2})}{p(\\mathrm{N_2O_4})} = \\frac{\\left(\\frac{2\\alpha}{1+\\alpha}P\\right)^2}{\\frac{1-\\alpha}{1+\\alpha}P} = \\frac{4\\alpha^2 \\cdot P}{1 - \\alpha^2}$。故 A 项完全正确。',
    },
    {
      id: 'nexus-var-6',
      yearProvince: '核心考点 · 情境变式',
      modelId: 'model-reaction-principle-nexus',
      title: '吉布斯自由能 $\\Delta G$ 方向判据与平行竞争反应选择性',
      contextDescription:
        '在催化加氢反应体系中存在两条平行路径：主反应生成目标烯烃 ($E_{a1} = 42\\text{ kJ/mol}$，$\\Delta H_1 = -45\\text{ kJ/mol}$)，副反应深度加氢生成烷烃 ($E_{a2} = 88\\text{ kJ/mol}$，$\\Delta H_2 = -135\\text{ kJ/mol}$)。',
      questionText: '下列关于该体系反应方向与动力学/热力学控制的说法正确的是（ ）',
      options: [
        { label: 'A', text: '该体系中升高温度能同时提高主产物选择性与催化速率', isCorrect: false },
        { label: 'B', text: '主反应活化能较低，低温与高选择性催化剂条件下动力学主产物占优', isCorrect: true },
        { label: 'C', text: '若某反应 $\\Delta H < 0$ 且 $\\Delta S < 0$，则在任意温度下均可自发进行', isCorrect: false },
        { label: 'D', text: '催化剂可改变副反应的平衡常数 $K_p$ 从而彻底消除副产物', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：统一在“方向 ($\\Delta G$) · 速率 ($E_a$ 动力学选择性) · 限度 (平衡与 $K$)”三维框架下析题。',
      detailedExplanation:
        '主反应活化能低于副反应，低温下 $k_1/k_2$ 比值更大（动力学控制）；升温会显著加速高活化能的副反应，使选择性下降。$\\Delta H < 0, \\Delta S < 0$ 仅低温自发；催化剂不改变平衡常数，故 B 正确。',
    },
    {
      id: 'nexus-var-7',
      yearProvince: '新高考压轴 · 速率常数双线',
      modelId: 'model-reaction-principle-nexus',
      title: '$\\ln k_{\\text{正}}$、$\\ln k_{\\text{逆}}$ 与 $1/T$ 双线交点综合推断',
      contextDescription:
        '某可逆反应 $\\mathrm{X(g)} + \\mathrm{Y(g)} \\rightleftharpoons \\mathrm{Z(g)}$ 的正、逆反应速率分别为 $v_{\\text{正}} = k_{\\text{正}}c(\\mathrm{X})c(\\mathrm{Y})$、$v_{\\text{逆}} = k_{\\text{逆}}c(\\mathrm{Z})$（已知信息公式 $\\ln k = -\\frac{E_a}{RT} + C$，其中 $R$、$C$ 为常数）。实验测得 $\\ln k_{\\text{正}}$ 与 $\\ln k_{\\text{逆}}$ 随 $1/T$ 变化的两条直线相交于点 M，且 $\\ln k_{\\text{逆}}$ 直线更陡峭（$|\\text{斜率}|_{\\text{逆}} > |\\text{斜率}|_{\\text{正}}$）。',
      questionText: '下列推断正确的是（ ）',
      options: [
        { label: 'A', text: '该反应的 $\\Delta H > 0$，属于吸热反应', isCorrect: false },
        { label: 'B', text: '正反应活化能大于逆反应活化能', isCorrect: false },
        { label: 'C', text: '点 M 对应的温度下，该反应的平衡常数 $K = 1$', isCorrect: true },
        { label: 'D', text: '升高温度时，$k_{\\text{正}}$ 增大的倍数大于 $k_{\\text{逆}}$ 增大的倍数', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：【信息题素材】根据 $K = k_{\\text{正}}/k_{\\text{逆}}$ 与信息公式斜率 $-E_a/R$：斜率绝对值更大者对应活化能更大。此处 $E_{a(\\text{逆})} > E_{a(\\text{正})}$，故 $\\Delta H = E_{a(\\text{正})} - E_{a(\\text{逆})} < 0$（放热）。',
      detailedExplanation:
        '点 M 为两线交点，即 $\\ln k_{\\text{正}} = \\ln k_{\\text{逆}}$，故 $k_{\\text{正}} = k_{\\text{逆}}$，平衡常数 $K = k_{\\text{正}}/k_{\\text{逆}} = 1$，C 正确；因 $|\\text{斜率}|_{\\text{逆}} > |\\text{斜率}|_{\\text{正}}$，故 $E_{a(\\text{逆})} > E_{a(\\text{正})}$，$\\Delta H < 0$（放热），升温逆速率增大倍数更大，A、B、D 均错误。',
    },
    {
      id: 'nexus-var-8',
      yearProvince: '新高考压轴 · 火山型曲线',
      modelId: 'model-reaction-principle-nexus',
      title: '相同反应时间实测转化率 vs 平衡转化率（火山型双曲线）',
      contextDescription:
        '向恒容密闭容器中充入一定量反应物发生放热可逆反应，在相同反应时间 $\\tau$ 内测得反应物实测转化率随温度 $T$ 先升高后降低（在 $T_0$ 处达到极大值，与理论平衡转化率曲线相交于 $T_0$）。',
      questionText: '关于该火山型转化率曲线的分析，错误的是（ ）',
      options: [
        { label: 'A', text: '温度低于 $T_0$ 时，反应未达到平衡状态，升温加快反应速率使实测转化率升高', isCorrect: false },
        { label: 'B', text: '温度高于 $T_0$ 时，反应已达到平衡状态，升温使平衡逆向移动导致转化率下降', isCorrect: false },
        { label: 'C', text: '在 $T_0$ 之前的任意温度下，正反应速率都小于逆反应速率', isCorrect: true },
        { label: 'D', text: '若改用高效催化剂，$T_0$ 点将向低温方向（左）移动', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：火山型曲线拐点 $T_0$ 是“未平衡态（动力学控制）”与“平衡态（热力学控制）”的分界点。拐点前反应仍向正方向进行，$v_{\\text{正}} > v_{\\text{逆}}$。',
      detailedExplanation:
        '$T_0$ 之前相同时间内未达平衡，反应持续正向进行，$v_{\\text{正}} > v_{\\text{逆}}$，C 项说 $v_{\\text{正}} < v_{\\text{逆}}$ 错误；高效催化剂加快低温段反应速率，使体系在更低温度即可于 $\\tau$ 时间内达平衡，故 $T_0$ 左移，D 正确。',
    },
    {
      id: 'nexus-var-9',
      yearProvince: '核心考点 · 平衡标志与投料比',
      modelId: 'model-reaction-principle-nexus',
      title: '恒容平衡标志判别与合成氨起始投料比规律',
      contextDescription:
        '在恒温恒容密闭容器中进行合成氨反应 $\\mathrm{N_2(g)} + 3\\mathrm{H_2(g)} \\rightleftharpoons 2\\mathrm{NH_3(g)}$ $\\Delta H < 0$。',
      questionText: '下列说法正确的是（ ）',
      options: [
        { label: 'A', text: '混合气体的密度不再随时间变化，说明反应已达平衡状态', isCorrect: false },
        { label: 'B', text: '单位时间内断裂 $1\\text{ mol }\\mathrm{N\\equiv N}$ 键同时生成 $2\\text{ mol }\\mathrm{NH_3}$，说明已达平衡', isCorrect: false },
        { label: 'C', text: '保持其他条件不变，增大 $n_0(\\mathrm{H_2})/n_0(\\mathrm{N_2})$，则 $\\mathrm{N_2}$ 平衡转化率增大，$\\mathrm{H_2}$ 平衡转化率减小', isCorrect: true },
        { label: 'D', text: '当 $n_0(\\mathrm{H_2})/n_0(\\mathrm{N_2}) = 5:1$ 时，平衡混合物中 $\\mathrm{NH_3}$ 的体积分数最大', isCorrect: false },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：恒容全气相反应 $\\rho = m_{\\text{气}}/V$ 始终不变，不能作平衡标志；增大一种反应物用量可提高另一反应物转化率，但自身转化率降低；按化学计量数比 ($3:1$) 投料时产物百分含量最大。',
      detailedExplanation:
        'A项，恒容全气相体系密度 $\\rho$ 恒定，不可作标志；B项，断 $\\mathrm{N\\equiv N}$ 与生成 $\\mathrm{NH_3}$ 均为正反应方向，任何时刻均成立；C项正确；D项，$\\mathrm{NH_3}$ 体积分数在化学计量数比 $n_0(\\mathrm{H_2})/n_0(\\mathrm{N_2}) = 3:1$ 时达到最大。',
    },
  ],
}
