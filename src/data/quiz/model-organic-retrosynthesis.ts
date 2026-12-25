import type { ModelQuizData } from './types'

export const modelOrganicRetrosynthesis: ModelQuizData = {
  modelId: 'model-organic-retrosynthesis',
  scoringSteps: [
    {
      id: 'step-1',
      title: '步骤 1：目标分子的逆合成切断（酯键）',
      type: 'keywords',
      questionText:
        '以乙烯为原料合成乙二酸二乙酯时，首选逆向切断目标分子中的哪种化学键？写出切断后得到的两个有机前体名称。',
      correctAnswer: ['酯键', '乙二酸', '乙醇'],
      requiredKeywordGroups: [['酯键', 'C-O'], ['乙二酸', '草酸'], ['乙醇']],
      explanation:
        '【踩分点】：逆合成优先切断两处 C-O 酯键，补回两分子水后得到二元羧酸“乙二酸”与两分子“乙醇”。',
    },
    {
      id: 'step-2',
      title: '步骤 2：碳碳双键加 HCl 保护与消去脱保护',
      type: 'keywords',
      questionText:
        '由 2-丁烯-1,4-二醇制备丁烯二酸时，为什么必须先与 HCl 加成再加入酸性 KMnO₄？消去脱保护后还必须补写哪一步操作？',
      correctAnswer: ['双键被氧化', '保护双键', '酸化', '稀盐酸'],
      requiredKeywordGroups: [
        ['双键', '氧化'],
        ['酸化', '稀盐酸', '稀酸', 'H+'],
      ],
      explanation:
        '【踩分点】：酸性 KMnO₄ 会氧化断裂 C=C 双键，故需先加 HCl 保护；NaOH 乙醇溶液加热消去后羧基处于钠盐形态，必须补写“稀盐酸酸化”才能得到丁烯二酸。',
    },
    {
      id: 'step-3',
      title: '步骤 3：酚羟基保护与苯环定位先后顺序',
      type: 'keywords',
      questionText:
        '由对甲基苯酚合成对羟基苯甲酸时，为什么不能直接滴加酸性 KMnO₄？常用哪类反应将酚羟基暂时保护？',
      correctAnswer: ['酚羟基易被氧化', '酯化', '乙酰化', '乙酸酐'],
      requiredKeywordGroups: [
        ['酚羟基', '氧化'],
        ['酯化', '乙酰化', '乙酸酐'],
      ],
      explanation:
        '【踩分点】：酚羟基还原性强，直接遇酸性 KMnO₄ 会先被氧化破坏；应先用乙酸酐酯化保护酚羟基，氧化甲基后再碱性水解并稀盐酸酸化复原。',
    },
  ],
  variantQuizzes: [
    {
      id: 'var-retro-1',
      yearProvince: '【教材主线】 · 官能团保护',
      modelId: 'model-organic-retrosynthesis',
      title: '2-丁烯-1,4-二醇合成丁烯二酸的保护与脱保护',
      contextDescription:
        '某同学设计路线如下：2-丁烯-1,4-二醇 →（步骤 ①：HCl 加成）→ A →（步骤 ②：酸性 KMnO₄）→ B →（步骤 ③：足量 NaOH 乙醇溶液加热）→ C →（步骤 ④：稀盐酸酸化）→ 丁烯二酸。',
      questionText: '关于该合成路线，下列说法正确的是（　　）',
      options: [
        {
          label: 'A',
          text: '步骤 ① 中对称烯烃与 HCl 加成会生成两种位置异构体',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '步骤 ③ 中 1 mol B 最多消耗 3 mol NaOH，同时复原碳碳双键',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '步骤 ③ 可改用 NaOH 水溶液加热，产率更高',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '步骤 ④ 的稀盐酸酸化可以省略，C 本身就是丁烯二酸',
          isCorrect: false,
        },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：100% 基于教材主线反应完成碳碳双键保护（HCl 加成 → 氧化 → NaOH 乙醇溶液消去 → 稀盐酸酸化）。',
      detailedExplanation:
        '2-丁烯-1,4-二醇分子对称，加 HCl 只生成唯一的 2-氯-1,4-丁二醇（A 错）；经酸性 KMnO₄ 氧化得 2-氯丁二酸 B，在足量 NaOH 乙醇溶液加热时，消去 1 mol HCl 耗 1 mol NaOH、中和 2 个羧基耗 2 mol NaOH，共耗 3 mol NaOH 得到丁烯二酸钠 C（B 正确）；若改用 NaOH 水溶液会发生水解而非消去（C 错）；漏写酸化则产物仍为钠盐（D 错）。',
    },
    {
      id: 'var-retro-2',
      yearProvince: '【信息题素材】 · 环加成与缩醛保护',
      modelId: 'model-organic-retrosynthesis',
      title: '双烯 [4+2] 环加成与乙二醇缩醛保护醛基',
      contextDescription:
        '【信息题素材】1,3-丁二烯与 4-氧代-2-丁烯酸甲酯加热发生 [4+2] 环加成得到 6-甲酰基-3-环己烯羧酸甲酯，随后用乙二醇/酸催化生成环状缩醛，再经 LiAlH₄ 还原酯基和稀酸加热水解得到 6-羟甲基-3-环己烯甲醛。',
      questionText: '关于上述合成路线中缩醛保护与脱保护的说法，错误的是（　　）',
      options: [
        {
          label: 'A',
          text: '环状缩醛可防止 LiAlH₄ 在还原酯基时同时还原醛基',
          isCorrect: false,
        },
        {
          label: 'B',
          text: 'LiAlH₄ 还原甲酯生成羟甲基时，同时产生副产物甲醇',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '脱去乙二醇缩醛保护基时，应加入 NaOH 浓溶液加热水解',
          isCorrect: true,
        },
        {
          label: 'D',
          text: '第一步 [4+2] 环加成反应的理论原子利用率为 100%',
          isCorrect: false,
        },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：考查信息题高频“Diels-Alder 环加成 + 环状缩醛耐碱/耐还原保护 + 稀酸水解脱保护”。',
      detailedExplanation:
        '乙二醇缩醛在强碱和强还原剂条件下高度稳定，只能用稀酸水溶液加热水解复原醛基，严禁用 NaOH 溶液脱保护。故 C 选项错误。',
    },
    {
      id: 'var-retro-3',
      yearProvince: '【信息题素材】 · 苯环定位顺序',
      modelId: 'model-organic-retrosynthesis',
      title: '由甲苯合成对硝基苯甲酸与间硝基苯甲酸的顺序选择',
      contextDescription:
        '【信息题素材】已知苯环上 -CH₃ 为邻、对位定位基，而 -COOH 为间位定位基。现以甲苯为原料分别制备对硝基苯甲酸和间硝基苯甲酸。',
      questionText: '下列合成顺序正确的是（　　）',
      options: [
        {
          label: 'A',
          text: '制间硝基苯甲酸应先氧化甲基为羧基，再进行硝化反应',
          isCorrect: true,
        },
        {
          label: 'B',
          text: '制对硝基苯甲酸应先氧化甲基为羧基，再进行硝化反应',
          isCorrect: false,
        },
        {
          label: 'C',
          text: '两条路线的氧化与硝化先后顺序可以任意互换',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '甲苯中甲基不被酸性 KMnO₄ 溶液氧化',
          isCorrect: false,
        },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：考查苯环多取代合成中“定位效应决定反应先后顺序”的核心思维。',
      detailedExplanation:
        '制间硝基苯甲酸需先将甲苯氧化为苯甲酸（引入间位定位基 -COOH），再硝化引入间位硝基；制对硝基苯甲酸则相反，须先硝化（利用 -CH₃ 邻对位定位）再氧化甲基。故 A 正确。',
    },
    {
      id: 'var-retro-4',
      yearProvince: '【信息题素材】 · 氰基增碳法',
      modelId: 'model-organic-retrosynthesis',
      title: '乙烯经 1,2-二溴乙烷与 NaCN 增碳合成丁二酸',
      contextDescription:
        '【信息题素材】已知卤代烃与 NaCN 在乙醇/水溶液中加热可发生取代反应生成腈：R-Br + NaCN → R-CN + NaBr；腈在稀酸加热条件下水解生成羧酸，催化加氢生成伯胺。',
      questionText: '以乙烯为唯一有机原料合成丁二酸（HOOCCH₂CH₂COOH），下列说法正确的是（　　）',
      options: [
        {
          label: 'A',
          text: '1,2-二溴乙烷与 NaCN 反应的产物为丙腈',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '每引入 1 个 -CN 基团，碳链净增 1 个碳原子',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '丁二腈催化加氢的最终产物为丁二酸',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '该路线中碳链长度始终保持 2 个碳不变',
          isCorrect: false,
        },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：考查新高考有机推断最高频的“卤代烃 + NaCN 增碳 → 水解成酸 / 加氢成胺”双出口路径。',
      detailedExplanation:
        '1,2-二溴乙烷与 2 mol NaCN 反应生成 4 碳丁二腈（NC-CH₂CH₂-CN），每取代引入 1 个 -CN 增加 1 个碳（B 正确）；丁二腈水解得丁二酸，催化加氢得 1,4-丁二胺（C 错）。',
    },
    {
      id: 'var-retro-5',
      yearProvince: '【教材主线】 · 路线评价原则',
      modelId: 'model-organic-retrosynthesis',
      title: '逆合成分析法与绿色合成路线设计评价',
      contextDescription:
        '在进行有机合成路线设计时，常先从目标分子出发逆向拆解，再正向书写各步反应条件并评价路线优劣。',
      questionText: '下列关于有机合成路线设计的说法，正确的是（　　）',
      options: [
        {
          label: 'A',
          text: '合成路线步骤越多，最终总产率越高',
          isCorrect: false,
        },
        {
          label: 'B',
          text: '逆合成分析通常优先切断酯键等易构建化学键，或通过碳数比对确定增减碳步骤',
          isCorrect: true,
        },
        {
          label: 'C',
          text: '为了保护活泼官能团，引入保护基后不需要再考虑脱保护复原',
          isCorrect: false,
        },
        {
          label: 'D',
          text: '加成反应和消去反应的理论原子利用率均为 100%',
          isCorrect: false,
        },
      ],
      modelAlignmentAnalysis:
        '【母题模型对齐】：考查选必三第三章第五节逆合成切断原则、保护闭环与绿色化学原子经济性评价。',
      detailedExplanation:
        '步骤越多总产率越低（A 错）；引入保护基后必须完成脱保护复原（C 错）；消去反应有小分子脱除，原子利用率小于 100%（D 错）。B 项符合教材与新高考规范。',
    },
  ],
}
