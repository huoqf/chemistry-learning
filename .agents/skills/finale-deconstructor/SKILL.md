---
name: finale-deconstructor
description: >
  按模式 A（双向深度拆解）的 5 个模块生成符合 2019 新高考化学课标红线的压轴题结构化数据，
  并绑定站内 /gaokao-tool/:id 母题与 /animation/:id 动画路由
---

# 模式 A：高考化学压轴题双向深度拆解 SOP

将一道已核对原卷与参考答案的高考化学真题转化为 `src/data/gaokaoFinale/<province>/<year>-<province>-chem-<num>.ts` 中的 `FinaleProblem` 对象时，必须严格包含以下 5 个模块：

## 前置校验
1. 参考 [GAOKAO_CHEMISTRY_RULES.md](file:///d:/code/chemistry-learning/docs/agent-rules/core/GAOKAO_CHEMISTRY_RULES.md) 第七节化学真题红线。
2. 明确省份（`hubei` / `guangdong` / `hunan`）、年份、知识点（`ChemistryTopic` 8 大主题之一）与 `sourceDoc`。
3. **配图矢量与公式优先（严禁直接截图）**：纯化学式/方程式/表格一律用 KaTeX 或文本表达；有机结构式、合成路线、工艺流程图、轨道图与 2D 曲线优先采用经视觉验收的原生 `.svg` 矢量图，严禁直接贴入带水印、残字、绿底答案框或模糊原卷截图（细则见 `gaokao-docx-extractor` 与 `GAOKAO_CHEMISTRY_RULES.md` §七.6）。
4. **学生界面纯净性**：`sourceDoc`、`answerAnchorStatus`、`answerAnchorNote` 与原卷归档目录仅作数据层溯源和 CI 检验使用，不得在学生端练习/拆解视图展示。

## 模块 1：出题人视角——剥洋葱（正向包装还原）
- **底层母题 (`baseModels`)**：2–3 个教材基础概念/定理/模型，标明对应 2019 新教材册名（`必修一`/`必修二`/`选择性必修一`/`选择性必修二`/`选择性必修三`），并尽量绑定站内真实路由（优先 `/gaokao-tool/model-xxx` 或 `/animation/xxx`）。
- **知识拼接点 (`stitchingPoints`)**：讲清出题人用什么“接口”（守恒量、平衡常数耦合、pH 沉淀分离、断键重组、晶胞几何等）将独立模块焊在一起。
- **外观伪装术 (`disguises`)**：新情境外壳、隐含条件、设问诱导或反常规呈现方式。

## 模块 2：审题人视角——条件翻译表 (`conditionTable`)
至少 3 行，严格 4 列：题干原话/结构特征 | 触发的知识点或核心模型 | 隐藏约束/易踩陷阱 | 第一动作（动笔先写什么）。

## 模块 3：逻辑主线与“胜负手” (`logicSteps`)
- 按得分逻辑节点梳理规范解题骨架，核心变形与方程式配平不跳步。
- 标出 **1–2 个“破题胜负手”**（`isDecisiveMove: true`），用大白话写透 `motivation`（≥10 字，讲清常规思路卡点与转化动机）。
- **严禁上帝视角词**：禁用 `显然可得`、`易知`、`巧妙构造`、`不难发现`。
- **超纲隔离**：大学/竞赛二级结论（如 `dsp²`/`d²sp³`、`\Delta_r G`、强酸负 `pKa`、能斯特方程定量计算、分子轨道理论等）严禁混入主步骤，必须单独写入 `extensionNote`（前端自动渲染 `【拓展/验证思路（不可直接写入大题步骤）】`）。

## 模块 4：苏格拉底阶梯提示卡 (`hintCards`)
生成 3–4 张渐进式提示卡（`level: 1..4`），每张只推一步，绝不剧透下一步：
1. 破冰读题；2. 核心转化；3. 临界与细节防坑；4. 收尾自检。

## 模块 5：结构脱敏口述微变式 (`microVariant`)
保持底层组合逻辑不变，更换情境外壳或微调边界条件，要求学生只口述“第一步怎么切入、核心方程式/守恒式怎么变”。显式标注为「微变式口述训练 · 非原题」。

## 发布前自检
运行 `npx tsc --noEmit`、`npm run lint`、`npm run lint:ox`、`npx vitest run src/chemistry/__tests__/gaokaoFinale.test.ts`，确保红线校验 0 errors、配图存在且均为洁净矢量/无水印高清格式（新增 `.svg`/`.png` 均已完成视觉验收）、KaTeX 零报错、站内路由无死链且工作区无临时文件残留。
