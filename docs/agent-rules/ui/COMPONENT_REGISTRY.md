# COMPONENT_REGISTRY — 公共组件速查索引

> 新增或修改动画场景前必须查阅，严禁重复手写已有器材、设备、图表或 UI 组件。
> 所有组件须从对应目录的 barrel 入口导入（`@/components/Chemistry`、`@/components/Chemistry3D`、`@/components/Chart`、`@/components/Layout`、`@/components/UI`）。
> 最后更新：2026-11-18

---

## 1. Chemistry — 矢量、粒子与通用工具（`@/components/Chemistry`）

| 组件 | 用途 | 必需 props | 最小调用 |
|------|------|-----------|---------|
| `VectorArrow` | 矢量箭头（视觉标注/几何图形/等长示意） | `originDesign`, `vector`, `type`, `sceneScale` | `<VectorArrow originDesign={pos} vector={v} type="reactionRate" sceneScale={ss} />` |
| `ChemistryVectorArrow` | 化学矢量箭头（物理坐标起点，自动转设计坐标，禁用 `pixelLength`） | `origin`, `vector`, `type`, `sceneScale` | `<ChemistryVectorArrow origin={{ x: 0, y: 0 }} vector={v} type="rateForward" sceneScale={ss} />` |
| `OxidationBridgeArrow` | 氧化还原双线桥/单线桥箭头（化合价升降与电子转移） | `startPos`, `endPos`, `label` | `<OxidationBridgeArrow startPos={[100, 80]} endPos={[200, 80]} label="失 2e⁻" />` |
| `ParticleEmitter` | 粒子发射源（仅适用发生源/喷射场景） | 见源码 interface | — |
| `ParticleTrajectory` | 粒子轨迹渲染 | 见源码 interface | — |
| `BubbleEmitter` | 气体逸出气泡动态特效 | 见源码 interface | — |
| `IonMigration` | 溶液中阴阳离子定向迁移特效 | 见源码 interface | — |
| `DragHandle` | SVG 拖拽手柄 | 见源码 interface | — |
| `QuantityBars` | 量分配柱状对比条 | 见源码 interface | — |

---

## 2. Chemistry — 高中实验器材（`@/components/Chemistry`）

> 多数反应/连接类器材配套提供了锚点计算函数 `get*Ports(...)`（导出自 `@/components/Chemistry`，实现位于 `apparatusPorts.ts`），用于精确定位胶塞、液面与玻璃导管接口。

### 2.1 基础容器与计量滴定

| 组件 | 用途 | 常用定位 props |
|------|------|----------------|
| `BeakerApparatus` | 烧杯（配套 `getBeakerPorts`） | `x, y, width?, height?, fillLevel?, fillColor?` |
| `ErlenmeyerFlaskApparatus` | 锥形瓶（配套 `getErlenmeyerFlaskPorts`） | `x, y, ...` |
| `VolumetricFlaskApparatus` | 容量瓶（定容刻度线，配套 `getVolumetricFlaskPorts`） | `x, y, ...` |
| `TestTubeApparatus` | 试管（倾斜时自动保持水平液面，配套 `getTestTubePorts`） | `x, y, ...` |
| `TestTubeRackApparatus` | 单/双孔木质试管架（防圆底试管悬空） | `x, y, slots?` |
| `GasJarApparatus` | 集气瓶（配套 `getGasJarPorts`） | `x, y, ...` |
| `BuretteApparatus` | 酸式/碱式滴定管（配套 `getBurettePorts`） | `x, y, ...` |
| `DropperApparatus` | 胶头滴管 | `x, y, ...` |
| `GasBuretteApparatus` | 量气管与水准瓶（水准面对齐校验，配套 `getGasBurettePorts`） | `x, y, gasVolume?` |
| `PhMeterApparatus` | 数字化 pH 计探头与示数 | `x, y, ...` |
| `ThermometerApparatus` | 温度计 | `x, y, ...` |
| `BalanceApparatus` | 托盘/电子天平 | `x, y, ...` |
| `FlowMeterApparatus` | 气体流量计 | `x, y, ...` |

### 2.2 气体发生、加热、支撑与连接

