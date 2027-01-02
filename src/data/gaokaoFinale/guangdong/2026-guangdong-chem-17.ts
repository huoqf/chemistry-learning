/**
 * @file src/data/gaokaoFinale/guangdong/2026-guangdong-chem-17.ts
 * @description 2026 年广东卷化学第 17 题（综合实验与定量 · 铜氨配合物制备、XRD 与双突跃滴定）双向拆解与苏格拉底脚本。
 */

import type { FinaleProblem } from '@/types/gaokaoFinale'

export const problem2026GuangdongChem17: FinaleProblem = {
  id: '2026-guangdong-chem-17',
  subject: 'chemistry',
  province: 'guangdong',
  provinceLabel: '广东卷',
  year: 2026,
  paper: '广东卷',
  questionNumber: 17,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '铜氨配合物探究实验：氨水制备、电镀表征与双突跃酸碱滴定定组成',
  topic: 'experiment-comprehensive',
  topicLabel: '综合实验与定量',
  difficulty: 4,
  textbookVersion: '2019 人教版（必修一/选择性必修一/二）',
  sourceDoc: '高考真题/2026/2026_化学_广东_扫描版含参考答案(网络收集版).pdf',
  sourcePages: '原卷第 2–3、5、7 页',
  stem: [
    '配合物应用广泛。某兴趣小组对铜的配合物进行探究实验。',
    '（1）氨水的制备：需选择的装置有 _______（见图 1）。',
    '（2）制备铜氨溶液，以其为电解液在铁件表面镀铜，铁件连接直流电源 _______ 极。',
    '（3）铜氨配合物的制备与表征：向 $\\text{CuSO}_4$ 溶液中滴加氨水至过量，得深蓝色溶液，加入乙醇，析出固体，过滤，_______，晾干得产物 Q。用 X 射线衍射仪测试 Q，观察到 _______，说明 Q 为晶体；进一步确认其组成为 $[\\text{Cu(NH}_3)_4]\\text{SO}_4\\cdot\\text{H}_2\\text{O}$。',
    '（4）探究铜氨配合物与酸的反应：',
    '① 查阅资料：向铜氨溶液中滴加硫酸，依次发生反应：',
    '(a) $[\\text{Cu(NH}_3)_4]^{2+} + 2\\text{H}^+ + 2\\text{H}_2\\text{O} = \\text{Cu(OH)}_2\\downarrow + 4\\text{NH}_4^+$',
    '(b) $\\text{Cu(OH)}_2 + 2\\text{H}^+ = \\text{Cu}^{2+} + 2\\text{H}_2\\text{O}$',
    '② 理论预测：据①可知，若向 Q 的溶液中连续滴加硫酸，反应 (a)、(b) 消耗酸的体积分别为 $V_\\text{a}$ 和 $V_\\text{b}$，则 $V_\\text{a} : V_\\text{b} = 1$。',
    '③ 设计方案：测量反应体系的 pH 随加入硫酸体积 $V$ 的变化，以获得 $V_\\text{a}$ 和 $V_\\text{b}$。',
    '④ 进行实验：',
    '- (i) 用足量水溶解 Q，发现得不到澄清溶液，测得体系呈碱性。体系呈碱性的原因为铜氨配离子的解离及 _______（用方程式表示）。',
    '- (ii) 称取 $w\\,\\text{g}$ Q 于烧杯中，移取 $V_0\\,\\text{mL}$ 稀氨水使 Q 完全溶解，得待测液。',
    '- (iii) 搅拌下，向待测液中滴加 $0.1\\,\\text{mol/L}$ $\\text{H}_2\\text{SO}_4$ 溶液，测量并记录 $\\text{pH}-V$ 数据。',
    '- (iv) 移取 $V_0\\,\\text{mL}$ 上述稀氨水，用 _______ 溶液滴至终点，记录体积为 $V_1\\,\\text{mL}$。',
    '⑤ 数据处理：由 (iii) 所得 $\\text{pH}-V$ 曲线呈现两次 pH 突变，对应的终点 $V$ 依次为 $V_2\\,\\text{mL}$ 和 $V_3\\,\\text{mL}$，则 $V_\\text{a} : V_\\text{b} =$ _______（用 $V_1, V_2, V_3$ 表示）。',
    '⑥ 结果讨论：多次实验结果均为 $V_\\text{a} : V_\\text{b} > 1$。与 AI 对话后提出假设：(iii) 的过程中生成的沉淀除 $\\text{Cu(OH)}_2$ 外还含有 $\\text{Cu}_2(\\text{OH})_2\\text{SO}_4$。',
    '- a. 验证 $\\text{SO}_4^{2-}$ 存在：取洗净的沉淀少许，用稀盐酸完全溶解，_______，初步说明假设成立。',
    '- b. 探讨沉淀组成：某次实验结果为 $V_\\text{a} : V_\\text{b} = 21 : 19$，则第一个终点时，$\\frac{n[\\text{Cu(OH)}_2]}{n[\\text{Cu}_2(\\text{OH})_2\\text{SO}_4]} =$ _______。',
    '⑦ 实验总结：实验过程中的反应比①中所述的复杂，可继续探究。',
  ].join('\n'),
  stemImages: [
    {
      src: 'gaokao-papers/guangdong/2026/q17-apparatus.png',
      alt: '2026 广东卷第 17 题制备氨水装置选项图',
      caption: '图 1：实验室制备氨水备选装置（A、B、C、D）',
    },
  ],
  officialAnswer: [
    '（1）AB',
    '（2）负',
    '（3）洗涤；分立的斑点（或明锐的衍射峰）',
    '（4）④(i) $\\text{NH}_3 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_3\\cdot\\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$',
    '④(iv) $0.1\\,\\text{mol/L}$ $\\text{H}_2\\text{SO}_4$',
    '⑤ $(V_2 - V_1) : (V_3 - V_2)$',
    '⑥a. 加入少量 $\\text{BaCl}_2$ 溶液，出现白色沉淀',
    '⑥b. $18$',
  ].join('\n'),
  answerAnchorStatus: 'docx_verified',
  answerAnchorNote:
    '已对照 2026 广东卷扫描版（第三方教辅《5·3》重排版，以省考试院官方评分细则为准）逐字核对全部小问答案并独立验算：设第一终点时 $n[\\text{Cu(OH)}_2]=x$、$n[\\text{Cu}_2(\\text{OH})_2\\text{SO}_4]=y$，则反应(a)耗 $\\text{H}^+$ 为 $2x+6y$，反应(b)耗 $\\text{H}^+$ 为 $2x+2y$，由 $(2x+6y)/(2x+2y)=(x+3y)/(x+y)=21/19$ 得 $19x+57y=21x+21y \\Rightarrow 2x=36y \\Rightarrow x/y=18$。',
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '氨水制备与空白对照滴定',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '加热 $\\text{NH}_4\\text{Cl}$ 与 $\\text{NaOH}$ 制 $\\text{NH}_3$（防倒吸吸收）；用同浓度硫酸滴定等体积稀氨水作空白对照，扣除游离氨干扰。',
          relatedRoute: '/gaokao-tool/model-gas-chain',
          relatedRouteLabel: '打开气体实验链路母题',
        },
        {
          name: '双突跃酸碱滴定与分段消耗体积',
          textbookModule: '选择性必修一',
          coreIdea: 'pH-V 曲线的两个突变点对应两阶段反应终点，扣除空白体积 $V_1$ 后分别得出反应 (a) 和 (b) 的净耗酸体积。',
          relatedRoute: '/gaokao-tool/model-titration-balance',
          relatedRouteLabel: '打开滴定曲线与平衡母题',
        },
        {
          name: '守恒方程组求混合沉淀物质的量比',
          textbookModule: '必修一 / 选择性必修一',
          coreIdea: '写出生成与溶解碱式硫酸铜的离子方程式，用 $n(\\text{H}^+)$ 比例建立一元比例方程求解 $x:y$。',
          relatedRoute: '/gaokao-tool/model-titration-error-purity',
          relatedRouteLabel: '打开滴定误差与定量母题',
        },
      ],
      stitchingPoints: [
        '用“铜氨溶液需加稀氨水才能完全溶解”引出空白实验 (iv)，把装置基础、电镀、X 射线衍射表征与双突跃定量滴定缝合成一条完整的探究链。',
        '从实验测得 $V_\\text{a} : V_\\text{b} = 21:19 > 1$ 的反常数据出发，建立“碱式硫酸铜混杂沉淀”假设并回算其占比。',
      ],
      disguises: [
        '借用“与 AI 对话后提出假设”的新时代探究情境，本质考查碱式盐与酸反应的 $\\text{H}^+$ 计量比方程组。',
        '把 $V_1$（稀氨水空白耗酸体积）藏在步骤 (iv)，容易在写 $V_\\text{a}$ 时忘记减掉 $V_1$。',
      ],
    },
    conditionTable: [
      {
        signal: 'X 射线衍射仪测试 Q，说明 Q 为晶体',
        triggeredModel: '晶体与非晶体的 X 射线衍射鉴别',
        hiddenTrap: '含糊写“有特征图像”，漏掉晶体特征关键词',
        firstAction: '规范写出“分立的斑点（或明锐的衍射峰）”',
      },
      {
        signal: '用 $V_0\\,\\text{mL}$ 稀氨水溶解 Q 后再做空白实验 (iv)',
        triggeredModel: '空白对照滴定消除溶剂碱干扰',
        hiddenTrap: '未用同浓度硫酸滴定，或算 $V_\\text{a}$ 时忘记减去 $V_1$',
        firstAction: '确定 (iv) 用 $0.1\\,\\text{mol/L}$ $\\text{H}_2\\text{SO}_4$；并写 $V_\\text{a} = V_2 - V_1$、$V_\\text{b} = V_3 - V_2$',
      },
      {
        signal: '用稀盐酸完全溶解洗净沉淀，验证 $\\text{SO}_4^{2-}$',
        triggeredModel: '$\\text{SO}_4^{2-}$ 特征检验（酸排干扰 + 钡盐沉淀）',
        hiddenTrap: '直接加 $\\text{BaCl}_2$ 漏掉酸化条件（题干已用盐酸溶解），或错加 $\\text{Ba(NO}_3)_2$',
        firstAction: '紧接“加入少量 $\\text{BaCl}_2$ 溶液，出现白色沉淀”',
      },
      {
        signal: '沉淀含 $\\text{Cu(OH)}_2$（$x$）和 $\\text{Cu}_2(\\text{OH})_2\\text{SO}_4$（$y$），$V_\\text{a}:V_\\text{b}=21:19$',
        triggeredModel: '两步反应耗 $\\text{H}^+$ 计量比方程',
        hiddenTrap: '把 $1\\,\\text{mol}$ $\\text{Cu}_2(\\text{OH})_2\\text{SO}_4$ 生成时消耗的 $\\text{H}^+$ 误算成 $2\\,\\text{mol}$ 或 $4\\,\\text{mol}$',
        firstAction: '按 $2[\\text{Cu(NH}_3)_4]^{2+} + 6\\text{H}^+ + \\text{SO}_4^{2-} + 2\\text{H}_2\\text{O} = \\text{Cu}_2(\\text{OH})_2\\text{SO}_4\\downarrow + 8\\text{NH}_4^+$ 标出 $6y$ 与 $2y$',
      },
    ],
    logicSteps: [
      {
        id: 's1',
        title: '制备装置、电镀极性与晶体表征',
        scorePoint: '实验基础 + 电解池 + 晶体结构',
        derivation:
          '（1）A 加热 $\\text{NH}_4\\text{Cl}$ 与 $\\text{NaOH}$ 制 $\\text{NH}_3$，B 倒扣漏斗防倒吸吸收制氨水，选 **AB**（C 中 $\\text{P}_2\\text{O}_5$ 为酸性干燥剂会吸收 $\\text{NH}_3$；D 为分液不能制氨水）。\n（2）铁件表面镀铜时，铁件作阴极，连接直流电源**负**极。\n（3）乙醇析晶过滤后需**洗涤**（常用乙醇洗涤减少溶解损失）并晾干；X 射线衍射出现**分立的斑点（或明锐的衍射峰）**证明为晶体。',
      },
      {
        id: 's2',
        title: '碱性机理与扣除空白的双突跃体积表达式',
        scorePoint: '电离平衡 + 滴定空白校正',
        derivation:
          '铜氨配离子解离出的 $\\text{NH}_3$ 溶于水产生 $\\text{OH}^-$：$\\text{NH}_3 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_3\\cdot\\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{OH}^-$。\n步骤 (iv) 为空白对照，须用相同浓度的 **$0.1\\,\\text{mol/L}$ $\\text{H}_2\\text{SO}_4$** 滴定。第一突变点 $V_2$ 含稀氨水消耗的 $V_1$ 与反应 (a) 消耗的 $V_\\text{a}$，故 $V_\\text{a} = V_2 - V_1$；第二阶段沉淀溶解消耗 $V_\\text{b} = V_3 - V_2$，因此 $V_\\text{a} : V_\\text{b} = (V_2 - V_1) : (V_3 - V_2)$。',
      },
      {
        id: 's3',
        title: '验证 $\\text{SO}_4^{2-}$ 并联立方程秒解 $x : y$',
        scorePoint: '离子检验 + 定量守恒计算',
        isDecisiveMove: true,
        motivation:
          '为什么混入 $\\text{Cu}_2(\\text{OH})_2\\text{SO}_4$ 会让 $V_\\text{a} : V_\\text{b}$ 大于 1？算清它“生成”与“溶解”两步各自吞掉几个 $\\text{H}^+$ 就豁然开朗：生成时每摩尔需结合 $8\\,\\text{mol}$ $\\text{NH}_3$ 中的 $6\\,\\text{mol}$ 变成 $\\text{NH}_4^+$（留 $2\\,\\text{OH}^-$ 在沉淀里），而溶解时只需 $2\\,\\text{mol}$ $\\text{H}^+$ 中和这 $2\\,\\text{OH}^-$，所以“前多后少”！',
        derivation:
          '用稀盐酸溶解洗净沉淀后，**加入少量 $\\text{BaCl}_2$ 溶液，出现白色沉淀**即初步证实含 $\\text{SO}_4^{2-}$。\n设第一终点时 $n[\\text{Cu(OH)}_2] = x\\,\\text{mol}$、$n[\\text{Cu}_2(\\text{OH})_2\\text{SO}_4] = y\\,\\text{mol}$：\n- 生成沉淀（耗酸 $V_\\text{a}$）：$n(\\text{H}^+) = 2x + 6y$\n- 溶解沉淀（耗酸 $V_\\text{b}$）：$n(\\text{H}^+) = 2x + 2y$\n由 $\\frac{2x + 6y}{2x + 2y} = \\frac{x + 3y}{x + y} = \\frac{21}{19}$，交叉相乘得 $19x + 57y = 21x + 21y$，解得 $x : y = \\mathbf{18}$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先搞懂步骤 (iv) 是干嘛的：为什么溶解 Q 要加 $V_0\\,\\text{mL}$ 稀氨水？那滴加硫酸时第一段曲线 $0 \\sim V_2$ 里多算了谁消耗的酸？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '写出 $2[\\text{Cu(NH}_3)_4]^{2+}$ 生成 $1\\,\\text{mol}$ $\\text{Cu}_2(\\text{OH})_2\\text{SO}_4$ 的离子方程式：8 个 $\\text{NH}_3$ 变 $\\text{NH}_4^+$ 需要 $8\\,\\text{H}^+$，水提供 $2\\,\\text{OH}^-$ 同时放出 $2\\,\\text{H}^+$，净耗酸几个 $\\text{H}^+$？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '溶解 $1\\,\\text{mol}$ $\\text{Cu}_2(\\text{OH})_2\\text{SO}_4$ 只需要中和它自带的 $2$ 个 $\\text{OH}^-$。把两组 $\\text{H}^+$ 写成 $(2x+6y):(2x+2y) = 21:19$。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '检查：第（1）问 C 中的 $\\text{P}_2\\text{O}_5$ 是酸性还是碱性干燥剂？能干燥 $\\text{NH}_3$ 吗？',
      },
    ],
    microVariant: {
      title: '微变式口述训练（非原题）：碱式碳酸铜酸解消耗比例',
      statement:
        '某研究将 $\\text{Cu}_2(\\text{OH})_2\\text{SO}_4$ 替换为 $\\text{Cu}_3(\\text{OH})_4\\text{SO}_4$，其余实验操作不变，再次测定 $V_\\text{a} : V_\\text{b}$。',
      oralRequirement:
        '只需口述：若全部生成 $\\text{Cu}_3(\\text{OH})_4\\text{SO}_4$ 沉淀，生成阶段与溶解阶段消耗 $\\text{H}^+$ 的摩尔比会是多少？',
      referenceApproach:
        '$3[\\text{Cu(NH}_3)_4]^{2+}$ 含 $12$ 个 $\\text{NH}_3$，生成沉淀留住 $4$ 个 $\\text{OH}^-$（由水提供，放出 $4\\,\\text{H}^+$），故生成阶段净耗 $12-4=8\\,\\text{mol}$ $\\text{H}^+$；溶解阶段只需中和 $4$ 个 $\\text{OH}^-$ 耗 $4\\,\\text{mol}$ $\\text{H}^+$，比值仍大于 1（为 $2:1$）。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先过一遍实验基础：图 1 里选哪两个装置制氨水？镀铜时铁件接电源哪一极？用什么仪器特征证明产物 Q 是晶体？',
    checkpoints: [
      {
        id: 'c1',
        title: '制备、电镀与空白滴定扣除',
        prompt: '写出制氨水选用的装置编号、铁件所接电极，以及扣除空白体积 $V_1$ 后 $V_\\text{a} : V_\\text{b}$ 的表达式。',
        expectedKeywords: ['AB', '负', 'V2-V1', 'V3-V2'],
        successFeedback: '非常顺畅！实验装置、电镀阴极和空白扣除一次拿下。',
        diagnostics: {
          missed_condition: '回看步骤 (ii) 和 (iv)：都用了 $V_0\\,\\text{mL}$ 稀氨水，所以第一段耗酸 $V_2$ 里混进了稀氨水消耗的 $V_1$。',
          wrong_model: '镀铜时要让 $\\text{Cu}^{2+}$ 在铁件表面得电子析出，铁件作阴极接电源负极。',
          tool_conversion_stuck: '反应 (a) 是 $V_1 \\to V_2$ 这一段，反应 (b) 是 $V_2 \\to V_3$ 这一段。',
          calculation_slip: '核对减法顺序：因为 $V_3 > V_2 > V_1$，比值应为 $(V_2 - V_1) : (V_3 - V_2)$。',
        },
      },
      {
        id: 'c2',
        title: '配平生成碱式硫酸铜的耗酸系数',
        prompt: '为什么混入 $\\text{Cu}_2(\\text{OH})_2\\text{SO}_4$ 会让 $V_\\text{a} > V_\\text{b}$？生成 $1\\,\\text{mol}$ 该沉淀时反应 (a) 和 (b) 各消耗多少 $\\text{mol}$ $\\text{H}^+$？',
        expectedKeywords: ['6', '2'],
        successFeedback: '抓住了全题最关键的计量数！生成耗 6 mol、溶解耗 2 mol，瞬间解开 $V_\\text{a}>V_\\text{b}$ 之谜。',
        diagnostics: {
          missed_condition: '2 个 $[\\text{Cu(NH}_3)_4]^{2+}$ 一共带进了 8 个 $\\text{NH}_3$，全部变成 $\\text{NH}_4^+$ 需要多少 $\\text{H}^+$？',
          wrong_model: '不要漏算水电离出 2 个 $\\text{OH}^-$ 进沉淀时，会同时释放出 2 个 $\\text{H}^+$ 抵消掉一部分酸。',
          tool_conversion_stuck: '先写守恒：生成时 $8 - 2 = 6\\,\\text{mol}$ $\\text{H}^+$；溶解时直接中和 2 个 $\\text{OH}^-$ 只需 $2\\,\\text{mol}$ $\\text{H}^+$。',
          calculation_slip: '验证电荷守恒：左边 $2(+2)+6(+1)+(-2)=+8$，右边 $8(+1)=+8$。',
        },
      },
      {
        id: 'c3',
        title: '求解混合沉淀物质的量之比',
        prompt: '设 $\\text{Cu(OH)}_2$ 为 $x\\,\\text{mol}$、$\\text{Cu}_2(\\text{OH})_2\\text{SO}_4$ 为 $y\\,\\text{mol}$，由 $V_\\text{a}:V_\\text{b}=21:19$ 算出 $x/y$ 等于多少？',
        expectedKeywords: ['18'],
        successFeedback: '全部通关！从反常数据倒推沉淀组分并精确求解，这就是实验探究的魅力。',
        diagnostics: {
          missed_condition: '题目给出的实验比值是 $V_\\text{a} : V_\\text{b} = 21 : 19$，注意分子对应 $V_\\text{a}$、分母对应 $V_\\text{b}$。',
          wrong_model: '$\\text{Cu(OH)}_2$ 生成和溶解都是消耗 $2\\,\\text{mol}$ $\\text{H}^+$，所以两项都是 $2x$。',
          tool_conversion_stuck: '先约掉公因子 2，把 $(2x+6y)/(2x+2y)=21/19$ 化简为 $(x+3y)/(x+y)=21/19$ 再交叉相乘。',
          calculation_slip: '再算一遍：$19x+57y = 21x+21y \\Rightarrow 2x = 36y$，$x/y$ 是多少？',
        },
      },
    ],
    closingSummary: [
      '用稀氨水助溶配合物的滴定题，第一突变体积必须先扣掉空白对照体积 $V_1$。',
      '鉴别晶体靠 X 射线衍射的“分立斑点或明锐衍射峰”，检验 $\\text{SO}_4^{2-}$ 要在盐酸溶解后滴加 $\\text{BaCl}_2$。',
      '碱式盐让 $V_\\text{a} > V_\\text{b}$ 的本质是生成时脱氨耗酸（6 mol）大于溶解时中和 $\\text{OH}^-$ 耗酸（2 mol）。',
    ],
    variantQuestion:
      '如果实验员在步骤 (iv) 的空白对照中误用了比 $0.1\\,\\text{mol/L}$ 稀一些的硫酸去滴定稀氨水，测得的 $V_\\text{a} : V_\\text{b}$ 结果会偏大还是偏小？先口述推理。',
  },
}
