/**
 * @file src/data/gaokaoFinale/index.ts
 * @description 高考化学真题精析库统一聚合入口（湖北最高优先级置顶）与 42 套原卷档案目录（按选卷策略省份归档）。
 */

import { compareFinaleProblems } from '@/chemistry/gaokaoFinaleIndex'
import { problem2026BeijingChem19 } from '@/data/gaokaoFinale/beijing/2026-beijing-chem-19'
import { problem2025GuangdongChem17 } from '@/data/gaokaoFinale/guangdong/2025-guangdong-chem-17'
import { problem2025GuangdongChem18 } from '@/data/gaokaoFinale/guangdong/2025-guangdong-chem-18'
import { problem2025GuangdongChem19 } from '@/data/gaokaoFinale/guangdong/2025-guangdong-chem-19'
import { problem2025GuangdongChem20 } from '@/data/gaokaoFinale/guangdong/2025-guangdong-chem-20'
import { problem2026GuangdongChem17 } from '@/data/gaokaoFinale/guangdong/2026-guangdong-chem-17'
import { problem2026GuangdongChem18 } from '@/data/gaokaoFinale/guangdong/2026-guangdong-chem-18'
import { problem2026GuangdongChem19 } from '@/data/gaokaoFinale/guangdong/2026-guangdong-chem-19'
import { problem2026GuangdongChem20 } from '@/data/gaokaoFinale/guangdong/2026-guangdong-chem-20'
import { problem2026HebeiChem16 } from '@/data/gaokaoFinale/hebei/2026-hebei-chem-16'
import { problem2021HubeiChem16 } from '@/data/gaokaoFinale/hubei/2021-hubei-chem-16'
import { problem2021HubeiChem17 } from '@/data/gaokaoFinale/hubei/2021-hubei-chem-17'
import { problem2021HubeiChem18 } from '@/data/gaokaoFinale/hubei/2021-hubei-chem-18'
import { problem2021HubeiChem19 } from '@/data/gaokaoFinale/hubei/2021-hubei-chem-19'
import { problem2022HubeiChem16 } from '@/data/gaokaoFinale/hubei/2022-hubei-chem-16'
import { problem2022HubeiChem17 } from '@/data/gaokaoFinale/hubei/2022-hubei-chem-17'
import { problem2022HubeiChem18 } from '@/data/gaokaoFinale/hubei/2022-hubei-chem-18'
import { problem2022HubeiChem19 } from '@/data/gaokaoFinale/hubei/2022-hubei-chem-19'
import { problem2023HubeiChem16 } from '@/data/gaokaoFinale/hubei/2023-hubei-chem-16'
import { problem2023HubeiChem17 } from '@/data/gaokaoFinale/hubei/2023-hubei-chem-17'
import { problem2023HubeiChem18 } from '@/data/gaokaoFinale/hubei/2023-hubei-chem-18'
import { problem2023HubeiChem19 } from '@/data/gaokaoFinale/hubei/2023-hubei-chem-19'
import { problem2024HubeiChem16 } from '@/data/gaokaoFinale/hubei/2024-hubei-chem-16'
import { problem2024HubeiChem17 } from '@/data/gaokaoFinale/hubei/2024-hubei-chem-17'
import { problem2024HubeiChem18 } from '@/data/gaokaoFinale/hubei/2024-hubei-chem-18'
import { problem2024HubeiChem19 } from '@/data/gaokaoFinale/hubei/2024-hubei-chem-19'
import { problem2025HubeiChem8 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-8'
import { problem2025HubeiChem9 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-9'
import { problem2025HubeiChem14 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-14'
import { problem2025HubeiChem15 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-15'
import { problem2025HubeiChem16 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-16'
import { problem2025HubeiChem17 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-17'
import { problem2025HubeiChem18 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-18'
import { problem2025HubeiChem19 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-19'
import { problem2026HubeiChem6 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-6'
import { problem2026HubeiChem10 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-10'
import { problem2026HubeiChem14 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-14'
import { problem2026HubeiChem15 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-15'
import { problem2026HubeiChem16 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-16'
import { problem2026HubeiChem17 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-17'
import { problem2026HubeiChem18 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-18'
import { problem2026HubeiChem19 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-19'
import { problem2026HunanChem15 } from '@/data/gaokaoFinale/hunan/2026-hunan-chem-15'
import { problem2026HunanChem16 } from '@/data/gaokaoFinale/hunan/2026-hunan-chem-16'
import { problem2026HunanChem17 } from '@/data/gaokaoFinale/hunan/2026-hunan-chem-17'
import { problem2026HunanChem18 } from '@/data/gaokaoFinale/hunan/2026-hunan-chem-18'
import { problem2026JiangsuChem14 } from '@/data/gaokaoFinale/jiangsu/2026-jiangsu-chem-14'
import { problem2026JiangsuChem16 } from '@/data/gaokaoFinale/jiangsu/2026-jiangsu-chem-16'
import { problem2026ShandongChem12 } from '@/data/gaokaoFinale/shandong/2026-shandong-chem-12'
import { problem2026ShandongChem15 } from '@/data/gaokaoFinale/shandong/2026-shandong-chem-15'
import { problem2026ShandongChem18 } from '@/data/gaokaoFinale/shandong/2026-shandong-chem-18'
import { problem2026ShandongChem19 } from '@/data/gaokaoFinale/shandong/2026-shandong-chem-19'
import { problem2026ShandongChem20 } from '@/data/gaokaoFinale/shandong/2026-shandong-chem-20'
import { problem2026ZhejiangJanChem12 } from '@/data/gaokaoFinale/zhejiang/2026-zhejiang-jan-chem-12'
import { problem2026ZhejiangJanChem18 } from '@/data/gaokaoFinale/zhejiang/2026-zhejiang-jan-chem-18'
import { problem2026ZhejiangJunChem15 } from '@/data/gaokaoFinale/zhejiang/2026-zhejiang-jun-chem-15'
import { problem2026ZhejiangJunChem18 } from '@/data/gaokaoFinale/zhejiang/2026-zhejiang-jun-chem-18'
import type { DocArchiveItem, FinaleProblem } from '@/types/gaokaoFinale'

export const FINALE_PROBLEMS: readonly FinaleProblem[] = [
  problem2026HubeiChem6,
  problem2026HubeiChem10,
  problem2026HubeiChem14,
  problem2026HubeiChem15,
  problem2026HubeiChem16,
  problem2026HubeiChem17,
  problem2026HubeiChem18,
  problem2026HubeiChem19,
  problem2025HubeiChem8,
  problem2025HubeiChem9,
  problem2025HubeiChem14,
  problem2025HubeiChem15,
  problem2025HubeiChem16,
  problem2025HubeiChem17,
  problem2025HubeiChem18,
  problem2025HubeiChem19,
  problem2024HubeiChem16,
  problem2024HubeiChem17,
  problem2024HubeiChem18,
  problem2024HubeiChem19,
  problem2023HubeiChem16,
  problem2023HubeiChem17,
  problem2023HubeiChem18,
  problem2023HubeiChem19,
  problem2022HubeiChem16,
  problem2022HubeiChem17,
  problem2022HubeiChem18,
  problem2022HubeiChem19,
  problem2021HubeiChem16,
  problem2021HubeiChem17,
  problem2021HubeiChem18,
  problem2021HubeiChem19,
  problem2026GuangdongChem17,
  problem2026GuangdongChem18,
  problem2026GuangdongChem19,
  problem2026GuangdongChem20,
  problem2025GuangdongChem17,
  problem2025GuangdongChem18,
  problem2025GuangdongChem19,
  problem2025GuangdongChem20,
  problem2026HunanChem15,
  problem2026HunanChem16,
  problem2026HunanChem17,
  problem2026HunanChem18,
  problem2026HebeiChem16,
  problem2026ShandongChem12,
  problem2026ShandongChem15,
  problem2026ShandongChem18,
  problem2026ShandongChem19,
  problem2026ShandongChem20,
  problem2026JiangsuChem14,
  problem2026JiangsuChem16,
  problem2026ZhejiangJanChem12,
  problem2026ZhejiangJanChem18,
  problem2026ZhejiangJunChem15,
  problem2026ZhejiangJunChem18,
  problem2026BeijingChem19,
].sort(compareFinaleProblems)

const PROBLEM_MAP: ReadonlyMap<string, FinaleProblem> = new Map(
  FINALE_PROBLEMS.map((p) => [p.id, p]),
)

export function getFinaleProblemById(id: string): FinaleProblem | undefined {
  return PROBLEM_MAP.get(id)
}

/**
 * 本地 `高考真题/` 目录 42 套试卷入库档案（按选卷策略梯队：湖北 → 湖南 → 河北 → 山东 → 江苏 → 浙江 → 北京 → 广东 → 黑吉辽蒙，各省内年份倒序排列）。
 * 安徽暂无归档原卷，待官方公布后按同一结构补入。
 * 各省「重点题目 / 非重点题目」专题标注见 `src/chemistry/gaokaoFinaleIndex.ts` 的 PROVINCE_CATALOG.focusTopics。
 */
export const DOC_ARCHIVE_CATALOG: readonly DocArchiveItem[] = [
  // ── 湖北自主命题（第一梯队核心母本，2026–2021）──
  {
    filename: '2026/2026_化学_湖北_解析版.pdf',
    province: 'hubei',
    provinceLabel: '湖北卷',
    year: 2026,
    paper: '湖北卷',
    status: 'partial',
    ingestedProblemIds: [
      '2026-hubei-chem-6',
      '2026-hubei-chem-10',
      '2026-hubei-chem-14',
      '2026-hubei-chem-15',
      '2026-hubei-chem-16',
      '2026-hubei-chem-17',
      '2026-hubei-chem-18',
      '2026-hubei-chem-19',
    ],
    note: '已录 4 道选择压轴（T6/T10/T14/T15，配齐 3 张原生 SVG 与纯 KaTeX 转化链）及 4 道压轴大题（T16–T19）；同步校准 T16(5)、T17 I 结构图与 T18(2)(5) 标答；T17(6) 保留环氧化物 H 勘误重绘图',
  },
  {
    filename: '湖北自主命题·化学/2025年高考化学试卷（湖北卷）（解析卷）.docx',
    province: 'hubei',
    provinceLabel: '湖北卷',
    year: 2025,
    paper: '湖北卷',
    status: 'partial',
    ingestedProblemIds: [
      '2025-hubei-chem-8',
      '2025-hubei-chem-9',
      '2025-hubei-chem-14',
      '2025-hubei-chem-15',
      '2025-hubei-chem-16',
      '2025-hubei-chem-17',
      '2025-hubei-chem-18',
      '2025-hubei-chem-19',
    ],
    note: '已录 4 道选择压轴（T8/T9/T14/T15，配齐 4 张原生 SVG 矢量图）及 4 道压轴大题（T16–T19）',
  },
  {
    filename: '湖北自主命题·化学/2024年高考化学试卷（湖北）（解析卷）.docx',
    province: 'hubei',
    provinceLabel: '湖北卷',
    year: 2024,
    paper: '湖北卷',
    status: 'partial',
    ingestedProblemIds: [
      '2024-hubei-chem-16',
      '2024-hubei-chem-17',
      '2024-hubei-chem-18',
      '2024-hubei-chem-19',
    ],
    note: '已录 4 道压轴大题（T16–T19），配齐 12 张高清图（含拼接组合图与勘误重绘图）；学科网第三方解析卷（以官方评分细则为准）；T18(2)④ 与 T19(6)①② 已校准并重绘 H 结构图',
  },
  {
    filename: '湖北自主命题·化学/2023年高考化学试卷（湖北）（解析卷）.docx',
    province: 'hubei',
    provinceLabel: '湖北卷',
    year: 2023,
    paper: '湖北卷',
    status: 'partial',
    ingestedProblemIds: [
      '2023-hubei-chem-16',
      '2023-hubei-chem-17',
      '2023-hubei-chem-18',
      '2023-hubei-chem-19',
    ],
    note: '已录 4 道压轴大题（T16–T19），配齐 11 张原生 PNG 高清图；已修正第三方解析卷 T18(2)③ 与 T18(4) 两处严重错误',
  },
  {
    filename: '湖北自主命题·化学/2022年高考化学试卷（湖北）（解析卷）.docx',
    province: 'hubei',
    provinceLabel: '湖北卷',
    year: 2022,
    paper: '湖北卷',
    status: 'partial',
    ingestedProblemIds: [
      '2022-hubei-chem-16',
      '2022-hubei-chem-17',
      '2022-hubei-chem-18',
      '2022-hubei-chem-19',
    ],
    note: '已录 4 道压轴大题（T16–T19），配齐 8 张原生 SVG 矢量图（装置、合成路线、S-1、流程图、Ksp 表、溶解度曲线、实验表、ΔT–t 曲线）；T17 路线图已补全原卷漏排的 E 中 Br 标注',
  },
  {
    filename: '湖北自主命题·化学/2021年高考化学试卷（湖北）（解析卷）.docx',
    province: 'hubei',
    provinceLabel: '湖北卷',
    year: 2021,
    paper: '湖北卷',
    status: 'partial',
    ingestedProblemIds: [
      '2021-hubei-chem-16',
      '2021-hubei-chem-17',
      '2021-hubei-chem-18',
      '2021-hubei-chem-19',
    ],
    note: '已录 4 道压轴大题（T16–T19），配齐 9 张原生 SVG 矢量图（流程图、合成路线、异烟肼路线、答案结构图、装置图、性质表、图 a、图 b）；T18(6) 原解析卷漏排校为 SbF₆⁻',
  },
  // ── 湖南卷（第一梯队平替套卷，2026–2021）──
  {
    filename: '2026/2026年高考化学试卷（湖南卷）（解析卷）.docx',
    province: 'hunan',
    provinceLabel: '湖南卷',
    year: 2026,
    paper: '湖南卷',
    status: 'partial',
    ingestedProblemIds: [
      '2026-hunan-chem-15',
      '2026-hunan-chem-16',
      '2026-hunan-chem-17',
      '2026-hunan-chem-18',
    ],
    note: '已替换为核验通过的学科网第三方解析卷（.docx，以官方评分细则为准）；已录 4 道压轴大题（T15–T18）并配齐 13 张原生 PNG 原图',
  },
  {
    filename: '湖南/2025年高考化学试卷（湖南卷）（解析卷）.docx',
    province: 'hunan',
    provinceLabel: '湖南卷',
    year: 2025,
    paper: '湖南卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第一梯队平替套卷（重点题目专题：除综合实验外的 7 个专题；综合实验为非重点题目），待入库',
  },
  {
    filename: '湖南/2024年高考化学试卷（湖南）（解析卷）.docx',
    province: 'hunan',
    provinceLabel: '湖南卷',
    year: 2024,
    paper: '湖南卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第一梯队平替套卷（重点题目专题：除综合实验外的 7 个专题；综合实验为非重点题目），待入库',
  },
  {
    filename: '湖南/2023年高考化学试卷（湖南）（解析卷）.docx',
    province: 'hunan',
    provinceLabel: '湖南卷',
    year: 2023,
    paper: '湖南卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第一梯队平替套卷（重点题目专题：除综合实验外的 7 个专题；综合实验为非重点题目），待入库',
  },
  {
    filename: '湖南/2022年高考化学试卷（湖南）（解析卷）.docx',
    province: 'hunan',
    provinceLabel: '湖南卷',
    year: 2022,
    paper: '湖南卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第一梯队平替套卷（重点题目专题：除综合实验外的 7 个专题；综合实验为非重点题目），待入库',
  },
  {
    filename: '湖南/2021年高考化学试卷（湖南）（解析卷）.doc',
    province: 'hunan',
    provinceLabel: '湖南卷',
    year: 2021,
    paper: '湖南卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '旧格式 .doc；第一梯队平替套卷（重点题目专题：除综合实验外的 7 个专题；综合实验为非重点题目），入库前需先转为 .docx',
  },
  // ── 河北卷（第一梯队抗压套卷，2026–2021）──
  {
    filename: '2026/2026_化学_河北_解析版.pdf',
    province: 'hebei',
    provinceLabel: '河北卷',
    year: 2026,
    paper: '河北卷',
    status: 'partial',
    ingestedProblemIds: ['2026-hebei-chem-16'],
    note: '已录第 16 题（化工工艺流程 · 钒渣亚熔盐法提取钒和铬），配齐 2 张原生 SVG（流程图、双温度溶解度对比曲线）；重点题目专题',
  },
  {
    filename: '河北/2025年高考化学试卷（河北卷）（解析卷）.docx',
    province: 'hebei',
    provinceLabel: '河北卷',
    year: 2025,
    paper: '河北卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第一梯队高难度抗压套卷（重点题目专题：化工工艺流程），待按专题切入库',
  },
  {
    filename: '河北/2024年高考化学试卷（河北）（解析卷）.docx',
    province: 'hebei',
    provinceLabel: '河北卷',
    year: 2024,
    paper: '河北卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第一梯队高难度抗压套卷（重点题目专题：化工工艺流程），待按专题切入库',
  },
  {
    filename: '河北/2023年高考化学试卷（河北）（解析卷）.docx',
    province: 'hebei',
    provinceLabel: '河北卷',
    year: 2023,
    paper: '河北卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第一梯队高难度抗压套卷（重点题目专题：化工工艺流程），待按专题切入库',
  },
  {
    filename: '河北/2021年高考化学试卷（河北）（解析卷）.doc',
    province: 'hebei',
    provinceLabel: '河北卷',
    year: 2021,
    paper: '河北卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '旧格式 .doc；第一梯队高难度抗压套卷（重点题目专题：化工工艺流程），入库前需先转为 .docx',
  },
  // ── 山东卷（第二梯队专题切片 · 命题风向标，2026–2023）──
  {
    filename: '2026/2026_化学_山东_解析版.pdf',
    province: 'shandong',
    provinceLabel: '山东卷',
    year: 2026,
    paper: '山东卷',
    status: 'partial',
    ingestedProblemIds: [
      '2026-shandong-chem-12',
      '2026-shandong-chem-15',
      '2026-shandong-chem-18',
      '2026-shandong-chem-19',
      '2026-shandong-chem-20',
    ],
    note: '已录 2 道不定项压轴（T12 双极膜、T15 lg c–pH 曲线）及 3 道招牌压轴大题（T18 有机、T19 实验、T20 原理），配齐 9 张原生 SVG；T15 已修正第三方解析两处推导错误',
  },
  {
    filename: '山东/2025年高考化学试卷（山东卷）（解析卷）.docx',
    province: 'shandong',
    provinceLabel: '山东卷',
    year: 2025,
    paper: '山东卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队专题切片卷（重点题目专题：选择/原理/实验/有机；化工流程为非重点题目），待按专题切入库',
  },
  {
    filename: '山东/2024年高考化学试卷（山东）（解析卷）.docx',
    province: 'shandong',
    provinceLabel: '山东卷',
    year: 2024,
    paper: '山东卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队专题切片卷（重点题目专题：选择/原理/实验/有机；化工流程为非重点题目），待按专题切入库',
  },
  {
    filename: '山东/2023年高考化学试卷（山东）（解析卷）.docx',
    province: 'shandong',
    provinceLabel: '山东卷',
    year: 2023,
    paper: '山东卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队专题切片卷（重点题目专题：选择/原理/实验/有机；化工流程为非重点题目），待按专题切入库',
  },
  // ── 江苏卷（第二梯队专题切片 · 化工流程天花板，2026–2023）──
  {
    filename: '2026/2026_化学_江苏_含参考答案.pdf',
    province: 'jiangsu',
    provinceLabel: '江苏卷',
    year: 2026,
    paper: '江苏卷',
    status: 'partial',
    ingestedProblemIds: [
      '2026-jiangsu-chem-14',
      '2026-jiangsu-chem-16',
    ],
    note: '已录 2 道招牌大题（T14 化工流程、T16 综合实验），配齐 5 张原生 SVG 矢量图；已独立验算修正原 PDF 第三方参考答案 T14 三处化学错误与 T16 两处 OCR 笔误',
  },
  {
    filename: '江苏/2025年高考化学试卷（江苏卷）（解析卷）.docx',
    province: 'jiangsu',
    provinceLabel: '江苏卷',
    year: 2025,
    paper: '江苏卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队专题切片卷（重点题目专题：化工流程/综合实验；其余为非重点题目），待按专题切入库',
  },
  {
    filename: '江苏/2024年高考化学试卷（江苏）（解析卷）.docx',
    province: 'jiangsu',
    provinceLabel: '江苏卷',
    year: 2024,
    paper: '江苏卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队专题切片卷（重点题目专题：化工流程/综合实验；其余为非重点题目），待按专题切入库',
  },
  {
    filename: '江苏/2023年高考化学试卷（江苏）（解析卷）.docx',
    province: 'jiangsu',
    provinceLabel: '江苏卷',
    year: 2023,
    paper: '江苏卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队专题切片卷（重点题目专题：化工流程/综合实验；其余为非重点题目），待按专题切入库',
  },
  // ── 浙江卷（第二梯队专题切片 · 新情境图谱题库，2026–2023）──
  {
    filename: '2026/2026_化学_浙江1月_含参考答案.pdf',
    province: 'zhejiang',
    provinceLabel: '浙江1月卷',
    year: 2026,
    paper: '浙江1月卷',
    status: 'partial',
    ingestedProblemIds: [
      '2026-zhejiang-jan-chem-12',
      '2026-zhejiang-jan-chem-18',
    ],
    note: '已录 T12 电化学单选压轴与 T18 反应原理大题（含能垒图及 9 行活化能表），配齐 3 张原生 SVG；修正原卷第 5 页 K₂→K₁ 并补核(3)①答案',
  },
  {
    filename: '2026/2026_化学_浙江6月_含参考答案.pdf',
    province: 'zhejiang',
    provinceLabel: '浙江6月卷',
    year: 2026,
    paper: '浙江6月卷',
    status: 'partial',
    ingestedProblemIds: [
      '2026-zhejiang-jun-chem-15',
      '2026-zhejiang-jun-chem-18',
    ],
    note: '已录 T15 双弱酸曲线单选压轴与 T18 反应原理大题（GaN 制备），配齐 4 张原生 SVG；均为重点题目专题',
  },
  {
    filename: '浙江/2025年高考化学试卷（浙江1月卷）（解析卷）.docx',
    province: 'zhejiang',
    provinceLabel: '浙江1月卷',
    year: 2025,
    paper: '浙江1月卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队新情境切片卷（重点题目专题：选择/原理），待按专题切入库',
  },
  {
    filename: '浙江/2024年高考化学试卷（浙江）（6月）（解析卷）.docx',
    province: 'zhejiang',
    provinceLabel: '浙江6月卷',
    year: 2024,
    paper: '浙江6月卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队新情境切片卷（重点题目专题：选择/原理），待按专题切入库',
  },
  {
    filename: '浙江/2024年高考化学试卷（浙江）（1月）（解析卷）.docx',
    province: 'zhejiang',
    provinceLabel: '浙江1月卷',
    year: 2024,
    paper: '浙江1月卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队新情境切片卷（重点题目专题：选择/原理），待按专题切入库',
  },
  {
    filename: '浙江/2023年高考化学试卷（浙江）（6月）（解析卷）.docx',
    province: 'zhejiang',
    provinceLabel: '浙江6月卷',
    year: 2023,
    paper: '浙江6月卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队新情境切片卷（重点题目专题：选择/原理），待按专题切入库',
  },
  {
    filename: '浙江/2023年高考化学试卷（浙江）（1月）（解析卷）.docx',
    province: 'zhejiang',
    provinceLabel: '浙江1月卷',
    year: 2023,
    paper: '浙江1月卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队新情境切片卷（重点题目专题：选择/原理），待按专题切入库',
  },
  // ── 北京卷（第二梯队专题切片 · 实验探究标杆，2026–2023）──
  {
    filename: '2026/2026_化学_北京_解析版.pdf',
    province: 'beijing',
    provinceLabel: '北京卷',
    year: 2026,
    paper: '北京卷',
    status: 'partial',
    ingestedProblemIds: ['2026-beijing-chem-19'],
    note: '已录第 19 题（综合实验探究 · KMnO₄ 制备与 MnO₂ 成因对照探究），实验步骤表格全 KaTeX 化零截图；重点题目专题',
  },
  {
    filename: '北京/2025年高考化学试卷（北京卷）（解析卷）.docx',
    province: 'beijing',
    provinceLabel: '北京卷',
    year: 2025,
    paper: '北京卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队实验探究标杆卷（重点题目专题：综合实验与定量），待按专题切入库',
  },
  {
    filename: '北京/2024年高考化学试卷（北京）（解析卷）.docx',
    province: 'beijing',
    provinceLabel: '北京卷',
    year: 2024,
    paper: '北京卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队实验探究标杆卷（重点题目专题：综合实验与定量），待按专题切入库',
  },
  {
    filename: '北京/2023年高考化学试卷（北京）（解析卷）.docx',
    province: 'beijing',
    provinceLabel: '北京卷',
    year: 2023,
    paper: '北京卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队实验探究标杆卷（重点题目专题：综合实验与定量），待按专题切入库',
  },
  // ── 广东卷（第二梯队专题切片 · 新教材口径，2026–2023）──
  {
    filename: '2026/2026_化学_广东_扫描版含参考答案(网络收集版).pdf',
    province: 'guangdong',
    provinceLabel: '广东卷',
    year: 2026,
    paper: '广东卷',
    status: 'partial',
    ingestedProblemIds: [
      '2026-guangdong-chem-17',
      '2026-guangdong-chem-18',
      '2026-guangdong-chem-19',
      '2026-guangdong-chem-20',
    ],
    note: '已录 4 道压轴大题（T17–T20），原图已完成去水印；第三方教辅重排版（以官方评分细则为准）；T18(3)② 已并列标注原答案与 Fe³⁺ 改判口径，T19(3)① D 项注明学理争议',
  },
  {
    filename: '广东/2025年高考化学试卷（广东卷）（解析卷）.docx',
    province: 'guangdong',
    provinceLabel: '广东卷',
    year: 2025,
    paper: '广东卷',
    status: 'partial',
    ingestedProblemIds: [
      '2025-guangdong-chem-17',
      '2025-guangdong-chem-18',
      '2025-guangdong-chem-19',
      '2025-guangdong-chem-20',
    ],
    note: '已录 4 道压轴大题（T17–T20），配齐 13 张重编码高清 PNG 原图并核实 T18 Ksp 表格；已修正第三方解析 T17(2) dab 与 T17(3)② 精确 Ka 算式',
  },
  {
    filename: '广东/2024年高考化学试卷（广东）（解析卷）.docx',
    province: 'guangdong',
    provinceLabel: '广东卷',
    year: 2024,
    paper: '广东卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队专题切片卷（重点题目专题：有机推断与合成；其余为非重点题目），待入库',
  },
  {
    filename: '广东/2023年高考化学试卷（广东）（解析卷）.docx',
    province: 'guangdong',
    provinceLabel: '广东卷',
    year: 2023,
    paper: '广东卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队专题切片卷（重点题目专题：有机推断与合成；其余为非重点题目），待入库',
  },
  // ── 黑吉辽蒙卷（第二梯队专题切片 · 新教材口径，2026–2025）──
  {
    filename: '2026/2026_化学_黑吉辽蒙_解析版.pdf',
    province: 'heijiliao',
    provinceLabel: '黑吉辽蒙卷',
    year: 2026,
    paper: '黑吉辽蒙卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队中档题提速卷（全部为非重点题目），待入库',
  },
  {
    filename: '黑吉辽蒙/2025年高考化学试卷（黑吉辽蒙卷）（解析卷）.docx',
    province: 'heijiliao',
    provinceLabel: '黑吉辽蒙卷',
    year: 2025,
    paper: '黑吉辽蒙卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '第二梯队中档题提速卷（全部为非重点题目），待入库',
  },
]
