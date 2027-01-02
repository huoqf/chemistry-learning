/**
 * @file src/data/gaokaoFinale/hubei/2025-hubei-chem-15.ts
 * @description 2025 年湖北卷化学第 15 题（电化学双池与膜 · Fe³⁺/Fe²⁺ 配离子电化学制冷循环系统）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025HubeiChem15: FinaleProblem = {
  id: '2025-hubei-chem-15',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2025,
  paper: '湖北卷',
  questionNumber: 15,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '电化学制冷循环系统：电极极性、温度高低与稳定性辨析陷阱',
  topic: 'electrochemistry',
  topicLabel: '电化学双池与膜',
  difficulty: 5,
  textbookVersion: '2019 人教版（选择性必修一）',
  sourceDoc: '高考真题/湖北自主命题·化学/2025年高考化学试卷（湖北卷）（解析卷）.docx',
  sourcePages: '第 10–11 页',
  stem: [
    '某电化学制冷系统的装置如图所示。$[\\text{Fe(H}_2\\text{O)}_6]^{3+}$ 和 $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$ 在电极上发生相互转化，伴随着热量的吸收或释放，经由泵推动电解质溶液的循环流动（① → ② → ③ → ④ → ①）实现制冷。装置只通过热交换区域 $\\text{I}$ 和 $\\text{II}$ 与环境进行传热，其他区域绝热。下列描述错误的是',
    'A. 阴极反应为 $[\\text{Fe(H}_2\\text{O)}_6]^{3+} + \\text{e}^- = [\\text{Fe(H}_2\\text{O)}_6]^{2+}$',
    'B. 已知 ② 处的电解液温度比 ① 处的低，可推断 $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$ 比 $[\\text{Fe(H}_2\\text{O)}_6]^{3+}$ 稳定',
    'C. 多孔隔膜可以阻止阴极区和阳极区间的热交换',
    'D. 已知电子转移过程非常快，物质结构来不及改变。热效应主要来自于电子转移后 $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$ 和 $[\\text{Fe(H}_2\\text{O)}_6]^{3+}$ 离子结构的改变',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2025/q15-cell.svg',
      alt: '2025 湖北卷第 15 题电化学制冷双室循环系统示意图',
      caption: '图 1：由电源、多孔隔板双室电解槽、热交换区域 I/II 与循环泵组成的电化学制冷系统',
    },
  ],
  officialAnswer: [
    '答案：B',
    '【逐项核对】',
    'A 正确：由图中电极旁弧线箭头可知，右侧电极上 $[\\text{Fe(H}_2\\text{O)}_6]^{3+}$ 转化为 $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$，铁元素由 $+3$ 价降为 $+2$ 价，得电子发生还原反应，故右侧为阴极，反应式为 $[\\text{Fe(H}_2\\text{O)}_6]^{3+} + \\text{e}^- = [\\text{Fe(H}_2\\text{O)}_6]^{2+}$。',
    'B 错误：② 处温度比 ① 处低，仅能说明阴极区该半反应 $[\\text{Fe(H}_2\\text{O)}_6]^{3+} + \\text{e}^- = [\\text{Fe(H}_2\\text{O)}_6]^{2+}$ 在通电过程中表现为吸热，无法据此推断 $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$ 与 $[\\text{Fe(H}_2\\text{O)}_6]^{3+}$ 的相对稳定性。',
    'C 正确：多孔隔板可阻止阴极区和阳极区溶液发生对流混合，从而阻断两极区间通过液体流动产生热交换（保证冷热分离实现制冷循环）。',
    'D 正确：由于电子转移极快，瞬间核位置与配体结构来不及改变，随后新生成的 $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$ 与 $[\\text{Fe(H}_2\\text{O)}_6]^{3+}$ 会因电荷密度不同而发生配位键长及溶剂化壳层的结构重组，这正是该体系宏观热效应的主要来源。',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2025 湖北卷解析卷（第 10–11 页）核验：配图以纯净白底 SVG 矢量化重绘，清晰标出循环方向 ①→②→③→④→① 与泵方向。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '电解池阴阳极判别（升氧失/降还阴）',
          textbookModule: '选择性必修一',
          coreIdea: '不看电源正负极标签，直接由图中电极表面物质化合价升降判定阴阳极：左侧 $+2 \\to +3$ 为阳极，右侧 $+3 \\to +2$ 为阴极。',
          relatedRoute: '/gaokao-tool/model-electrochemical-twin',
          relatedRouteLabel: '打开电化学双池母题',
        },
        {
          name: '吸放热与物质能量/稳定性关系',
          textbookModule: '选择性必修一',
          coreIdea: '绝热区域电解液温度降低只说明该通电半反应表现为吸热，涉及电子转移与外加电源驱动，无法据此推断两种配离子的相对稳定性。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开反应热与能量母题',
        },
      ],
      stitchingPoints: [
        '将“电化学双室电解槽”与“热化学能量高低判断”以及“制冷热循环工程设计”跨模块拼接。',
        '利用题图隐去电源正负极符号的技巧，逼迫学生严格依据物质转化箭头定阴阳极，再用“② 比 ① 温度低”直接反向检验能量-稳定性逻辑。',
      ],
      disguises: [
        'D 项出现“电子转移非常快，结构来不及改变”的现代物理化学新信息，容易把学生吓住而怀疑 D 错误；其实题干给了这句话就等于铺好了台阶，只需顺着推理即可判断 D 合理。',
        'B 项最阴险：利用学生生活中“温度低=能量低=更稳定”的语感偷换概念——混淆了“**溶液温度降低**”与“**产物自身能量低**”！',
      ],
    },
    conditionTable: [
      {
        signal: '右室箭头 $[\\text{Fe(H}_2\\text{O)}_6]^{3+} \\to [\\text{Fe(H}_2\\text{O)}_6]^{2+}$',
        triggeredModel: '电解池阴阳极判定',
        hiddenTrap: '因为图底电源没画“+”、“-”号而卡住',
        firstAction: '标铁价态：$+3 \\to +2$ 降价得电子 → 右侧为阴极，左侧 $+2 \\to +3$ 为阳极',
      },
      {
        signal: '装置绝热，② 处电解液温度比 ① 处低',
        triggeredModel: '溶液吸热制冷 vs 物质相对能量',
        hiddenTrap: '把“溶液变冷”误等同于“生成物更稳定”',
        firstAction: '写因果：溶液变冷仅说明阴极半反应在通电中表现为吸热，不能据此推断两种配离子的相对稳定性',
      },
      {
        signal: '两极间设多孔隔板，分别接热交换区 I 和 II',
        triggeredModel: '防止两极液对流混合与串热',
        hiddenTrap: '误以为多孔隔板只允许电子通过（隔板通离子不通电子）',
        firstAction: '确认隔板既维持离子导通，又阻止冷热液体对流混合',
      },
      {
        signal: '电子转移极快，物质结构来不及改变',
        triggeredModel: '题干新信息正向推理',
        hiddenTrap: '因为没学过结构重组机理就主观疑心 D 项超纲报错',
        firstAction: '顺着信息走：瞬间结构不变 → 热效应来自反应后离子电荷变化引发的结构重组',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '由箭头的价态升降锁定阴阳极',
        scorePoint: '电极反应式书写',
        derivation:
          '虽然电源未标正负极，但图中给出了两个极室的转化方向：\n- 左侧：$[\\text{Fe(H}_2\\text{O)}_6]^{2+} \\to [\\text{Fe(H}_2\\text{O)}_6]^{3+}$，Fe 由 $+2$ 升至 $+3$，失电子发生氧化反应，为阳极；\n- 右侧：$[\\text{Fe(H}_2\\text{O)}_6]^{3+} \\to [\\text{Fe(H}_2\\text{O)}_6]^{2+}$，Fe 由 $+3$ 降至 $+2$，得电子发生还原反应，为阴极。\n故阴极反应为 $[\\text{Fe(H}_2\\text{O)}_6]^{3+} + \\text{e}^- = [\\text{Fe(H}_2\\text{O)}_6]^{2+}$（A 正确）。',
      },
      {
        id: 's2',
        title: '拆穿“温度低=产物更稳定”的语感陷阱',
        scorePoint: '吸放热与稳定性判别（胜负手）',
        isDecisiveMove: true,
        motivation:
          '看到“② 处温度比 ① 处低”，很多人脑海里会瞬间蹦出“温度低说明稳定”——这是最危险的语感混淆！**温度降低的是电解液**，它只说明阴极区该半反应在通电过程中从溶液吸热。涉及电子转移与外加电源驱动，仅凭溶液降温绝不能判断 $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$ 与 $[\\text{Fe(H}_2\\text{O)}_6]^{3+}$ 谁更稳定。',
        derivation:
          '溶液从 ① 流向右室阴极区到 ②，温度降低，仅能说明阴极半反应 $[\\text{Fe(H}_2\\text{O)}_6]^{3+} + \\text{e}^- = [\\text{Fe(H}_2\\text{O)}_6]^{2+}$ 在通电过程中表现为**吸热**。由于该半反应伴随电子转移与外加电源输入，无法据此推断 $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$ 比 $[\\text{Fe(H}_2\\text{O)}_6]^{3+}$ 更稳定（B 错误）。',
      },
      {
        id: 's3',
        title: '复核隔板功能与新信息热效应来源',
        scorePoint: '装置功能与信息解读',
        derivation:
          'C 项：多孔隔板分隔冷热两室液体，阻止阴极冷液和阳极热液对流混合而发生热交换（C 正确）。\nD 项：既然电子转移瞬时完成、结构来不及变化，那么后续宏观热效应只能主要来自新生成的 $+2$ 和 $+3$ 价铁配离子因电荷变化导致的配位结构与水合壳层调整（D 正确）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '电源没画正负极怎么办？直接看右室弧线箭头里铁的化合价怎么变，它属于阴极还是阳极？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '辨析 B 项：② 处电解液温度比 ① 处低，说明阴极反应是在“向溶液放热”还是“从溶液吸热”？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '这个阴极半反应受外加电源驱动且表现为吸热，单凭溶液降温能推断产物比反应物更稳定吗？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '理解 C、D 两个正确项：多孔隔板防冷热对流串热，而电子瞬时跃迁后的结构重组带来热效应。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：反推哪个热交换区域是“制冷区”',
      statement:
        '沿用本题循环方向（① → 右室吸热变冷 → ② → 热交换区域 I → 泵 → ③ → 左室放热变热 → ④ → 热交换区域 II → ①），哪一个热交换区域是从外界吸收热量（起到制冷空调蒸发器作用）的？',
      oralRequirement:
        '只需口述区域编号（I 或 II）以及液体流经该区域时温度如何变化。',
      referenceApproach:
        '热交换区域 I 是制冷区：刚从右室（阴极吸热）流出的冷液体抵达 ②，在热交换区域 I 从外界吸收热量以实现制冷，升温后再经泵送入左室放热循环。',
    },
  },
  coachScript: {
    openingMessage:
      '这道电化学制冷题藏着一个超经典的“语感陷阱”。先看图定电极：右侧电极上铁从几价变成几价？它是阴极还是阳极？',
    checkpoints: [
      {
        id: 'c1',
        title: '由箭头判定阴阳极',
        prompt: '右室箭头从 [Fe(H₂O)₆]³⁺ 指向 [Fe(H₂O)₆]²⁺，化合价是升还是降？所以右侧是阴极还是阳极？',
        expectedKeywords: ['降', '阴极', '还原', '得电子'],
        successFeedback: '判断准确！右室得电子还原是阴极，A 项正确。',
        diagnostics: {
          missed_condition: '电源没标正负极，要看右室里面的弧线箭头方向。',
          wrong_model: '电解池里：得电子降价发生还原反应的是阴极。',
          tool_conversion_stuck: '只盯中心铁离子的价态：从 +3 变为 +2，降低了 1 价。',
          calculation_slip: '检查反应式左右电荷：+3 + (-1) = +2，守恒。',
        },
      },
      {
        id: 'c2',
        title: '识破“温度低=更稳定”陷阱',
        prompt: '溶液从 ① 流经右室到 ② 温度降低了，说明阴极反应是吸热还是放热？能由此推断产物 [Fe(H₂O)₆]²⁺ 更稳定吗？',
        expectedKeywords: ['吸热', '不能', '错误', 'B'],
        successFeedback: '一针见血！溶液变冷是因为反应吸走了热量，绝不能反推产物更稳定，B 错误。',
        diagnostics: {
          missed_condition: '注意是“电解液”的温度降低，不是生成物自身内能降低。',
          wrong_model: '溶液降温只说明该通电半反应表现为吸热，无法据此推断两种配离子的相对稳定性。',
          tool_conversion_stuck: '想一下冰块融化吸热让水变冷，能说液态水比冰更稳定吗？同理！',
          calculation_slip: '这是概念辨析题，抓住“吸热 vs 能量升高”这条因果链即可。',
        },
      },
      {
        id: 'c3',
        title: '复核隔板与热效应来源',
        prompt: '多孔隔板在制冷循环中起什么作用？电子转移非常快时，宏观热效应主要来自什么过程？',
        expectedKeywords: ['热交换', '对流', '结构', '重组'],
        successFeedback: '全部通关！这 3 道新情境综合概念都拿下了。',
        diagnostics: {
          missed_condition: '看清题干最后一句话已经给了提示：电子转移过程非常快，物质结构来不及改变。',
          wrong_model: '多孔隔板不仅能导通离子，还能阻止冷热两侧溶液直接对流混合。',
          tool_conversion_stuck: '既然电子转移瞬间结构来不及变，热量只能来自转移后的离子结构重组。',
          calculation_slip: '无需计算，准确概括“阻断对流热交换”和“离子结构改变”两点。',
        },
      },
    ],
    closingSummary: [
      '电源未标正负极时，直接盯住极室箭头价态升降：右侧 $+3 \\to +2$ 得电子，锁定为阴极。',
      '警惕“② 处温度低=更稳定”的语感坑：溶液变冷证明反应**吸热**，且外加电源驱动下不能据此判定产物更稳定。',
      '多孔隔板防冷热对流串热，结合题干信息可顺势确认热效应来自电子转移后的离子结构重组。',
    ],
    variantQuestion: '若把电源正负极反接，原右室（② 处）的电解液温度相对于 ① 处会升高还是降低？',
  },
}
