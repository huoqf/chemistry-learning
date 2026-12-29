# 08_THREE_PANEL_RULES — 三屏职责与侧屏组件规范

> 优先级：低于 02_UI_RULES.md
> AI任务入口：实现或修改左侧屏、右侧屏时必须读本文件
> 最后更新：2026-11-27

---

## 1. 三屏职责边界（不可违反）

三屏职责边界表、职责分离铁律统一定义于 `02_UI_RULES.md 5.1`，本文件不再重复。

### 1.1 系统两类页面体系架构边界

项目整体分为两类页面体系，均使用 `ThreePanel` 作为核心三栏响应式基座：
- **体系 A：按教材章节树页面 (`/animation/:id`)**：
  挂载 `AnimationPage.tsx`，顶栏使用系统通用导航/面包屑，由 `data/registries/*.ts` 声明式数据驱动。
- **体系 B：高考高频解题母题与记忆强化矩阵页面 (`/gaokao-tool/:id`)**：
  挂载 `GaokaoToolPage.tsx`，新页面与重构页面统一使用 `GaokaoModelShell`（内置 `GaokaoToolHeader` 顶栏、三视角切换、`ThreePanel` 及底部 `AnimationControls` 插槽）与 `useGaokaoTimeline`（封装 `t = 0` 起播、切模型归零重播与 `isWorking` 首帧防闪烁），并由 `scripts/check-gaokao-controls.mjs` 机器强制检查过程动画播控完整性与左屏无冗余序号，具体调度见专属 Skill `new-gaokao-model`。
- **体系 C：高考真题精析与苏格拉底教练页面 (`/gaokao-finale`)**：
  挂载 `GaokaoFinalePage.tsx`，采用「左侧三维度题库索引（按省份 / 按年份 / 按知识点，湖北最高优先级置顶）+ 右侧单一垂直滚动工作区（模式 A：双向深度拆解 / 模式 B：苏格拉底教练）」的阅读与对话布局。该体系为长文结构化教学页面，**豁免 `AnimationSvgCanvas` 与 `GaokaoModelShell` 约束**；正文统一接入 `FINALE_FONT_SCALE_OPTIONS` 三档字号缩放变量（`.finale-reading-scope`，默认 ≥15–16px，禁用 `text-xs`），并可一键双向直达体系 A（`/animation/:id`）与体系 B（`/gaokao-tool/:id`）。学生端工作区与侧栏须保持界面纯净，严禁展示内部校对/锚定说明（`answerAnchorNote`、`sourceDoc`、原卷档案目录等）；真题配图遵循 `GAOKAO_CHEMISTRY_RULES.md` §七.6（公式用 KaTeX、配图优先原生 `.svg` 矢量图，严禁直接贴带水印或低质量原卷截图）。

---

## 2. 左侧屏组件规范

### 2.1 左侧屏标准结构

```text
LeftPanel                         <- 左屏唯一顶层容器
  +- ParamControl                 <- 由 animationRegistry.paramMeta 生成（AnimationPage 优先渲染）
  +- ControlPanel                 <- 由 animationRegistry.controlMeta 生成
  +- LeftPanelSection             <- 同考点模型切换 / 分组卡片 / 高考母题专属左屏 (XxxLeftPanel)
```

**`AnimationPage` 实际渲染顺序**：`paramMeta`（`ParamControl`）-> `controlMeta`（`ControlPanel`）。高考母题页面（`/gaokao-tool/:id`）可在 `XxxLeftPanel` 中按“模型切换 -> 参数滑块 -> 底部教学提示”组织 `LeftPanelSection`。

### 2.2 声明式优先级（执行规范权威来源）

| 优先级 | 机制 | 适用内容 |
|---:|------|----------|
| 1 | paramMeta -> ParamControl | 连续数值型化学参数 |
| 2 | controlMeta -> ControlPanel | 模式、开关、预设、提示 |
| 3 | 高考母题专属左屏（`XxxLeftPanel`） | 仅 `/gaokao-tool/:id` 等复杂母题页面的定制左屏控制 |

### 2.3 组件使用边界

| 组件 / 协议 | 语义 | 使用场景 |
|------|------|----------|
| LeftPanel | 左屏顶层控制台容器 | AnimationPage / GaokaoToolPage 左侧屏 |
| LeftPanelSection | 左屏分区卡片 | 模型选择、显示辅助、预设、提示 |
| ParamControl | 标准数值参数组 | registry paramMeta |
| ControlPanel | 标准非数值控制组 | registry controlMeta |
| Slider | 连续参数调节 | 仅在高考母题 `XxxLeftPanel` 中按需使用 |
| SegmentedControl | 互斥视图切换 | 高考母题 `XxxLeftPanel` 中按需使用 |

**禁止**：在 `/animation/:id` 绕过 `paramMeta`/`controlMeta` 手写按钮组、自定义 toggle 或原生 `input[type="range"]`。

### 2.4 条件显示与公式渲染

#### 条件显示

`paramMeta` 与 `controlMeta` 均支持条件字段，**必须在需要时主动使用**，避免所有参数在所有模式下常驻：

