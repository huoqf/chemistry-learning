/**
 * @file src/data/gaokaoFinale/index.ts
 * @description 高考化学真题精析库统一聚合入口（湖北最高优先级置顶）与 16 套原卷档案目录。
 */

import { compareFinaleProblems } from '@/chemistry/gaokaoFinaleIndex'
import { problem2025GuangdongChem17 } from '@/data/gaokaoFinale/guangdong/2025-guangdong-chem-17'
import { problem2025GuangdongChem18 } from '@/data/gaokaoFinale/guangdong/2025-guangdong-chem-18'
import { problem2025GuangdongChem19 } from '@/data/gaokaoFinale/guangdong/2025-guangdong-chem-19'
import { problem2025GuangdongChem20 } from '@/data/gaokaoFinale/guangdong/2025-guangdong-chem-20'
import { problem2026GuangdongChem17 } from '@/data/gaokaoFinale/guangdong/2026-guangdong-chem-17'
import { problem2026GuangdongChem18 } from '@/data/gaokaoFinale/guangdong/2026-guangdong-chem-18'
import { problem2026GuangdongChem19 } from '@/data/gaokaoFinale/guangdong/2026-guangdong-chem-19'
import { problem2026GuangdongChem20 } from '@/data/gaokaoFinale/guangdong/2026-guangdong-chem-20'
import { problem2023HubeiChem16 } from '@/data/gaokaoFinale/hubei/2023-hubei-chem-16'
import { problem2023HubeiChem17 } from '@/data/gaokaoFinale/hubei/2023-hubei-chem-17'
import { problem2023HubeiChem18 } from '@/data/gaokaoFinale/hubei/2023-hubei-chem-18'
import { problem2023HubeiChem19 } from '@/data/gaokaoFinale/hubei/2023-hubei-chem-19'
import { problem2024HubeiChem16 } from '@/data/gaokaoFinale/hubei/2024-hubei-chem-16'
import { problem2024HubeiChem17 } from '@/data/gaokaoFinale/hubei/2024-hubei-chem-17'
import { problem2024HubeiChem18 } from '@/data/gaokaoFinale/hubei/2024-hubei-chem-18'
import { problem2024HubeiChem19 } from '@/data/gaokaoFinale/hubei/2024-hubei-chem-19'
import { problem2025HubeiChem16 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-16'
import { problem2025HubeiChem17 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-17'
import { problem2025HubeiChem18 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-18'
import { problem2025HubeiChem19 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-19'
import { problem2026HubeiChem16 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-16'
import { problem2026HubeiChem17 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-17'
import { problem2026HubeiChem18 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-18'
import { problem2026HubeiChem19 } from '@/data/gaokaoFinale/hubei/2026-hubei-chem-19'
import { problem2026HunanChem15 } from '@/data/gaokaoFinale/hunan/2026-hunan-chem-15'
import { problem2026HunanChem16 } from '@/data/gaokaoFinale/hunan/2026-hunan-chem-16'
import { problem2026HunanChem17 } from '@/data/gaokaoFinale/hunan/2026-hunan-chem-17'
import { problem2026HunanChem18 } from '@/data/gaokaoFinale/hunan/2026-hunan-chem-18'
import type { DocArchiveItem, FinaleProblem } from '@/types/gaokaoFinale'

export const FINALE_PROBLEMS: readonly FinaleProblem[] = [
  problem2026HubeiChem16,
  problem2026HubeiChem17,
  problem2026HubeiChem18,
  problem2026HubeiChem19,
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
].sort(compareFinaleProblems)

const PROBLEM_MAP: ReadonlyMap<string, FinaleProblem> = new Map(
  FINALE_PROBLEMS.map((p) => [p.id, p]),
)

export function getFinaleProblemById(id: string): FinaleProblem | undefined {
  return PROBLEM_MAP.get(id)
}

/**
 * 本地 `高考真题/` 目录全部 16 套试卷入库档案（按湖北优先 → 广东 → 湖南、年份倒序排列）。
 */
export const DOC_ARCHIVE_CATALOG: readonly DocArchiveItem[] = [
  // ── 湖北自主命题（最高优先级，2026–2021）──
  {
    filename: '2026/2026_化学_湖北_解析版.pdf',
    province: 'hubei',
    provinceLabel: '湖北卷',
    year: 2026,
    paper: '湖北卷',
    status: 'partial',
    ingestedProblemIds: [
      '2026-hubei-chem-16',
      '2026-hubei-chem-17',
      '2026-hubei-chem-18',
      '2026-hubei-chem-19',
    ],
    note: '已替换为 17 页高清解析版（高考直通车），同步校准 T16(5)、T17 I 结构图与 T18(2)(5) 标答；T17(6) 保留环氧化物 H 勘误重绘图',
  },
  {
    filename: '湖北自主命题·化学/2025年高考化学试卷（湖北卷）（解析卷）.docx',
    province: 'hubei',
    provinceLabel: '湖北卷',
    year: 2025,
    paper: '湖北卷',
    status: 'partial',
    ingestedProblemIds: [
      '2025-hubei-chem-16',
      '2025-hubei-chem-17',
      '2025-hubei-chem-18',
      '2025-hubei-chem-19',
    ],
    note: '已录 4 道压轴大题（T16–T19），配齐原图；选择压轴待扩充',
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
    status: 'pending',
    ingestedProblemIds: [],
    note: '含空白卷与解析卷，待按优先级入库',
  },
  {
    filename: '湖北自主命题·化学/2021年高考化学试卷（湖北）（解析卷）.doc',
    province: 'hubei',
    provinceLabel: '湖北卷',
    year: 2021,
    paper: '湖北卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '旧格式 .doc（含空白卷与解析卷），入库前需先转为 .docx',
  },
  // ── 广东卷（2026–2022）──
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
    note: '横向对比参考卷，待入库',
  },
  {
    filename: '广东/2023年高考化学试卷（广东）（解析卷）.docx',
    province: 'guangdong',
    provinceLabel: '广东卷',
    year: 2023,
    paper: '广东卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '横向对比参考卷，待入库',
  },
  {
    filename: '广东/2022年高考化学试卷（广东）（解析卷）.docx',
    province: 'guangdong',
    provinceLabel: '广东卷',
    year: 2022,
    paper: '广东卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '横向对比参考卷，待入库',
  },
  // ── 湖南卷（2026–2022）──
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
    note: '横向对比参考卷，待入库',
  },
  {
    filename: '湖南/2024年高考化学试卷（湖南）（解析卷）.docx',
    province: 'hunan',
    provinceLabel: '湖南卷',
    year: 2024,
    paper: '湖南卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '横向对比参考卷，待入库',
  },
  {
    filename: '湖南/2023年高考化学试卷（湖南）（解析卷）.docx',
    province: 'hunan',
    provinceLabel: '湖南卷',
    year: 2023,
    paper: '湖南卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '横向对比参考卷，待入库',
  },
  {
    filename: '湖南/2022年高考化学试卷（湖南）（解析卷）.docx',
    province: 'hunan',
    provinceLabel: '湖南卷',
    year: 2022,
    paper: '湖南卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '横向对比参考卷，待入库',
  },
]