| 组件 | 用途 | 配套 Ports |
|------|------|-----------|
| `SolidHeatingGeneratorApparatus` | 固-固加热制气装置 | `getSolidHeatingGeneratorPorts` |
| `LiquidHeatingGeneratorApparatus` | 固/液-液加热制气装置 | `getLiquidHeatingGeneratorPorts` |
| `NoHeatGeneratorApparatus` | 固-液不加热制气装置 | `getNoHeatGeneratorPorts` |
| `KippApparatus` | 启普发生器（三球联通、随开随用） | `getKippApparatusPorts` |
| `AlcoholLampApparatus` | 酒精灯（外焰顶在 `y - 0.13*h - 6`） | `getAlcoholLampPorts` |
| `WaterBathApparatus` | 水浴/油浴加热锅 | — |
| `IronSupportApparatus` | 铁架台与铁夹（支持 `clampSide='left' \| 'right'`） | `getIronSupportPorts` |
| `TripodMeshApparatus` | 三脚架与陶土网 | — |
| `ClayTriangleApparatus` | 泥三角 | — |
| `CrucibleApparatus` | 瓷坩埚与坩埚钳（高温灼烧） | `getCruciblePorts` |
| `EvaporatingDishApparatus` | 蒸发皿 | `getEvaporatingDishPorts` |
| `GlassTubingConnectionApparatus` | 双壁透明玻璃导管（直管/L型/Z型） | `getGlassTubingPorts` |

### 2.3 分离提纯、尾气吸收与收集

| 组件 | 用途 | 配套 Ports |
|------|------|-----------|
| `SeparatoryFunnelApparatus` | 分液漏斗（支持 `tipSide='right' \| 'left'`） | `getSeparatoryFunnelPorts` |
| `FilterFunnelApparatus` | 标准 60° 圆锥过滤漏斗（含“一贴二低”滤纸与 45° 斜切尖嘴） | `getFilterFunnelPorts` |
| `LongNeckFunnelApparatus` | 一体化长颈漏斗（液差法/液封） | `getLongNeckFunnelPorts` |
| `ConstantPressureFunnelApparatus` | 一体化恒压滴液漏斗（单颈插单孔塞） | `getConstantPressureFunnelPorts` |
| `SeparatoryFunnelSetup` | 萃取分液全套装配体（铁架台+漏斗+双烧杯） | — |
| `DistillationFlaskApparatus` | 具支蒸馏烧瓶 | `getDistillationFlaskPorts` |
| `CondenserApparatus` | 直形冷凝管（倾斜时文字自动水平可读） | `getCondenserPorts` |
| `RefluxCondenserApparatus` | 球形回流冷凝管 | `getRefluxCondenserPorts` |
| `AdapterApparatus` | 牛角管 / 接液管 | — |
| `BuchnerFunnelApparatus` | 布氏漏斗与抽滤装置 | — |
| `DryingTubeApparatus` | U形干燥管 / 球形干燥管 | `getDryingTubePorts` |
| `GasWashingBottleApparatus` | 洗气瓶（长进短出气流净化） | `getGasWashingBottlePorts` |
| `SafetyBottleApparatus` | 安全瓶（防倒吸缓冲） | `getSafetyBottlePorts` |
| `AntiSiphonFunnelApparatus` | 防倒吸倒置漏斗（NH₃/HCl 吸收） | `getAntiSiphonFunnelPorts` |
| `WaterDisplacementCollectionApparatus` | 排水集气装置（敞口倒扣瓶 + “上气下水”双相置换液面） | `getWaterDisplacementPorts` |
| `ThreeNeckFlaskApparatus` | 三颈烧瓶（有机合成压轴三口容器） | `getThreeNeckFlaskPorts` |
| `RoundBottomFlaskApparatus` | 普通圆底烧瓶（单颈无支管） | `getRoundBottomFlaskPorts` |
| `HardGlassTubeApparatus` | 硬质玻璃管（瓷舟+固体+双塞导气管） | `getHardGlassTubePorts` |
| `SyringeApparatus` | 实验室注射器（水平/竖直、定量推拉） | `getSyringePorts` |
| `GraduatedCylinderApparatus` | 量筒（平/俯/仰视读数视角虚线） | `getGraduatedCylinderPorts` |
| `StopcockClampApparatus` | 止水夹 / 弹簧夹 / 玻璃旋塞 | `getStopcockClampPorts` |
| `CombustionSpoonApparatus` | 燃烧匙（配合敞口集气瓶燃烧实验） | `getCombustionSpoonPorts` |
| `GlassRodApparatus` | 独立玻璃棒（引流 / 搅拌） | — |
| `AsbestosMeshApparatus` | 独立陶土网 / 石棉网（均匀受热） | `getAsbestosMeshPorts` |
| `ReagentBottleApparatus` | 试剂瓶（广口 / 细口 / 棕色避光滴瓶） | `getReagentBottlePorts` |

