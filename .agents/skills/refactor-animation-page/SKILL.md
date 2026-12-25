---
name: refactor-animation-page
description: 重构动画页面 / 重构已有组件 / 迁移旧动画 / 修复动画规范违规 / 优化现有动画页面 / 迁移 wide/tall preset
---

# 重构动画页面 Skill

> 核心原则：**只改违规处，不重写正确处。** 本 Skill 触发于重构/迁移/修复/优化已有动画页面。
> 路由分流：重构高考母题（`/gaokao-tool/:id`）时，**必须同时遵循 `new-gaokao-model` Skill**（接入 `GaokaoModelShell`、`buildGaokaoPlayback`、`assertGaokaoModelContract` 与三视角联动）。
> 测试底线：**禁止对已有测试文件整文件覆写**，必须增量修改并保证用例数不缩水（由 `check-diff-hygiene.mjs` 强制）；重构完成后须同步从 `check-font-size.mjs`、`check-gaokao-controls.mjs`、`e2e/pages.spec.ts` 白名单中销账。

---

## Step 0：重构前审计（先识别，后动手）

### 违规优先级排序（按此顺序修复）

> 修复顺序：先修运行时异常（P0），再修架构违规（P1），最后修风格问题（P2）。

| 优先级 | 违规类型 | 典型表现 | 修复紧迫度 |
|--------|---------|---------|-----------|
| **P0** | 双重缩放 / viewBox + vp.transform 共存 | 渲染异常、坐标错乱 | 立即修复 |
| **P0** | foreignObject 内嵌 React 图表 | 坐标系混乱、ResizeObserver 失效 | 立即修复 |
| **P0** | 裸 requestAnimationFrame | 播放状态不同步、内存泄漏 | 立即修复 |
| **P1** | 废弃 preset（wide/tall） | 布局尺寸不匹配 | 尽快修复 |
| **P1** | 手写坐标计算（x * scale + offset） | 缩放比例失调 | 尽快修复 |
| **P1** | 手写矢量箭头（line + marker） | 与系统箭头样式不一致 | 尽快修复 |
| **P1** | 画布/图表区 div 自写背景色 | 与 Light Theme 不一致 | 尽快修复 |
| **P2** | 硬编码颜色（hex / rgba） | 视觉不一致但功能正常 | 计划修复 |
| **P2** | 字号未 font() 包裹 | 高 DPR 下字号偏小 | 计划修复 |
| **P2** | 子路径导入（@/theme/chemistry） | 路径脆弱但功能正常 | 计划修复 |

### 0A：三屏内容违规识别

| 位置 | 违规内容 | 正确位置 |
|------|-----------|-----------|
| 主屏 SVG | 大段教学文字（超过一句话的解释性 text） | 右屏 ChemistryPanel / 左屏 controlMeta tip |
| 主屏 SVG | 完整公式推导（多行 KaTeX 块） | 右屏 ChemistryPanel (`formulas`) |
| 主屏 SVG | 高考考点总结列表 | 右屏 ChemistryPanel (`gaokaoPoints` / `GaokaoSection`) |
| 左屏 | 手写 input type="range" | 迁移到 paramMeta |
| 左屏 | 手写 button 模式切换 / toggle 开关 | 迁移到 controlMeta.segmented / .toggle |
| 左屏 | 手写预设按钮 | 迁移到 controlMeta.preset |
| 左屏 | 手写 border-t/rounded-xl/p-4 容器 | 改用 LeftPanelSection |
| 左屏 | 左屏自定义子组件直接访问 useAnimationStore | 改为 props 注入 |
| 右屏 | 参数调节控件 | 移至左屏 |

### 0B：布局与 Viewport 违规识别

