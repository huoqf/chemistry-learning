/**
 * @file src/data/gaokaoFinale/hubei/2025-hubei-chem-8.ts
 * @description 2025 年湖北卷化学第 8 题（元素转化与氧化还原 · NH₄Cl 与 Ba(OH)₂·8H₂O 吸热转化链）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025HubeiChem8: FinaleProblem = {
  id: '2025-hubei-chem-8',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2025,
  paper: '湖北卷',
  questionNumber: 8,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: 'NH₄Cl–Ba(OH)₂·8H₂O 转化链：氨气催化氧化、同离子效应与浓硝酸钝化',
  topic: 'inorganic-redox',
  topicLabel: '元素转化与氧化还原',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一 / 必修二 / 选择性必修一）',
  sourceDoc: '高考真题/湖北自主命题·化学/2025年高考化学试卷（湖北卷）（解析卷）.docx',
  sourcePages: '第 5–6 页',
  stem: [
    '如图所示的物质转化关系中，固体 $\\text{A}$ 与固体 $\\text{B}$ 研细后混合，常温下搅拌产生气体 $\\text{C}$ 和固体 $\\text{D}$，温度迅速下降。气体 $\\text{C}$ 能使湿润的红色石蕊试纸变蓝。$\\text{G}$ 是一种强酸。$\\text{H}$ 是白色固体，常用作钡餐。下列叙述错误的是',
    'A. 在 $\\text{C}$ 的水溶液中加入少量固体 $\\text{A}$，溶液 $\\text{pH}$ 升高',
    'B. $\\text{D}$ 为可溶于水的有毒物质',
    'C. $\\text{F}$ 溶于雨水可形成酸雨',
    'D. 常温下可用铁制容器来盛装 $\\text{G}$ 的浓溶液',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2025/q8-flow.svg',
      alt: '2025 湖北卷第 8 题 NH₄Cl 与 Ba(OH)₂·8H₂O 物质转化关系图',
      caption: '图 1：固体 A 与 B 混合搅拌反应及后续氮/钡两条转化支链',
    },
  ],
  officialAnswer: [
    '答案：A',
    '【逐项核对】',
    '题眼锁定：两固体常温搅拌迅速降温并放出使湿润红色石蕊试纸变蓝的碱性气体 $\\text{C}$（$\\text{NH}_3$），且 $\\text{H}$ 是钡餐 $\\text{BaSO}_4$，结合 $\\text{C} \\xrightarrow{\\text{HCl}} \\text{A}$ 可知：$\\text{A}$ 为 $\\text{NH}_4\\text{Cl}$，$\\text{B}$ 为 $\\text{Ba(OH)}_2\\cdot 8\\text{H}_2\\text{O}$，$\\text{C}$ 为 $\\text{NH}_3$，$\\text{D}$ 为 $\\text{BaCl}_2$，$\\text{E}$ 为 $\\text{NO}$，$\\text{F}$ 为 $\\text{NO}_2$，$\\text{G}$ 为 $\\text{HNO}_3$，$\\text{H}$ 为 $\\text{BaSO}_4$。',
    'A 错误：在 $\\text{NH}_3$ 的水溶液（氨水）中加入少量固体 $\\text{NH}_4\\text{Cl}$，$c(\\text{NH}_4^+)$ 增大，使平衡 $\\text{NH}_3\\cdot\\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$ 向左移动，$c(\\text{OH}^-)$ 减小，溶液 $\\text{pH}$ 降低而非升高。',
    'B 正确：$\\text{D}$ 为 $\\text{BaCl}_2$，易溶于水，电离出的重金属离子 $\\text{Ba}^{2+}$ 有毒。',
    'C 正确：$\\text{F}$ 为 $\\text{NO}_2$，溶于水生成强酸 $\\text{HNO}_3$ 和 $\\text{NO}$，可形成硝酸型酸雨。',
    'D 正确：$\\text{G}$ 为 $\\text{HNO}_3$，常温下浓硝酸使铁表面发生钝化，迅速氧化生成一层致密氧化膜阻止反应继续进行（属于化学变化），故常温下可用铁制容器盛装浓硝酸。',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2025 湖北卷解析卷（第 5–6 页）逐项核验：原图以纯净白底 SVG 矢量化重绘，A–H 推断与各选项结论完全一致。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '典型吸热反应与氮元素价—类转化',
          textbookModule: '必修二 / 选择性必修一',
          coreIdea: '掌握教材标志性常温吸热反应 $\\text{2NH}_4\\text{Cl} + \\text{Ba(OH)}_2\\cdot 8\\text{H}_2\\text{O} = \\text{BaCl}_2 + 2\\text{NH}_3\\uparrow + 10\\text{H}_2\\text{O}$，以及工业制硝酸的连续氧化链。',
          relatedRoute: '/gaokao-tool/model-valence-matrix',
          relatedRouteLabel: '打开价—类转化母题',
        },
        {
          name: '弱电解质电离平衡移动（同离子效应）',
          textbookModule: '选择性必修一',
          coreIdea: '向氨水中加入 $\\text{NH}_4^+$ 会抑制 $\\text{NH}_3\\cdot\\text{H}_2\\text{O}$ 电离，导致 $c(\\text{OH}^-)$ 下降、$\\text{pH}$ 降低。',
          relatedRoute: '/gaokao-tool/model-ion-matrix',
          relatedRouteLabel: '打开离子反应母题',
        },
        {
          name: '常见吸放热实验锚点',
          textbookModule: '选择性必修一',
          coreIdea: '常温下能使烧杯外壁结冰或温度迅速下降的经典固体反应即为铵盐与八水合氢氧化钡反应。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开反应热母题',
        },
      ],
      stitchingPoints: [
        '将“吸热实验现象”与“氮气工业制硝酸催化氧化链”及“钡餐沉淀检验”在同一个框图中分叉整合。',
        '用回流箭头 $\\text{C} \\xrightarrow{\\text{HCl}} \\text{A}$ 把气体产物 $\\text{NH}_3$ 与原料 $\\text{NH}_4\\text{Cl}$ 锁死，同时为选项 A 的同离子效应埋好伏笔。',
      ],
      disguises: [
        'A 项故意不直接写“氨水”和“氯化铵”，而改用字母 $\\text{C}$ 与 $\\text{A}$，增加大脑临时翻译负担。',
        'D 项考查浓硝酸钝化铁容器这一经典高频判断点，考验考生能否区分“发生钝化（生成致密氧化膜）”与“溶解反应”。',
      ],
    },
    conditionTable: [
      {
        signal: '两固体研细搅拌，温度迅速下降',
        triggeredModel: '经典常温吸热反应',
        hiddenTrap: '只想到氢氧化钠溶解放热等常识，漏记教材必修二/选必一的代表吸热反应',
        firstAction: '立刻联想 $\\text{NH}_4\\text{Cl} + \\text{Ba(OH)}_2\\cdot 8\\text{H}_2\\text{O}$ 反应体系',
      },
      {
        signal: '气体 $\\text{C}$ 使湿润红色石蕊试纸变蓝，且 $\\text{C} \\xrightarrow{\\text{HCl}} \\text{A}$',
        triggeredModel: '氨气检验与铵盐制备闭环',
        hiddenTrap: '误把 A 当成 $(\\text{NH}_4)_2\\text{SO}_4$ 或 $\\text{NH}_4\\text{NO}_3$，忽略回流箭头上的 $\\text{HCl}$',
        firstAction: '确定 $\\text{C}=\\text{NH}_3$、$\\text{A}=\\text{NH}_4\\text{Cl}$，同步锁死阴离子为 $\\text{Cl}^-$',
      },
      {
        signal: '$\\text{H}$ 是白色固体，常用作钡餐',
        triggeredModel: '钡盐毒性与医学钡餐辨析',
        hiddenTrap: '混淆 $\\text{BaCO}_3$（溶于胃酸有毒）与 $\\text{BaSO}_4$（不溶于酸安全）',
        firstAction: '锁定 $\\text{H}=\\text{BaSO}_4$、$\\text{D}=\\text{BaCl}_2$、$\\text{B}=\\text{Ba(OH)}_2\\cdot 8\\text{H}_2\\text{O}$',
      },
      {
        signal: '向 $\\text{C}$ 的水溶液中加少量固体 $\\text{A}$',
        triggeredModel: '弱碱电离平衡与同离子效应',
        hiddenTrap: '误以为 $\\text{NH}_4\\text{Cl}$ 只是普通盐，不影响氨水 $\\text{pH}$',
        firstAction: '写平衡 $\\text{NH}_3\\cdot\\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$，加 $\\text{NH}_4^+$ 左移，$\\text{pH}$ 降低',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '抓住三大题眼一秒解出 A–H',
        scorePoint: '物质框图推断',
        derivation:
          '① 碱性气体 $\\text{C}$ 使湿润红色石蕊试纸变蓝 → $\\text{C}=\\text{NH}_3$；\n② $\\text{NH}_3 \\xrightarrow{\\text{HCl}} \\text{A}$ → $\\text{A}=\\text{NH}_4\\text{Cl}$；\n③ 常温吸热产生 $\\text{NH}_3$ 且后续生成钡餐 $\\text{BaSO}_4$ → $\\text{B}=\\text{Ba(OH)}_2\\cdot 8\\text{H}_2\\text{O}$、$\\text{D}=\\text{BaCl}_2$、$\\text{H}=\\text{BaSO}_4$；\n④ 氨催化氧化支链：$\\text{NH}_3 \\xrightarrow{\\text{O}_2,\\,\\text{催化剂}} \\text{NO}(\\text{E}) \\xrightarrow{\\text{O}_2} \\text{NO}_2(\\text{F}) \\xrightarrow{\\text{H}_2\\text{O}} \\text{HNO}_3(\\text{G})$。',
      },
      {
        id: 's2',
        title: '用同离子效应判别 A 项错误',
        scorePoint: '电离平衡移动（核心考点）',
        isDecisiveMove: true,
        motivation:
          '在框图选择题里，一旦字母全部译回真实化学式，选项 A 就变成了一句极其直白的电离平衡判断。千万别跳过写平衡式这一步——把 $\\text{NH}_4\\text{Cl}$ 拆出的 $\\text{NH}_4^+$ 放进平衡式右边，平衡向左挤走 $\\text{OH}^-$ 的方向一眼就能看清。',
        derivation:
          '氨水中存在电离平衡：\n$$\\text{NH}_3\\cdot\\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$$\n加入少量 $\\text{NH}_4\\text{Cl}$ 固体后，$c(\\text{NH}_4^+)$ 增大，根据勒夏特列原理，平衡向逆反应方向移动，$c(\\text{OH}^-)$ 减小，溶液 $\\text{pH}$ 降低（A 错误）。',
      },
      {
        id: 's3',
        title: '复核 B、C、D 三项元素化合物性质',
        scorePoint: '重金属毒性、酸雨与钝化',
        derivation:
          'B 项：$\\text{BaCl}_2$ 易溶于水，解离出的 $\\text{Ba}^{2+}$ 有毒（B 正确）。\nC 项：$\\text{NO}_2$ 溶于雨水发生 $3\\text{NO}_2 + \\text{H}_2\\text{O} = 2\\text{HNO}_3 + \\text{NO}$，形成硝酸型酸雨（C 正确）。\nD 项：常温下浓 $\\text{HNO}_3$ 使铁表面发生钝化，迅速被氧化形成致密氧化膜阻止继续反应（属于化学变化），故可用铁制容器盛装浓硝酸（D 正确）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '能使湿润红色石蕊试纸变蓝的气体 C 是什么？它和回流箭头上的 HCl 结合得到 A，A 是哪种盐？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '把 A（$\\text{NH}_4\\text{Cl}$）和 C（$\\text{NH}_3$）代回选项 A，写出氨水的电离平衡式，看看多出来的 $\\text{NH}_4^+$ 会把平衡往哪边推？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '确认医学“钡餐” H 是 $\\text{BaSO}_4$ 而不是 $\\text{BaCO}_3$，由此检查可溶性 $\\text{BaCl}_2$ 是否有毒。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '核对浓硝酸盛放在铁罐中的条件是“常温”——铁表面发生钝化生成致密氧化膜，这是化学变化。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：对比加入 NaOH 与 HCl',
      statement:
        '沿用本题体系，如果在氨水中分别加入少量 $\\text{NH}_4\\text{Cl}$ 固体、少量 $\\text{NaOH}$ 固体、少量浓盐酸，哪种操作会让氨水的电离平衡向右移动？',
      oralRequirement:
        '只需口述三种操作对平衡移动方向的影响，以及各自溶液 pH 的升降变化。',
      referenceApproach:
        '加 $\\text{NH}_4\\text{Cl}$ 固体（增大 $\\text{NH}_4^+$）平衡左移，pH 降低；加 $\\text{NaOH}$ 固体（增大 $\\text{OH}^-$）平衡左移，但总 $c(\\text{OH}^-)$ 增大故 pH 升高；加浓盐酸（消耗 $\\text{OH}^-$）平衡右移，pH 降低。',
    },
  },
  coachScript: {
    openingMessage:
      '框图题先找最显眼的题眼。气体 C 能使湿润红色石蕊试纸变蓝，且和 HCl 反应生成 A，顺便常温搅拌还降温——你先报出 A、B、C、D 各是谁？',
    checkpoints: [
      {
        id: 'c1',
        title: '锁定核心物质 A、B、C、D',
        prompt: '气体 C、回流产物 A、以及结合钡餐 BaSO₄ 推出来的 B 和 D 分别是什么化学式？',
        expectedKeywords: ['NH3', 'NH4Cl', 'Ba(OH)2', 'BaCl2'],
        successFeedback: '全部猜中！这正是教材里最有名的常温吸热反应。',
        diagnostics: {
          missed_condition: '注意题干“湿润红色石蕊试纸变蓝”和“H 常用作钡餐”。',
          wrong_model: '能使湿润红色石蕊试纸变蓝的常见中学气体只有 NH₃。',
          tool_conversion_stuck: '由 C=NH₃ 加 HCl 推 A=NH₄Cl；由 H=BaSO₄ 反推 D 含 Ba²⁺ 和 Cl⁻。',
          calculation_slip: '这里无需计算，重点把每个物质的化学式核对准确。',
        },
      },
      {
        id: 'c2',
        title: '用同离子效应判别 A 项',
        prompt: '写出氨水的电离平衡式：往里面加少量 NH₄Cl 固体，平衡往哪边移动？c(OH⁻) 和 pH 怎么变？',
        expectedKeywords: ['左', '逆', '减小', '降低', 'A'],
        successFeedback: '一招制敌！同离子效应抑制电离，pH 降低，所以 A 错误。',
        diagnostics: {
          missed_condition: '选项 A 是往 C 的水溶液（氨水）里加 A（NH₄Cl）。',
          wrong_model: 'NH₄Cl 是强电解质，溶水会电离出大量 NH₄⁺，直接影响氨水电离平衡。',
          tool_conversion_stuck: '先写 NH₃·H₂O ⇌ NH₄⁺ + OH⁻，把增加的 NH₄⁺ 标在右边看移动方向。',
          calculation_slip: 'c(OH⁻) 减小说明碱性减弱，溶液 pH 应该下降而不是升高。',
        },
      },
      {
        id: 'c3',
        title: '核验酸雨与铁钝化常识',
        prompt: '顺藤摸瓜写出 E、F、G 是什么？为什么常温下可用铁制容器盛装浓 G 溶液？',
        expectedKeywords: ['NO', 'NO2', 'HNO3', '钝化', '氧化膜'],
        successFeedback: '通关完成！把化学变化“钝化”说得很清楚。',
        diagnostics: {
          missed_condition: '注意是“常温下”用铁制容器盛装“浓”溶液，加热则不行。',
          wrong_model: '钝化属于化学变化，是生成致密氧化膜阻止继续反应，不是物理变化。',
          tool_conversion_stuck: '氨气催化氧化依次经过 +2 价 NO、+4 价 NO₂，最后水化得 +5 价 HNO₃。',
          calculation_slip: '确认氮氧化物对应的是硝酸型酸雨。',
        },
      },
    ],
    closingSummary: [
      '抓住“红石蕊变蓝 + 降温吸热 + 钡餐”三题眼，瞬间译出 $\\text{NH}_4\\text{Cl}$ 与 $\\text{Ba(OH)}_2\\cdot 8\\text{H}_2\\text{O}$ 体系。',
      '遇到向弱电解质溶液中加同离子盐（氨水中加 $\\text{NH}_4\\text{Cl}$），写平衡式即知逆移、$\\text{pH}$ 降低。',
      '常温下铁在浓硝酸中发生钝化（生成致密氧化膜，属化学变化），因此可用铁制容器盛装。',
    ],
    variantQuestion: '若把图中的 $\\text{NH}_4\\text{Cl}$ 换成 $(\\text{NH}_4)_2\\text{SO}_4$ 与 $\\text{Ba(OH)}_2\\cdot 8\\text{H}_2\\text{O}$ 混合反应，生成的固体 D 主要成分会变成什么？',
  },
}
