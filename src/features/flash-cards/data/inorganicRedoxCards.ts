import type { FlashCard } from '../types'

export const INORGANIC_REDOX_CARDS: FlashCard[] = [
  {
    id: 'card-1',
    category: 'bleaching-redox',
    categoryLabel: '漂白与氧化',
    title: 'SO₂ 与 Cl₂ 漂白品红后加热复红对比',
    question: '将 SO₂ 和 Cl₂ 分别通入品红溶液中使其褪色，随后分别加热褪色后的溶液，现象有何不同？',
    optionA: '通入 SO₂ 的溶液加热恢复红色；通入 Cl₂ 的溶液加热不恢复红色',
    optionB: '两者加热后均能完全恢复红色',
    correctOption: 'A',
    explanation:
      'SO₂ 漂白属于结合型（与色素生成不稳定无色物质，加热解离复红）；Cl₂ 漂白是因为生成强氧化性的 HClO 破坏色素结构，不可逆且加热不复红。',
    chemicalEquations: [
      '\\mathrm{SO_2} + \\text{品红} \\rightleftharpoons \\text{无色不稳定产物} (结合型漂白，加热解离复红)',
      '\\mathrm{Cl_2} + \\mathrm{H_2O} \\rightleftharpoons \\mathrm{HCl} + \\mathrm{HClO} (氧化型漂白破坏色素，加热不复红)',
    ],
    warningTip:
      '高考避坑红线：区分结合型漂白（SO₂）、氧化型漂白（Cl₂/HClO/O₃/Na₂O₂）与吸附型漂白（活性炭）。仅 SO₂ 漂白加热可复红！',
    examPoint: 'SO₂ 漂白的可逆性与 Cl₂ 强氧化性不可逆漂白的机理辨析',
    relatedKnowledgeIds: ['sulfur', 'chlorine'],
    sceneType: 'bleach-heating',
    maxTime: 9,
    stages: [
      { label: '1. 原液品红', time: 0, hint: '两支试管均盛有红色品红溶液' },
      { label: '2. 通气褪色', time: 3, hint: 'SO₂ 与 Cl₂ 均使品红溶液褪至无色' },
      { label: '3. 加热验证', time: 6, hint: '左侧 SO₂ 试管加热恢复红色，右侧 Cl₂ 不复红' },
    ],
  },
  {
    id: 'card-2',
    category: 'bleaching-redox',
    categoryLabel: '漂白与氧化',
    title: '等物质的量 SO₂ 与 Cl₂ 混合通入品红溶液',
    question: '将等物质的量的 SO₂ 与 Cl₂ 混合后通入品红溶液中，溶液是否褪色？',
    optionA: '褪色更迅速，漂白效果叠加增强',
    optionB: '不褪色，两者在水溶液中发生氧化还原反应失去漂白性',
    correctOption: 'B',
    explanation:
      '等摩尔的 SO₂ 与 Cl₂ 混合通入水中，发生反应 SO₂ + Cl₂ + 2H₂O = H₂SO₄ + 2HCl，生成的硫酸与盐酸无漂白性，故品红溶液不褪色。',
    chemicalEquations: [
      '\\mathrm{SO_2} + \\mathrm{Cl_2} + 2\\mathrm{H_2O} = \\mathrm{H_2SO_4} + 2\\mathrm{HCl} (等摩尔氧化还原，失去漂白性)',
    ],
    warningTip:
      '高考避坑红线：切忌直觉以为“两种漂白剂混合效果加倍”！氧化性与还原性气体混合优先发生氧化还原反应。',
    examPoint: '氧化还原反应竞争优先于性质表现及等当量判断',
    relatedKnowledgeIds: ['sulfur', 'chlorine'],
    sceneType: 'bleach-mix',
    maxTime: 9,
    stages: [
      { label: '1. 等摩尔混合', time: 0, hint: '等物质的量的 SO₂ 与 Cl₂ 进入混合腔' },
      { label: '2. 遇水反应', time: 3, hint: '水溶液中发生氧化还原生成 H₂SO₄ 与 HCl' },
      { label: '3. 通入品红', time: 6, hint: '产物无漂白性，品红溶液保持红色不褪色' },
    ],
  },
  {
    id: 'card-3',
    category: 'bleaching-redox',
    categoryLabel: '漂白与氧化',
    title: 'SO₂ 与 CO₂ 使澄清石灰水与高锰酸钾褪色对比',
    question: 'SO₂ 和 CO₂ 通入澄清石灰水均能变浑浊，如何用化学试剂快速鉴别 SO₂ 与 CO₂？',
    optionA: '通入澄清石灰水无现象的是 SO₂',
    optionB: '通入酸性 KMnO₄ 溶液，能使其紫红色褪色的是 SO₂，不能的是 CO₂',
    correctOption: 'B',
    explanation:
      'SO₂ 具有强还原性，能被酸性 KMnO₄ 或溴水氧化使其褪色；而 CO₂ 无还原性不反应。通入澄清石灰水两者均生成不溶性钙盐沉淀。',
    chemicalEquations: [
      '5\\mathrm{SO_2} + 2\\mathrm{MnO_4^-} + 2\\mathrm{H_2O} = 5\\mathrm{SO_4}^{2-} + 2\\mathrm{Mn}^{2+} + 4\\mathrm{H^+} (SO₂表现强还原性)',
      '\\mathrm{SO_2} + \\mathrm{Ca(OH)_2} = \\mathrm{CaSO_3}\\downarrow + \\mathrm{H_2O} (生成沉淀变浑浊)',
    ],
    warningTip:
      '高考避坑红线：SO₂ 使酸性 KMnO₄ 褪色是还原性（发生了氧化还原反应），而不是漂白性！',
    examPoint: 'SO₂ 的还原性与漂白性的严格区分，以及 CO₂/SO₂ 气体检验顺序链',
    relatedKnowledgeIds: ['sulfur', 'ion-identification'],
    sceneType: 'so2-co2-compare',
    maxTime: 9,
    stages: [
      { label: '1. 澄清石灰水', time: 0, hint: 'SO₂ 与 CO₂ 均能使澄清石灰水变浑浊' },
      { label: '2. 酸性 KMnO₄', time: 3, hint: 'SO₂ 使紫红色溶液褪色，CO₂ 无现象' },
      { label: '3. 性质归因', time: 6, hint: '褪色体现 SO₂ 的强还原性，非漂白性' },
    ],
  },
  {
    id: 'card-4',
    category: 'passivation-acid',
    categoryLabel: '钝化与强酸',
    title: '常温下铁/铝在浓硫酸中的钝化现象与本质',
    question: '常温下将铁片投入浓硫酸中无气泡产生，这是因为铁与浓硫酸不发生化学反应吗？',
    optionA: '错，常温发生钝化（表面氧化为致密薄膜），钝化属于化学变化',
    optionB: '对，常温下铁金属性弱无法与浓硫酸反应，加热才能反应',
    correctOption: 'A',
    explanation:
      '常温下浓硫酸、浓硝酸具有强氧化性，使 Fe、Al 表面立即氧化生成一层致密的氧化物保护膜（钝化膜），阻止反应继续进行。钝化是化学变化！',
    chemicalEquations: [
      '\\mathrm{Fe,\\ Al} \\xrightarrow{\\text{常温浓 } \\mathrm{H_2SO_4 / HNO_3}} \\text{致密氧化膜} (钝化属于化学变化)',
      '2\\mathrm{Fe} + 6\\mathrm{H_2SO_4}(\\text{浓}) \\xrightarrow{\\Delta} \\mathrm{Fe_2(SO_4)_3} + 3\\mathrm{SO_2}\\uparrow + 6\\mathrm{H_2O} (浓硫酸过量，加热破膜剧烈反应)',
    ],
    warningTip:
      '高考避坑红线：钝化绝不是“不反应”，而是“表面迅速氧化生成致密膜后阻断反应”！铁过量加热时还会将 Fe³⁺ 还原为 Fe²⁺。',
    examPoint: '钝化概念解析、物理变化与化学变化界定及加热破膜反应',
    relatedKnowledgeIds: ['iron', 'aluminum', 'sulfur'],
    sceneType: 'passivation-heat',
    maxTime: 9,
    stages: [
      { label: '1. 常温浸入', time: 0, hint: '铁片投入无色浓硫酸，表面立即发生氧化' },
      { label: '2. 形成钝化膜', time: 3, hint: '生成致密氧化膜阻断反应，无气泡逸出' },
      { label: '3. 加热破膜', time: 6, hint: '加热破坏钝化膜，剧烈产生 SO₂ 气泡，溶液显黄色' },
    ],
  },
  {
    id: 'card-5',
    category: 'passivation-acid',
    categoryLabel: '钝化与强酸',
    title: '铜与浓硝酸 vs 稀硝酸反应产物与气体颜色对比',
    question: '铜分别与浓硝酸和稀硝酸反应，产生的气体与溶液颜色有何差异？',
    optionA: '浓硝酸产生无色 NO 气体；稀硝酸产生红棕色 NO₂ 气体',
    optionB: '浓硝酸产生红棕色 NO₂ 气体；稀硝酸产生无色 NO 气体（遇空气变红棕色）',
    correctOption: 'B',
    explanation:
      'Cu + 4HNO₃(浓) = Cu(NO₃)₂ + 2NO₂↑ + 2H₂O (红棕色)；3Cu + 8HNO₃(稀) = 3Cu(NO₃)₂ + 2NO↑ + 4H₂O (无色，在空气中被 O₂ 氧化为 NO₂)。浓硝酸反应更剧烈。',
    chemicalEquations: [
      '\\mathrm{Cu} + 4\\mathrm{HNO_3}(\\text{浓}) = \\mathrm{Cu(NO_3)_2} + 2\\mathrm{NO_2}\\uparrow + 2\\mathrm{H_2O} (红棕色气体)',
      '3\\mathrm{Cu} + 8\\mathrm{HNO_3}(\\text{稀}) = 3\\mathrm{Cu(NO_3)_2} + 2\\mathrm{NO}\\uparrow + 4\\mathrm{H_2O} (无色气体)',
      '2\\mathrm{NO} + \\mathrm{O_2} = 2\\mathrm{NO_2} (管口遇空气变红棕色)',
    ],
    warningTip:
      '高考避坑红线：Cu 与浓硝酸还原产物为 NO₂，与稀硝酸主要还原产物为 NO；仅较活泼金属（如 Zn/Mg/Fe）与极稀硝酸反应才可能将氮还原至 NH₄⁺。',
    examPoint: '浓稀硝酸氧化性产物差异与电子转移守恒',
    relatedKnowledgeIds: ['copper', 'nitrogen'],
    sceneType: 'cu-hno3-compare',
    maxTime: 9,
    stages: [
      { label: '1. 投入铜片', time: 0, hint: '左侧盛浓硝酸，右侧盛稀硝酸' },
      { label: '2. 反应产气', time: 3, hint: '浓硝酸剧烈产红棕色 NO₂，稀硝酸产无色 NO' },
      { label: '3. 管口氧化', time: 6, hint: '右侧无色 NO 在管口遇 O₂ 氧化变为红棕色 NO₂' },
    ],
  },
  {
    id: 'card-22',
    category: 'passivation-acid',
    categoryLabel: '钝化与强酸',
    title: 'Cl₂ vs S / I₂ 与变价金属 (Fe、Cu) 反应产物价态对比',
    question: '氯气和硫粉分别与铁粉、铜粉在加热条件下反应，生成的金属化合物价态有何不同？',
    optionA: 'Cl₂ 将 Fe、Cu 分别氧化为高价态 FeCl₃、CuCl₂；S 氧化性较弱，生成低价态 FeS、Cu₂S',
    optionB: '两者均只能将 Fe 氧化为 +2 价、将 Cu 氧化为 +2 价',
    correctOption: 'A',
    explanation:
      '氧化性 Cl₂ > S（且 Fe³⁺ 氧化性强于 I₂，故 Fe 与 I₂ 反应也只生成 FeI₂）。Cl₂ 与 Fe、Cu 反应直接生成最高常见价态 FeCl₃ 和 CuCl₂；S 氧化性较弱，与 Fe、Cu 反应分别生成 FeS 和 Cu₂S。',
    chemicalEquations: [
      '2\\mathrm{Fe} + 3\\mathrm{Cl_2} \\xrightarrow{\\Delta} 2\\mathrm{FeCl_3} (强氧化剂生成 +3 价铁)',
      '\\mathrm{Fe} + \\mathrm{S} \\xrightarrow{\\Delta} \\mathrm{FeS} (弱氧化剂生成 +2 价铁)',
      '2\\mathrm{Cu} + \\mathrm{S} \\xrightarrow{\\Delta} \\mathrm{Cu_2S} (生成 +1 价铜)',
    ],
    warningTip:
      '高考避坑红线：不能在溶液中用 Fe 与 Cl₂ 置换出 FeCl₂，也不能用 Fe 与 I₂ 化合制备 FeI₃（Fe³⁺ 与 I⁻ 不能共存）。',
    examPoint: '非金属单质氧化性强弱对变价金属产物价态的控制规律',
    relatedKnowledgeIds: ['iron', 'copper', 'chlorine', 'sulfur'],
    sceneType: 'halogen-iron-valence',
    maxTime: 9,
    stages: [
      { label: '1. 准备反应物', time: 0, hint: '对比强氧化剂 Cl₂ 与弱氧化剂 S/I₂' },
      { label: '2. 加热化合', time: 3, hint: 'Cl₂ 中剧烈燃烧产生棕褐色烟；S 与 Fe 加热红热' },
      { label: '3. 价态定格', time: 6, hint: '产物价态：FeCl₃(+3)/CuCl₂(+2) vs FeS(+2)/Cu₂S(+1)' },
    ],
  },
  {
    id: 'card-8',
    category: 'inorganic-facts',
    categoryLabel: '无机常识与微粒',
    title: '金属钠投入 CuSO₄ 溶液反应本质与现象',
    question: '将一小块金属钠投入 CuSO₄ 溶液中，是否能置换出红色的金属铜单质？',
    optionA: '不能，钠先与水剧烈反应生成 NaOH 和 H₂，随后 NaOH 与 CuSO₄ 反应生成蓝色沉淀 Cu(OH)₂',
    optionB: '能，钠的金属性极强，先置换出单质铜',
    correctOption: 'A',
    explanation:
      '钠在水溶液中不能置换出金属单质！钠与水反应极其迅速（2Na + 2H₂O = 2NaOH + H₂↑），生成的 NaOH 接着与 CuSO₄ 发生复分解反应：2NaOH + CuSO₄ = Cu(OH)₂↓ + Na₂SO₄。现象为：浮、熔、游、响，并有蓝色沉淀生成。',
    chemicalEquations: [
      '2\\mathrm{Na} + 2\\mathrm{H_2O} = 2\\mathrm{NaOH} + \\mathrm{H_2}\\uparrow (优先与水剧烈反应)',
      '2\\mathrm{NaOH} + \\mathrm{CuSO_4} = \\mathrm{Cu(OH)_2}\\downarrow + \\mathrm{Na_2SO_4} (生成蓝色絮状沉淀)',
    ],
    warningTip:
      '高考避坑红线：活泼金属（Na、K、Ca）投入盐溶液，绝不能置换出盐中金属，必然是优先与水反应！只有在熔融状态下才能置换 Ti 等金属。',
    examPoint: '极活泼金属在水溶液中反应的优先顺序与现象“浮、熔、游、响、蓝”',
    relatedKnowledgeIds: ['sodium', 'copper'],
    sceneType: 'na-water-cuso4',
    maxTime: 9,
    stages: [
      { label: '1. 投入钠块', time: 0, hint: '银白色金属钠投入蓝色 CuSO₄ 溶液中' },
      { label: '2. 浮熔游响', time: 3, hint: 'Na 与水反应熔成小球游动，剧烈产生 H₂ 气泡' },
      { label: '3. 蓝色沉淀', time: 6, hint: '生成的 OH⁻ 与 Cu²⁺ 结合为蓝色 Cu(OH)₂ 絮状沉淀' },
    ],
  },
  {
    id: 'card-9',
    category: 'inorganic-facts',
    categoryLabel: '无机常识与微粒',
    title: 'Na₂O₂ 与 CO₂/H₂O 反应电子转移与固体增重规律',
    question: '2 mol Na₂O₂ 与足量 CO₂ 充分反应时，转移的电子数目是多少？固体质量增加多少？',
    optionA: '转移 4 mol 电子；固体增重相当于 2 mol CO₂ 的质量',
    optionB: '转移 2 mol 电子；固体增重相当于 2 mol CO 的质量',
    correctOption: 'B',
    explanation:
      '2Na₂O₂ + 2CO₂ = 2Na₂CO₃ + O₂ 中，过氧根中的 -1 价氧发生歧化反应（一半升高到 0 价，一半降低到 -2 价），每消耗 1 mol Na₂O₂ 转移 1 mol 电子；2 mol Na₂O₂ 转移 2 mol 电子，固体增重 Δm = m(2Na₂CO₃) - m(2Na₂O₂) = 2M(CO) = 56 g。',
    chemicalEquations: [
      '2\\mathrm{Na_2O_2} + 2\\mathrm{CO_2} = 2\\mathrm{Na_2CO_3} + \\mathrm{O_2} (1 mol Na₂O₂ 转移 1 mol e⁻)',
      '2\\mathrm{Na_2O_2} + 2\\mathrm{H_2O} = 4\\mathrm{NaOH} + \\mathrm{O_2}\\uparrow (2 mol Na₂O₂ 反应固体增重等同于 2 mol H₂)',
    ],
    warningTip:
      '高考避坑红线：Na₂O₂ 无论与 CO₂ 还是 H₂O 反应，自身既作氧化剂又作还原剂，转移电子数与生成 O₂ 物质的量之比恒为 2:1！',
    examPoint: '过氧化钠歧化反应本质、电子转移数目计算及差量增重守恒',
    relatedKnowledgeIds: ['sodium', 'redox-basic', 'redox-electron-transfer'],
    sceneType: 'na2o2-disproportionation',
    maxTime: 9,
    stages: [
      { label: '1. 固体与气体', time: 0, hint: '2 mol 淡黄色 Na₂O₂ 接触足量 CO₂' },
      { label: '2. 氧元素歧化', time: 3, hint: '-1 价 O 一半升为 0 价 O₂，一半降为 -2 价' },
      { label: '3. 电子与增重', time: 6, hint: '转移 2 mol 电子，固体增重相当于 2 mol CO' },
    ],
  },
  {
    id: 'card-10',
    category: 'inorganic-facts',
    categoryLabel: '无机常识与微粒',
    title: 'Fe(OH)₃ 胶体制备与渗析提纯 vs 过滤分离',
    question: '制备 Fe(OH)₃ 胶体时，正确的操作和胶体提纯分离方法是？',
    optionA: '将饱和 FeCl₃ 滴入沸水中煮沸至红褐色即停；用半透膜渗析提纯除去 Cl⁻',
    optionB: '向沸水中滴加 NaOH 浓溶液；用滤纸过滤除去沉淀',
    correctOption: 'A',
    explanation:
      '制备：向沸水中逐滴滴加饱和 FeCl₃ 溶液，继续煮沸至液体呈红褐色停止加热，切忌用玻璃棒搅拌或长时间加热（否则聚沉）；胶体粒子能透过滤纸但不能透过半透膜，故用渗析法分离胶体与离子。',
    chemicalEquations: [
      '\\mathrm{FeCl_3} + 3\\mathrm{H_2O} \\xrightarrow{\\Delta} \\mathrm{Fe(OH)_3}(\\text{胶体}) + 3\\mathrm{HCl} (饱和溶液滴入沸水煮沸至红褐色)',
    ],
    warningTip:
      '高考避坑红线：制备胶体绝对不能加 NaOH（会直接出沉淀），不能用玻璃棒搅拌，不能过度加热！胶体与浊液用过滤分开，胶体与溶液用半透膜渗析分开。',
    examPoint: '胶体制备实验规范、丁达尔效应物理本质与渗析分离净化原理',
    relatedKnowledgeIds: ['colloid', 'iron', 'separation-purification'],
    sceneType: 'colloid-prep-dialysis',
    maxTime: 9,
    stages: [
      { label: '1. 沸水滴加', time: 0, hint: '向沸水中逐滴加入饱和 FeCl₃ 溶液' },
      { label: '2. 红褐胶体', time: 3, hint: '煮沸至呈红褐色即停止加热，激光照射现通路' },
      { label: '3. 半透膜渗析', time: 6, hint: 'Fe(OH)₃ 胶粒留在半透膜内，Cl⁻ 与 H⁺ 透出膜外' },
    ],
  },
  {
    id: 'card-15',
    category: 'inorganic-facts',
    categoryLabel: '无机常识与微粒',
    title: '阿伏加德罗常数 (Nₐ) 标况气体状态陷阱对比',
    question: '在标准状况下 (0℃, 101 kPa)，22.4 L 的 SO₃ 或水 (H₂O) 所含的分子数是否为 $N_\\mathrm{A}$？',
    optionA: '是，任何物质在标况下 22.4 L 均含 1 mol 分子',
    optionB: '否，标况下 SO₃ 为固体，H₂O 为液体，不能使用 22.4 L/mol 气体摩尔体积计算',
    correctOption: 'B',
    explanation:
      '气体摩尔体积 $V_\\mathrm{m} \\approx 22.4\\ \\mathrm{L/mol}$ 仅适用于“标准状况下的气体”！标况（0℃）下常见非气体：H₂O（液）、SO₃（固，熔点 16.8℃）、HF（液）、碳原子数大于 4 的烷烃（含新戊烷；新戊烷沸点 9.5℃，常温常压下为气态，但在标准状况 0℃ 下为液态）、CHCl₃/CCl₄（液）、乙醇（液）等。',
    chemicalEquations: [
      'n = \\frac{V}{V_\\mathrm{m}} (Vₘ = 22.4 L/mol 仅适用于标准状况下的气体)',
    ],
    warningTip:
      '高考避坑红线：Nₐ 题第一看“状况”（标准状况 vs 常温常压），第二看“状态”（标况下水、SO₃、HF、碳原子数>4的直链烃均为非气态）！',
    examPoint: '阿伏加德罗常数全景陷阱、物质状态边界与微粒守恒计算',
    relatedKnowledgeIds: ['gas-molar-volume', 'avogadro-constant', 'sulfur'],
    sceneType: 'na-stp-state',
    maxTime: 9,
    stages: [
      { label: '1. 标况设定', time: 0, hint: '锁定 0℃, 101 kPa 标准状况条件' },
      { label: '2. 状态对照', time: 3, hint: '对比 CO₂(气) 与 H₂O(液)、SO₃(固) 的聚集状态' },
      { label: '3. 分子数判定', time: 6, hint: '22.4 L 标况非气体远大于 1 mol 分子，不可套用 22.4 L/mol' },
    ],
  },
]