### 2.4 电化学公共部件

| 组件 | 用途 |
|------|------|
| `ElectrochemCellApparatus` | 电解槽 / 原电池单槽容器 |
| `SaltBridgeApparatus` | U 形盐桥 |
| `IonMembraneApparatus` | 阳离子/阴离子交换膜 |
| `ElectrodePlateApparatus` | 电极板（含 `ElectrodeMaterial` 类型） |
| `DcPowerSupplyApparatus` | 直流电源 |
| `ExternalLoadApparatus` | 外部负载（灯泡/电流表等） |
| `ElectronFlowPath` | 导线电子流向动态路径 |
| `ElectrodeReactionBadge` | 电极半反应标注徽章 |

### 2.5 L2 全站通用装配与路由原语（`@/components/Chemistry`）

| 导出 | 用途 |
|---|---|
| `createOrthogonalTubingPath` | 正交微圆角（90° `radius=5`）双壁玻璃导管统一路径生成器 |
| `getTubingMidpoint` / `createRubberHoseSegment` / `validatePortCompatibility` | 导管中点定位（挂载止水夹）、乳胶软管微弧段与端口方向校验 |
| `solveAlcoholLampPlacement` | 按受热底面与桌面 `baseY` 自动计算酒精灯 `lampY` 与木垫块高度（外焰误差 `<= 2px`） |
| `solveIronStandForVessel` | 根据器皿外壁 X 与 `clampSide` 反解铁架台立柱坐标，杜绝夹反或插穿管内 |
| `solveBeakerForFunnelTip` | 根据漏斗 45° 尖嘴触点反解烧杯坐标，保证紧贴内壁零穿壁 |
| `collectApparatusInvariantIssues` | 实验装置 5 项几何不变量 + 5 项化学专项不变量校验函数（温度计/液封/长进短出/防倒吸/冷凝水下进上出），供核心实验套组单测调用 |

### 2.6 L3 高频高考标准实验套组（`@/components/Chemistry`）

> **强制查库顺序**：新建实验页面时，① 先查本节标准套组 → ② 再用 L1 原子器材 + L2 装配原语组合 → ③ 真缺器材才按 `new-chem-component` 补公共库，严禁在 `src/features/` 就地手画。

| 套组 | 适用高频实验场景 | 核心组成 |
|---|---|---|
| `SeparatoryFunnelSetup` | 萃取分液全流程 | 铁架台+铁圈+分液漏斗+双烧杯 |
| `FiltrationSetup` | 过滤、沉淀洗涤、趁热过滤 | 铁架台+铁圈+`FilterFunnelApparatus`+玻璃棒+靠壁烧杯 |
| `TitrationSetup` | 酸碱/氧化还原滴定 | 铁架台外壁夹持+`BuretteApparatus`+锥形瓶 |
| `EvaporationRoastSetup` | 蒸发结晶（`evaporate`）/ 坩埚灼烧（`roast`） | 三脚架+蒸发皿或泥三角+瓷坩埚+自动垫块酒精灯 |
| `GalvanicCellSetup` | 双液盐桥原电池 | 双烧杯+`SaltBridgeApparatus`+双电极+电流表+分段电子流 |
| `AirtightCheckSetup` | 微热法 / 液差法气密性检验 | 锥形瓶+漏斗+三层遮挡橡皮塞+正交导气管 |
| `DistillationSetup` | 液体蒸馏与分馏 | 固液加热发生器+温度计+双铁架台+倾斜冷凝管+牛角管+锥形瓶 |
| `ThreeNeckRefluxSetup` | 三颈烧瓶有机合成回流滴加 | 三脚架+陶土网+自动定位酒精灯+三颈烧瓶+恒压漏斗+球形冷凝管+温度计 |
| `HardGlassTubeReactionSetup` | 硬质玻璃管通气加热反应 | 双铁架台外壁夹持+硬质玻璃管+自动垫块酒精灯 |
| `WaterBathHeatingSetup` | 透明烧杯水浴控温加热 | 铁架台+三脚架+陶土网+透明烧杯水浴+试管+温度计 |

