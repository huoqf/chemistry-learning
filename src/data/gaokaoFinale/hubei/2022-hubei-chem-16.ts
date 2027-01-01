/**
 * @file src/data/gaokaoFinale/hubei/2022-hubei-chem-16.ts
 * @description 2022 年湖北卷化学第 16 题（综合实验 · 高纯磷酸减压蒸馏结晶与实验装置分析）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2022HubeiChem16: FinaleProblem = {
  id: '2022-hubei-chem-16',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2022,
  paper: '湖北卷',
  questionNumber: 16,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '高纯磷酸制备：减压蒸馏结晶与实验装置分析',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与定量',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修二/三）',
  sourceDoc: '高考真题/湖北自主命题·化学/2022年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 5 页 / 解析第 10–11 页',
  stem: [
    '高技术领域常使用高纯试剂。纯磷酸（熔点为 $42\\,^\\circ\\text{C}$，易吸潮）可通过市售 $85\\%$ 磷酸溶液减压蒸馏除水、结晶除杂得到，纯化过程需要严格控制温度和水分，温度低于 $21\\,^\\circ\\text{C}$ 易形成 $2\\text{H}_3\\text{PO}_4\\cdot\\text{H}_2\\text{O}$（熔点为 $30\\,^\\circ\\text{C}$），高于 $100\\,^\\circ\\text{C}$ 则发生分子间脱水生成焦磷酸等。某兴趣小组为制备磷酸晶体设计的实验装置如下（夹持装置略，见图 1）：',
    '回答下列问题：',
    '（1）A 的名称是 _______。B 的进水口为 _______（填“a”或“b”）。',
    '（2）$\\text{P}_2\\text{O}_5$ 的作用是 _______。',
    '（3）空气流入毛细管的主要作用是防止 _______，还具有搅拌和加速水逸出的作用。',
    '（4）升高温度能提高除水速度，实验选用水浴加热的目的是 _______。',
    '（5）磷酸易形成过饱和溶液，难以结晶，可向过饱和溶液中加入 _______ 促进其结晶。',
    '（6）过滤磷酸晶体时，除了需要干燥的环境外，还需要控制温度为 _______（填标号）。',
    'A. $<20\\,^\\circ\\text{C}$    B. $30\\sim 35\\,^\\circ\\text{C}$    C. $42\\sim 100\\,^\\circ\\text{C}$',
    '（7）磷酸中少量的水极难除去的原因是 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2022/q16-apparatus.svg',
      alt: '2022 湖北卷第 16 题纯磷酸制备实验装置图',
      caption: '图 1：空气经 CaCl₂、空瓶、浓硫酸与 P₂O₅ 净化干燥后进入毛细管，在圆底烧瓶 A 中减压蒸馏，经直形冷凝管 B 冷凝后接入真空系统',
    },
  ],
  officialAnswer: [
    '（1）圆底烧瓶；b',
    '（2）干燥气体（除去空气中的水蒸气）',
    '（3）溶液沿毛细管上升',
    '（4）使溶液受热均匀（便于控制温度，防止局部过热）',
    '（5）磷酸晶体',
    '（6）B',
    '（7）磷酸分子中含有羟基，能与水分子之间形成氢键',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2022 湖北卷解析卷与空白卷核对全部答案：空气经 CaCl₂ 与浓硫酸、P₂O₅ 多级干燥后由毛细管鼓入烧瓶，冷凝管逆流冷却进水口为下口 b；纯磷酸熔点 $42\\,^\\circ\\text{C}$，低于 $21\\,^\\circ\\text{C}$ 生成熔点 $30\\,^\\circ\\text{C}$ 的水合物、高于 $100\\,^\\circ\\text{C}$ 脱水，故过滤需控温在 $30\\sim 35\\,^\\circ\\text{C}$（B）；第（7）问从“羟基与水形成分子间氢键”作答。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '气体的干燥与净化顺序',
          textbookModule: '必修一',
          coreIdea: '用无水 CaCl₂、浓硫酸、P₂O₅ 除去空气中的水蒸气；气流经长进短出依次通过各洗气与干燥装置，最后经毛细管鼓入反应液。',
          relatedRoute: '/gaokao-tool/model-gas-chain',
          relatedRouteLabel: '打开气体制备与净化母题',
        },
        {
          name: '减压蒸馏与冷凝装置',
          textbookModule: '选择性必修三',
          coreIdea: '减压可降低液体沸点、减少高温脱水副反应；直形冷凝管遵循“下口进、上口出”的逆流冷却原则，圆底烧瓶作蒸馏容器。',
          relatedRoute: '/gaokao-tool/model-gas-chain',
          relatedRouteLabel: '打开实验装置母题',
        },
        {
          name: '结晶、晶种与氢键',
          textbookModule: '选择性必修二 / 三',
          coreIdea: '过饱和溶液加入晶种可降低成核能垒、促进结晶；磷酸含 $\\text{O—H}$ 键，能与水分子形成分子间氢键，使微量水难以脱除。',
          relatedRoute: '/gaokao-tool/model-structure-property-chain',
          relatedRouteLabel: '打开氢键与性质母题',
        },
      ],
      stitchingPoints: [
        '把“减压蒸馏除水”与“控温结晶除杂”串成一条生产线：前面多级干燥保证体系无水，中间水浴与毛细管控制温度与传质，后面由熔点—水合物—脱水温度三个阈值定出过滤温度区间。',
        '用空气流经毛细管这一“鼓泡搅拌”设计，把干燥净化、防倒吸（防止溶液沿毛细管上升）与加快水逸出三个作用压在同一个装置上设问。',
      ],
      disguises: [
        '以陌生的“高纯磷酸制备”工艺外壳包装熟悉的气体干燥、冷凝水方向与结晶操作。',
        '把 $21\\,^\\circ\\text{C}$、$30\\,^\\circ\\text{C}$、$42\\,^\\circ\\text{C}$、$100\\,^\\circ\\text{C}$ 四个温度散落在题干中，逼迫考生自己拼接成“$30\\sim 42\\,^\\circ\\text{C}$ 之间只能选 B”的判断链。',
      ],
    },
    conditionTable: [
      {
        signal: '装置 B 为斜置的直形冷凝管，标有上口 a、下口 b',
        triggeredModel: '冷凝管逆流冷却原则',
        hiddenTrap: '惯性认为“上口进水”或误把 a 当作进水口',
        firstAction: '冷却水“下进上出”才能充满套管并形成逆流，故进水口填 b',
      },
      {
        signal: '空气依次通过 CaCl₂、空瓶、浓硫酸、P₂O₅ 后进入毛细管',
        triggeredModel: '气流干燥与净化装置作用判断',
        hiddenTrap: '只答“吸收水分”而不指出对象是空气，或把 P₂O₅ 误答为“催化剂”',
        firstAction: 'P₂O₅ 是酸性干燥剂，位于最末端，作用是干燥进入体系的空气（除去水蒸气）',
      },
      {
        signal: '空气流入毛细管，兼具搅拌和加速水逸出作用',
        triggeredModel: '毛细管鼓泡与防倒吸装置',
        hiddenTrap: '不理解毛细管中气流与溶液压强关系，答成“防止倒吸”以外的空泛表述',
        firstAction: '气体在毛细管口形成连续气泡，既搅拌又防止溶液沿毛细管上升（爬升）',
      },
      {
        signal: '实验选用水浴加热',
        triggeredModel: '加热方式的选择与控温',
        hiddenTrap: '只答“加热”而未答“受热均匀/控温”',
        firstAction: '水浴传热温和，使溶液受热均匀、温度不超过 $100\\,^\\circ\\text{C}$，避免高于 $100\\,^\\circ\\text{C}$ 分子间脱水',
      },
      {
        signal: '纯磷酸熔点 $42\\,^\\circ\\text{C}$，低于 $21\\,^\\circ\\text{C}$ 形成熔点 $30\\,^\\circ\\text{C}$ 的水合物，高于 $100\\,^\\circ\\text{C}$ 脱水',
        triggeredModel: '熔点与温度区间选择',
        hiddenTrap: '看到“低于 $42\\,^\\circ\\text{C}$ 凝固”就误选 A（$<20\\,^\\circ\\text{C}$），忽略会生成水合物',
        firstAction: '过滤温度须高于水合物熔点 $30\\,^\\circ\\text{C}$ 且低于纯磷酸熔点 $42\\,^\\circ\\text{C}$，锁定 B（$30\\sim 35\\,^\\circ\\text{C}$）',
      },
      {
        signal: '磷酸中少量水极难除去',
        triggeredModel: '分子间氢键对沸点/挥发性的影响',
        hiddenTrap: '答成“水与磷酸反应”或“形成共价键”',
        firstAction: '磷酸分子含羟基，能与水分子形成分子间氢键，把水“拉住”难以逸出',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '辨认装置与气流净化路线',
        scorePoint: '仪器名称、冷凝水方向、干燥剂作用',
        derivation:
          'A 为盛放磷酸溶液的圆底烧瓶；B 为直形冷凝管，冷却水应从下口 **b** 进入、上口 a 流出，逆流冷却效果最好。空气先经 CaCl₂ 与浓硫酸、P₂O₅ 多级除水，故 $\\text{P}_2\\text{O}_5$ 的作用是**干燥气体**（除去空气中的水蒸气），防止水蒸气进入烧瓶使磷酸吸水。',
      },
      {
        id: 's2',
        title: '毛细管与水浴的“隐藏功能”',
        scorePoint: '装置作用与加热方式评价',
        derivation:
          '空气经毛细管进入溶液形成气泡，起搅拌作用、加速水逸出，同时毛细管将气体分散导入，防止**溶液沿毛细管上升**。选用水浴加热而不是酒精灯直接加热，是因为水浴使溶液**受热均匀**且温度可控，避免局部过热导致磷酸分子间脱水生成焦磷酸。',
      },
      {
        id: 's3',
        title: '用三个温度阈值锁定过滤温度',
        scorePoint: '结晶条件与温度区间判断',
        isDecisiveMove: true,
        motivation:
          '题干给出四个温度，考生很容易只盯住熔点 $42\\,^\\circ\\text{C}$ 而误选低温。必须把“低于 $21\\,^\\circ\\text{C}$ 生成水合物（熔点 $30\\,^\\circ\\text{C}$）”与“高于 $100\\,^\\circ\\text{C}$ 脱水”一起排进来：温度既不能低到生成水合物，也不能高到脱水，只能夹在 $30\\,^\\circ\\text{C}$ 与 $42\\,^\\circ\\text{C}$ 之间。',
        derivation:
          '若温度低于 $21\\,^\\circ\\text{C}$ 会形成 $2\\text{H}_3\\text{PO}_4\\cdot\\text{H}_2\\text{O}$（熔点 $30\\,^\\circ\\text{C}$）混入晶体；若高于 $100\\,^\\circ\\text{C}$ 则脱水生成焦磷酸。过滤磷酸晶体应控制温度在 $30\\,^\\circ\\text{C}$（水合物熔点）至 $42\\,^\\circ\\text{C}$（纯磷酸熔点）之间，选项中只有 **B（$30\\sim 35\\,^\\circ\\text{C}$）** 符合。',
      },
      {
        id: 's4',
        title: '过饱和结晶与“水难除尽”的微观解释',
        scorePoint: '晶种作用、分子间氢键',
        derivation:
          '过饱和溶液处于亚稳状态，加入**磷酸晶体**（晶种）可作为成核中心，降低成核阻力，使溶质快速析出。磷酸中少量水极难除去，是因为磷酸分子中含有 $\\text{O—H}$，能与水分子之间形成**分子间氢键**，水被束缚在磷酸分子网络里不易挥发。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先看装置最左边：空气进来后依次经过 CaCl₂、空瓶、浓硫酸、P₂O₅。这套“多级关卡”都在除去空气中的什么？最右边的真空系统又是为了降低什么？',
      },
      {
        level: 2,
        stage: '核心装置',
        prompt: 'B 是斜放的直形冷凝管，标了 a（上）和 b（下）两个口。想让冷却水充满整个套管并和蒸气逆流换热，水该从哪个口进去？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '题干藏了四个温度：$21\\,^\\circ\\text{C}$、$30\\,^\\circ\\text{C}$、$42\\,^\\circ\\text{C}$、$100\\,^\\circ\\text{C}$。过滤温度既要高于水合物熔点，又要低于纯磷酸熔点，你选出的区间是哪一个？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '最后两问回到微观：过饱和溶液缺的是什么“种子”？磷酸分子上哪种化学键能与水分子形成氢键，让少量水“赖着不走”？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：易水解物质的无水制备',
      statement:
        '某小组要在实验室干燥并收集一种极易水解的气体（如 $\\text{AlCl}_3$ 升华后冷凝）。若直接通入空气，空气中的水蒸气会使产物水解；若把干燥剂顺序放错，也可能把前一瓶带出的水汽又带进反应区。请口述：如何排列干燥管与收集装置，以及尾端干燥管的作用。',
      oralRequirement:
        '只需口述：（1）多级干燥装置的正确连接顺序与“长进短出”原则；（2）末端再放一个干燥管的目的；（3）为什么不能用“降低温度让水凝固”替代化学干燥。',
      referenceApproach:
        '先除去空气中的水（固体干燥剂或浓硫酸洗气瓶），末端经干燥管再次除水并防止外界水汽倒吸（与本题 P₂O₅ 置于进入烧瓶前、后端接真空系统同理）；干燥剂顺序遵循“先除大量水、后用强干燥剂”的梯度；末端干燥管既防外界湿气进入又防倒吸。',
    },
  },
  coachScript: {
    openingMessage:
      '先别急着填仪器名称。看装置最左边：空气一路经过 CaCl₂、空瓶、浓硫酸、P₂O₅，最后从一根毛细管钻进烧瓶里的磷酸溶液。想一想，这一路都在“拦”空气中的什么？',
    checkpoints: [
      {
        id: 'c1',
        title: '看懂干燥净化路线与仪器',
        prompt: '装置里 A 是什么仪器？$\\text{P}_2\\text{O}_5$ 放在最末端，它的作用是什么？',
        expectedKeywords: ['圆底烧瓶', '干燥', '水蒸气', '吸水'],
        successFeedback: '准！A 是圆底烧瓶，P₂O₅ 在最末端负责除去进入体系的空气中的水蒸气。',
        diagnostics: {
          missed_condition: '再看题干第一句：“纯磷酸易吸潮，需要严格控制水分”。所以 P₂O₅ 要拦的是进入烧瓶的空气里的什么？',
          wrong_model: '$\\text{P}_2\\text{O}_5$ 是酸性干燥剂，不是催化剂。它在这里只负责干燥气体（除水蒸气）。',
          tool_conversion_stuck: '想不起来仪器名称时看形状：有圆底、只有一个小瓶颈、放在水浴里加热的烧瓶，叫圆底烧瓶。',
          calculation_slip: '本题不看数字。先答名称：A 圆底烧瓶；再答作用：干燥气体。',
        },
      },
      {
        id: 'c2',
        title: '冷凝水方向、毛细管与水浴',
        prompt: 'B 的进水口是 a 还是 b？空气流过毛细管除了搅拌、加速水逸出，还能防止什么？为什么用水浴加热？',
        expectedKeywords: ['b', '下进上出', '毛细管上升', '受热均匀'],
        successFeedback: '很好！冷却水下进上出（b 进），毛细管防溶液沿管上升，水浴使受热均匀。',
        diagnostics: {
          missed_condition: '回看冷凝管标注：a 在上方、b 在下方。要让水充满套管，应从低处进水。',
          wrong_model: '若“上口进”，水会沿管壁流下、套管充不满；逆流冷却才高效。',
          tool_conversion_stuck: '把毛细管想成一根很细的玻璃管插在溶液里：气体往外吹时，溶液会不会被压着沿管壁往上爬？',
          calculation_slip: '记住三件套：进水口 b；防溶液沿毛细管上升；水浴受热均匀（控温）。',
        },
      },
      {
        id: 'c3',
        title: '温度区间与氢键解释',
        prompt: '过滤磷酸晶体的温度为什么选 B（$30\\sim 35\\,^\\circ\\text{C}$）？磷酸中少量水为什么极难除去？',
        expectedKeywords: ['30', '42', '水合物', '氢键'],
        successFeedback: '完全正确！温度高于水合物熔点 30℃、低于纯磷酸熔点 42℃；磷酸羟基与水形成分子间氢键。',
        diagnostics: {
          missed_condition: '回到题干找四个温度：$21\\,^\\circ\\text{C}$ 生成水合物（熔点 $30\\,^\\circ\\text{C}$），$42\\,^\\circ\\text{C}$ 熔化，$100\\,^\\circ\\text{C}$ 脱水。',
          wrong_model: '只盯熔点 42℃ 会误选低温选项；还要防低于 21℃ 生成水合物。',
          tool_conversion_stuck: '把“少量水除不掉”类比浓硫酸、甘油吸水：它们都有羟基，能与水形成分子间氢键。',
          calculation_slip: '排序：水合物熔点 30℃ < 过滤温度 < 纯磷酸熔点 42℃，所以 30~35℃ 的 B 正好夹在中间。',
        },
      },
    ],
    closingSummary: [
      '高纯磷酸制备的关键是“先除水、再控温”：多级干燥拦水，水浴与减压控温，温度夹在水合物熔点 30℃ 与纯磷酸熔点 42℃ 之间结晶。',
      '装置作用题要答到功能词：冷凝水下进上出、毛细管防溶液上升、晶种促结晶。',
      '“水极难除去”的微观原因是磷酸羟基与水分子之间形成了分子间氢键。',
    ],
    variantQuestion:
      '如果把装置中的水浴换成酒精灯直接加热，并把过滤温度改成 $20\\,^\\circ\\text{C}$ 以下，产物中可能混入什么杂质？请口述两点后果。',
  },
}
