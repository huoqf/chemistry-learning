/**
 * @file src/data/gaokaoFinale/hubei/2025-hubei-chem-9.ts
 * @description 2025 年湖北卷化学第 9 题（物质结构与晶胞 · SO₂ 长方体分子晶体晶胞）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025HubeiChem9: FinaleProblem = {
  id: '2025-hubei-chem-9',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2025,
  paper: '湖北卷',
  questionNumber: 9,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: 'SO₂ 长方体晶胞：分子取向、不等边长间距与 4 配位辨析',
  topic: 'structure-crystal',
  topicLabel: '物质结构与晶胞',
  difficulty: 4,
  textbookVersion: '2019 人教版（选择性必修二）',
  sourceDoc: '高考真题/湖北自主命题·化学/2025年高考化学试卷（湖北卷）（解析卷）.docx',
  sourcePages: '第 6 页',
  stem: [
    '$\\text{SO}_2$ 晶胞是长方体，边长 $a \\neq b \\neq c$，如图所示。下列说法正确的是',
    'A. 一个晶胞中含有 $4$ 个 $\\text{O}$ 原子',
    'B. 晶胞中 $\\text{SO}_2$ 分子取向相同',
    'C. $1$ 号和 $2$ 号 $\\text{S}$ 原子间的核间距为 $\\dfrac{\\sqrt{2}}{2}\\sqrt{a^2 + b^2}\\,\\text{pm}$',
    'D. 每个 $\\text{S}$ 原子周围与其等距且紧邻的 $\\text{S}$ 原子有 $4$ 个',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2025/q9-crystal.svg',
      alt: '2025 湖北卷第 9 题 SO₂ 长方体分子晶胞结构示意图',
      caption: '图 1：SO₂ 长方体晶胞（a ≠ b ≠ c，12 个棱心与 1 个体心排布 V 形 SO₂ 分子）',
    },
  ],
  officialAnswer: [
    '答案：D',
    '【逐项核对】',
    'A 错误：$\\text{SO}_2$ 分子位于长方体的 $12$ 条棱心和 $1$ 个体心，一个晶胞含 $12 \\times \\dfrac{1}{4} + 1 = 4$ 个 $\\text{SO}_2$ 分子，共含 $8$ 个 $\\text{O}$ 原子。',
    'B 错误：观察图中分子空间朝向（如顶面左棱 $1$ 号与顶面后棱 $2$ 号），各 $\\text{SO}_2$ 分子的 V 形取向不完全相同。',
    'C 错误：$1$ 号和 $2$ 号 $\\text{S}$ 原子分别位于顶面相邻两条棱的中点，其水平投影构成直角边为 $\\dfrac{a}{2}$ 和 $\\dfrac{b}{2}$ 的直角三角形，核间距为顶面对角线的一半：$\\sqrt{\\left(\\dfrac{a}{2}\\right)^2 + \\left(\\dfrac{b}{2}\\right)^2} = \\dfrac{1}{2}\\sqrt{a^2 + b^2}\\,\\text{pm}$。',
    'D 正确：以体心 $\\text{S}$ 原子为例，它到 $12$ 条棱中点 $\\text{S}$ 原子的距离分为三组（每组 $4$ 个）：$\\dfrac{1}{2}\\sqrt{a^2 + b^2}$、$\\dfrac{1}{2}\\sqrt{b^2 + c^2}$、$\\dfrac{1}{2}\\sqrt{a^2 + c^2}$。因题干明确 $a \\neq b \\neq c$，三组距离互不相等，因此距离最小（紧邻）且等距的 $\\text{S}$ 原子恰好只有 $4$ 个。',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2025 湖北卷解析卷（第 6 页）逐项核验：原图以纯净白底 SVG 矢量化重绘，清晰呈现 a≠b≠c 长方体、V 形 SO₂ 取向差异及 1/2 号标注。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '分子晶胞均摊计数与原子数换算',
          textbookModule: '选择性必修二',
          coreIdea: '晶胞内先数“分子个数”，再乘分子内原子数；严防把 $4$ 个 $\\text{SO}_2$ 误当作 $4$ 个 $\\text{O}$。',
          relatedRoute: '/gaokao-tool/model-crystal-3d-split',
          relatedRouteLabel: '打开晶胞拆分母题',
        },
        {
          name: '不等边长正交晶胞的紧邻数退化',
          textbookModule: '选择性必修二',
          coreIdea: '立方体（$a=b=c$）中体心到 $12$ 条棱心等距；一旦变为长方体（$a \\neq b \\neq c$），$12$ 个邻居立即裂分成 $4+4+4$ 三组不同距离。',
          relatedRoute: '/gaokao-tool/model-vsepr-hybrid-3d',
          relatedRouteLabel: '打开空间构型母题',
        },
      ],
      stitchingPoints: [
        '把“正交长方体 $a \\neq b \\neq c$”这一几何条件与“等距且紧邻配位数”精准绑定，反常识打破学生对“体心到棱心=12”的立方体思维定势。',
        '在 C 项故意把正确系数 $\\dfrac{1}{2}$ 换成极易混淆的 $\\dfrac{\\sqrt{2}}{2}$，测试是否真正动笔算了直角边为 $a/2$ 与 $b/2$。',
      ],
      disguises: [
        '画出一团密密麻麻的 V 形三原子分子，视觉干扰极强；其实数位置、算距离、判配位数都只需要盯住中心的灰色 $\\text{S}$ 原子。',
        'A 项“$4$ 个”是真实算出的 $\\text{SO}_2$ 分子数，故意偷换成“$\\text{O}$ 原子”挖坑。',
      ],
    },
    conditionTable: [
      {
        signal: '晶胞是长方体，边长 $a \\neq b \\neq c$',
        triggeredModel: '三轴不等长导致对称性降低',
        hiddenTrap: '照搬立方体经验，误判每个 $\\text{S}$ 周围紧邻等距 $\\text{S}$ 为 $12$ 个',
        firstAction: '把体心到 $12$ 条棱心的距离按平行棱方向分组：$4$ 个 $\\frac{1}{2}\\sqrt{a^2+b^2}$、$4$ 个 $\\frac{1}{2}\\sqrt{b^2+c^2}$、$4$ 个 $\\frac{1}{2}\\sqrt{a^2+c^2}$',
      },
      {
        signal: '一个晶胞中含有 $4$ 个 $\\text{O}$ 原子',
        triggeredModel: '分子计数与原子计数区分',
        hiddenTrap: '算出 $12 \\times \\frac{1}{4} + 1 = 4$ 就直接勾 A，忘了 $1$ 个 $\\text{SO}_2$ 含 $2$ 个 $\\text{O}$',
        firstAction: '写明：$4\\,\\text{SO}_2 \\Rightarrow 4\\,\\text{S}$、$8\\,\\text{O}$',
      },
      {
        signal: '$1$ 号和 $2$ 号 $\\text{S}$ 原子间的核间距',
        triggeredModel: '顶面相邻棱中点勾股定理',
        hiddenTrap: '误把 $1/2$ 写成 $\\sqrt{2}/2$（多乘了一个 $\\sqrt{2}$）',
        firstAction: '算式：$\\sqrt{(a/2)^2+(b/2)^2} = \\frac{1}{2}\\sqrt{a^2+b^2}$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '快速排除 A 与 B',
        scorePoint: '均摊法与分子取向读图',
        derivation:
          '$\\text{SO}_2$ 位于 $12$ 条棱心与 $1$ 个体心，分子数 $= 12 \\times \\dfrac{1}{4} + 1 = 4$，故 $\\text{O}$ 原子数 $= 4 \\times 2 = 8$（A 错误）。\n从图中直观可见，$1$ 号与 $2$ 号等位置的 $\\text{SO}_2$ 分子 V 形朝向并不相同（B 错误）。',
      },
      {
        id: 's2',
        title: '用勾股定理排查 C 项系数陷阱',
        scorePoint: '晶胞几何距离',
        derivation:
          '$1$ 号（左侧顶棱中点）与 $2$ 号（后侧顶棱中点）在同一顶平面内，两直角边分别为 $\\dfrac{a}{2}$ 和 $\\dfrac{b}{2}$，故核间距为：\n$$d = \\sqrt{\\left(\\frac{a}{2}\\right)^2 + \\left(\\frac{b}{2}\\right)^2} = \\frac{1}{2}\\sqrt{a^2 + b^2}\\,\\text{pm}$$\n比 C 项多出来的 $\\sqrt{2}$ 因子少了 $\\sqrt{2}$ 倍，故 C 错误。',
      },
      {
        id: 's3',
        title: '按三组坐标平面拆解体心到棱心的距离（判 D 正确）',
        scorePoint: '对称性破缺与配位数退化',
        isDecisiveMove: true,
        motivation:
          '为什么题目偏偏要强调一句 $a \\neq b \\neq c$？这不是废话！在正方体中，体心到全部 $12$ 条棱中点距离都是 $\\dfrac{\\sqrt{2}}{2}a$，所以紧邻数有 $12$；但一旦长宽高各不相等，三个截面长方形的对角线长度各不相同，只有**最小对角线**所在平面的 $4$ 条棱才是真正的“等距且紧邻”。',
        derivation:
          '仅看 $\\text{S}$ 原子中心位置，棱心与体心 $\\text{S}$ 属同一平移点阵、周围 $\\text{S}$ 原子排布环境完全相同，故以体心 $\\text{S}$ 原子 $\\left(\\dfrac{a}{2}, \\dfrac{b}{2}, \\dfrac{c}{2}\\right)$ 为代表即可。它到 $12$ 条棱心的距离恰分为三组，每组 $4$ 个：\n- 到 $4$ 条平行 $c$ 轴的棱心：$d_1 = \\dfrac{1}{2}\\sqrt{a^2 + b^2}$；\n- 到 $4$ 条平行 $a$ 轴的棱心：$d_2 = \\dfrac{1}{2}\\sqrt{b^2 + c^2}$；\n- 到 $4$ 条平行 $b$ 轴的棱心：$d_3 = \\dfrac{1}{2}\\sqrt{a^2 + c^2}$。\n因 $a \\neq b \\neq c$，三组距离互不相等，最小值唯一且只对应 $4$ 个 $\\text{S}$ 原子（D 正确）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先数清一个晶胞有几个 $\\text{SO}_2$ 分子，再注意 A 项问的是“$\\text{SO}_2$ 分子”还是“$\\text{O}$ 原子”？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '计算 $1$ 号和 $2$ 号 $\\text{S}$ 原子距离时，先画出顶面长方形标出两条邻边中点，用勾股定理直接算系数是 $\\frac{1}{2}$ 还是 $\\frac{\\sqrt{2}}{2}$？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '死死盯住题干“$a \\neq b \\neq c$”：体心到竖直、前后、左右三组各 4 条棱心的距离还相等吗？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '把体心到三组棱心的距离公式写齐，确认哪一个最小且有几个等距紧邻的 $\\text{S}$ 原子。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：换成底面是正方形的四方晶胞',
      statement:
        '如果该晶胞变为 $a = b < c$ 的四方长方体（其余位置不变），每个 $\\text{S}$ 原子周围与其等距且紧邻的 $\\text{S}$ 原子有几个？',
      oralRequirement:
        '只需口述比较三组距离大小后得到的紧邻数目。',
      referenceApproach:
        '此时 $d_1 = \\frac{1}{2}\\sqrt{a^2+a^2} = \\frac{\\sqrt{2}}{2}a$，而 $d_2 = d_3 = \\frac{1}{2}\\sqrt{a^2+c^2} > d_1$（因 $c>a$），故最短距离仍只对应 $4$ 个；若改为 $a=b>c$ 且满足 $\\frac{a}{\\sqrt{3}} < c < a$（不致上下相邻晶胞体心间距 $c$ 更短），最短距离由 $d_2=d_3$ 共同取得，紧邻数变成 $8$ 个（若 $c < \\frac{a}{\\sqrt{3}}$ 则最短距离为 $c$，紧邻数仅 $2$ 个）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道晶胞题特意把正方体换成了 $a \\neq b \\neq c$ 的长方体，这里面藏着全场最大彩蛋。我们先做基础热身：一个晶胞里有几个 $\\text{SO}_2$ 分子、几个 $\\text{O}$ 原子？',
    checkpoints: [
      {
        id: 'c1',
        title: '区分分子数与原子数',
        prompt: '12 个棱心加 1 个体心，一个晶胞共含多少个 SO₂ 分子？那有多少个 O 原子？A 项对不对？',
        expectedKeywords: ['4', '8', 'A', '错'],
        successFeedback: '稳得很！4 个分子就是 8 个 O 原子，A 项偷换了计数单位。',
        diagnostics: {
          missed_condition: '看清 A 项问的是“O 原子”而不是“SO₂ 分子”。',
          wrong_model: '棱心权重 1/4，体心权重 1；1 个 SO₂ 分子含 2 个 O 原子。',
          tool_conversion_stuck: '先算分子数 12×1/4+1=4，再乘 2 得 O 原子数。',
          calculation_slip: '4 个 SO₂ 含有 4×2=8 个 O 原子，不是 4 个。',
        },
      },
      {
        id: 'c2',
        title: '算准 1、2 号 S 原子间距',
        prompt: '1 号和 2 号 S 在顶面相邻两棱中点，直角边分别是 a/2 和 b/2，它们的距离表达式是什么？C 项对吗？',
        expectedKeywords: ['1/2', 'sqrt', 'C', '错', '根号'],
        successFeedback: '精准排雷！正确系数是 1/2 而不是 √2/2，C 项也错。',
        diagnostics: {
          missed_condition: '注意 1 号与 2 号都在顶面上，竖直高度差为 0。',
          wrong_model: '直角三角形两直角边是 a/2 和 b/2，直接用勾股定理开方即可。',
          tool_conversion_stuck: '把 (a/2)² + (b/2)² 提出公因式 1/4，再开根号出来就是 1/2。',
          calculation_slip: '根号 1/4 等于 1/2，千万不要把面对角线公式的 √2 误抄进来。',
        },
      },
      {
        id: 'c3',
        title: '理解不等边长下的 4 配位',
        prompt: '因 a≠b≠c，体心 S 到 12 条棱心的距离分成三组，每组几个？为什么等距且紧邻的只有 4 个？',
        expectedKeywords: ['4', '三组', '不相等', '最小', 'D'],
        successFeedback: '彻底打通！抓住了题干条件 a≠b≠c 的真正用意。',
        diagnostics: {
          missed_condition: '别忘了题干条件 a ≠ b ≠ c，不能当立方体算 12 个。',
          wrong_model: '体心到平行于 x、y、z 三方向的三组棱心距离公式各不相同。',
          tool_conversion_stuck: '三组距离分别是 √(a²+b²)/2、√(b²+c²)/2、√(a²+c²)/2，每组 4 条棱。',
          calculation_slip: '因为边长互不相等，三个数必有唯一最小值，对应 4 个 S 原子。',
        },
      },
    ],
    closingSummary: [
      '分子晶胞先算分子数（$4$）再乘下标算原子数（$8$ 个 $\\text{O}$），秒排 A 项偷换概念。',
      '顶面两相邻棱中点距离为 $\\frac{1}{2}\\sqrt{a^2+b^2}$，警惕 C 项多塞一个 $\\sqrt{2}$。',
      '长方体 $a \\neq b \\neq c$ 使体心到 $12$ 条棱心的距离裂分为三组（各 $4$ 个），最小距离唯一对应 $4$ 个紧邻 $\\text{S}$ 原子。',
    ],
    variantQuestion: '若把长方体改回正方体（$a=b=c$），每个 $\\text{S}$ 原子周围等距紧邻的 $\\text{S}$ 原子数目会恢复成多少？',
  },
}
