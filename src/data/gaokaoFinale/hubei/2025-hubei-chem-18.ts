/**
 * @file src/data/gaokaoFinale/hubei/2025-hubei-chem-18.ts
 * @description 2025 年湖北卷化学第 18 题（综合实验探究 · Cu²⁺ 还原产物组成与金属形态辨析）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2025HubeiChem18: FinaleProblem = {
  id: '2025-hubei-chem-18',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2025,
  paper: '湖北卷',
  questionNumber: 18,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: 'Cu²⁺ 还原产物异常现象探究：质量极值法与定性实验排雷',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与定量',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/必修二/选择性必修一）',
  sourceDoc: '高考真题/湖北自主命题·化学/2025年高考化学试卷（湖北卷）（解析卷）.docx',
  sourcePages: '原卷第 16–17 页',
  stem: [
    '某小组在探究 $\\text{Cu}^{2+}$ 的还原产物组成及其形态过程中，观察到的实验现象与理论预测有差异。根据实验描述，回答下列问题：',
    '（1）向 $2\\,\\text{mL}\\,10\\%\\,\\text{NaOH}$ 溶液加入 $5$ 滴 $5\\%\\,\\text{CuSO}_4$ 溶液，振荡后加入 $2\\,\\text{mL}\\,10\\%$ 葡萄糖溶液，加热。',
    '① 反应产生的砖红色沉淀为 _______（写化学式），葡萄糖表现出 _______（填“氧化”或“还原”）性。',
    '② 操作时，没有加入葡萄糖溶液就加热，有黑色沉淀生成。用化学反应方程式说明该沉淀产生的原因：_______。',
    '（2）向 $20\\,\\text{mL}\\,0.5\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{CuSO}_4$ 溶液中加入 $1.18\\,\\text{g}\\,\\text{Zn}$ 粉使蓝色完全褪去，再加入盐酸并加热至溶液中无气泡产生为止。过滤得固体，洗涤并真空干燥。',
    '① 加入盐酸的目的是 _______。',
    '② 同学甲一次性加入 $\\text{Zn}$ 粉，得到 $0.78\\,\\text{g}$ 红棕色固体，其组成是 _______（填标号）。',
    'a. $\\text{Cu}$    b. $\\text{Cu}$ 包裹 $\\text{Zn}$    c. $\\text{CuO}$    d. $\\text{Cu}$ 和 $\\text{Cu}_2\\text{O}$',
    '③ 同学乙搅拌下分批加入 $\\text{Zn}$ 粉，得到黑色粉末 X。分析结果表明，X 中不含 $\\text{Zn}$ 和 $\\text{Cu}_2\\text{O}$。关于 X 组成提出了三种可能性：Ⅰ $\\text{CuO}$；Ⅱ $\\text{Cu}$ 和 $\\text{CuO}$；Ⅲ $\\text{Cu}$，开展了下面 2 个探究实验（见图）。',
    '由实验结果可知，X 的组成是 _______（填“Ⅰ”“Ⅱ”或“Ⅲ”）。从物质形态角度分析，X 为黑色的原因是 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2025/q18-exp.jpg',
      alt: '黑色粉末 X 的实验 1 和实验 2 探究流程',
      caption: '图 1：黑色粉末 X 的定性检验方案（实验 1 与实验 2）',
    },
  ],
  officialAnswer: [
    '（1）① $\\text{Cu}_2\\text{O}$；还原；② $\\text{Cu(OH)}_2 \\xrightarrow{\\Delta} \\text{CuO} + \\text{H}_2\\text{O}$',
    '（2）① 除去过量的锌粉',
    '② b',
    '③ Ⅲ；金属固体 $\\text{Cu}$ 呈细小粉末状时，光线进入后被多次反射吸收，所以呈黑色',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2025 湖北卷解析卷核对全部小问答案。独立质量核算：$n(\\text{Cu}^{2+}) = 0.02\\,\\text{L}\\times 0.5\\,\\text{mol}\\cdot\\text{L}^{-1} = 0.01\\,\\text{mol}$，全部生成 $\\text{Cu}$ 的质量为 $0.64\\,\\text{g}$，全部生成 $\\text{Cu}_2\\text{O}$ 的质量为 $0.005\\,\\text{mol}\\times 144\\,\\text{g}\\cdot\\text{mol}^{-1} = 0.72\\,\\text{g}$；实得 $0.78\\,\\text{g} > 0.72\\,\\text{g}$，必为 $\\text{Cu}$ 包裹未反应的 $\\text{Zn}$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '新制 Cu(OH)₂ 检验醛基与热稳定性',
          textbookModule: '必修二 / 选择性必修三',
          coreIdea: '碱性条件下葡萄糖还原 $\\text{Cu(OH)}_2$ 生成砖红色 $\\text{Cu}_2\\text{O}$；单独加热 $\\text{Cu(OH)}_2$ 分解为黑色 $\\text{CuO}$。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开官能团定性矩阵',
        },
        {
          name: '铜离子特征检验与稀酸溶解鉴别',
          textbookModule: '必修一',
          coreIdea: '$\\text{CuO}$ 可溶于稀 $\\text{H}_2\\text{SO}_4$ 显蓝色（遇过量氨水先沉淀后溶解成深蓝），而单质 $\\text{Cu}$ 不溶于稀 $\\text{H}_2\\text{SO}_4$，但溶于稀 $\\text{HNO}_3$ 得蓝色溶液。',
          relatedRoute: '/gaokao-tool/model-ion-matrix',
          relatedRouteLabel: '打开离子检验矩阵',
        },
        {
          name: '极值法定量判断固体混合物组成',
          textbookModule: '必修一',
          coreIdea: '按金属/元素守恒计算纯净物理论质量上限，将实测固体质量与区间比对，快速锁定异常组分。',
          relatedRoute: '/gaokao-tool/model-valence-matrix',
          relatedRouteLabel: '打开价类二维矩阵',
        },
      ],
      stitchingPoints: [
        '用同一个元素 $\\text{Cu}$ 串联“有机醛基检验”“金属置换除杂”与“定量极值排除”，实现一题多模块融合。',
        '利用“实验 1 加稀硫酸无色 + 实验 2 加稀硝酸变蓝”形成逻辑闭环，直接推翻“黑色粉末必是 $\\text{CuO}$”的刻板印象。',
      ],
      disguises: [
        '实验②特意设计“实得固体 $0.78\\,\\text{g}$”这一反常数据——学生已经加了盐酸除锌，容易先入为主排除选项 b（Cu 包裹 Zn）。',
        '黑色粉末 X 故意利用学生“金属铜是紫红色、氧化铜是黑色”的颜色定势设陷阱。',
      ],
    },
    conditionTable: [
      {
        signal: '未加葡萄糖溶液就加热新制 $\\text{Cu(OH)}_2$',
        triggeredModel: '碱的热不稳定性分解',
        hiddenTrap: '误写生成 $\\text{Cu}_2\\text{O}$ 或误标液态水为气体',
        firstAction: '写分解方程式：$\\text{Cu(OH)}_2 \\xrightarrow{\\Delta} \\text{CuO} + \\text{H}_2\\text{O}$',
      },
      {
        signal: '$20\\,\\text{mL}\\,0.5\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{CuSO}_4$ + $1.18\\,\\text{g}\\,\\text{Zn}$，得 $0.78\\,\\text{g}$ 红棕色固体',
        triggeredModel: 'Cu 守恒极值质量区间法',
        hiddenTrap: '默认加过盐酸后 Zn 一定全部除净，不敢选 b',
        firstAction: '立刻算出 $n(\\text{Cu}) = 0.01\\,\\text{mol}$：$m_{\\max}(\\text{Cu})=0.64\\,\\text{g}$，$m_{\\max}(\\text{Cu}_2\\text{O})=0.72\\,\\text{g}$',
      },
      {
        signal: '实验 1：足量稀 $\\text{H}_2\\text{SO}_4$ 后加足量氨水，得无色溶液 + 黑色粉末',
        triggeredModel: '$\\text{CuO}$ 酸溶特征与铜氨络离子显色',
        hiddenTrap: '忽略“无色溶液”排除了微量 $\\text{Cu}^{2+}$（氨水可将其放大为深蓝）',
        firstAction: '在题图旁标注：无 $\\text{Cu}^{2+} \\Rightarrow$ 原粉末不含 $\\text{CuO}$',
      },
      {
        signal: '实验 2：足量稀 $\\text{HNO}_3$ 得蓝色溶液',
        triggeredModel: '$\\text{Cu}$ 与氧化性酸反应',
        hiddenTrap: '只看颜色以为只有 $\\text{CuO}$ 能生成蓝色溶液',
        firstAction: '结合实验 1 已排除 $\\text{CuO}$，确认是单质 $\\text{Cu}$ 被稀 $\\text{HNO}_3$ 氧化为 $\\text{Cu}^{2+}$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '新制氢氧化铜的两条反应路径',
        scorePoint: '基础现象与分解方程式',
        derivation:
          '① 葡萄糖中的醛基将 $+2$ 价铜还原为 $+1$ 价，砖红色沉淀为 **$\\text{Cu}_2\\text{O}$**，葡萄糖作还原剂表现出**还原**性。\n② 未加还原剂直接加热，氢氧化铜受热分解为黑色氧化铜：$$\\text{Cu(OH)}_2 \\xrightarrow{\\Delta} \\text{CuO} + \\text{H}_2\\text{O}$$',
      },
      {
        id: 's2',
        title: '极值质量法识破“Cu 包裹 Zn”',
        scorePoint: '定量极值排除',
        isDecisiveMove: true,
        motivation:
          '加完盐酸无气泡后，学生很容易理所当然地以为 Zn 已经除尽。但如果按常规假设固体只有 Cu 或 Cu₂O，一算质量上限发现根本凑不到 $0.78\\,\\text{g}$——正是这“多出来的质量”逼着我们承认 Zn 被 Cu 包裹在内部没接触到盐酸。',
        derivation:
          '① 加盐酸加热至无气泡，目的是**除去过量的锌粉**。\n② 计算含铜物质的量：$n(\\text{Cu}^{2+}) = 0.02\\,\\text{L} \\times 0.5\\,\\text{mol}\\cdot\\text{L}^{-1} = 0.01\\,\\text{mol}$。\n• 若全为 $\\text{Cu}$：$m = 0.01 \\times 64 = 0.64\\,\\text{g}$；\n• 若全为 $\\text{Cu}_2\\text{O}$：$m = 0.005 \\times 144 = 0.72\\,\\text{g}$；\n• 实际固体质量为 $0.78\\,\\text{g} > 0.72\\,\\text{g}$，因此不可能仅为 $\\text{Cu}$ 或 $\\text{Cu}$ 与 $\\text{Cu}_2\\text{O}$ 混合物，且红棕色不可能是 $\\text{CuO}$。\n故唯一合理解释为 **b（Cu 包裹 Zn）**。',
      },
      {
        id: 's3',
        title: '实验 1/2 联立确定黑色粉末 X 的本质',
        scorePoint: '定性排查 + 光学形态解释',
        isDecisiveMove: true,
        motivation:
          '“无色溶液”四个字看似普通，其实是出题人设计好的放大镜：哪怕只有极少量 $\\text{CuO}$，溶于稀硫酸再加过量氨水也会显特征深蓝色。既然溶液仍无色，就彻底排除了 $\\text{CuO}$。',
        derivation:
          '实验 1 加足量稀 $\\text{H}_2\\text{SO}_4$ 后再加足量氨水仍得**无色溶液**，说明固体中**不含 $\\text{CuO}$**，从而排除假设Ⅰ和Ⅱ，确定 X 为 **Ⅲ（Cu）**。\n实验 2 中 $\\text{Cu}$ 被稀 $\\text{HNO}_3$ 氧化生成 $\\text{Cu}^{2+}$ 蓝色溶液，进一步印证 X 含铜。\n**形态原因**：金属固体 $\\text{Cu}$ 呈细小粉末状时，光线进入颗粒间隙后被多次反射吸收，因此宏观呈黑色。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先别急着猜（2）②的选项，算出 $20\\,\\text{mL}\\,0.5\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{CuSO}_4$ 里一共有多少摩尔铜元素？如果它 100% 变成 $\\text{Cu}$ 是多少克？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '100% 变成 $\\text{Cu}$ 只有 $0.64\\,\\text{g}$，100% 变成 $\\text{Cu}_2\\text{O}$ 也只有 $0.72\\,\\text{g}$，但同学甲得到了 $0.78\\,\\text{g}$。多出来的质量只可能来自哪里？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '看图 1 实验 1：为什么要先加稀 $\\text{H}_2\\text{SO}_4$ 再加足量 $\\text{NH}_3\\cdot\\text{H}_2\\text{O}$？如果 X 里有一点点 $\\text{CuO}$，溶液颜色会怎样？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '核对 $\\text{Cu}$ 元素守恒质量：$0.01\\times 64 = 0.64$、$0.005\\times 144 = 0.72$，别把 $20\\,\\text{mL}$ 忘了除以 $1000$ 换算成升。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：铁粉置换铜的质量异常',
      statement:
        '向 $100\\,\\text{mL}\\,0.1\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{CuSO}_4$ 溶液中一次性投入过量粗铁粉，充分反应后用稀盐酸酸洗至无气泡，干燥称重得 $0.75\\,\\text{g}$ 红色固体。',
      oralRequirement:
        '只需口述：算出纯净 $\\text{Cu}$ 的理论质量上限，并说明多出来的 $0.11\\,\\text{g}$ 固体最可能的来源。',
      referenceApproach:
        '$n(\\text{Cu}) = 0.1\\,\\text{L}\\times 0.1\\,\\text{mol}\\cdot\\text{L}^{-1} = 0.01\\,\\text{mol}$，全部转化为纯净 $\\text{Cu}$ 的质量上限为 $0.64\\,\\text{g}$；实得 $0.75\\,\\text{g} > 0.64\\,\\text{g}$，说明生成致密 $\\text{Cu}$ 层包裹了未反应的 $\\text{Fe}$（酸洗时未接触到盐酸）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道实验探究题最有意思的地方在于两个“反常”。我们先看同学甲：他已经加了盐酸除锌，却称出 0.78 g 红棕色固体。先算一下 $20\\,\\text{mL}\\,0.5\\,\\text{mol}\\cdot\\text{L}^{-1}\\,\\text{CuSO}_4$ 最多能生成多少克 Cu？',
    checkpoints: [
      {
        id: 'c1',
        title: '质量极值核算',
        prompt: '算出 $n(\\text{Cu}^{2+})$ 后，全变 $\\text{Cu}$ 和全变 $\\text{Cu}_2\\text{O}$ 分别是多少克？对比 $0.78\\,\\text{g}$ 你发现了什么？',
        expectedKeywords: ['0.64', '0.72', 'b', '包裹'],
        successFeedback: '太犀利了！“算质量上限”一秒戳破“加了盐酸就一定没锌”的错觉。',
        diagnostics: {
          missed_condition: '回看题干（2）开头的两个数据：$20\\,\\text{mL}$ 和 $0.5\\,\\text{mol}\\cdot\\text{L}^{-1}$。',
          wrong_model: '不要默认盐酸一定把锌全反应完了；先算理论质量上限，让数字说话。',
          tool_conversion_stuck: '用 $n = cV$ 算出 $\\text{Cu}^{2+}$ 是 $0.01\\,\\text{mol}$，再分别乘以 $64$ 和 $\\frac{1}{2}\\times 144$。',
          calculation_slip: '检查单位换算：$20\\,\\text{mL} = 0.02\\,\\text{L}$，$0.02 \\times 0.5 = 0.01\\,\\text{mol}$。',
        },
      },
      {
        id: 'c2',
        title: '实验 1 排除 CuO',
        prompt: '再看图 1 的实验 1：足量稀 $\\text{H}_2\\text{SO}_4$ 后加足量氨水，结果得到“无色溶液 + 黑色粉末”。这能排除哪两种假设？',
        expectedKeywords: ['Ⅰ', 'Ⅱ', 'Ⅲ', 'CuO', '不含'],
        successFeedback: '逻辑非常严密！有 CuO 就必然有 $\\text{Cu}^{2+}$，溶液不会无色。',
        diagnostics: {
          missed_condition: '盯住实验 1 右边的关键现象：“无色溶液”，而且还加了足量氨水。',
          wrong_model: '想想 $\\text{CuO}$ 遇稀硫酸会生成什么离子？那离子遇到过量氨水又是什么颜色？',
          tool_conversion_stuck: '把三种假设Ⅰ($\\text{CuO}$)、Ⅱ($\\text{Cu+CuO}$)、Ⅲ($\\text{Cu}$)逐一代入实验 1 检查是否会变蓝。',
          calculation_slip: '这一步不用计算，只需按“实验 1 排除 $\\text{CuO}$”做集合排他。',
        },
      },
      {
        id: 'c3',
        title: '用光学形态解释黑色 Cu',
        prompt: '既然 X 确定是纯 $\\text{Cu}$，为什么平时看到紫红色的铜，在这里却变成黑色粉末了？',
        expectedKeywords: ['粉末', '反射', '吸收', '光'],
        successFeedback: '通关成功！颜色不仅取决于成分，也取决于宏观颗粒的光学形态。',
        diagnostics: {
          missed_condition: '回看题干最后一句话的提示：“从物质形态角度分析”。',
          wrong_model: '不要再往氧化变黑（$\\text{CuO}$）上想了，刚才已经排除了 $\\text{CuO}$。',
          tool_conversion_stuck: '类比铁块银白但铁粉灰黑：粉末很细时，光照进去能不能顺利反射出来？',
          calculation_slip: '组织语言时点出“细小粉末状、光线多次反射吸收”即可拿到满分。',
        },
      },
    ],
    closingSummary: [
      '遇到“固体质量与预期不符”，立刻用元素守恒算出理论极值区间，让数据直接淘汰不可能的选项。',
      '定性检验中“无色溶液”加过量氨水是极敏感的排雷手段，可直接否定 $\\text{CuO}$ 的存在。',
      '金属块体的特征色与超细粉末的黑色差异，源自光线在粉末间隙中被多次反射吸收。',
    ],
    variantQuestion:
      '如果实验 1 中加入了足量稀硫酸和足量氨水后，溶液变成了浅蓝色甚至深蓝色，且底部仍有黑色粉末不溶，你会把 X 的组成改判为Ⅰ、Ⅱ还是Ⅲ？口述理由。',
  },
}
