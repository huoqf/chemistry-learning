/**
 * @file src/data/gaokaoFinale/index.ts
 * @description 高考化学真题精析库统一聚合入口（湖北最高优先级置顶）与 13 套原卷档案目录。
 */

import { compareFinaleProblems } from '@/chemistry/gaokaoFinaleIndex'
import { problem2025HubeiChem16 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-16'
import { problem2025HubeiChem17 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-17'
import { problem2025HubeiChem18 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-18'
import { problem2025HubeiChem19 } from '@/data/gaokaoFinale/hubei/2025-hubei-chem-19'
import type { DocArchiveItem, FinaleProblem } from '@/types/gaokaoFinale'

export const FINALE_PROBLEMS: readonly FinaleProblem[] = [
  problem2025HubeiChem16,
  problem2025HubeiChem17,
  problem2025HubeiChem18,
  problem2025HubeiChem19,
].sort(compareFinaleProblems)

const PROBLEM_MAP: ReadonlyMap<string, FinaleProblem> = new Map(
  FINALE_PROBLEMS.map((p) => [p.id, p]),
)

export function getFinaleProblemById(id: string): FinaleProblem | undefined {
  return PROBLEM_MAP.get(id)
}

/**
 * 本地 `高考真题/` 目录全部 13 套试卷入库档案（按湖北优先 → 广东 → 湖南、年份倒序排列）。
 */
export const DOC_ARCHIVE_CATALOG: readonly DocArchiveItem[] = [
  // ── 湖北自主命题（最高优先级，2025–2021）──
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
    status: 'pending',
    ingestedProblemIds: [],
    note: '含空白卷与解析卷，下一批优先入库',
  },
  {
    filename: '湖北自主命题·化学/2023年高考化学试卷（湖北）（解析卷）.docx',
    province: 'hubei',
    provinceLabel: '湖北卷',
    year: 2023,
    paper: '湖北卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '含空白卷与解析卷，待按优先级入库',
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
  // ── 广东卷（2025–2022）──
  {
    filename: '广东/2025年高考化学试卷（广东卷）（解析卷）.docx',
    province: 'guangdong',
    provinceLabel: '广东卷',
    year: 2025,
    paper: '广东卷',
    status: 'pending',
    ingestedProblemIds: [],
    note: '横向对比参考卷，待入库',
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
  // ── 湖南卷（2025–2022）──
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