| 违规 | 修复 |
|-------|--------|
| viewBox={...} + vp.transform 同时使用（双重缩放反模式） | 移除 viewBox，改用 AnimationSvgCanvas |
| createSceneScaleFromViewport({ mode: 'visibleArea' }) 或 'centerScale' | 替换为 useSceneScale / createSceneScaleFromDesignCenter |
| CANVAS_PRESETS.wide / CANVAS_PRESETS.tall | 迁移至 full/splitV/splitH/splitHw/square（见 Step 1） |
| requestAnimationFrame(...) 裸调用 | 改用 useAnimationLifecycle / useAnimationFrame |
| originPixel prop（已废弃） | 改为 originDesign |
| x * (canvasWidth / physicsWidth) 手写坐标 | 改为 worldToDesign(x, y, sceneScale) |
| 硬编码 width={900} height={520} | 改为 CANVAS_PRESETS.<preset>.width/height |
| useViewport / computeScale 在新功能中 | 新功能必须用 useAnimationViewport + useSceneScale |

### 0C：组件违规识别

| 违规 | 修复 |
|-------|--------|
| 手写 line + marker 矢量箭头 | 替换为 VectorArrow / ChemistryVectorArrow |
| 手写 toSvgX / toSvgY 图表坐标轴 | 替换为 BaseChart + 插件 |
| foreignObject 内嵌 React 图表 | 改为 HTML 层 flex 分区，图表与 SVG 平级 |
| 子路径导入 @/components/Chemistry/VectorArrow | 改为 barrel @/components/Chemistry |

### 0D：颜色违规识别

```ts
// 常见颜色违规
fill="#3B82F6"             -> fill={CHEMISTRY_COLORS.concentration}
stroke="red"               -> stroke={CHEMISTRY_COLORS.reactionRate}
fill="#22C55E"             -> fill={CHEMISTRY_COLORS.enthalpy}
fill="rgba(0,0,0,0.3)"    -> fill={withAlpha(CHEMISTRY_COLORS.xxx, 0.3)}
stroke={colors.neutral[200]}  // Canvas 基础设施 -> stroke={CANVAS_COLORS.grid}
fill="#8B4513"             -> fill={SCENE_COLORS.materials.wood}
fill="#C0C0C0"             -> fill={SCENE_COLORS.materials.metal}
// 禁止 UI 色用于化学量（colors.primary/danger 用于 Canvas 化学量）
fill={colors.primary[500]} -> fill={CHEMISTRY_COLORS.concentration}  // 这是化学量，不是 UI 元素

// 字号违规
fontSize={14}              -> fontSize={font(14)}
fontSize={11}              -> fontSize={font(11)}
```

### 0E：信息密度评估（教学简洁，不机械切分）

- 主屏只保留核心反应/装置图与关键化学量标注；次要辅助矢量可通过 `showVectors` 开关收放，不强制一刀切上限。

### 0F：动态行为违规识别

| 违规 | 修复 |
|-------|--------|
| `computeHistory(0, time)` — 随 time 动态采样 | 全量预计算 `computeHistory(0, MAX_TIME)`，再 `.filter(p => p.time <= time)`，图表加 `xDomain={[0, MAX_TIME]}` |
| `stopCondition: (_, t) => t >= N` — 纯时间截断 | 改为化学条件判断（如正逆速率之差 < 阈值），或直接移除 `stopCondition` |
| `equilibriumReached` / 提示状态未随 reset 清空 | `handleReset`、`setParams`、`updateParam` 每个分支均需 `setState(false)` |
| 画布组件或其包裹 `div` 手写任意背景色类名（包括深色 `bg-slate-900`、`bg-gray-800`，也包括浅灰色 `bg-gray-50`、`bg-slate-100`、`bg-neutral-100`、`bg-white` 等） | 全部删除；`AnimationSvgCanvas` 自身无背景，背景由 `ThreePanel` 中屏的 Light Theme 容器统一提供，**画布区及图表区任何包裹 `div` 都不得自写背景色** |
| `\text{}` 中文超过 6 字 / 单条公式包含完整判断逻辑 | 拆分为多条独立短公式；中文描述迁移至 `controlMeta tip` |
| `build<Topic>Quantities(animId, params, time)` 函数签名有 animId 参数，返回 `ChemistryPanelData` 对象 | 删除 animId 参数，返回值改为 `ChemistryQuantity[]`，formulas/gaokaoPoints 移到 registry 的 `formulas`/`gaokaoPoints` 字段 |
| `formulas: [...]` 写成静态数组（多模型页面） | 改为 `formulas: (params) => getTopicFormulas(params)` 动态函数形式 |
| `knowledgeId` 与 `knowledge/<domain>.ts` 中节点 `id` 不匹配 | 静默失败无报错，必须对照 knowledge 文件确认 id 存在 |