| 字段 | 类型 | 语义 |
|------|------|------|
| `showIf` | `string` | 依赖参数 key，当该参数 truthy 或等于 `showIfValue` 时显示 |
| `showIfValue` | `number` | 与 `showIf` 配合的精确匹配值 |
| `hideIf` | `string` | 依赖参数 key，当该参数等于 `hideIfValue` 时隐藏 |
| `hideIfValue` | `number` | 与 `hideIf` 配合的精确匹配值 |

**示例**：仅在 "进阶模式"（`mode === 1`）下显示活化能参数：

```ts
paramMeta: [
  { key: 'temp', label: '温度', min: 273, max: 398, step: 5, unit: 'K' },
  { key: 'Ea', label: '活化能', min: 10, max: 200, step: 5, unit: 'kJ/mol', showIf: 'mode', showIfValue: 1 },
]
```

#### 公式渲染

左屏控件 `label` 类型支持 `string | React.ReactNode`。若需在 `label` 中直接写入 `<KatexFormula />` JSX，对应注册表或面板组件文件必须使用 `.tsx` 扩展名；在纯 `.ts` 注册表中应使用纯字符串或 Unicode 下标（如 `c₀`、`NO₂`）：

```tsx
// 仅在 .tsx 文件（如自定义 LeftPanel 组件或 .tsx 注册表）中直接传入 JSX：
import { KatexFormula } from '@/components/UI'

paramMeta: [
  { key: 'c0', label: <KatexFormula formula="c_0" />, min: 0.1, max: 5, step: 0.1, unit: 'mol/L' },
]
```

### 2.5 左侧屏文案排版纯粹性与教学提示规范（避免教条）

#### 1. 标题与按钮文案保持纯粹干净（严禁在标题上乱搞）
- **职责聚焦**：选项卡片、模式切换按钮、分段控件仅承担**核心标识与动作选择**职能，标题文字必须干脆有力；
- **禁止副标题塞入生涩说明**：严禁在卡片大标题下方硬塞晦涩次级小字（如冷门化学名、长串分子式等无感说明）；
- **禁止滥用装饰图标/emoji**：严禁在标题或按钮前随意堆砌 emoji 或杂乱小图标（如 📚 🧩 📊 📑 🔍 等），确保学术界面的沉稳与专业。

#### 2. 教学提示说明的正确位置与结构（有必要时在下方结构化呈现）
- **使用场景（因地制宜，避免教条）**：仅在当前实验/母题体系存在特定反应前提（如强酸/加热）、或需要启发学生观察思考时使用；普通纯数值调节页面无需强行添加；
- **位置**：置于左屏底部，作为独立的 `LeftPanelSection title="教学思考与探究提示"`；
- **结构化三要素**：
  1. **实验与反应条件**：说明强酸/强碱、加热、常温中和、催化剂等关键物理化学前提；
  2. **核心设问与思考**：提出导向性问题（如断键位置、定量消耗为何不对称等）；
  3. **观察指引**：明确指引学生观察中屏微观/定量拆解，并在右屏核对标准高考方程式与避坑踩分点。

> 简单下标（如 `NO₂`）可直接用 Unicode 字符；复杂公式（分式、离子、上标下标混排）必须用 `KatexFormula`。

### 2.6 进阶模式统一规范

| 情况 | 推荐组件 |
|------|----------|
| 基础/进阶是两个完整视图 | SegmentedControl |
| 进阶只是叠加显示额外控件 | ToggleSwitch |
| 进阶模式会触发中心区域布局变化 | SegmentedControl + resetAnimation() |

### 2.7 样式 token 规则

#### 控件状态色（必须走 UI token）

| 状态 | 样式 |
|------|------|
| 选中态 | bg-primary-50 text-primary-700 border-primary-600 |
| 未选中态 | bg-white text-neutral-600 border-neutral-200 |
| 禁用态 | opacity-40 cursor-not-allowed |

#### 化学量颜色（必须走 chemistry token）

化学量颜色只用于图表曲线、矢量箭头、标签点，**不得**用于控件状态色。

---

## 3. 右侧屏内容规范

### 3.1 三段式结构（不可变骨架）

```text
右侧面板（ChemistryPanel）
  +- 化学量区（quantities） <- 名称 + 符号 + 当前值 + 单位
  +- FormulaSection         <- 公式（KaTeX + 适用条件 + 易错提醒）
  +- GaokaoSection          <- 高考要点（5级重要性标签）
  +- WarningSection         <- 易错警示（可选）
```

### 3.2 Formula 数据结构

```text
Formula
  +- name: string          公式名称
  +- latex: string         KaTeX 表达式
  +- condition?: string    适用条件
  +- variables?: object    变量解释
  +- note?: string         易错提醒
  +- level?: string        重要性
```

### 3.3 化学量区规范

- 每个化学量包含：名称、符号、当前值、单位
- 当前值实时联动动画状态

### 3.4 右屏内容与左屏选项强绑定铁律（严禁跨模式静态残留）