### 2.7 高危默认参数与装配避坑速查

- **`GasJarApparatus`**：显式传入 `mode="open"` / `"covered"` / `"double-tube"`（历史默认 `hasTubes=true`，敞口燃烧实验忘传会多出双孔塞与导管）。
- **`IronSupportApparatus`**：立柱在器皿右侧时必须传 `clampSide="left"`；`targetClampPoint` 必须传器皿**外壁**（如 `burettePorts.clampLeftWall.x - 4`），不可传管中心。
- **`clipPath` 唯一性**：所有 SVG 容器组件必须用 React `useId()` 生成 `clipPath` ID，禁止坐标拼接。

---

## 3. Chemistry — 高考化工流程设备与母题画布（`@/components/Chemistry`）

| 组件 | 用途 |
|------|------|
| `CrusherEquipment` | 破碎/粉碎机 |
| `RoastingFurnaceEquipment` | 焙烧炉 / 沸腾炉 |
| `RotaryKilnEquipment` | 回转窑 |
| `LeachingReactorEquipment` | 浸出槽 / 反应釜 |
| `FlameTestApparatus` | 焰色试验标准装置（本生灯 + 光洁铂丝 + 可选蓝色钴玻璃滤光片） |
| `AbsorptionTowerEquipment` | 吸收塔 / 洗涤塔 |
| `IndustrialElectrolyzerEquipment` | 工业电解槽 / 离子膜电解槽 |
| `CrystallizerEquipment` | 蒸发结晶器 |
| `IonExchangeColumnEquipment` | 离子交换柱 |
| `GaokaoDiagram` | 高考题图矢量库（滴定曲线/分布分数/沉淀折线/实验原图等） |
| `ValenceMatrixCanvas` | 无机元素价类二维图画布 |
| `CarbonChain2D` | 2D 碳骨架与等效氢/同分异构体展示 |
| `ContrastCanvas` / `ReagentStepCanvas` / `GaokaoToolPlaceholderCanvas` | 母题通用画布 |

---

## 4. Chemistry3D — 3D 渲染组件与工具（`@/components/Chemistry3D`）

| 导出 | 用途 | 必需 props / 签名 |
|------|------|-------------------|
| `UnitCellMesh` | 晶胞外框、棱边与体心/面心网格 | 见 `UnitCellMeshProps` |
| `AtomMesh` | 原子球体 Mesh | 见 `AtomMeshProps` |
| `BondMesh` | 共价键/配位键圆柱 Mesh | 见 `BondMeshProps` |
| `WebGLFallback` | 全库统一 WebGL 不可用降级提示 | `framed?: boolean` |
| `isWebGLAvailable` / `resetWebGLCache` | 惰性缓存 WebGL 上下文检测 | `() => boolean` |
| `fracToCartesian` / `cartesianToWorld` / `fracToWorld` / `batchFracToWorld` | 晶胞分数坐标转换工具 | `(frac, cell) => [number, number, number]` |

---

## 5. Layout（`@/components/Layout`）

| 组件 | 用途 | 必需 props | 最小调用 |
|------|------|-----------|---------|
| `AnimationSvgCanvas` | SVG 画布容器 | `containerRef`, `transform` | `<AnimationSvgCanvas containerRef={ref} transform={vp.transform}><Scene /></AnimationSvgCanvas>` |
| `ThreePanel` | 三栏布局 | `left`, `center`, `right` | `<ThreePanel left={<LeftPanel />} center={<Canvas />} right={<Panel />} />` |
| `PageLayout` | 通用页面布局壳 | `children` | `<PageLayout>...</PageLayout>` |

---

## 6. UI（`@/components/UI`）

