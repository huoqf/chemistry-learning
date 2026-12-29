/**
 * @file src/data/gaokaoFinale/hubei/2024-hubei-chem-17.ts
 * @description 2024 年湖北卷化学第 17 题（化学反应原理 · BaCO₃ 碳热还原制乙炔与气固平衡）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2024HubeiChem17: FinaleProblem = {
  id: '2024-hubei-chem-17',
  subject: 'chemistry',
  province: 'hubei',
  provinceLabel: '湖北卷',
  year: 2024,
  paper: '湖北卷',
  questionNumber: 17,
  totalScore: 13,
  category: 'free-response',
  questionFormat: 'free-response',
  title: 'BaCO₃ 碳热还原制乙炔：lg K 叠加计算、分压平衡定值与恒速率机制',
  topic: 'reaction-principle',
  topicLabel: '化学反应原理',
  difficulty: 5,
  textbookVersion: '2019 人教版（必修二/选择性必修一）',
  sourceDoc: '高考真题/湖北自主命题·化学/2024年高考化学试卷（湖北）（解析卷）.docx',
  sourcePages: '原卷第 16–19 页',
  stem: [
    '用 $\\text{BaCO}_3$ 和焦炭为原料，经反应Ⅰ、Ⅱ得到 $\\text{BaC}_2$，再制备乙炔是我国科研人员提出的绿色环保新路线。',
    '反应Ⅰ：$\\text{BaCO}_3(\\text{s}) + \\text{C}(\\text{s}) \\rightleftharpoons \\text{BaO}(\\text{s}) + 2\\text{CO}(\\text{g})$',
    '反应Ⅱ：$\\text{BaO}(\\text{s}) + 3\\text{C}(\\text{s}) \\rightleftharpoons \\text{BaC}_2(\\text{s}) + \\text{CO}(\\text{g})$',
    '回答下列问题：',
    '（1）写出 $\\text{BaC}_2$ 与水反应的化学方程式 _______。',
    '（2）已知 $K_p = (p_{\\text{CO}})^n$、$K = (\\frac{p_{\\text{CO}}}{10^5\\,\\text{Pa}})^n$（$n$ 是 $\\text{CO}$ 的化学计量系数）。反应Ⅰ、Ⅱ的 $\\lg K$ 与温度的关系曲线见图 1。',
    '① 反应 $\\text{BaCO}_3(\\text{s}) + 4\\text{C}(\\text{s}) \\rightleftharpoons \\text{BaC}_2(\\text{s}) + 3\\text{CO}(\\text{g})$ 在 $1585\\,\\text{K}$ 的 $K_p =$ _______ $\\text{Pa}^3$。',
    '② 保持 $1320\\,\\text{K}$ 不变，假定恒容容器中只发生反应Ⅰ，达到平衡时 $p_{\\text{CO}} =$ _______ $\\text{Pa}$，若将容器体积压缩到原来的 $\\frac{1}{2}$，重新建立平衡后 $p_{\\text{CO}} =$ _______ $\\text{Pa}$。',
    '（3）恒压容器中，焦炭与 $\\text{BaCO}_3$ 的物质的量之比为 $4:1$，$\\text{Ar}$ 为载气。$1400\\,\\text{K}$ 和 $1823\\,\\text{K}$ 下，$\\text{BaC}_2$ 产率随时间的关系曲线依实验数据拟合得到图 2（不考虑接触面积的影响）。',
    '① 初始温度为 $900\\,\\text{K}$，缓慢加热至 $1400\\,\\text{K}$ 时，实验表明 $\\text{BaCO}_3$ 已全部消耗，此时反应体系中含 $\\text{Ba}$ 物种为 _______。',
    '② $1823\\,\\text{K}$ 下，反应速率的变化特点为 _______，其原因是 _______。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/hubei/2024/q17-fig1.png',
      alt: '2024 湖北卷第 17 题图 1 反应Ⅰ、Ⅱ的 lgK 与 T 关系曲线',
      caption: '图 1：反应Ⅰ、Ⅱ的 lg K 随温度 T 的变化曲线',
    },
    {
      src: 'gaokao-papers/hubei/2024/q17-fig2.png',
      alt: '2024 湖北卷第 17 题图 2 BaC2 产率与时间关系曲线',
      caption: '图 2：1400 K 与 1823 K 下 BaC₂ 产率随时间变化曲线',
    },
  ],
  officialAnswer: [
    '（1）$\\text{BaC}_2 + 2\\text{H}_2\\text{O} \\rightarrow \\text{Ba(OH)}_2 + \\text{HC}\\equiv\\text{CH}\\uparrow$',
    '（2）① $10^{16}$；② $10^5$；$10^5$',
    '（3）① $\\text{BaO}$；② 速率不变至 $\\text{BaC}_2$ 产率接近 $100\\%$；原因：容器中只有反应Ⅱ（$\\text{BaO(s)}+3\\text{C(s)}\\rightleftharpoons \\text{BaC}_2(\\text{s})+\\text{CO(g)}$），反应条件恒温 $1823\\,\\text{K}$、恒压，且该反应只有 $\\text{CO}$ 为气态，据 $K = \\frac{p_{\\text{CO}}}{10^5\\,\\text{Pa}}$ 可知 $\\text{CO}$ 的压强为定值，所以化学反应速率不变',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2024 湖北卷解析卷（.docx，学科网第三方解析卷，以省考试院官方评分细则为准）核对全部小问答案。注：原 DOCX 第（3）问引文句公式对象 `image168.wmf` 印作“400K”（第（3）①处 `image172.wmf` 与图 2 图例为 $1400\\,\\text{K}$），录入题干时已还原为 $1400\\,\\text{K}$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '同主族元素类比与水解',
          textbookModule: '必修二 / 选择性必修三',
          coreIdea: 'Ba 与 Ca 同主族，类比实验室电石（$\\text{CaC}_2$）与水反应制乙炔书写 $\\text{BaC}_2$ 水解方程式。',
          relatedRoute: '/gaokao-tool/model-organic-matrix',
          relatedRouteLabel: '打开有机反应矩阵',
        },
        {
          name: '多重平衡常数叠加与 $K_p$ 换算',
          textbookModule: '选择性必修一',
          coreIdea: '反应叠加时平衡常数相乘（$\\lg K$ 相加），再把无量纲 $K$ 乘上 $(10^5\\,\\text{Pa})^3$ 还原为带单位的 $K_p$。',
          relatedRoute: '/gaokao-tool/model-hess-law',
          relatedRouteLabel: '打开叠加平衡与盖斯定律母题',
        },
        {
          name: '纯气体单组分平衡的“恒压锁死”',
          textbookModule: '选择性必修一',
          coreIdea: '平衡表达式里只有一种气体 $\\text{CO}$ 时，平衡分压 $p_{\\text{CO}}$ 只由温度决定；压缩体积重新平衡后 $p_{\\text{CO}}$ 不变，恒温恒压反应中速率恒定。',
          relatedRoute: '/gaokao-tool/model-reaction-principle-nexus',
          relatedRouteLabel: '打开平衡常数与曲线母题',
        },
      ],
      stitchingPoints: [
        '将（2）②“压缩体积后 $p_{\\text{CO}}$ 仍为定值”的规律直接迁移到（3）②解释图 2 中 $1823\\,\\text{K}$ 斜率恒定的直线产率曲线。',
        '用图 2 中 $1400\\,\\text{K}$ 处 $\\text{BaC}_2$ 产率恒为 $0$ 配合题干“$\\text{BaCO}_3$ 已全部消耗”，锁定全部含 Ba 物种停留在中间产物 $\\text{BaO}$。',
      ],
      disguises: [
        '故意给出两个符号 $K_p = (p_{\\text{CO}})^n$ 与无量纲 $K = (p_{\\text{CO}}/10^5\\,\\text{Pa})^n$，漏乘 $(10^5)^3$ 就会把 $10^{16}$ 算成 $10$。',
        '图 2 画的是一条笔直冲到 $100\\%$ 的斜线，打破学生“反应速率随时间一定越来越慢”的惯性思维。',
      ],
    },
    conditionTable: [
      {
        signal: '给出无量纲 $K = (p_{\\text{CO}}/10^5\\,\\text{Pa})^n$，求 $K_p$（单位 $\\text{Pa}^3$）',
        triggeredModel: '标准压强平衡常数与 $K_p$ 换算',
        hiddenTrap: '把 $K_\\text{总} = 10^{2.5}\\times 10^{-1.5} = 10$ 直接填进去，漏乘 $(10^5)^3$',
        firstAction: '先算 $\\lg K_\\text{总} = 2.5 + (-1.5) = 1 \\Rightarrow K_\\text{总} = 10$，再乘 $10^{15}\\,\\text{Pa}^3$',
      },
      {
        signal: '$1320\\,\\text{K}$ 不变，恒容只发生反应Ⅰ，体积压为原来 $\\frac{1}{2}$',
        triggeredModel: '温度唯一决定平衡常数 + 单气相平衡',
        hiddenTrap: '误以为体积压一半，重新平衡后压强就会翻倍到 $2\\times 10^5\\,\\text{Pa}$',
        firstAction: '因温度不变、$K$ 不变且平衡式仅含 $p_{\\text{CO}}$，故重新平衡后 $p_{\\text{CO}}$ 仍为 $10^5\\,\\text{Pa}$',
      },
      {
        signal: '$1400\\,\\text{K}$ 下 $\\text{BaCO}_3$ 全部消耗，图 2 中 $\\text{BaC}_2$ 产率为 $0$',
        triggeredModel: '串联反应物料守恒',
        hiddenTrap: '漏看产率为 $0$，误填 $\\text{BaC}_2$',
        firstAction: '含 Ba 三物种中排掉 $\\text{BaCO}_3$（已耗尽）和 $\\text{BaC}_2$（产率 0），只剩 $\\text{BaO}$',
      },
      {
        signal: '图 2 中 $1823\\,\\text{K}$ 产率曲线是直线上升至接近 $100\\%$',
        triggeredModel: '平衡分压恒定导致恒速率',
        hiddenTrap: '泛泛答“反应物浓度不变”，未结合反应Ⅱ只有 $\\text{CO}$ 一种气体',
        firstAction: '指出温度恒定时由 $K = p_{\\text{CO}}/10^5\\,\\text{Pa}$ 知 $p_{\\text{CO}}$ 为定值，故速率不变',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '类比电石水解与多重平衡 $K_p$ 换算',
        scorePoint: '元素类比 + 平衡常数运算',
        derivation:
          '类比 $\\text{CaC}_2$ 水解得：$\\text{BaC}_2 + 2\\text{H}_2\\text{O} \\rightarrow \\text{Ba(OH)}_2 + \\text{HC}\\equiv\\text{CH}\\uparrow$。\n目标反应 = 反应Ⅰ + 反应Ⅱ，故 $K_\\text{总} = K_\\mathrm{I} \\cdot K_\\mathrm{II}$。$1585\\,\\text{K}$ 时由图 1 读出 $\\lg K_\\mathrm{I} = 2.5$、$\\lg K_\\mathrm{II} = -1.5$，相加得 $\\lg K_\\text{总} = 1 \\Rightarrow K_\\text{总} = 10$。\n再代入定义得：$K_p = K_\\text{总} \\times (10^5\\,\\text{Pa})^3 = 10 \\times 10^{15}\\,\\text{Pa}^3 = \\mathbf{10^{16}\\,\\text{Pa}^3}$。',
      },
      {
        id: 's2',
        title: '读图求 $p_{\\text{CO}}$ 并识破“压缩不改分压”',
        scorePoint: '单气相平衡定值原理',
        isDecisiveMove: true,
        motivation:
          '压缩体积后压强难道不该翻倍吗？这里有个绝妙的“泄压阀”：多余的 $\\text{CO}$ 会推动平衡逆移变成固体 $\\text{BaCO}_3$ 和 $\\text{C}$，直到 $p_{\\text{CO}}$ 精准退回到温度唯一锁死的 $10^5\\,\\text{Pa}$！',
        derivation:
          '$1320\\,\\text{K}$ 时图 1 读出 $\\lg K_\\mathrm{I} = 0 \\Rightarrow K_\\mathrm{I} = 1$，由 $(p_{\\text{CO}}/10^5\\,\\text{Pa})^2 = 1$ 得平衡 $p_{\\text{CO}} = \\mathbf{10^5\\,\\text{Pa}}$。\n将体积压至原来的 $\\frac{1}{2}$，因**温度不变、$K_\\mathrm{I}$ 不变**，重新平衡后 $p_{\\text{CO}}$ 仍为 **$\\mathbf{10^5\\,\\text{Pa}}$**。',
      },
      {
        id: 's3',
        title: '图 2 物种清点与恒速率机制解析',
        scorePoint: '图像解读 + 速率平衡综合',
        isDecisiveMove: true,
        motivation:
          '为什么固体反应物 $\\text{BaO}$ 越来越少、产率曲线却是一条笔直的斜线？题干括号特意强调“不考虑接触面积的影响”，加上 $1823\\,\\text{K}$ 恒温时反应Ⅱ只有 $\\text{CO}$ 一种气体，把 $p_{\\text{CO}}$ 牢牢钉在定值上，速率自然纹丝不动！',
        derivation:
          '① $1400\\,\\text{K}$ 时 $\\text{BaCO}_3$ 耗尽且图 2 显示 $\\text{BaC}_2$ 产率为 $0$，故含 $\\text{Ba}$ 物种为 **$\\text{BaO}$**。\n② 图 2 中 $1823\\,\\text{K}$ 曲线呈线性上升，说明**速率不变至 $\\text{BaC}_2$ 产率接近 $100\\%$**；因为反应Ⅱ（$\\text{BaO(s)}+3\\text{C(s)}\\rightleftharpoons \\text{BaC}_2(\\text{s})+\\text{CO(g)}$）在恒温恒压下只有 $\\text{CO}$ 为气态，由 $K = p_{\\text{CO}}/10^5\\,\\text{Pa}$ 知 $p_{\\text{CO}}$ 为定值，所以化学反应速率不变。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '做（2）①先别忘题目给了两个不同字母：$K$ 无单位，$K_p$ 单位是 $\\text{Pa}^3$。两者相差一个什么倍率？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '做（2）②压缩体积时先问自己：温度变了吗？$K_\\mathrm{I}$ 变了吗？平衡表达式里还有别的气体吗？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '看图 2 里 $1400\\,\\text{K}$ 那条虚线贴在横轴 `0` 上，同时题干说 $\\text{BaCO}_3$ 全部消耗，那钡元素全都变成谁了？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查（2）①指数：$10^1 \\times (10^5)^3 = 10^{16}$，别忘了 $3\\times 5 + 1 = 16$。',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：石灰石分解的恒温压缩',
      statement:
        '恒温恒容容器中发生 $\\text{CaCO}_3(\\text{s}) \\rightleftharpoons \\text{CaO}(\\text{s}) + \\text{CO}_2(\\text{g})$，达平衡后将容器体积扩大为原来的 2 倍，重新建立平衡。',
      oralRequirement:
        '只需口述：重新平衡后 $p(\\text{CO}_2)$ 与原平衡相比如何变化？（假设固体 $\\text{CaCO}_3$ 始终过量）',
      referenceApproach:
        '温度不变则 $K_p = p(\\text{CO}_2)$ 不变，固体继续分解补充 $\\text{CO}_2$，重新平衡后 $p(\\text{CO}_2)$ 仍等于原平衡值。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先攻下最容易丢分的第（2）问：看图 1 中 $1585\\,\\text{K}$ 时反应Ⅰ和Ⅱ的 $\\lg K$ 分别是多少？合并后的 $K_p$ 是多少 $\\text{Pa}^3$？',
    checkpoints: [
      {
        id: 'c1',
        title: 'lg K 叠加与 K_p 单位换算',
        prompt: '读出 $1585\\,\\text{K}$ 时 $\\lg K_\\mathrm{I}$ 和 $\\lg K_\\mathrm{II}$，求出目标反应 $K_p$（单位 $\\text{Pa}^3$）。',
        expectedKeywords: ['1016', '10^16', '16'],
        successFeedback: '漂亮！$10 \\times (10^5)^3 = 10^{16}$，指数陷阱轻松跨过。',
        diagnostics: {
          missed_condition: '看清设问单位是 $\\text{Pa}^3$，对应的是 $K_p$ 而不是无量纲的 $K$。',
          wrong_model: '反应叠加时平衡常数相乘，对应对数 $\\lg K$ 应该**相加**而非相乘。',
          tool_conversion_stuck: '先算 $\\lg K_\\text{总} = 2.5 + (-1.5) = 1 \\Rightarrow K_\\text{总}=10$，再乘 $(10^5)^3$。',
          calculation_slip: '检查指数加法：$1 + 3 \\times 5 = 16$，即 $10^{16}$。',
        },
      },
      {
        id: 'c2',
        title: '压缩体积后的平衡分压',
        prompt: '$1320\\,\\text{K}$ 不变，恒容只发生反应Ⅰ，初始平衡 $p_{\\text{CO}}$ 是多少 Pa？体积压为原来 $\\frac{1}{2}$ 重建平衡后，$p_{\\text{CO}}$ 变为多少？',
        expectedKeywords: ['105', '10^5', '不变'],
        successFeedback: '抓住本质了！单气相平衡只要温度不变，平衡分压就被死死锁住。',
        diagnostics: {
          missed_condition: '题干强调“保持 $1320\\,\\text{K}$ **不变**”，平衡常数 $K$ 仅随温度改变。',
          wrong_model: '压缩体积瞬间压强变大，但平衡会逆向移动消耗多余 $\\text{CO}$ 直到回到原分压。',
          tool_conversion_stuck: '图 1 在 $1320\\,\\text{K}$ 处 $\\lg K_\\mathrm{I}=0 \\Rightarrow K_\\mathrm{I}=1 \\Rightarrow p_{\\text{CO}}=10^5\\,\\text{Pa}$。',
          calculation_slip: '两次平衡的 $p_{\\text{CO}}$ 都是 $10^5\\,\\text{Pa}$。',
        },
      },
      {
        id: 'c3',
        title: '物种清点与恒速率原因',
        prompt: '$1400\\,\\text{K}$ 时 $\\text{BaCO}_3$ 耗尽而 $\\text{BaC}_2$ 产率为 0，此时含 Ba 物种是什么？$1823\\,\\text{K}$ 产率直线上升说明速率有何特点？',
        expectedKeywords: ['BaO', '不变', '恒定', '定值'],
        successFeedback: '全部通关！前后的单气相恒分压逻辑你已经完全贯通了。',
        diagnostics: {
          missed_condition: '回看图 2 虚线：$1400\\,\\text{K}$ 时 $\\text{BaC}_2$ 产率一直为 $0\\%$。',
          wrong_model: '曲线是斜率恒定的直线，说明单位时间内产率增加量不变，即反应速率不变。',
          tool_conversion_stuck: '结合反应Ⅱ只有 $\\text{CO}$ 一种气体，由 $K=p_{\\text{CO}}/10^5\\,\\text{Pa}$ 解释为何速率恒定。',
          calculation_slip: '第一空填化学式 $\\text{BaO}$。',
        },
      },
    ],
    closingSummary: [
      '无量纲 $K$ 转 $K_p$ 时永远用单位核对倍率：本题 $n=3$，必须乘上 $(10^5\\,\\text{Pa})^3$。',
      '平衡表达式中只有一种气态物种时，只要温度不变，改变容器体积重平衡后的分压恒定不变。',
      '图 2 中直线产率曲线的秘密，正是恒温恒压下反应Ⅱ的 $p_{\\text{CO}}$ 被 $K$ 锁成定值。',
    ],
    variantQuestion:
      '如果第（2）②中体积不是压缩，而是扩大为原来的 10 倍，且容器内原本只有很少量 $\\text{BaCO}_3$ 固体，最终 $p_{\\text{CO}}$ 还能维持在 $10^5\\,\\text{Pa}$ 吗？口述判断依据。',
  },
}
