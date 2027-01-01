---
name: gaokao-docx-extractor
description: >
  从 高考真题/ 目录的 .docx/.doc 试卷中提取新高考化学真题题干、参考答案与嵌入原图，
  补全 OMML/MathType 丢失公式，优先以 KaTeX 与原生 SVG 矢量图替代低质/水印截图，并核对化学配平与数据锚定状态
---

# 高考化学真题 DOCX 提取与视觉核对 SOP

## 核心警告
`高考真题/` 下的 `.docx` 试卷（如 `2025年高考化学试卷（湖北卷）（解析卷）.docx`）中的化学式、上下标、工艺流程图、实验装置图与滴定/分布曲线图大量以 **OMML / MathType 对象或嵌入图片** 存放。**纯文本提取会丢失化学式与配图**，严禁仅靠文本提取结果直接录入真题。

## 省份优先级
入库顺序默认按选卷策略梯队：**湖北（第一梯队核心，2026 → 2021）→ 湖南（第一梯队平替，2026 → 2021）→ 河北（第一梯队，待收集）→ 第二梯队专题切片（山东 → 江苏 → 浙江 → 北京 → 广东 → 安徽 → 黑吉辽蒙，各省 2026 → 顺延）**。
各省的「重点题目 / 非重点题目」专题划分以 `src/chemistry/gaokaoFinaleIndex.ts` 的 `PROVINCE_CATALOG.focusTopics` 为准，新入库题目自动继承所在省份 × 专题的题目分级徽标。
湖北卷同时包含解析卷与空白卷，优先以解析卷锚定官方标答，并用空白卷复核纯净题干与分值。

## 标准操作流程
1. **解包原卷文本与图片清单**：
   运行辅助脚本将目标 `.docx` 解压至 scratch 临时目录（**禁止解压进仓库源码目录**）：
   ```powershell
   node scripts/extract-docx-exam.mjs "<docxPath>" "<scratchOutDir>"
   ```
   检查输出的 `manifest.json`，按文档顺序定位目标题号对应的文本段落与 `word/media/*` 图片文件名。
2. **高分辨率视觉精读**：
   使用 `read_file` 读取目标 `.docx` 对应页码（`ContentLayers: ["page_image"], MediaResolution: "high"`），逐字核对化学式、反应条件、数据、小问编号、标答与解析。
3. **严禁直接贴截图：配图与表达式四级矢量优先铁律**：
   - **层级 1 — KaTeX / 文本优先（严禁截图）**：纯化学式、离子式、结构简式（单行可清晰表达者）、反应方程式、文字卡片与简单数据表，必须直接用 KaTeX / Markdown 文本录入 `stem` / `officialAnswer` / `logicSteps`，严禁截图替代公式或文字。
   - **层级 2 — 原生 `.svg` 矢量图优先**：有机键线式与环系结构、合成路线、工艺流程图、电子排布轨道图、2D 坐标/能垒/分布分数/滴定曲线，优先编写独立原生 `.svg` 存入 `public/gaokao-papers/<province>/<year>/`。必须包含 `xmlns="http://www.w3.org/2000/svg"`、显式 `width`/`height`/`viewBox`、纯白底 `#FFFFFF`、跨平台字体栈（`sans-serif`/`Microsoft YaHei`）。**严禁直接截取 PDF 扫描图、带水印图、绿/灰底答案框、含残余题干碎字图或模糊马赛克小图**。
   - **层级 3 — 高清无水印位图的极少数例外**：仅复杂手绘实验装置图、3D 晶胞透视图等手工矢量成本极高的图形，允许在确认原卷内嵌图高清、白底、无水印、无残字时归档为标准 `.png`；严禁 `.wmf`/`.emf` 直接入库；若 DOCX 解包 PNG 含异常 deflate 尾部导致读取失败，须重编码为标准 24-bit RGB 白底 PNG；若原图带水印、灰底或残字，必须去水印裁净白底或矢量重绘，禁止原样粘贴。
   - **层级 4 — 强制视觉验收（防拓扑与排版画错）**：每张新增 `.svg` 必须通过 Playwright 以 `<img src="data:image/svg+xml;base64,...">` 渲染预览 PNG 到会话 scratch 目录（严禁写入仓库目录），并用 `read_file` 逐张核对键角、并环/螺环拓扑、电荷上下标、文字重叠与边界留白；每张保留 `.png` 亦须 `read_file` 目视确认无水印/无残字/与题号一一对应。
4. **独立化学验算**：
   核对所有方程式原子与电荷守恒、沉淀/气体符号、溶解度/Ksp、平衡常数与产率计算。
   - 现行 2019 人教版统一写 `[\text{Al(OH)}_4]^-`，若旧卷解析写作 `\text{AlO}_2^-` 须在 `answerAnchorNote` 中注明对照。
5. **透明标注锚定状态（仅限数据层）**：
   - `docx_verified`：已对照原卷与解析核验无误；
   - `docx_typo_fixed`：发现原卷排版/OCR 笔误并已修正，必须在 `answerAnchorNote` 中说明原文与验算依据；
   - `self_verified_unanchored`：仅空白卷无参考答案，须提醒用户二次核对。
   - **学生界面隔离**：`sourceDoc`、`sourcePages`、`answerAnchorStatus`、`answerAnchorNote` 仅作为数据层溯源与 CI 校验元数据保留，**严禁渲染到学生端练习与拆解页面**。