| 组件 | 用途 | 必需 props | 最小调用 |
|------|------|-----------|---------|
| `LeftPanel` / `LeftPanelSection` | 左屏控制台与卡片分区 | — | `<LeftPanel><LeftPanelSection title="参数">...</LeftPanelSection></LeftPanel>` |
| `ParamControl` | 数值参数滑块组 | `params`, `onParamChange` | `<ParamControl params={[...]} onParamChange={updateParam} />` |
| `ControlPanel` | 声明式非数值控件组 | `controls`, `params`, `updateParam`, `setParams`, `resetAnimation`, `restartAnimation` | 详见 `AnimationPage.tsx` |
| `ChemistryPanel` | 右侧屏知识看板总容器 | `quantities` | `<ChemistryPanel quantities={q} formulas={f} gaokaoPoints={p} />` |
| `FormulaSection` / `GaokaoSection` / `WarningSection` | 右屏公式、高考要点、警示子区块 | `formulas` / `points` / `warnings` | 一般由 `ChemistryPanel` 内部调度 |
| `AnimationControls` | 播放/暂停/重置控制条 | `isPlaying`, `speed`, `time`, `maxTime`, `onPlayPause`, `onReset`, `onSpeedChange`, `onTimeChange` | 见 `AnimationPage.tsx` |
| `GaokaoToolHeader` | 高考母题统一顶栏 + 三视角切换 | `modelId` 或 `model` | `<GaokaoToolHeader modelId={id} viewMode={v} onViewModeChange={setV} />` |
| `ScoringCardSection` | 视角 1：分步规范踩分卡 | `steps?`, `modelTitle?` | `<ScoringCardSection steps={quizData.scoringSteps} />` |
| `GaokaoVariantQuiz` | 视角 2：情境变式演练题 | `quizzes?` | `<GaokaoVariantQuiz quizzes={quizData.variantQuizzes} />` |
| `Button` / `OptionButton` / `SegmentedControl` / `ToggleSwitch` / `Card` / `Badge` / `TipCard` | 基础 UI 控件 | — | 详见源码 interface |
| `Slider` | 带刻度避让与数值框滑块 | `value`, `min`, `max`, `onChange` | `<Slider value={v} min={0} max={10} step={0.1} onChange={setV} />` |
| `KatexFormula` | KaTeX 单条公式渲染 | `formula` | `<KatexFormula formula="K_a" />` |
| `KatexText` | 混合文本与 `$...$` 行内公式解析 | `text` | `<KatexText text="滴定至 $\text{pH} = 7$ 时" />` |
| `ChemicalFormula` | 化学式自动上下标排版 | 见源码 interface | — |
| `MiniChart` | 轻量内嵌实时时序图 | `points`, `lines`, ... | 见 `refactor-animation-page/SKILL.md` |
| `ScrollDataTable` / `TitrationControls` / `ErrorBoundary` / `PageTransition` | 数据滚动表、滴定辅助控制、错误边界与转场 | 见源码 interface | — |

---

## 7. Chart（`@/components/Chart`）

| 组件 | 用途 | 必需 props | 最小调用 |
|------|------|-----------|---------|
| `BaseChart` | 图表原子容器 | `xDomain`, `yDomain`, `xLabel`, `yLabel` | `<BaseChart xDomain={[0, tMax]} yDomain={[yMin, yMax]} xLabel="t/s" yLabel="c/(mol/L)"><ChartLine ... /></BaseChart>` |
| `ChartLine` | 折线图曲线插件 | `points`, `series` | `<ChartLine points={pts} series="primary" />` |
| `ChartArea` | 曲线下方面积填充 | `points`, `series` | `<ChartArea points={pts} />` |
| `ChartCursor` | 游标十字线与读数点 | `x`, `dataPoints` | `<ChartCursor x={time} dataPoints={[{ y: c, label: 'c', series: 'primary' }]} />` |
| `ChartTangent` / `ChartSecant` | 切线 / 割线插件 | 见源码 interface | — |
| `RelationChart` | 通用多系列关系对比图 | `series`, `xLabel`, `yLabel` | 见源码 interface |
| `SvgDataTable` | SVG 内嵌数据记录表 | `x`, `y`, `width`, `data`, `columns` | 见源码 docstring |
| `TitrationCurveChart` / `EnergyProfileChart` / `EquilibriumChart` / `PrecipitationEquilibriumChart` | 高考专项高阶化学图表 | 见各自 Props 类型 | — |