右屏的四大功能板块（化学量 `quantities`、核心公式 `formulas`、高考要点 `gaokaoPoints`、易错警示 `warnings`）必须与左屏的当前选项（`mode`、`reactionType`、`system`、`tab` 等）保持 **100% 动态纯函数同步**。

#### 1. 严禁无模式条件的单一大数组
- ❌ **禁止行为**：在右屏将所有题型或所有模式下的化学量、方程式和要点简单拼装成一个全局静态数组，导致切换到其他模式时无关内容持续显示。
- ✅ **正确做法**：采用 **模式字典映射模式 (Mode Dictionary Pattern)** 或 `useMemo` 分支过滤，根据左屏当前状态精准提供对应的知识元数据。

#### 2. 无效化学量物理条件守卫
- ❌ **禁止行为**：在无产气反应下渲染 `气体体积 V: 0 L`，在全液相或溶解反应下渲染 `电极增重: 0 g` 等无化学意义的无效占位。
- ✅ **正确做法**：仅在当前物理过程确实产生该变量时才将该条目推入 `quantities`，否则彻底从列表中剔除。

#### 3. 考点与警示专属化
- ❌ **禁止行为**：把其他题型的常考陷阱（如二次电池充电接线、络合反应）跨题型显示在无关模式中。
- ✅ **正确做法**：高考要点与易错警示必须 100% 针对当前左屏选中的具体实验情境。

#### 4. 近似/示意数据显式标注 (`isIndicative`)
- 涉及教学近似估算或经验示意区间（如定性倍率、示意平衡估算、经验误差幅度等非精确实验实测值）时，必须在数据结构中显式标记 `isIndicative: true`，并在右侧屏或界面标签注明“示意量级”，避免学生误认为精确常数。

---

## 4. 自定义左屏注入规范（原 SidebarExtra 说明）

> 注：`SidebarExtra` / `SidebarExtraProps` 为历史设计概念，`AnimationConfig`（`src/data/types.ts`）未声明该字段，`AnimationPage.tsx` 亦不消费它。教材章节动画（`/animation/:id`）左屏一律由 `paramMeta` + `controlMeta` 驱动；需要高度定制左屏的母题专题（`/gaokao-tool/:id`）通过 `XxxLeftPanel` 组件实现，并遵守下述 props 注入约定。

### 4.1 推荐接口约定（`XxxLeftPanelProps`）

```text
XxxLeftPanelProps
  +- params / 当前模式状态
  +- onParamChange / onModeChange / updateParam 回调
  +- disabled?: boolean
  +- animationActions（按需传入 reset / pause / restart）
```

### 4.2 禁止事项

- 纯展示/子控制面板组件（如 `XxxLeftPanel`）**不得**直接耦合全局 `useAnimationStore`
- 所需状态与回调应由页面入口（如 `XxxCanvas`）通过 props 显式注入

---

## 5. 中屏图表扩展规范（原 CenterExtra 说明）

> 注：`AnimationConfig.CenterExtra` 为历史预留字段，`AnimationPage.tsx` 当前不挂载该字段。中屏需要展示附加图表或数据表时，直接在 `<Topic>Animation.tsx` 中用 HTML DOM `flex` 分区与 `AnimationSvgCanvas` 平级组合。

### 5.1 允许内容

- 动画组件、图表、数据表、实时反馈、短公式标注

### 5.2 禁止内容

- 完整公式体系和推导过程 -> 移到右侧屏 `FormulaSection`
- 知识讲解文本 -> 移到右侧屏
- 高考考点总结 -> 移到右侧屏 `GaokaoSection`

---

## 6. 新章节验收检查清单

| 检查项 | 标准 |
|--------|------|
| 左侧屏是否只包含控制类内容 | 是 |
| `/animation/:id` 参数与开关是否通过 paramMeta / controlMeta 生成 | 是 |
| 高考母题专属左屏（`XxxLeftPanel`）是否仅保留必要定制控制 | 是 |
| 是否存在硬编码控件状态色 | 否 |
| 自定义左屏子组件是否直接访问全局 animation store | 否 |
| 右侧屏是否包含化学量、公式、高考要点三段 | 是 |
| 公式是否包含适用条件 | 是（如适用） |
| 近似/经验估算数值是否显式标记 `isIndicative` 与“示意量级” | 是 |
| 切离探究视图 (`viewMode !== 0`) 时过程动画 rAF 是否已暂停 | 是 |

---

## 7. 底部播放控制器规范

controlsMode 的完整定义见 ARCHITECTURE_RULES.md 8.1.4。

- 三种模式底部控制区的**高度应保持一致**
- 控制区只能出现在中屏容器（`AnimationPage` center 槽位）内部

---

## 8. 扩展预留

| 扩展组件 | 适用场景 | 预计章节 |
|----------|----------|----------|
| StructureSelector | 分子结构选择 | 有机化学 |
| ConcentrationSlider | 浓度精确调节 | 溶液 |
| ReactionPreset | 反应预设（标题+描述+参数预览） | 化学平衡 |
