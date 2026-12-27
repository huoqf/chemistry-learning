---
name: gaokao-docx-extractor
description: >
  从 高考真题/ 目录的 .docx/.doc 试卷中提取新高考化学真题题干、参考答案与嵌入原图，
  补全 OMML/MathType 丢失公式并核对化学配平与数据锚定状态
---

# 高考化学真题 DOCX 提取与视觉核对 SOP

## 核心警告
`高考真题/` 下的 `.docx` 试卷（如 `2025年高考化学试卷（湖北卷）（解析卷）.docx`）中的化学式、上下标、工艺流程图、实验装置图与滴定/分布曲线图大量以 **OMML / MathType 对象或嵌入图片** 存放。**纯文本提取会丢失化学式与配图**，严禁仅靠文本提取结果直接录入真题。

## 省份优先级
入库顺序默认：**湖北（最高优先级，2025 → 2021）→ 广东（2025 → 2022）→ 湖南（2025 → 2022）**。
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
3. **归档浏览器可渲染原图**：
   - 将题干或标答所需的流程图、装置图、曲线图、有机结构式复制到 `public/gaokao-papers/<province>/<year>/`（如 `q16-flow.png`）。
   - 若解包出的图片为 `.wmf` / `.emf`，必须先转为 `.png` 再放入 `public/gaokao-papers/`，严禁直接引用浏览器无法渲染的格式。
   - 在录入前用 `read_file` 打开每张目标 `.png` 确认清晰且与题号一一对应。
4. **独立化学验算**：
   核对所有方程式原子与电荷守恒、沉淀/气体符号、溶解度/Ksp、平衡常数与产率计算。
   - 现行 2019 人教版统一写 `[\text{Al(OH)}_4]^-`，若旧卷解析写作 `\text{AlO}_2^-` 须在 `answerAnchorNote` 中注明对照。
5. **透明标注锚定状态**：
   - `docx_verified`：已对照原卷与解析核验无误；
   - `docx_typo_fixed`：发现原卷排版/OCR 笔误并已修正，必须在 `answerAnchorNote` 中说明原文与验算依据；
   - `self_verified_unanchored`：仅空白卷无参考答案，须提醒用户二次核对。
