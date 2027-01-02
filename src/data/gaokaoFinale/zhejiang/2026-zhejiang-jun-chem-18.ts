/**
 * @file src/data/gaokaoFinale/zhejiang/2026-zhejiang-jun-chem-18.ts
 * @description 2026 年浙江 6 月选考化学第 18 题（化学反应原理 · GaN 膜制备、多重平衡与生长速率分析）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026ZhejiangJunChem18: FinaleProblem = {
  id: '2026-zhejiang-jun-chem-18',
  subject: 'chemistry',
  province: 'zhejiang',
  provinceLabel: '浙江卷',
  year: 2026,
  paper: '浙江6月卷',
  questionNumber: 18,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '镓基半导体 GaN 膜制备：精炼电解、平衡常数联立与表面吸附速率',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修一/二）',
  sourceDoc: '高考真题/2026/2026_化学_浙江6月_含参考答案.pdf',
  sourcePages: '原卷第 6 页 / 参考答案第 9 页',
  stem: [
    '镓（$\\text{Ga}$）在半导体领域有重要作用。',
    '使用化学气相沉积技术，可用含镓前驱体［如 $\\text{GaI}_3$、$\\text{Ga(CH}_3)_3$］制备 $\\text{GaN}$ 膜。',
    '已知：$\\text{Ga}$ 与 $\\text{Al}$ 同属于 $\\text{IIIA}$ 族元素，$\\text{Ga(OH)}_3$ 具有两性。',
    '请回答：',
    '（1）工业上制备高纯 $\\text{Ga}$ 所用装置示意图如图 1。',
    '阴极的电极反应式是 _______。',
    '（2）$\\text{Ga}$ 与 $\\text{HI}$ 反应的化学方程式如下：',
    '$\\text{Ga}(\\text{l}) + \\text{HI}(\\text{g}) \\rightleftharpoons \\text{GaI}(\\text{g}) + \\dfrac{1}{2}\\text{H}_2(\\text{g}) \\quad K_1 = 3.5 \\times 10^3$',
    '$\\text{Ga}(\\text{l}) + 3\\text{HI}(\\text{g}) \\rightleftharpoons \\text{GaI}_3(\\text{g}) + \\dfrac{3}{2}\\text{H}_2(\\text{g}) \\quad K_2 = 1.4 \\times 10^4$',
    '$\\text{GaI}(\\text{g}) + 2\\text{HI}(\\text{g}) \\rightleftharpoons \\text{GaI}_3(\\text{g}) + \\text{H}_2(\\text{g}) \\quad K_3$',
    '$K_3 =$ _______。',
    '（3）某研究小组将 $\\text{GaI}_3$ 转化为 $\\text{Ga(CH}_3)_3$，并将其用于 $\\text{GaN}$ 膜的制备。',
    '$\\text{GaN}$ 膜的生长机理如下：',
    'I. $\\text{NH}_3$ 在基底上吸附，形成 $\\text{N}$ 层；',
    'II. $\\text{Ga(CH}_3)_3$ 在层上吸附、反应，形成层，并释放 $\\text{CH}_4$；',
    'III. 交替吸附、反应，形成 $\\text{N}$ 层和 $\\text{Ga}$ 层，不断生长增厚，形成空间网状结构的 $\\text{GaN}$ 膜。',
    '相关反应的化学方程式：$\\text{Ga(CH}_3)_3(\\text{g}) + \\text{NH}_3(\\text{g}) = \\text{GaN}(\\text{s}) + 3\\text{CH}_4(\\text{g}) \\quad \\Delta H < 0$',
    '① $\\text{Ga(CH}_3)_3$ 的空间结构名称是 _______（将 $\\text{CH}_3$ 视为整体）。',
    '② $\\text{Ga(CH}_3)_3$ 在空气中易自燃，其在 $\\text{O}_2$ 中充分燃烧的化学方程式是 _______。',
    '③ 某同学推测：$\\text{GaN}$ 膜的空间网状结构中，能体现其成键结构的片段如图 2。图中结构不合理之处是 _______。',
    '④ 常温下，$\\text{Ga(CH}_3)_3(\\text{g})$ 与 $\\text{NH}_3(\\text{g})$ 混合没有得到 $\\text{GaN}$，可能原因是 _______（写两条）。',
    '⑤ 步骤 III，一定条件下，$\\text{GaN}$ 膜生长速率与膜生长温度的关系如图 3，从化学反应原理角度分析原因 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/zhejiang/2026-jun/q18-fig1-cell.svg',
      alt: '2026 浙江 6 月卷第 18 题图 1 电解精炼制备高纯 Ga 装置图',
      caption: '图 1：NaOH 浓溶液中电解精炼制备高纯 Ga 装置示意图',
    },
    {
      src: 'gaokao-papers/zhejiang/2026-jun/q18-fig2-gan.svg',
      alt: '2026 浙江 6 月卷第 18 题图 2 某同学推测的 GaN 成键片段',
      caption: '图 2：某同学推测的 GaN 空间网状结构成键片段',
    },
    {
      src: 'gaokao-papers/zhejiang/2026-jun/q18-fig3-rate.svg',
      alt: '2026 浙江 6 月卷第 18 题图 3 GaN 膜生长速率与温度关系曲线',
      caption: '图 3：GaN 膜生长速率随膜生长温度变化曲线',
    },
  ],
  officialAnswer: [
    '（1）$[\\text{Ga(OH)}_4]^- + 3\\text{e}^- = \\text{Ga} + 4\\text{OH}^-$（注：旧教材等价写法 $\\text{GaO}_2^- + 2\\text{H}_2\\text{O} + 3\\text{e}^- = \\text{Ga} + 4\\text{OH}^-$ 亦可）',
    '（2）$4$（或 $4.0$）',
    '（3）① 平面三角形；② $2\\text{Ga(CH}_3)_3 + 12\\text{O}_2 = \\text{Ga}_2\\text{O}_3 + 6\\text{CO}_2 + 9\\text{H}_2\\text{O}$；③ $\\text{Ga}$ 上只画了三条键（不符合 $\\text{Ga}$ 和 $\\text{N}$ 的原子个数比为 $1:1$）；④ 反应活化能高；两者易形成稳定的配位加合物中间体；⑤ 温度过高，使反应物在基底表面的吸附量减少，反应物浓度降低，导致 $\\text{GaN}$ 膜生长速率减小（膜厚度较小）',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026_化学_浙江6月_含参考答案.pdf（原卷第 6 页 / 参考答案第 9 页）逐项核验：第(1)问主写现行 2019 人教版规范写法 [Ga(OH)₄]⁻，并备注旧写法 GaO₂⁻ 对照口径；第(2)问 K₃=K₂/K₁=1.4×10⁴/(3.5×10³)=4.0；第(3)②原子守恒验算：Ga 2=2、C 6=6、H 18=18、O 24=3+12+9=24 完全守恒。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '电解精炼阴极电极反应与两性配离子',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '类比 $\\text{Al}$ 在强碱中存在形式 $[\\text{Al(OH)}_4]^-$，精炼高纯 $\\text{Ga}$ 时阴极由 $[\\text{Ga(OH)}_4]^-$ 得电子还原析出。',
          relatedRoute: '/gaokao-tool/model-electrochemical-twin',
          relatedRouteLabel: '打开双池对比母题',
        },
        {
          name: '多重平衡常数代数运算与高温吸附速率',
          textbookModule: '选择性必修一',
          coreIdea: '方程相减对应平衡常数相除（$K_3 = K_2 / K_1$）；高温下表面吸附量下降导致“逆常理”速率降低。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开反应原理综合母题',
        },
        {
          name: 'VSEPR 空间构型与晶格四配位对称性',
          textbookModule: '选择性必修二',
          coreIdea: '$\\text{Ga}$ 有 3 个价电子，在 $\\text{Ga(CH}_3)_3$ 中无孤电子对呈平面三角形；在 $\\text{GaN}$ 空间网状结构中 $\\text{Ga}:\\text{N}=1:1$，二者配位数必同为 4。',
          relatedRoute: '/gaokao-tool/model-vsepr-hybrid-3d',
          relatedRouteLabel: '打开立体构型母题',
        },
      ],
      stitchingPoints: [
        '将同族元素“$\\text{Ga}$ 与 $\\text{Al}$ 相似”贯穿第（1）问 $[\\text{Ga(OH)}_4]^-$ 电极式与第（3）③ $\\text{GaN}$ 四配位空轨道接受 $\\text{N}$ 孤电子对成键。',
        '用图 3“升温反而降速”的反常识现象，倒逼学生跳出“温度越高越快”的定势，回到表面吸附平衡（放热过程升温解吸）。',
      ],
      disguises: [
        '以半导体气相沉积（CVD）为前沿背景，核心考点却完全落在基础平衡常数除法、配位数对称性与燃烧配平。',
      ],
    },
    conditionTable: [
      {
        signal: '已知 $\\text{Ga}$ 与 $\\text{Al}$ 同属 $\\text{IIIA}$ 族，$\\text{NaOH}$ 浓溶液精炼',
        triggeredModel: '阴极还原与两性元素配离子写法',
        hiddenTrap: '把阴极电解液离子误写为 $\\text{Ga}^{3+}$',
        firstAction: '强碱中 $\\text{Ga}$ 主要以 $[\\text{Ga(OH)}_4]^-$ 存在，阴极得 $3\\text{e}^-$ 生成 $\\text{Ga}$ 和 $4\\text{OH}^-$',
      },
      {
        signal: '目标方程 $\\text{GaI}(\\text{g}) + 2\\text{HI}(\\text{g}) \\rightleftharpoons \\text{GaI}_3(\\text{g}) + \\text{H}_2(\\text{g})$',
        triggeredModel: '方程相减 → 平衡常数相除',
        hiddenTrap: '误把 $K_2$ 与 $K_1$ 相减或相乘',
        firstAction: '确认目标 = 反应 2 − 反应 1，故 $K_3 = \\dfrac{K_2}{K_1} = \\dfrac{1.4\\times 10^4}{3.5\\times 10^3} = 4.0$',
      },
      {
        signal: '图 2 中 $\\text{Ga}$ 连 3 键、$\\text{N}$ 连 4 键',
        triggeredModel: '晶体化学式原子比与配位数守恒',
        hiddenTrap: '只盯着价电子数误以为 $\\text{Ga}$ 只能形成 3 条键',
        firstAction: '由化学式 $\\text{GaN}$ 得 $n(\\text{Ga}):n(\\text{N})=1:1$，因此 $\\text{Ga}$ 的配位数也必须等于 4（接受 $\\text{N}$ 的孤电子对）',
      },
      {
        signal: '图 3：900–1050℃ 升温，膜生长速率反而下降',
        triggeredModel: '表面吸附平衡移动影响反应速率',
        hiddenTrap: '误答“催化剂失活”（本体系无外加固体催化剂，基底直接参与交替吸附）',
        firstAction: '从“升温不利于放热的表面吸附 → 反应物浓度减小 → 速率下降”作答',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '类比 Al 书写阴极电极式并计算 $K_3$',
        scorePoint: '两性金属电化学 + 多重平衡常数',
        derivation:
          '① $\\text{Ga}$ 与 $\\text{Al}$ 同族，在浓 $\\text{NaOH}$ 中以 $[\\text{Ga(OH)}_4]^-$ 存在；阴极发生还原反应生成高纯 $\\text{Ga}$：\n$$[\\text{Ga(OH)}_4]^- + 3\\text{e}^- = \\text{Ga} + 4\\text{OH}^-$$\n（旧教材等价写法 $\\text{GaO}_2^- + 2\\text{H}_2\\text{O} + 3\\text{e}^- = \\text{Ga} + 4\\text{OH}^-$ 亦可）\n② 方程（2）− 方程（1）即得目标方程，故：\n$$K_3 = \\frac{K_2}{K_1} = \\frac{1.4 \\times 10^4}{3.5 \\times 10^3} = 4.0$$',
      },
      {
        id: 's2',
        title: '判定构型、配平自燃方程并指出图 2 缺陷',
        scorePoint: 'VSEPR + 配位键与配位数对称',
        isDecisiveMove: true,
        motivation:
          '很多同学看见 $\\text{Ga}$ 只有 3 个价电子就觉得“图 2 里 Ga 连 3 键没毛病”。其实只要对照化学式 $\\text{GaN}$ 里 Ga 和 N 的个数比是 $1:1$，就知道两者在空间网状晶体里的成键条数必须完全相等——N 连 4 键，Ga 就绝不能只连 3 键！',
        derivation:
          '① $\\text{Ga(CH}_3)_3$ 中 Ga 形成 3 个 $\\sigma$ 键且无孤电子对，空间结构为**平面三角形**。\n② 充分燃烧生成 $\\text{Ga}_2\\text{O}_3$、$\\text{CO}_2$ 和 $\\text{H}_2\\text{O}$，配平得：\n$$2\\text{Ga(CH}_3)_3 + 12\\text{O}_2 = \\text{Ga}_2\\text{O}_3 + 6\\text{CO}_2 + 9\\text{H}_2\\text{O}$$\n③ 图 2 中 **Ga 上只画了三条键**（不符合 Ga 与 N 原子个数比为 $1:1$，两者均应形成 4 条键）。',
      },
      {
        id: 's3',
        title: '解释常温不反应与高温生长速率反常下降',
        scorePoint: '活化能与表面吸附竞争',
        isDecisiveMove: true,
        motivation:
          '高温下生长速率不升反降，切忌顺嘴写“催化剂中毒”。回到题干生长机理 III：反应前 $\\text{NH}_3$ 和 $\\text{Ga(CH}_3)_3$ 必须先“吸附”在表面，而高温会促进脱附，导致表面有效反应物浓度骤降。',
        derivation:
          '④ 常温混合未得 $\\text{GaN}$ 的两条可能原因：反应活化能高（速率极慢）；两者易形成稳定的配位加合物中间体（阻碍进一步脱甲烷成网）。\n⑤ 步骤 III 升温至 $900\\text{–}1050\\,^\\circ\\text{C}$ 时，温度过高使反应物在基底表面的吸附量减少、表面反应物浓度降低（且总反应 $\\Delta H < 0$，高温不利于反应），导致 $\\text{GaN}$ 膜生长速率减小。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '已知 $\\text{Ga}$ 与 $\\text{Al}$ 同族且 $\\text{Ga(OH)}_3$ 具有两性，它在浓 $\\text{NaOH}$ 溶液中主要以什么阴离子形式存在？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '仔细观察目标方程 $\\text{GaI} + 2\\text{HI} \\rightleftharpoons \\text{GaI}_3 + \\text{H}_2$：它是前两个方程相加还是相减得到的？对应的 $K$ 怎么算？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '数一数图 2 中 Ga 周围有几条键、N 周围有几条键？这与 $\\text{GaN}$ 化学式里的原子比 $1:1$ 矛盾吗？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查燃烧方程式 $2\\text{Ga(CH}_3)_3 + 12\\text{O}_2$ 的氧原子数：右边 $\\text{Ga}_2\\text{O}_3(3) + 6\\text{CO}_2(12) + 9\\text{H}_2\\text{O}(9)$ 等于 24 吗？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：判断 Ga(CH₃)₃ 与 NH₃ 加合物的键型',
      statement:
        '常温下平面三角形的 $\\text{Ga(CH}_3)_3$ 与三角锥形的 $\\text{NH}_3$ 混合极易形成 $1:1$ 稳定中间体，请口述该中间体中 $\\text{Ga}$ 与 $\\text{N}$ 之间形成的是什么化学键？此时 $\\text{Ga}$ 的杂化方式如何变化？',
      oralRequirement:
        '只需口述：（1）谁提供孤电子对、谁提供空轨道；（2）$\\text{Ga}$ 的杂化类型变化。',
      referenceApproach:
        '$\\text{N}$ 原子提供孤电子对，$\\text{Ga}$ 原子提供空 p 轨道，二者形成**配位键**；形成配位键后 $\\text{Ga}$ 周围 $\\sigma$ 键数由 3 增至 4，杂化方式由 $sp^2$ 转变为 $sp^3$。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先过关精炼电解和平衡常数：浓 $\\text{NaOH}$ 中阴极还原析出 $\\text{Ga}$ 的电极式怎么写？再算出 $K_3$。',
    checkpoints: [
      {
        id: 'c1',
        title: '阴极电极反应式与 K₃ 计算',
        prompt: '类比 Al 写出阴极析出高纯 Ga 的电极反应式（用 $[\\text{Ga(OH)}_4]^-$），并计算 $K_3 = K_2 / K_1$。',
        expectedKeywords: ['Ga(OH)4', '3e-', '4OH-', '4'],
        successFeedback: '非常精准！电极式规范且 K₃ = 4.0 一次算对。',
        diagnostics: {
          missed_condition: '溶液为浓 $\\text{NaOH}$，因此溶液中不存在大量游离 $\\text{Ga}^{3+}$。',
          wrong_model: '两个化学方程式相减，对应的平衡常数应该相除而不是相减。',
          tool_conversion_stuck: '参考 $[\\text{Al(OH)}_4]^- + 3\\text{e}^- = \\text{Al} + 4\\text{OH}^-$ 替换元素符号即可。',
          calculation_slip: '检查指数：$1.4 \\times 10^4 \\div (3.5 \\times 10^3) = 14 \\div 3.5 = 4.0$。',
        },
      },
      {
        id: 'c2',
        title: '构型判断、自燃配平与图 2 找茬',
        prompt: '说出 $\\text{Ga(CH}_3)_3$ 的空间结构名称，并指出图 2 中 GaN 片段的结构不合理之处。',
        expectedKeywords: ['平面三角形', '三条键', '1:1'],
        successFeedback: '眼力极好！配位数与化学式 1:1 对应这一铁律抓得很死。',
        diagnostics: {
          missed_condition: '$\\text{Ga}$ 属第 IIIA 族，最外层只有 3 个电子，在 $\\text{Ga(CH}_3)_3$ 中没有孤电子对。',
          wrong_model: '不要被 Ga 的 3 个价电子迷惑，网状晶体中 N 有 4 条键，按 1:1 比例 Ga 也必须有 4 条键。',
          tool_conversion_stuck: '先数 Ga 周围画了几根线（3 根），再数 N 周围几根（4 根），对比原子比即可。',
          calculation_slip: '无需计算，确认答出“平面三角形”和“Ga 上只画了三条键”。',
        },
      },
      {
        id: 'c3',
        title: '解析高温膜生长速率反常下降原因',
        prompt: '看图 3，为什么膜生长温度从 900 ℃ 升到 1050 ℃ 时，GaN 膜生长速率反而下降？',
        expectedKeywords: ['吸附', '减少', '浓度'],
        successFeedback: '三关全过！已经完全克服了“高温一定加速”的思维定势。',
        diagnostics: {
          missed_condition: '回看题干生长机理 III：反应前提是气体在基底表面交替吸附。',
          wrong_model: '这里没有外加酶或易失活催化剂，下降主因是高温不利于表面吸附。',
          tool_conversion_stuck: '按“温度过高 → 吸附减少 → 表面反应物浓度降低 → 速率减小”写因果链。',
          calculation_slip: '无需计算，确保把“吸附减少”这个核心词写清楚。',
        },
      },
    ],
    closingSummary: [
      '同族类比是解决陌生金属（如 Ga 类比 Al）最强武器，强碱溶液里优先写 $[\\text{Ga(OH)}_4]^-$。',
      '晶体片段“找茬题”优先核对配位数之比是否等于化学式原子个数之比（GaN 必为 4:4）。',
      '气固表面反应出现“升温反降速”，第一时间想到“高温不利于放热吸附导致表面浓度下降”。',
    ],
    variantQuestion:
      '如果第（2）问改为计算逆反应 $\\text{GaI}_3(\\text{g}) + \\text{H}_2(\\text{g}) \\rightleftharpoons \\text{GaI}(\\text{g}) + 2\\text{HI}(\\text{g})$ 的平衡常数，数值是多少？',
  },
}
