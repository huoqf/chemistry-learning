import React from 'react'
import type { GaokaoVariantItem } from '@/data/gaokaoQuizData'

export interface GaokaoDiagramProps {
  diagramType:
    | 'titration-curve'
    | 'distribution-fraction'
    | 'precipitation-curve'
    | 'valence-matrix-chart'
    | 'organic-mechanism-diagram'
    | 'titration-error-diagram'
    | 'image'
  config?: GaokaoVariantItem['diagramConfig']
  className?: string
  isAnalysisMode?: boolean
}

/**
 * GaokaoDiagram — 高考化学图表 / 装置示意图组件库
 *
 * 说明（诚实标注）：
 * 1. 本组件绘制的是**原创示意图**，用于还原高考图表的坐标轴、曲线走向与解题标记，
 *    并非考场原图扫描件，图上角标一律标注为「示意图」，不做"高考真题原图"声称。
 * 2. 默认保持客观看图体验，仅在 isAnalysisMode 为 true 时显示拆解剖析高亮。
 */
export const GaokaoDiagram: React.FC<GaokaoDiagramProps> = ({
  diagramType,
  config,
  className = '',
  isAnalysisMode = false,
}) => {
  if (diagramType === 'image' && config?.imageUrl) {
    return (
      <div className={`my-2 p-1 bg-slate-50 border border-slate-200 rounded-lg text-center ${className}`}>
        <img
          src={config.imageUrl}
          alt={config.title || '化学试题情境示意图'}
          className="max-h-48 mx-auto object-contain rounded"
        />
        {config.title && <p className="text-[10px] text-slate-500 mt-1">{config.title}</p>}
      </div>
    )
  }

  if (diagramType === 'organic-mechanism-diagram') {
    const mechType = config?.mechanismType || 'ester-cleavage'

    return (
      <div className={`my-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg ${className}`}>
        <div className="text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
          <span>{config?.title || '有机反应机理情境示意图'}</span>
          <span className="text-[10px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded font-mono">
            示意图
          </span>
        </div>
        <svg viewBox="0 0 340 120" className="w-full h-auto bg-white rounded border border-slate-200 shadow-2xs">
          {mechType === 'ester-cleavage' && (
            <g>
              <text x="30" y="65" fontSize="13" fill="#1E293B" fontWeight="bold" fontFamily="monospace">CH₃COOCH₂CH₃ + H₂¹⁸O</text>
              <path d="M 205 60 L 245 60" stroke="#475569" strokeWidth="1.5" />
              <polygon points="245,60 238,56 238,64" fill="#475569" />
              <text x="225" y="50" fontSize="9" fill="#475569" textAnchor="middle">稀H₂SO₄</text>
              <text x="225" y="73" fontSize="9" fill="#475569" textAnchor="middle">Δ</text>
              <text x="255" y="65" fontSize="13" fill="#1E293B" fontWeight="bold" fontFamily="monospace">产物 (¹⁸O 示踪)</text>
            </g>
          )}

          {mechType === 'addition-markov' && (
            <g>
              <text x="40" y="65" fontSize="13" fill="#1E293B" fontWeight="bold" fontFamily="monospace">CH₃-CH=CH₂ + HBr</text>
              <path d="M 195 60 L 235 60" stroke="#475569" strokeWidth="1.5" />
              <polygon points="235,60 228,56 228,64" fill="#475569" />
              <text x="215" y="50" fontSize="9" fill="#475569" textAnchor="middle">常温</text>
              <text x="245" y="65" fontSize="13" fill="#1E293B" fontWeight="bold" fontFamily="monospace">C₃H₇Br (主/副产物)</text>
            </g>
          )}

          {mechType === 'alcohol-oxidation' && (
            <g>
              <text x="50" y="65" fontSize="13" fill="#1E293B" fontWeight="bold" fontFamily="monospace">R-CH₂-OH + O₂</text>
              <path d="M 175 60 L 215 60" stroke="#475569" strokeWidth="1.5" />
              <polygon points="215,60 208,56 208,64" fill="#475569" />
              <text x="195" y="50" fontSize="9" fill="#475569" textAnchor="middle">Cu, Δ</text>
              <text x="225" y="65" fontSize="13" fill="#1E293B" fontWeight="bold" fontFamily="monospace">产物分析 (α-H 条件)</text>
            </g>
          )}

          {mechType === 'haloalkane-elimination' && (
            <g>
              <text x="40" y="50" fontSize="12" fill="#1E293B" fontWeight="bold" fontFamily="monospace">反应 I: 2-溴丁烷 + NaOH 水溶液, Δ</text>
              <text x="40" y="85" fontSize="12" fill="#1E293B" fontWeight="bold" fontFamily="monospace">反应 II: 2-溴丁烷 + NaOH 乙醇溶液, Δ</text>
            </g>
          )}

          {mechType === 'peptide-hydrolysis' && (
            <g>
              <text x="40" y="65" fontSize="13" fill="#1E293B" fontWeight="bold" fontFamily="monospace">三肽 (Gly-Ala-Phe) + H₂O</text>
              <path d="M 215 60 L 255 60" stroke="#475569" strokeWidth="1.5" />
              <polygon points="255,60 248,56 248,64" fill="#475569" />
              <text x="235" y="50" fontSize="9" fill="#475569" textAnchor="middle">1 mol/L 稀盐酸, Δ</text>
              <text x="265" y="65" fontSize="13" fill="#1E293B" fontWeight="bold" fontFamily="monospace">完全水解</text>
            </g>
          )}

          {mechType === 'phenol-condensation' && (
            <g>
              <text x="40" y="65" fontSize="13" fill="#1E293B" fontWeight="bold" fontFamily="monospace">C₆H₅OH (过量) + HCHO</text>
              <path d="M 205 60 L 245 60" stroke="#475569" strokeWidth="1.5" />
              <polygon points="245,60 238,56 238,64" fill="#475569" />
              <text x="225" y="50" fontSize="9" fill="#475569" textAnchor="middle">酸性催化, Δ</text>
              <text x="255" y="65" fontSize="13" fill="#1E293B" fontWeight="bold" fontFamily="monospace">酚醛树脂</text>
            </g>
          )}

          {mechType === 'catalytic-cycle' && (
            <g>
              <circle cx="170" cy="60" r="35" fill="none" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3,3" />
              <text x="170" y="55" fontSize="11" fill="#1E293B" fontWeight="bold" textAnchor="middle">Pd(0) 催化循环</text>
              <text x="170" y="72" fontSize="9" fill="#2563EB" textAnchor="middle">
                {isAnalysisMode ? '氧化加成(RDS) → 还原消除' : '氧化加成 → 还原消除'}
              </text>
              <text x="65" y="60" fontSize="10" fill="#475569" textAnchor="middle">Ar-X 进</text>
              <text x="275" y="60" fontSize="10" fill="#059669" textAnchor="middle">Ar-Ar 出</text>
            </g>
          )}

          {mechType === 'diels-alder' && (
            <g>
              <text x="40" y="65" fontSize="12" fill="#1E293B" fontWeight="bold" fontFamily="monospace">双烯烃 + 亲双烯体</text>
              <path d="M 185 60 L 225 60" stroke="#475569" strokeWidth="1.5" />
              <polygon points="225,60 218,56 218,64" fill="#475569" />
              <text x="205" y="50" fontSize="9" fill="#475569" textAnchor="middle">[4+2] 加成</text>
              <text x="205" y="73" fontSize="9" fill="#475569" textAnchor="middle">Δ</text>
              <text x="235" y="65" fontSize="12" fill="#059669" fontWeight="bold" fontFamily="monospace">环己烯衍生物</text>
            </g>
          )}
        </svg>
      </div>
    )
  }

  if (diagramType === 'valence-matrix-chart') {
    const title = config?.title || ''
    const isCr = title.includes('铬') || /\bCr\b/.test(title)
    const isCo = title.includes('钴') || /\bCo\b/.test(title)
    const isP = title.includes('磷') || (title.includes('含氧酸') && /\bP\b/.test(title))
    const isS = !isCr && !isCo && !isP && (title.includes('硫') || /\bS\b/.test(title))
    const isN = !isCr && !isCo && !isP && (title.includes('氮') || /\bN\b/.test(title))
    const isCl = !isCr && !isCo && !isP && (title.includes('氯') || /\bCl\b/.test(title))
    const isFe = !isCr && !isCo && !isP && (title.includes('铁') || /\bFe\b/.test(title))

    return (
      <div className={`my-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg ${className}`}>
        <div className="text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
          <span>{title || '示意图：无机元素价态-物质类别二维图像'}</span>
          <span className="text-[10px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded font-mono">
            示意图
          </span>
        </div>
        <svg viewBox="0 0 340 180" className="w-full h-auto bg-white rounded border border-slate-200 shadow-2xs">
          {/* 坐标轴 */}
          <line x1="50" y1="150" x2="320" y2="150" stroke="#334155" strokeWidth="1.5" />
          <line x1="50" y1="20" x2="50" y2="150" stroke="#334155" strokeWidth="1.5" />

          {/* 网格参考线 */}
          <line x1="50" y1="125" x2="320" y2="125" stroke="#F1F5F9" strokeDasharray="3 3" />
          <line x1="50" y1="95" x2="320" y2="95" stroke="#F1F5F9" strokeDasharray="3 3" />
          <line x1="50" y1="65" x2="320" y2="65" stroke="#F1F5F9" strokeDasharray="3 3" />
          <line x1="50" y1="35" x2="320" y2="35" stroke="#F1F5F9" strokeDasharray="3 3" />

          <text x="32" y="85" fontSize="8" fill="#1E293B" fontWeight="bold" transform="rotate(-90 32 85)" textAnchor="middle">化合价</text>
          <text x="90" y="163" fontSize="8" fill="#475569" textAnchor="middle">氢化物</text>
          <text x="150" y="163" fontSize="8" fill="#475569" textAnchor="middle">单质</text>
          <text x="210" y="163" fontSize="8" fill="#475569" textAnchor="middle">氧化物</text>
          <text x="275" y="163" fontSize="8" fill="#475569" textAnchor="middle">酸 / 盐</text>

          {/* 0a. Cr 铬元素价类图（含 Fe 对比锚点） */}
          {isCr && (
            <g>
              <text x="42" y="130" fontSize="8" fill="#64748B" textAnchor="end">0</text>
              <text x="42" y="85" fontSize="8" fill="#64748B" textAnchor="end">+3</text>
              <text x="42" y="40" fontSize="8" fill="#64748B" textAnchor="end">+6</text>

              <path d="M 150 125 L 210 80 L 260 80 L 252 36 L 296 36" fill="none" stroke="#059669" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="150" cy="125" r="13" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <text x="150" y="128" fontSize="8" fill="#B45309" textAnchor="middle" fontWeight="bold">Cr</text>

              <circle cx="210" cy="80" r="14" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
              <text x="210" y="83" fontSize="7.5" fill="#065F46" textAnchor="middle" fontWeight="bold">Cr₂O₃</text>

              <rect x="242" y="70" width="38" height="20" rx="10" fill="#D1FAE5" stroke="#059669" strokeWidth="1.5" />
              <text x="261" y="83" fontSize="7" fill="#065F46" textAnchor="middle" fontWeight="bold">Cr³⁺(绿)</text>

              <rect x="225" y="26" width="46" height="20" rx="10" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
              <text x="248" y="39" fontSize="6.5" fill="#854D0E" textAnchor="middle" fontWeight="bold">CrO₄²⁻(黄)</text>

              <rect x="280" y="26" width="44" height="20" rx="10" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.8" />
              <text x="302" y="39" fontSize="6.5" fill="#9A3412" textAnchor="middle" fontWeight="bold">Cr₂O₇²⁻</text>

              <text x="275" y="18" fontSize="6.5" fill="#475569" textAnchor="middle">加 H⁺ ⇌ 加 OH⁻ (非氧化还原)</text>
              <text x="150" y="83" fontSize="6.5" fill="#64748B" textAnchor="middle">类比 Fe²⁺→Fe³⁺</text>
            </g>
          )}

          {/* 0b. Co 钴元素价类图 */}
          {isCo && (
            <g>
              <text x="42" y="128" fontSize="8" fill="#64748B" textAnchor="end">0</text>
              <text x="42" y="88" fontSize="8" fill="#64748B" textAnchor="end">+2</text>
              <text x="42" y="45" fontSize="8" fill="#64748B" textAnchor="end">+3</text>

              <path d="M 150 124 L 210 84 L 275 84 L 275 40" fill="none" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="150" cy="124" r="13" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <text x="150" y="127" fontSize="8" fill="#B45309" textAnchor="middle" fontWeight="bold">Co</text>

              <circle cx="210" cy="84" r="13" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.5" />
              <text x="210" y="87" fontSize="8" fill="#9F1239" textAnchor="middle" fontWeight="bold">CoO</text>

              <rect x="252" y="74" width="46" height="20" rx="10" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.5" />
              <text x="275" y="87" fontSize="7" fill="#9F1239" textAnchor="middle" fontWeight="bold">Co²⁺(粉红)</text>

              <circle cx="210" cy="40" r="14" fill="#F1F5F9" stroke="#475569" strokeWidth="1.5" />
              <text x="210" y="43" fontSize="7.5" fill="#1E293B" textAnchor="middle" fontWeight="bold">Co₂O₃</text>

              <rect x="255" y="30" width="40" height="20" rx="10" fill="#E2E8F0" stroke="#334155" strokeWidth="1.8" />
              <text x="275" y="43" fontSize="7" fill="#0F172A" textAnchor="middle" fontWeight="bold">LiCoO₂</text>

              <text x="268" y="64" fontSize="6.5" fill="#E11D48" textAnchor="end">H₂O₂ + H⁺ 还原浸出</text>
            </g>
          )}

          {/* 0c. P 磷元素价类图 */}
          {isP && (
            <g>
              <text x="42" y="135" fontSize="8" fill="#64748B" textAnchor="end">-3</text>
              <text x="42" y="114" fontSize="8" fill="#64748B" textAnchor="end">0</text>
              <text x="42" y="88" fontSize="8" fill="#64748B" textAnchor="end">+1</text>
              <text x="42" y="62" fontSize="8" fill="#64748B" textAnchor="end">+3</text>
              <text x="42" y="34" fontSize="8" fill="#64748B" textAnchor="end">+5</text>

              <path d="M 90 131 L 150 110 L 210 30 L 275 30 M 150 110 L 275 84 L 275 58 L 275 30" fill="none" stroke="#F97316" strokeWidth="1.4" strokeDasharray="3 3" />
              <circle cx="90" cy="131" r="11.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
              <text x="90" y="134" fontSize="7.5" fill="#9A3412" textAnchor="middle" fontWeight="bold">PH₃</text>

              <circle cx="150" cy="110" r="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <text x="150" y="113" fontSize="8" fill="#B45309" textAnchor="middle" fontWeight="bold">P₄</text>

              <circle cx="210" cy="30" r="13" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
              <text x="210" y="33" fontSize="7.5" fill="#9A3412" textAnchor="middle" fontWeight="bold">P₂O₅</text>

              <rect x="250" y="75" width="52" height="18" rx="9" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
              <text x="276" y="87" fontSize="6.5" fill="#065F46" textAnchor="middle" fontWeight="bold">H₃PO₂(一元)</text>

              <rect x="250" y="49" width="52" height="18" rx="9" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
              <text x="276" y="61" fontSize="6.5" fill="#1E40AF" textAnchor="middle" fontWeight="bold">H₃PO₃(二元)</text>

              <rect x="250" y="21" width="52" height="18" rx="9" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.8" />
              <text x="276" y="33" fontSize="6.5" fill="#312E81" textAnchor="middle" fontWeight="bold">H₃PO₄(三元)</text>
            </g>
          )}

          {/* 1. N 氮元素价类图 */}
          {isN && (
            <g>
              <text x="42" y="145" fontSize="8" fill="#64748B" textAnchor="end">-3</text>
              <text x="42" y="115" fontSize="8" fill="#64748B" textAnchor="end">0</text>
              <text x="42" y="85" fontSize="8" fill="#64748B" textAnchor="end">+2</text>
              <text x="42" y="55" fontSize="8" fill="#64748B" textAnchor="end">+4</text>
              <text x="42" y="30" fontSize="8" fill="#64748B" textAnchor="end">+5</text>

              <path d="M 90 140 L 150 110 L 210 80 L 210 50 L 275 25" fill="none" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="90" cy="140" r="13" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
              <text x="90" y="143" fontSize="8" fill="#312E81" textAnchor="middle" fontWeight="bold">NH₃</text>
              <circle cx="150" cy="110" r="13" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <text x="150" y="113" fontSize="8" fill="#B45309" textAnchor="middle" fontWeight="bold">N₂</text>
              <circle cx="210" cy="80" r="13" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
              <text x="210" y="83" fontSize="8" fill="#312E81" textAnchor="middle" fontWeight="bold">NO</text>
              <circle cx="210" cy="50" r="13" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
              <text x="210" y="53" fontSize="8" fill="#312E81" textAnchor="middle" fontWeight="bold">NO₂</text>
              <circle cx="275" cy="25" r="13" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
              <text x="275" y="28" fontSize="8" fill="#312E81" textAnchor="middle" fontWeight="bold">HNO₃</text>
            </g>
          )}

          {/* 2. Fe 铁元素价类图 */}
          {isFe && (
            <g>
              <text x="42" y="125" fontSize="8" fill="#64748B" textAnchor="end">0</text>
              <text x="42" y="85" fontSize="8" fill="#64748B" textAnchor="end">+2</text>
              <text x="42" y="45" fontSize="8" fill="#64748B" textAnchor="end">+3</text>

              <path d="M 150 120 L 210 80 L 275 40" fill="none" stroke="#EC4899" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="150" cy="120" r="13" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <text x="150" y="123" fontSize="8" fill="#B45309" textAnchor="middle" fontWeight="bold">Fe</text>
              <circle cx="210" cy="80" r="13" fill="#FCE7F3" stroke="#EC4899" strokeWidth="1.5" />
              <text x="210" y="83" fontSize="8" fill="#9D174D" textAnchor="middle" fontWeight="bold">FeO</text>
              <circle cx="275" cy="80" r="13" fill="#FCE7F3" stroke="#EC4899" strokeWidth="1.5" />
              <text x="275" y="83" fontSize="7" fill="#9D174D" textAnchor="middle" fontWeight="bold">Fe²⁺/盐</text>
              <circle cx="275" cy="40" r="13" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" />
              <text x="275" y="43" fontSize="7" fill="#9D174D" textAnchor="middle" fontWeight="bold">Fe³⁺/KSCN</text>
            </g>
          )}

          {/* 3. Cl 氯元素价类图 */}
          {isCl && (
            <g>
              <text x="42" y="140" fontSize="8" fill="#64748B" textAnchor="end">-1</text>
              <text x="42" y="110" fontSize="8" fill="#64748B" textAnchor="end">0</text>
              <text x="42" y="80" fontSize="8" fill="#64748B" textAnchor="end">+1</text>
              <text x="42" y="50" fontSize="8" fill="#64748B" textAnchor="end">+5</text>
              <text x="42" y="25" fontSize="8" fill="#64748B" textAnchor="end">+7</text>

              <path d="M 90 135 L 150 105 L 275 75 L 275 45 L 275 20" fill="none" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="90" cy="135" r="13" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
              <text x="90" y="138" fontSize="8" fill="#065F46" textAnchor="middle" fontWeight="bold">HCl</text>
              <circle cx="150" cy="105" r="13" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <text x="150" y="108" fontSize="8" fill="#B45309" textAnchor="middle" fontWeight="bold">Cl₂</text>
              <circle cx="275" cy="75" r="13" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
              <text x="275" y="78" fontSize="7" fill="#065F46" textAnchor="middle" fontWeight="bold">NaClO</text>
              <circle cx="275" cy="45" r="13" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
              <text x="275" y="48" fontSize="7" fill="#065F46" textAnchor="middle" fontWeight="bold">KClO₃</text>
              <circle cx="275" cy="20" r="13" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
              <text x="275" y="23" fontSize="7" fill="#065F46" textAnchor="middle" fontWeight="bold">KClO₄</text>
            </g>
          )}

          {/* 4. S 硫元素及默认价类图 */}
          {(isS || (!isCr && !isCo && !isP && !isN && !isFe && !isCl)) && (
            <g>
              <text x="42" y="128" fontSize="8" fill="#64748B" textAnchor="end">-2</text>
              <text x="42" y="98" fontSize="8" fill="#64748B" textAnchor="end">0</text>
              <text x="42" y="68" fontSize="8" fill="#64748B" textAnchor="end">+4</text>
              <text x="42" y="38" fontSize="8" fill="#64748B" textAnchor="end">+6</text>

              <path d="M 90 125 L 150 95 L 210 65 L 275 35" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="90" cy="125" r="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
              <text x="90" y="128" fontSize="8" fill="#1E40AF" textAnchor="middle" fontWeight="bold">H₂S</text>
              <circle cx="150" cy="95" r="15" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
              <text x="150" y="98" fontSize="9" fill="#B45309" textAnchor="middle" fontWeight="bold">S (单质)</text>
              <circle cx="210" cy="65" r="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
              <text x="210" y="68" fontSize="8" fill="#1E40AF" textAnchor="middle" fontWeight="bold">SO₂</text>
              <circle cx="275" cy="35" r="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
              <text x="275" y="38" fontSize="8" fill="#1E40AF" textAnchor="middle" fontWeight="bold">H₂SO₄</text>
            </g>
          )}
        </svg>
      </div>
    )
  }

  if (diagramType === 'precipitation-curve') {
    const title = config?.title || ''

    // 如果标题指定为传统 m(沉淀)-V(NaOH)，渲染传统线图；否则全量高保真渲染高考标准 lg c - pH 沉淀分布图
    if (title.includes('m(沉淀)') || title.includes('V(NaOH)')) {
      return (
        <div className={`my-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg ${className}`}>
          <div className="text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
            <span>{title || '示意图：m(沉淀) - V(NaOH) 图像'}</span>
            <span className="text-[10px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded font-mono">示意图</span>
          </div>
          <svg viewBox="0 0 340 170" className="w-full h-auto bg-white rounded border border-slate-200 shadow-2xs">
            <line x1="40" y1="140" x2="320" y2="140" stroke="#334155" strokeWidth="1.5" />
            <line x1="40" y1="20" x2="40" y2="140" stroke="#334155" strokeWidth="1.5" />
            <line x1="40" y1="40" x2="320" y2="40" stroke="#E2E8F0" strokeDasharray="3 3" />
            <line x1="40" y1="90" x2="320" y2="90" stroke="#E2E8F0" strokeDasharray="3 3" />
            <line x1="200" y1="40" x2="200" y2="140" stroke="#94A3B8" strokeDasharray="2 2" />
            <circle cx="200" cy="40" r="3" fill="#475569" />
            <text x="200" y="152" fontSize="8" fill="#64748B" textAnchor="middle">V₁</text>
            <line x1="250" y1="90" x2="250" y2="140" stroke="#94A3B8" strokeDasharray="2 2" />
            <circle cx="250" cy="90" r="3" fill="#475569" />
            <text x="250" y="152" fontSize="8" fill="#64748B" textAnchor="middle">V₂</text>
            <polyline points="40,140 200,40 250,90 310,90" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            <text x="35" y="143" fontSize="9" fill="#475569" textAnchor="end">0</text>
            <text x="35" y="93" fontSize="9" fill="#475569" textAnchor="end">m₁</text>
            <text x="35" y="43" fontSize="9" fill="#475569" textAnchor="end">m₂</text>
            <text x="25" y="80" fontSize="9" fill="#1E293B" fontWeight="bold" transform="rotate(-90 25 80)" textAnchor="middle">沉淀质量 m / g</text>
            <text x="315" y="155" fontSize="9" fill="#1E293B" fontWeight="bold" textAnchor="end">V(NaOH) / mL</text>
          </svg>
        </div>
      )
    }

    // 默认高保真复现高考官方 lg c - pH 沉淀分布曲线原图
    const isFeAlMgOnly =
      title.includes('Fe³⁺') &&
      title.includes('Al³⁺') &&
      title.includes('Mg²⁺') &&
      !title.includes('Ca²⁺') &&
      !title.includes('卤水')
    const isZn = title.includes('Zn²⁺') || title.includes('黄铜')
    const isTi = title.includes('TiO²⁺') || title.includes('钛铁矿')
    const isBattery = title.includes('三元锂电池') || title.includes('Co/Ni')
    const isMgCa = !isFeAlMgOnly && (title.includes('Mg²⁺') || title.includes('卤水'))
    const isOrderQuiz = title.includes('先后') || title.includes('竞争')
    const analysisWindowLabel = isZn
      ? '[4.7 ~ 6.2)'
      : isTi
        ? '先水解 TiO²⁺，调控防 Fe²⁺ 析出'
        : isBattery
          ? '[4.7 ~ 7.1)'
          : isMgCa
            ? '[5.0 ~ 8.5)'
            : '[4.7 ~ 8.1)'
    const showIonLabels = !isOrderQuiz || isAnalysisMode
    const px = (ph: number) => 45 + 20 * ph
    const py = (lgC: number) => 25 - 10 * lgC
    const highlightBounds = isZn
      ? { x1: px(4.7), x2: px(6.2) }
      : isTi
        ? { x1: px(1.0), x2: px(2.5) }
        : isBattery
          ? { x1: px(4.7), x2: px(7.11) }
          : isMgCa
            ? { x1: px(5.0), x2: px(8.5) }
            : { x1: px(4.7), x2: px(8.1) }

    if (isFeAlMgOnly) {
      // 严格按斜率 -3 (Fe³⁺/Al³⁺) 与 -2 (Mg²⁺) 绘制直线: x(pH) = 45 + 20*pH, y(lg c) = 25 - 10*lg c
      // Fe³⁺ (Ksp=2.8e-39): lg c=0 at pH=1.15 (x=68, y=25); lg c=-5 at pH=2.8 (x=101, y=75); lg c=-12 at pH=5.15 (x=148, y=145)
      // Al³⁺ (Ksp=1.0e-33): lg c=0 at pH=3.0 (x=105, y=25); lg c=-5 at pH=4.7 (x=139, y=75); lg c=-12 at pH=7.0 (x=185, y=145)
      // Mg²⁺ (Ksp=5.6e-12): lg c=0 at pH=8.4 (x=213, y=25); lg c=-5 at pH=10.9 (x=263, y=75); lg c=-12 at pH=14.4 -> clip at pH=14 (x=325, y=137)
      return (
        <div className={`my-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg ${className}`}>
          <div className="text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
            <span>{title || '示意图：25℃ 时 Fe³⁺、Al³⁺、Mg²⁺ lg c - pH 分布直线图'}</span>
            <span className="text-[10px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded font-mono">
              示意图（理论直线）
            </span>
          </div>
          <svg viewBox="0 0 350 180" className="w-full h-auto bg-white rounded border border-slate-200 shadow-2xs select-none">
            <line x1="45" y1="25" x2="330" y2="25" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="45" y1="55" x2="330" y2="55" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="45" y1="85" x2="330" y2="85" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="45" y1="115" x2="330" y2="115" stroke="#F1F5F9" strokeWidth="1" />
            <line x1="45" y1="145" x2="330" y2="145" stroke="#F1F5F9" strokeWidth="1" />

            {isAnalysisMode && (
              <text x="190" y="36" fontSize="8" fill="#047857" fontWeight="bold" textAnchor="middle">
                [解题切口] 同浓度沉淀先后顺序：Fe³⁺ → Al³⁺ → Mg²⁺
              </text>
            )}

            {/* 1. Fe³⁺ 斜率 -3 */}
            <line x1="68" y1="25" x2="148" y2="145" stroke="#EF4444" strokeWidth="2.2" />
            <text x="86" y="42" fontSize="8.5" fill="#EF4444" fontWeight="bold">
              {showIonLabels ? 'Fe³⁺' : '曲线 ①'}
            </text>
            <circle cx="101" cy="75" r="2.5" fill="#EF4444" />
            <line x1="101" y1="75" x2="101" y2="145" stroke="#EF4444" strokeDasharray="2 2" opacity="0.4" />
            <text x="101" y="155" fontSize="7.5" fill="#EF4444" textAnchor="middle">
              {showIonLabels ? '2.8' : 'pH₁'}
            </text>

            {/* 2. Al³⁺ 斜率 -3 */}
            <line x1="105" y1="25" x2="185" y2="145" stroke="#8B5CF6" strokeWidth="2.2" />
            <text x="132" y="42" fontSize="8.5" fill="#8B5CF6" fontWeight="bold">
              {showIonLabels ? 'Al³⁺' : '曲线 ②'}
            </text>
            <circle cx="139" cy="75" r="2.5" fill="#8B5CF6" />
            <line x1="139" y1="75" x2="139" y2="145" stroke="#8B5CF6" strokeDasharray="2 2" opacity="0.4" />
            <text x="139" y="155" fontSize="7.5" fill="#8B5CF6" textAnchor="middle">
              {showIonLabels ? '4.7' : 'pH₂'}
            </text>

            {/* 3. Mg²⁺ 斜率 -2 */}
            <line x1="213" y1="25" x2="325" y2="137" stroke="#2563EB" strokeWidth="2.2" />
            <text x="242" y="45" fontSize="8.5" fill="#2563EB" fontWeight="bold">
              {showIonLabels ? 'Mg²⁺' : '曲线 ③'}
            </text>
            <circle cx="263" cy="75" r="2.5" fill="#2563EB" />
            <line x1="263" y1="75" x2="263" y2="145" stroke="#2563EB" strokeDasharray="2 2" opacity="0.4" />
            <text x="263" y="155" fontSize="7.5" fill="#2563EB" textAnchor="middle">
              {showIonLabels ? '10.9' : 'pH₃'}
            </text>

            {/* 坐标轴与刻度 */}
            <line x1="45" y1="145" x2="335" y2="145" stroke="#334155" strokeWidth="1.5" />
            <line x1="45" y1="20" x2="45" y2="145" stroke="#334155" strokeWidth="1.5" />
            <text x="40" y="28" fontSize="7.5" fill="#475569" textAnchor="end">0</text>
            <text x="40" y="58" fontSize="7.5" fill="#475569" textAnchor="end">-3</text>
            <text x="40" y="88" fontSize="7.5" fill="#475569" textAnchor="end">-6</text>
            <text x="40" y="118" fontSize="7.5" fill="#475569" textAnchor="end">-9</text>
            <text x="40" y="148" fontSize="7.5" fill="#475569" textAnchor="end">-12</text>
            <text x="22" y="85" fontSize="8.5" fill="#1E293B" fontWeight="bold" transform="rotate(-90 22 85)" textAnchor="middle">
              lg c / (mol·L⁻¹)
            </text>
            <text x="45" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">0</text>
            <text x="85" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">2</text>
            <text x="125" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">4</text>
            <text x="165" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">6</text>
            <text x="205" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">8</text>
            <text x="245" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">10</text>
            <text x="285" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">12</text>
            <text x="325" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">14</text>
            <text x="335" y="170" fontSize="8.5" fill="#1E293B" fontWeight="bold" textAnchor="end">pH</text>
          </svg>
        </div>
      )
    }

    return (
      <div className={`my-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg ${className}`}>
        <div className="text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
          <span>{title || '示意图：25℃ 时金属离子 lg c - pH 沉淀分布曲线图'}</span>
          <span className="text-[10px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded font-mono">
            示意图（原创复现）
          </span>
        </div>
        <svg viewBox="0 0 350 180" className="w-full h-auto bg-white rounded border border-slate-200 shadow-2xs select-none">
          {/* 网格背景线 */}
          <line x1="45" y1="25" x2="330" y2="25" stroke="#F1F5F9" strokeWidth="1" />
          <line x1="45" y1="55" x2="330" y2="55" stroke="#F1F5F9" strokeWidth="1" />
          <line x1="45" y1="85" x2="330" y2="85" stroke="#F1F5F9" strokeWidth="1" />
          <line x1="45" y1="115" x2="330" y2="115" stroke="#F1F5F9" strokeWidth="1" />
          <line x1="45" y1="145" x2="330" y2="145" stroke="#F1F5F9" strokeWidth="1" />

          {/* 沉淀完全参考线 lg c = -5 */}
          <line x1="45" y1="75" x2="330" y2="75" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          <text x="328" y="71" fontSize="6.5" fill="#64748B" textAnchor="end">
            lg c = -5
          </text>

          {/* 拆解模式：高亮沉淀完全安全控制区间 (仅在 isAnalysisMode 为 true 时展现) */}
          {isAnalysisMode && (
            <g>
              <rect
                x={highlightBounds.x1}
                y="25"
                width={highlightBounds.x2 - highlightBounds.x1}
                height="120"
                fill="#10B981"
                opacity="0.12"
              />
              <line x1={highlightBounds.x1} y1="25" x2={highlightBounds.x1} y2="145" stroke="#059669" strokeDasharray="3 3" strokeWidth="1.5" />
              <line x1={highlightBounds.x2} y1="25" x2={highlightBounds.x2} y2="145" stroke="#059669" strokeDasharray="3 3" strokeWidth="1.5" />
              <text x={Math.max(118, (highlightBounds.x1 + highlightBounds.x2) / 2)} y="35" fontSize="8" fill="#047857" fontWeight="bold" textAnchor="middle">
                [解题切口] 最佳沉淀 pH 控制区间 {analysisWindowLabel}
              </text>
            </g>
          )}

          {/* 曲线严格按 lg c = lg Ksp + 14n - n·pH 绘制为水平段 + 斜率 -n 折线 */}
          {/* 1. Fe³⁺ (Ksp=4.0e-38, c0=0.05 => 起沉 pH=1.97, 完全 pH=3.20, 斜率 -3) */}
          <polyline
            points={`45,${py(-1.3)} ${px(1.97)},${py(-1.3)} ${px(3.2)},${py(-5)} ${px(5.53)},${py(-12)}`}
            fill="none"
            stroke="#EF4444"
            strokeWidth="2"
          />
          <text x={px(2.15)} y="36" fontSize="8.5" fill="#EF4444" fontWeight="bold">
            {showIonLabels ? 'Fe³⁺' : '曲线 ①'}
          </text>
          <circle cx={px(3.2)} cy={py(-5)} r="2.5" fill="#EF4444" />
          <line x1={px(3.2)} y1={py(-5)} x2={px(3.2)} y2="145" stroke="#EF4444" strokeDasharray="2 2" opacity="0.4" />
          <text x={px(3.2)} y="155" fontSize="7.5" fill="#EF4444" textAnchor="middle">
            {showIonLabels ? '3.2' : 'pH₁'}
          </text>

          {/* 2. Al³⁺ (Ksp=1.0e-33, c0=0.04 => 起沉 pH=3.47, 完全 pH=4.67, 斜率 -3) */}
          <polyline
            points={`45,${py(-1.4)} ${px(3.47)},${py(-1.4)} ${px(4.67)},${py(-5)} ${px(7.0)},${py(-12)}`}
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="2"
          />
          <text x={px(3.65)} y="36" fontSize="8.5" fill="#8B5CF6" fontWeight="bold">
            {showIonLabels ? 'Al³⁺' : '曲线 ②'}
          </text>
          <circle cx={px(4.67)} cy={py(-5)} r="2.5" fill="#8B5CF6" />
          <line x1={px(4.67)} y1={py(-5)} x2={px(4.67)} y2="145" stroke="#8B5CF6" strokeDasharray="2 2" opacity="0.4" />
          <text x={px(4.67)} y="155" fontSize="7.5" fill="#8B5CF6" textAnchor="middle">
            {showIonLabels ? '4.7' : 'pH₂'}
          </text>

          {/* 3. 目标离子曲线 (依照题目精确坐标绘制) */}
          {isZn ? (
            /* 铜锌渣：Cu²⁺ (c0=0.05, 起沉 4.82, 完全 6.67) & Zn²⁺ (Ksp=1.2e-17, c0=0.05, 起沉 6.19, 完全 8.04, 严格斜率 -2) */
            <g>
              <polyline
                points={`45,${py(-1.3)} ${px(4.82)},${py(-1.3)} ${px(6.67)},${py(-5)} ${px(10.17)},${py(-12)}`}
                fill="none"
                stroke="#10B981"
                strokeWidth="2"
              />
              <text x={px(5.1)} y="46" fontSize="8.5" fill="#10B981" fontWeight="bold">
                {showIonLabels ? 'Cu²⁺' : '曲线 ③'}
              </text>

              <polyline
                points={`45,${py(-1.3)} ${px(6.19)},${py(-1.3)} ${px(8.04)},${py(-5)} ${px(11.54)},${py(-12)}`}
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.5"
              />
              <text x={px(6.7)} y="46" fontSize="9" fill="#2563EB" fontWeight="bold">
                {showIonLabels ? 'Zn²⁺' : '曲线 ④'}
              </text>
              <circle cx={px(6.19)} cy={py(-1.3)} r="3" fill="#2563EB" />
              <line x1={px(6.19)} y1={py(-1.3)} x2={px(6.19)} y2="145" stroke="#2563EB" strokeDasharray="2 2" opacity="0.5" />
              <text x={px(6.19)} y="155" fontSize="7.5" fill="#2563EB" textAnchor="middle">
                {showIonLabels ? '6.2' : 'pH₃'}
              </text>
            </g>
          ) : isTi ? (
            /* 钛铁矿：TiO²⁺ (示意水解线) & Fe²⁺ (c0=0.08, 起沉 7.00, 完全 8.95) */
            <g>
              <polyline
                points={`45,${py(-1.0)} ${px(0.5)},${py(-1.0)} ${px(2.5)},${py(-5)} ${px(6.0)},${py(-12)}`}
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.5"
              />
              <text x={px(0.7)} y="48" fontSize="8.5" fill="#0284C7" fontWeight="bold">
                {showIonLabels ? 'TiO²⁺' : '曲线 ③'}
              </text>

              <polyline
                points={`45,${py(-1.1)} ${px(7.0)},${py(-1.1)} ${px(8.95)},${py(-5)} ${px(12.45)},${py(-12)}`}
                fill="none"
                stroke="#D97706"
                strokeWidth="2"
              />
              <text x={px(7.6)} y="48" fontSize="8.5" fill="#D97706" fontWeight="bold">
                {showIonLabels ? 'Fe²⁺' : '曲线 ④'}
              </text>
              <circle cx={px(8.95)} cy={py(-5)} r="2.5" fill="#D97706" />
              <line x1={px(8.95)} y1={py(-5)} x2={px(8.95)} y2="145" stroke="#D97706" strokeDasharray="2 2" opacity="0.5" />
              <text x={px(8.95)} y="155" fontSize="7.5" fill="#D97706" textAnchor="middle">
                {showIonLabels ? '8.95' : 'pH₃'}
              </text>
            </g>
          ) : isBattery ? (
            /* 三元锂电池：Co²⁺ (起沉 7.11, 完全 9.00) & Ni²⁺ (起沉 7.26, 完全 9.15) */
            <g>
              <polyline
                points={`45,${py(-1.22)} ${px(7.11)},${py(-1.22)} ${px(9.0)},${py(-5)} ${px(12.5)},${py(-12)}`}
                fill="none"
                stroke="#4338CA"
                strokeWidth="2"
              />
              <text x={px(7.0)} y="48" fontSize="8.5" fill="#4338CA" fontWeight="bold">
                {showIonLabels ? 'Co²⁺' : '曲线 ③'}
              </text>

              <polyline
                points={`45,${py(-1.22)} ${px(7.26)},${py(-1.22)} ${px(9.15)},${py(-5)} ${px(12.65)},${py(-12)}`}
                fill="none"
                stroke="#059669"
                strokeWidth="2"
              />
              <text x={px(8.5)} y="58" fontSize="8.5" fill="#059669" fontWeight="bold">
                {showIonLabels ? 'Ni²⁺' : '曲线 ④'}
              </text>
            </g>
          ) : isMgCa ? (
            /* 盐湖卤水：Mg²⁺ (0.1 mol/L 起沉 8.87, 完全 10.87) & Ca²⁺ (0.05 mol/L 起沉 12.02) */
            <g>
              <polyline
                points={`45,${py(-1.0)} ${px(8.87)},${py(-1.0)} ${px(10.87)},${py(-5)} ${px(14.0)},${py(-11.26)}`}
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.5"
              />
              <text x={px(9.1)} y="48" fontSize="9" fill="#2563EB" fontWeight="bold">
                {showIonLabels ? 'Mg²⁺' : '曲线 ③'}
              </text>
              <circle cx={px(8.87)} cy={py(-1.0)} r="3" fill="#2563EB" />
              <line x1={px(8.87)} y1={py(-1.0)} x2={px(8.87)} y2="145" stroke="#2563EB" strokeDasharray="2 2" opacity="0.5" />
              <text x={px(8.87)} y="155" fontSize="7.5" fill="#2563EB" textAnchor="middle">
                {showIonLabels ? '8.9' : 'pH₃'}
              </text>

              <polyline
                points={`45,${py(-1.3)} ${px(12.02)},${py(-1.3)} ${px(13.87)},${py(-5)}`}
                fill="none"
                stroke="#D97706"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
              <text x={px(12.1)} y="48" fontSize="8" fill="#D97706" fontWeight="bold">
                {showIonLabels ? 'Ca²⁺' : '曲线 ④'}
              </text>
            </g>
          ) : (
            /* 软锰矿通用：Mn²⁺ (0.10 mol/L 起沉 8.14, 完全 10.14) */
            <g>
              <polyline
                points={`45,${py(-1.0)} ${px(8.14)},${py(-1.0)} ${px(10.14)},${py(-5)} ${px(13.64)},${py(-12)}`}
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.5"
              />
              <text x={px(8.4)} y="48" fontSize="9" fill="#2563EB" fontWeight="bold">
                {showIonLabels ? 'Mn²⁺' : '曲线 ③'}
              </text>
              <circle cx={px(8.14)} cy={py(-1.0)} r="3" fill="#2563EB" />
              <line x1={px(8.14)} y1={py(-1.0)} x2={px(8.14)} y2="145" stroke="#2563EB" strokeDasharray="2 2" opacity="0.5" />
              <text x={px(8.14)} y="155" fontSize="7.5" fill="#2563EB" textAnchor="middle">
                {showIonLabels ? '8.1' : 'pH₃'}
              </text>
            </g>
          )}

          {/* 坐标轴与箭头 */}
          <line x1="45" y1="145" x2="335" y2="145" stroke="#334155" strokeWidth="1.5" />
          <line x1="45" y1="20" x2="45" y2="145" stroke="#334155" strokeWidth="1.5" />

          {/* Y 轴刻度 (lg c) */}
          <text x="40" y="28" fontSize="7.5" fill="#475569" textAnchor="end">0</text>
          <text x="40" y="58" fontSize="7.5" fill="#475569" textAnchor="end">-3</text>
          <text x="40" y="88" fontSize="7.5" fill="#475569" textAnchor="end">-6</text>
          <text x="40" y="118" fontSize="7.5" fill="#475569" textAnchor="end">-9</text>
          <text x="40" y="148" fontSize="7.5" fill="#475569" textAnchor="end">-12</text>
          <text x="22" y="85" fontSize="8.5" fill="#1E293B" fontWeight="bold" transform="rotate(-90 22 85)" textAnchor="middle">
            lg c / (mol·L⁻¹)
          </text>

          {/* X 轴刻度 (pH) */}
          <text x="45" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">0</text>
          <text x="85" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">2</text>
          <text x="125" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">4</text>
          <text x="165" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">6</text>
          <text x="205" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">8</text>
          <text x="245" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">10</text>
          <text x="285" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">12</text>
          <text x="325" y="157" fontSize="7.5" fill="#475569" textAnchor="middle">14</text>
          <text x="335" y="170" fontSize="8.5" fill="#1E293B" fontWeight="bold" textAnchor="end">pH</text>
        </svg>
      </div>
    )
  }

  if (diagramType === 'titration-curve') {
    // 全部几何均由 config 驱动：滴定方向、突跃区间、半中和点、坐标轴标题
    const isWeakBase = config?.titrationType === 'weakBase-strongAcid'
    const pKa1 = config?.pKa1 ?? config?.pKa ?? (isWeakBase ? 9.25 : 4.75)
    const pKa2 = config?.pKa2
    const isDiprotic = !isWeakBase && typeof pKa2 === 'number'
    const vEq = config?.vEq || 20
    const phJump = config?.phJumpRange || (isWeakBase ? [3.3, 7.3] : [7.7, 9.7])

    // pH (0~14) → 画布 y (150~20)；V (0~2·vEq) → 画布 x (40~320)
    const yOf = (pH: number) => 150 - (Math.max(0, Math.min(14, pH)) / 14) * 130
    const xOf = (v: number) => 40 + (Math.max(0, Math.min(2 * vEq, v)) / (2 * vEq)) * 280

    // 曲线锚点 [V/vEq, pH]：弱碱滴定 pH 单调下降；弱酸滴定 pH 单调上升；二元酸双突跃
    let anchors: [number, number][]
    if (isWeakBase) {
      anchors = [
        [0, 11.1],
        [0.3, 9.7],
        [0.5, pKa1],
        [0.7, 8.8],
        [0.9, 8.3],
        [0.99, 7.3],
        [0.999, 6.6],
        [1.001, 4.0],
        [1.01, 3.3],
        [1.1, 2.6],
        [1.5, 1.9],
        [2, 1.7],
      ]
    } else if (isDiprotic && typeof pKa2 === 'number') {
      const mid1 = (pKa1 + pKa2) / 2
      const eq1Low = Math.max(pKa1 + 0.9, mid1 - 1.1)
      const eq1High = Math.min(pKa2 - 0.9, mid1 + 1.1)
      const eq2Low = Math.min(9.6, pKa2 + 2.2)
      const eq2High = Math.min(11.0, Math.max(eq2Low + 1.2, pKa2 + 3.8))
      const postEq1 = Math.max(eq2High + 0.3, 10.8)
      const postEq2 = Math.max(postEq1 + 0.5, 11.6)
      const postEq3 = Math.max(postEq2 + 0.4, 12.2)
      const postEq4 = Math.max(postEq3 + 0.3, 12.5)
      anchors = [
        [0, Math.max(1.2, pKa1 - 0.3)],
        [0.25, pKa1],
        [0.45, Math.max(pKa1 + 0.5, eq1Low - 0.3)],
        [0.495, eq1Low],
        [0.5, mid1],
        [0.505, eq1High],
        [0.55, Math.min(pKa2 - 0.5, eq1High + 0.3)],
        [0.75, pKa2],
        [0.97, Math.min(eq2Low - 0.4, pKa2 + 1.6)],
        [0.999, eq2Low],
        [1.001, eq2High],
        [1.05, postEq1],
        [1.25, postEq2],
        [1.5, postEq3],
        [2, postEq4],
      ]
    } else {
      anchors = [
        [0, 2.9],
        [0.3, 4.3],
        [0.5, pKa1],
        [0.7, 5.2],
        [0.9, 5.7],
        [0.99, 6.7],
        [0.999, 7.4],
        [1.001, 10.0],
        [1.01, 10.7],
        [1.1, 11.4],
        [1.5, 12.3],
        [2, 12.5],
      ]
    }

    const curvePoints = anchors
      .map(([r, pH]) => `${xOf(r * vEq).toFixed(1)},${yOf(pH).toFixed(1)}`)
      .join(' ')

    const halfV = isDiprotic ? vEq / 4 : vEq / 2
    const halfLabel = isWeakBase
      ? `pH = ${pKa1.toFixed(2)} (= 14 - pKb)`
      : `pH = ${pKa1.toFixed(2)}${isDiprotic ? ' (= pKa₁)' : ' (= pKa)'}`
    const titrantLabel = isWeakBase ? 'V(HCl) / mL' : 'V(NaOH) / mL'
    const jumpTop = Math.max(phJump[0], phJump[1])
    const jumpBottom = Math.min(phJump[0], phJump[1])

    return (
      <div className={`my-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg ${className}`}>
        <div className="text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
          <span>{config?.title || '滴定曲线与突跃区间示意图'}</span>
          <span className="text-[10px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded font-mono">
            示意图
          </span>
        </div>
        <svg viewBox="0 0 340 180" className="w-full h-auto bg-white rounded border border-slate-200 shadow-2xs">
          <line x1="40" y1="20" x2="320" y2="20" stroke="#E2E8F0" strokeDasharray="3 3" />
          <line x1="40" y1="60" x2="320" y2="60" stroke="#E2E8F0" strokeDasharray="3 3" />
          <line x1="40" y1="100" x2="320" y2="100" stroke="#E2E8F0" strokeDasharray="3 3" />
          <line x1="40" y1="140" x2="320" y2="140" stroke="#E2E8F0" strokeDasharray="3 3" />

          {/* 突跃区间阴影带（由 phJumpRange 决定上下边界） */}
          <rect
            x="40"
            y={yOf(jumpTop)}
            width="280"
            height={Math.max(4, yOf(jumpBottom) - yOf(jumpTop))}
            fill="#FEF3C7"
            opacity="0.85"
            rx="2"
          />
          <text x="315" y={yOf(jumpTop) - 3} fontSize="9" fill="#B45309" textAnchor="end" fontWeight="bold">
            {jumpTop}
          </text>
          <text x="315" y={yOf(jumpBottom) + 10} fontSize="9" fill="#B45309" textAnchor="end" fontWeight="bold">
            {jumpBottom}
          </text>

          {/* 化学计量点标记 */}
          <line x1={xOf(vEq)} y1="20" x2={xOf(vEq)} y2="150" stroke="#6366F1" strokeDasharray="3 3" strokeWidth="1" />
          <text x={xOf(vEq)} y="162" fontSize="9" fill="#4338CA" textAnchor="middle" fontWeight="bold">
            Veq({vEq}mL)
          </text>
          {isDiprotic && (
            <>
              <line
                x1={xOf(vEq / 2)}
                y1="20"
                x2={xOf(vEq / 2)}
                y2="150"
                stroke="#A5B4FC"
                strokeDasharray="3 3"
                strokeWidth="1"
              />
              <text x={xOf(vEq / 2)} y="162" fontSize="8" fill="#6366F1" textAnchor="middle">
                第1计量点({vEq / 2}mL)
              </text>
            </>
          )}

          {/* 半中和点标记（pH = pKa） */}
          <line x1={xOf(halfV)} y1={yOf(pKa1)} x2={xOf(halfV)} y2="150" stroke="#94A3B8" strokeDasharray="2 2" />
          <circle cx={xOf(halfV)} cy={yOf(pKa1)} r="3" fill="#6366F1" />
          <text x={xOf(halfV)} y={yOf(pKa1) - 5} fontSize="8" fill="#475569" textAnchor="middle">
            {halfLabel}
          </text>
          <text x={xOf(halfV)} y="174" fontSize="8" fill="#64748B" textAnchor="middle">
            {halfV.toFixed(2)} mL
          </text>

          <line x1="40" y1={yOf(7)} x2="320" y2={yOf(7)} stroke="#10B981" strokeDasharray="2 2" opacity="0.6" />
          <text x="44" y={yOf(7) - 3} fontSize="8" fill="#047857" fontWeight="bold">
            pH = 7
          </text>

          {/* 滴定曲线（多段线锚点由滴定类型生成） */}
          <polyline points={curvePoints} fill="none" stroke="#4338CA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          <line x1="40" y1="150" x2="320" y2="150" stroke="#334155" strokeWidth="1.5" />
          <line x1="40" y1="20" x2="40" y2="150" stroke="#334155" strokeWidth="1.5" />

          <text x="35" y="153" fontSize="9" fill="#475569" textAnchor="end">0</text>
          <text x="35" y="24" fontSize="9" fill="#475569" textAnchor="end">14</text>
          <text x="25" y="90" fontSize="9" fill="#1E293B" fontWeight="bold" transform="rotate(-90 25 90)" textAnchor="middle">pH</text>
          <text x="315" y="174" fontSize="9" fill="#1E293B" fontWeight="bold" textAnchor="end">{titrantLabel}</text>
        </svg>
      </div>
    )
  }

  if (diagramType === 'distribution-fraction') {
    return (
      <div className={`my-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg ${className}`}>
        <div className="text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
          <span>{config?.title || '示意图：微粒分布分数 δ - pH 图'}</span>
          <span className="text-[10px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded font-mono">
            示意图
          </span>
        </div>
        <svg viewBox="0 0 340 170" className="w-full h-auto bg-white rounded border border-slate-200 shadow-2xs">
          <line x1="40" y1="140" x2="320" y2="140" stroke="#334155" strokeWidth="1.5" />
          <line x1="40" y1="20" x2="40" y2="140" stroke="#334155" strokeWidth="1.5" />
          <line x1="40" y1="20" x2="320" y2="20" stroke="#E2E8F0" strokeDasharray="3 3" />
          <line x1="40" y1="80" x2="320" y2="80" stroke="#E2E8F0" strokeDasharray="3 3" />

          <line x1="85" y1="80" x2="85" y2="140" stroke="#94A3B8" strokeDasharray="2 2" />
          <circle cx="85" cy="80" r="3" fill="#EF4444" />
          <text x="85" y="73" fontSize="8" fill="#DC2626" textAnchor="middle" fontWeight="bold">pH = pKa1</text>

          <line x1="210" y1="80" x2="210" y2="140" stroke="#94A3B8" strokeDasharray="2 2" />
          <circle cx="210" cy="80" r="3" fill="#10B981" />
          <text x="210" y="73" fontSize="8" fill="#059669" textAnchor="middle" fontWeight="bold">pH = pKa2</text>

          <path d="M 40 20 C 60 20, 75 40, 85 80 C 95 120, 110 138, 140 140" fill="none" stroke="#EF4444" strokeWidth="2" />
          <text x="50" y="32" fontSize="9" fill="#DC2626" fontWeight="bold">δ(H₂A)</text>

          <path d="M 40 140 C 65 130, 75 100, 85 80 C 95 60, 130 25, 150 25 C 170 25, 195 50, 210 80 C 220 100, 245 135, 290 140" fill="none" stroke="#6366F1" strokeWidth="2" />
          <text x="150" y="18" fontSize="9" fill="#4338CA" fontWeight="bold" textAnchor="middle">δ(HA⁻)</text>

          <path d="M 150 140 C 180 138, 200 110, 210 80 C 220 50, 240 20, 290 20" fill="none" stroke="#10B981" strokeWidth="2" />
          <text x="275" y="32" fontSize="9" fill="#059669" fontWeight="bold">δ(A²⁻)</text>

          <text x="35" y="23" fontSize="9" fill="#475569" textAnchor="end">1.0</text>
          <text x="35" y="83" fontSize="9" fill="#475569" textAnchor="end">0.5</text>
          <text x="35" y="143" fontSize="9" fill="#475569" textAnchor="end">0</text>
          <text x="25" y="80" fontSize="9" fill="#1E293B" fontWeight="bold" transform="rotate(-90 25 80)" textAnchor="middle">分布分数 δ</text>
          <text x="315" y="155" fontSize="9" fill="#1E293B" fontWeight="bold" textAnchor="end">pH</text>
        </svg>
      </div>
    )
  }

  if (diagramType === 'titration-error-diagram') {
    const errorType = config?.errorDiagramType || 'cod-back-titration'
    const title = config?.title || '示意图：定量滴定与计算分析'

    if (errorType === 'cod-back-titration') {
      return (
        <div className={`my-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg ${className}`}>
          <div className="text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
            <span>{title}</span>
            <span className="text-[10px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded font-mono">
              示意图（原创复现）
            </span>
          </div>
          <svg viewBox="0 0 350 180" className="w-full h-auto bg-white rounded border border-slate-200 shadow-2xs select-none">
            {/* 网格背景 */}
            <rect x="0" y="0" width="350" height="180" fill="#FAFAFA" />

            {/* 步骤 1：重铬酸钾消解 */}
            <g transform="translate(15, 20)">
              <rect x="0" y="0" width="95" height="135" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
              <text x="47" y="18" fontSize="8.5" fill="#1E293B" fontWeight="bold" textAnchor="middle">① 酸性 K₂Cr₂O₇ 消解</text>
              {/* 锥形瓶与橙红溶液 */}
              <path d="M 37 40 L 25 90 Q 22 98 32 98 L 63 98 Q 73 98 70 90 L 58 40 Z" fill="#F97316" opacity="0.25" stroke="#94A3B8" strokeWidth="1.2" />
              <text x="47" y="75" fontSize="7.5" fill="#C2410C" fontWeight="bold" textAnchor="middle">加入过量 K₂Cr₂O₇</text>
              <text x="47" y="85" fontSize="7" fill="#EA580C" textAnchor="middle">(加热回流消解)</text>
              <text x="47" y="118" fontSize="7.5" fill="#475569" textAnchor="middle">20.00 mL 废水</text>
              <text x="47" y="128" fontSize="7.5" fill="#475569" textAnchor="middle">+10.00 mL 0.0500M</text>
            </g>

            {/* 流程连接箭头 1 */}
            <path d="M 115 85 L 130 85" stroke="#64748B" strokeWidth="1.5" strokeDasharray="2 2" />
            <polygon points="130,85 124,82 124,88" fill="#64748B" />

            {/* 步骤 2：FeSO₄ 返滴定 */}
            <g transform="translate(135, 20)">
              <rect x="0" y="0" width="105" height="135" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
              <text x="52" y="18" fontSize="8.5" fill="#1E293B" fontWeight="bold" textAnchor="middle">② FeSO₄ 标准液返滴定</text>
              {/* 滴定管 */}
              <rect x="47" y="28" width="10" height="45" fill="#E2E8F0" stroke="#64748B" strokeWidth="1" />
              <text x="62" y="45" fontSize="7" fill="#0284C7" fontWeight="bold">0.1000M Fe²⁺</text>
              {/* 锥形瓶与溶液 */}
              <path d="M 42 78 L 30 112 Q 27 118 37 118 L 68 118 Q 78 118 75 112 L 63 78 Z" fill="#10B981" opacity="0.25" stroke="#94A3B8" strokeWidth="1.2" />
              <text x="52" y="102" fontSize="7.5" fill="#047857" fontWeight="bold" textAnchor="middle">滴定过量 Cr₂O₇²⁻</text>
            </g>

            {/* 流程连接箭头 2 */}
            <path d="M 245 85 L 260 85" stroke="#64748B" strokeWidth="1.5" strokeDasharray="2 2" />
            <polygon points="260,85 254,82 254,88" fill="#64748B" />

            {/* 步骤 3：终点指示 (未作答时隐藏真实终点颜色，避免剧透选项) */}
            <g transform="translate(265, 20)">
              <rect x="0" y="0" width="75" height="135" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
              <text x="37" y="18" fontSize="8.5" fill="#1E293B" fontWeight="bold" textAnchor="middle">③ 滴定终点</text>
              <circle
                cx="37"
                cy="42"
                r="14"
                fill={isAnalysisMode ? '#B91C1C' : '#E2E8F0'}
                opacity={isAnalysisMode ? 0.8 : 1}
                stroke={isAnalysisMode ? '#7F1D1D' : '#94A3B8'}
                strokeWidth="1"
              />
              <text
                x="37"
                y="45"
                fontSize="7.5"
                fill={isAnalysisMode ? '#FFFFFF' : '#475569'}
                fontWeight="bold"
                textAnchor="middle"
              >
                {isAnalysisMode ? '红褐色' : '终点变色'}
              </text>
              <text x="37" y="68" fontSize="6.5" fill="#475569" textAnchor="middle">
                {isAnalysisMode ? '试亚铁灵指示' : '试亚铁灵指示(待定)'}
              </text>
              <line x1="8" y1="78" x2="67" y2="78" stroke="#E2E8F0" />
              <text x="37" y="92" fontSize="7.5" fill="#334155" fontWeight="bold" textAnchor="middle">耗 FeSO₄ 溶液</text>
              <text x="37" y="105" fontSize="8" fill="#0284C7" fontWeight="bold" textAnchor="middle">12.00 mL</text>
            </g>

            {/* 剖析解密模式：叠加解答高亮卡与考点切口 */}
            {isAnalysisMode && (
              <g>
                <g transform="translate(265, 98)">
                  <rect x="0" y="0" width="75" height="55" rx="4" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1" />
                  <text x="37" y="14" fontSize="7" fill="#1E3A8A" fontWeight="bold" textAnchor="middle">解答推导:</text>
                  <text x="37" y="27" fontSize="6.5" fill="#1D4ED8" textAnchor="middle">n(COD) = n(Cr₂O₇²⁻)</text>
                  <text x="37" y="38" fontSize="6.5" fill="#1D4ED8" textAnchor="middle">- 1/6 n(Fe²⁺)</text>
                </g>
                <g transform="translate(15, 160)">
                  <rect x="0" y="0" width="325" height="16" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
                  <text x="162" y="11" fontSize="7.5" fill="#92400E" fontWeight="bold" textAnchor="middle">
                    💡 [剖析解密] 滴定管未润洗/终点仰视 → V(FeSO₄) 偏大 → 计算残余 Cr₂O₇²⁻ 偏大 → 算得 COD 偏低
                  </text>
                </g>
              </g>
            )}
          </svg>
        </div>
      )
    }

    if (errorType === 'permanganate-view-angle') {
      return (
        <div className={`my-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg ${className}`}>
          <div className="text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
            <span>{title}</span>
            <span className="text-[10px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded font-mono">
              示意图（原创复现）
            </span>
          </div>
          <svg viewBox="0 0 350 180" className="w-full h-auto bg-white rounded border border-slate-200 shadow-2xs select-none">
            {/* 网格背景 */}
            <rect x="0" y="0" width="350" height="180" fill="#FAFAFA" />

            {/* 1. 棕色酸式滴定管与刻度 (高考题目看图层) */}
            <g transform="translate(30, 15)">
              <rect x="25" y="10" width="16" height="135" fill="#78350F" opacity="0.12" stroke="#92400E" strokeWidth="1.2" rx="2" />
              {[0, 5, 10, 15, 20].map((val, idx) => (
                <g key={val} transform={`translate(25, ${20 + idx * 26})`}>
                  <line x1="0" y1="0" x2="6" y2="0" stroke="#78350F" strokeWidth="1" />
                  <text x="-4" y="3" fontSize="7.5" fill="#78350F" textAnchor="end" fontFamily="monospace">{val}</text>
                </g>
              ))}
              <text x="33" y="155" fontSize="7.5" fill="#78350F" textAnchor="middle" fontWeight="bold">棕色酸式滴定管 (KMnO₄)</text>

              {/* 始读数凹液面 */}
              <ellipse cx="33" cy="30.4" rx="7" ry="2" fill="#881337" opacity="0.7" />
              <text x="45" y="32" fontSize="7" fill="#475569">V(始) 刻度</text>

              {/* 终读数凹液面 */}
              <ellipse cx="33" cy="124" rx="7" ry="2" fill="#881337" opacity="0.7" />
              <text x="45" y="126" fontSize="7" fill="#475569">V(终) 刻度</text>
            </g>

            {/* 2. 视角折射光路 (纯题目图示) */}
            <g transform="translate(135, 15)">
              <rect x="0" y="0" width="115" height="145" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
              <text x="57" y="16" fontSize="8" fill="#1E293B" fontWeight="bold" textAnchor="middle">考场视角读数示意</text>

              {/* 始仰视光路 */}
              <line x1="15" y1="45" x2="95" y2="30" stroke="#E11D48" strokeWidth="1.5" strokeDasharray="3 2" />
              <circle cx="15" cy="45" r="3" fill="#E11D48" />
              <text x="100" y="33" fontSize="7.5" fill="#334155" fontWeight="bold">始视角: 仰视</text>

              {/* 终俯视光路 */}
              <line x1="15" y1="105" x2="95" y2="124" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 2" />
              <circle cx="15" cy="105" r="3" fill="#D97706" />
              <text x="100" y="123" fontSize="7.5" fill="#334155" fontWeight="bold">终视角: 俯视</text>

              <line x1="10" y1="75" x2="105" y2="75" stroke="#CBD5E1" strokeDasharray="2 2" />
              <text x="57" y="70" fontSize="7.5" fill="#475569" textAnchor="middle">读取消耗体积 ΔV = V(终) - V(始)</text>
              <text x="57" y="90" fontSize="7" fill="#64748B" textAnchor="middle">(试分析 ΔV 与纯度 w% 的变化)</text>
            </g>

            {/* 3. 剖析解密模式：叠加解答卡与推导分析 */}
            {isAnalysisMode ? (
              <g transform="translate(260, 15)">
                <rect x="0" y="0" width="80" height="145" rx="5" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1" />
                <text x="40" y="18" fontSize="8" fill="#991B1B" fontWeight="bold" textAnchor="middle">💡 剖析解密</text>
                <text x="40" y="36" fontSize="7" fill="#7F1D1D" textAnchor="middle">始仰: 读数偏大</text>
                <text x="40" y="48" fontSize="7" fill="#7F1D1D" textAnchor="middle">终俯: 读数偏小</text>

                <line x1="8" y1="58" x2="72" y2="58" stroke="#FECACA" />
                <text x="40" y="72" fontSize="7.5" fill="#991B1B" fontWeight="bold" textAnchor="middle">ΔV 严重偏小</text>
                <polygon points="40,84 34,77 46,77" fill="#DC2626" />

                <text x="40" y="100" fontSize="7" fill="#7F1D1D" textAnchor="middle">代入公式:</text>
                <text x="40" y="112" fontSize="6.5" fill="#B91C1C" textAnchor="middle">w% = 5c·ΔV·M / 2m</text>
                <text x="40" y="130" fontSize="8" fill="#DC2626" fontWeight="bold" textAnchor="middle">纯度 w% 偏低！</text>
              </g>
            ) : (
              <g transform="translate(260, 15)">
                <rect x="0" y="0" width="80" height="145" rx="5" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 2" />
                <text x="40" y="65" fontSize="8" fill="#64748B" fontWeight="bold" textAnchor="middle">❓ 答题卡</text>
                <text x="40" y="85" fontSize="7" fill="#94A3B8" textAnchor="middle">作答后解密</text>
                <text x="40" y="98" fontSize="7" fill="#94A3B8" textAnchor="middle">误差推理板</text>
              </g>
            )}
          </svg>
        </div>
      )
    }

    if (errorType === 'iodometry-purity') {
      return (
        <div className={`my-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg ${className}`}>
          <div className="text-[11px] font-bold text-slate-700 mb-1 flex items-center justify-between">
            <span>{title}</span>
            <span className="text-[10px] text-slate-600 bg-slate-200/80 px-1.5 py-0.5 rounded font-mono">
              示意图（原创复现）
            </span>
          </div>
          <svg viewBox="0 0 350 180" className="w-full h-auto bg-white rounded border border-slate-200 shadow-2xs select-none">
            {/* 背景 */}
            <rect x="0" y="0" width="350" height="180" fill="#FAFAFA" />

            {/* 1. 多步反应流程 (看图做题层) */}
            <g transform="translate(15, 15)">
              <rect x="0" y="0" width="320" height="55" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
              <text x="160" y="16" fontSize="8.5" fill="#1E293B" fontWeight="bold" textAnchor="middle">
                🔗 间接碘量法 (Indirect Iodometry) 实验流程
              </text>
              <text x="160" y="32" fontSize="7.5" fill="#334155" fontFamily="monospace" textAnchor="middle">
                CuCO₃·Cu(OH)₂ (粗品 2.500 g) ＋ 过量 H₂SO₄ ──→ Cu²⁺ ＋ 足量 KI ──→ I₂ ＋ CuI↓
              </text>
              <text x="160" y="45" fontSize="7.5" fill="#334155" fontFamily="monospace" textAnchor="middle">
                生成的 I₂ ＋ 2Na₂S₂O₃ ──→ 2NaI ＋ Na₂S₄O₆ (消耗 0.1000 M Na₂S₂O₃ 20.00 mL)
              </text>
            </g>

            {/* 2. 滴定终点变色 (未作答时隐藏具体颜色与保持时间结论，避免剧透) */}
            <g transform="translate(15, 80)">
              <rect x="0" y="0" width="150" height="85" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
              <text x="75" y="18" fontSize="8" fill="#1E293B" fontWeight="bold" textAnchor="middle">滴定终点变色指示</text>
              {isAnalysisMode ? (
                <g>
                  <circle cx="45" cy="42" r="14" fill="#1E3A8A" stroke="#1E40AF" strokeWidth="1" />
                  <text x="45" y="45" fontSize="7" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">蓝色</text>
                  <path d="M 67 42 L 87 42" stroke="#64748B" strokeWidth="1.5" strokeDasharray="2 2" />
                  <polygon points="87,42 81,39 81,45" fill="#64748B" />
                  <circle cx="110" cy="42" r="14" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
                  <text x="110" y="45" fontSize="7" fill="#475569" fontWeight="bold" textAnchor="middle">无色</text>
                  <text x="75" y="68" fontSize="7" fill="#475569" textAnchor="middle">淀粉指示剂: 蓝色恰好褪去</text>
                  <text x="75" y="78" fontSize="6.5" fill="#64748B" textAnchor="middle">且半分钟内不恢复原色</text>
                </g>
              ) : (
                <g>
                  <circle cx="45" cy="42" r="14" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
                  <text x="45" y="45" fontSize="7" fill="#475569" fontWeight="bold" textAnchor="middle">反应前</text>
                  <path d="M 67 42 L 87 42" stroke="#64748B" strokeWidth="1.5" strokeDasharray="2 2" />
                  <polygon points="87,42 81,39 81,45" fill="#64748B" />
                  <circle cx="110" cy="42" r="14" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="2 2" />
                  <text x="110" y="45" fontSize="7" fill="#64748B" fontWeight="bold" textAnchor="middle">终点?</text>
                  <text x="75" y="72" fontSize="6.5" fill="#64748B" textAnchor="middle">淀粉作指示剂（作答后揭晓终点变色）</text>
                </g>
              )}
            </g>

            {/* 3. 剖析解密模式：叠加解答计算卡 */}
            {isAnalysisMode ? (
              <g transform="translate(175, 80)">
                <rect x="0" y="0" width="160" height="85" rx="5" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="1" />
                <text x="80" y="18" fontSize="8" fill="#166534" fontWeight="bold" textAnchor="middle">💡 剖析解密: 计量比精算</text>
                <text x="80" y="34" fontSize="7.5" fill="#15803D" fontWeight="bold" textAnchor="middle">1 CuCO₃·Cu(OH)₂ ～ 2 S₂O₃²⁻</text>
                <line x1="15" y1="42" x2="145" y2="42" stroke="#DCFCE7" />
                <text x="80" y="55" fontSize="7" fill="#166534" textAnchor="middle">n(纯品) = 1/2 n(S₂O₃²⁻) = 0.0010 mol</text>
                <text x="80" y="67" fontSize="7" fill="#166534" textAnchor="middle">m(纯品) = 0.0010 × 222 = 0.222 g</text>
                <text x="80" y="78" fontSize="7.5" fill="#15803D" fontWeight="bold" textAnchor="middle">纯度 w% = 0.222 / 2.500 = 8.88%</text>
              </g>
            ) : (
              <g transform="translate(175, 80)">
                <rect x="0" y="0" width="160" height="85" rx="5" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 2" />
                <text x="80" y="38" fontSize="8" fill="#64748B" fontWeight="bold" textAnchor="middle">❓ 计量比与纯度 w% 推导</text>
                <text x="80" y="55" fontSize="7" fill="#94A3B8" textAnchor="middle">请根据反应式计算样品纯度</text>
                <text x="80" y="68" fontSize="7" fill="#94A3B8" textAnchor="middle">点击选项后显示剖析精算板</text>
              </g>
            )}
          </svg>
        </div>
      )
    }
  }

  return null
}