---

## Step 1：布局迁移路径

### 废弃 preset 迁移

| 原 preset | 推荐目标 | 判断依据 |
|-----------|---------|---------|
| wide（宽横屏） | full (840x650) | 无图表分区 |
| wide（右侧有图表） | splitH (420x650) | 图表在右 |
| wide（右侧有图表，化学容器） | splitHw (280x650) | 化学装置+图表（首选） |
| tall（高竖屏） | full (840x650) | 竖向场景 |
| 圆形/对称 | square (650x650) | 分子结构、杂化轨道 |

```tsx
// 迁移前（废弃）
const { canvasSize } = useCanvasSize(CANVAS_PRESETS.wide)

// 迁移后（标准路径：直接解构 vp.designFont / font，禁用 canvasSize.font）
const { containerRef, vp, font, svgFont } = useAnimationViewport({
  preset: CANVAS_PRESETS.full,
  // 若视觉出现缩放偏差，加平滑补偿
  // presetCompensation: 1.2,
})
```

### 分区布局迁移（图表+动画）

```tsx
// splitV：上图表 + 下动画，flex-col，各独立 div，弹性分配高度（禁止硬编码 px 高度）
<div className="w-full h-full flex flex-col">
  <div className="flex-1 min-h-0">
    <BaseChart ... />
  </div>
  <div className="flex-1 min-h-0">
    <AnimationSvgCanvas containerRef={containerRef} transform={vp.transform}>
      <Scene ... />
    </AnimationSvgCanvas>
  </div>
</div>
```

---

## Step 2：坐标系统迁移对照

| 旧写法 | 新写法 |
|-------|-------|
| chemistryToCanvas(x, y, w, h) | worldToDesign(x, y, sceneScale) |
| x * (canvasWidth / physicsWidth) | worldToDesign(x, y, sceneScale).px |
| createSceneScaleFromViewport({ mode: 'visibleArea' }) | useSceneScale({ vp, preset, anchor: 'center', scaleDesign: ... })（`anchor='center'` 时 `scaleDesign` 必填；纯设计坐标无需调用） |
| createSceneScaleFromViewport({ mode: 'transform' }) | 保留可用（输出设计坐标） |
| 拖拽：(clientX - rect.left - vp.tx) / vp.scale | useViewportPointer(svgRef) |
| 地面固定宽度 width={840} | width={vp.designVisibleW} + x={vp.designLeft} |

---

## Step 3：图表组件替换

```tsx
// 禁止手写坐标轴
const toSvgX = (v: number) => (v / maxV) * chartWidth
<line x1={toSvgX(0)} x2={toSvgX(maxV)} ... />

// 正确：使用 BaseChart（浓度-时间图）
import { BaseChart, ChartCursor, ChartLine } from '@/components/Chart'
<BaseChart xDomain={[0, tMax]} yDomain={[0, cMax]} xLabel="t/s" yLabel="c/(mol/L)">
  <ChartLine points={ctPoints} series="primary" />
  <ChartCursor x={time} dataPoints={[{ y: currentC, label: 'c', series: 'primary' }]} />
</BaseChart>

// 正确：MiniChart（轻量实时时序图）
import { MiniChart } from '@/components/UI'
<MiniChart
  title="浓度随时间变化"
  xMin={0}
  xMax={MAX_TIME}
  yMin={0}
  yMax={2}
  points={ctData}
  lines={[{ key: 'c', color: CHEMISTRY_COLORS.concentration, name: 'c' }]}
  xLabel="t / s"
  yLabel="c / mol·L⁻¹"
  currentVals={{ c: currentC }}
  currentXVal={time}
/>
```

