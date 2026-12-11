// 数据层统一聚合入口：按领域拆分为 elementsData / periodicTrendsData / inferenceCasesData，保持现有导入 100% 兼容
export { PERIODIC_ELEMENTS } from './elementsData'
export { RADIUS_COMPARE_GROUPS, ISO_ELECTRON_SERIES } from './periodicTrendsData'
export { GAOKAO_INFERENCE_CASES } from './inferenceCasesData'