---

## Step 4：重构 Checklist

### 三屏完整接线（正确写法参考）

重构目标是让页面符合以下标准接线：

```tsx
// AnimationPage.tsx — 三屏组装（框架层）
<ThreePanel
  left={
    <LeftPanel>
      <ParamControl ... />    {/* registry paramMeta 驱动，禁止手写散乱控件 */}
      <ControlPanel ... />    {/* registry controlMeta 驱动 */}
    </LeftPanel>
  }
  center={<TopicAnimation />}  {/* 中屏：useAnimationViewport + AnimationSvgCanvas */}
  right={<ChemistryPanel quantities={...} formulas={...} gaokaoPoints={...} />}
/>
// 播放控制（AnimationControls）由框架自动渲染在中屏底部
```

### 三屏内容
- [ ] 主屏无大段教学文字（只有数值标注 + 坐标轴标签）
- [ ] 知识讲解/公式推导已移至右屏或删除
- [ ] 左屏控件走声明式体系（paramMeta/controlMeta）
- [ ] 主屏保持视觉焦点清晰（不堆砌冗余辅助图层）

### 布局与 Viewport
- [ ] 双重缩放已消除（viewBox + vp.transform 不共存）
- [ ] 废弃 preset 已迁移（wide/tall -> full/splitV/splitH/splitHw/square）
- [ ] originPixel -> originDesign 已全部替换
- [ ] 裸 requestAnimationFrame 已替换
- [ ] 画布区及图表区任何包裹 div 绝不手写背景色（包括 bg-white、bg-slate-50 等，由 Light Theme 统一提供）
- [ ] 物理化学计算与右屏化学量同源引用（优先复用 @/chemistry 纯函数，禁止两处分头实现导致数据脱节）

### 组件复用
- [ ] 矢量箭头已替换（无 line+marker）
- [ ] 图表已替换为 BaseChart 等
- [ ] 器材已替换为现有组件

### 颜色与字体
- [ ] 硬编码颜色已替换为主题 token
- [ ] Canvas 基础设施色用 CANVAS_COLORS，非 colors.neutral
- [ ] fontSize={N} -> fontSize={font(N)}
- [ ] import 改为 barrel，无子路径

### 保持不变（禁止过度重构）
- [ ] 未改动与本次任务无关的文件
- [ ] 未重写正确的遗留模式
- [ ] 未删除有效的 JSDoc 和注释

### 图表与 Registry 验收
- [ ] 无 `foreignObject` 内嵌图表（图表在 DOM 层与 SVG 平级）
- [ ] `build<Topic>Quantities` 函数签名为 `(params, time) => ChemistryQuantity[]`，无 animId
- [ ] `formulas` / `gaokaoPoints` 已写成动态函数形式（多模型页面必须）
- [ ] `knowledgeId` 已对照 `knowledge/<domain>.ts` 中的节点 `id` 确认存在
- [ ] 开发服务器无控制台报错
- [ ] 动画播放/暂停/重置正常

---

## 重构后验证（必须执行）

| 验证项 | 方法 | 通过标准 |
|--------|------|---------|
| TypeScript 编译 | `npx tsc --noEmit` | 零错误 |
| 功能回归 | 手动播放/暂停/重置/调参 | 动画行为与重构前一致 |
| 布局一致性 | 调整浏览器窗口宽度 | 三屏比例保持不变 |
| 颜色合规 | 全局搜索 `fill="#` `stroke="` | 零命中（主题 token 除外） |
| 控制台 | 打开 DevTools Console | 零报错/零警告 |

> 若发现需大范围重构，必须先与用户确认范围再动手。
