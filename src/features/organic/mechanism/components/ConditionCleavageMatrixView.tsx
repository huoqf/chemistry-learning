import React, { useMemo, useState } from 'react'
import { CONDITION_CLEAVAGE_MATRIX, ISOMER_COMBINATION_CHEATSHEET, type ConditionCleavageRow } from '../conditionMatrixData'
import { ArrowRight, Search } from 'lucide-react'

interface ConditionCleavageMatrixViewProps {
  onJumpToMechanism: (mechanismIndex: number, conditionMode?: number) => void
}

export const ConditionCleavageMatrixView: React.FC<ConditionCleavageMatrixViewProps> = ({
  onJumpToMechanism,
}) => {
  const [keyword, setKeyword] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('全部')

  const categories = useMemo(
    () => ['全部', ...Array.from(new Set(CONDITION_CLEAVAGE_MATRIX.map((r) => r.category)))],
    []
  )

  const filteredRows = useMemo(() => {
    const q = keyword.trim().toLowerCase()
    return CONDITION_CLEAVAGE_MATRIX.filter((row) => {
      if (selectedCategory !== '全部' && row.category !== selectedCategory) return false
      if (!q) return true
      return (
        row.functionalGroup.toLowerCase().includes(q) ||
        row.condition.toLowerCase().includes(q) ||
        row.cleavageSite.toLowerCase().includes(q) ||
        row.productSummary.toLowerCase().includes(q)
      )
    })
  }, [keyword, selectedCategory])

  return (
    <div className="w-full h-full flex flex-col gap-3 overflow-y-auto p-1">
      <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-56">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="筛选条件/断键位/产物..."
            className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:border-indigo-400"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs shrink-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                <th className="p-2.5 font-bold">官能团 / 底物</th>
                <th className="p-2.5 font-bold">反应条件 (控制开关)</th>
                <th className="p-2.5 font-bold">断键位置</th>
                <th className="p-2.5 font-bold">核心产物与高频陷阱</th>
                <th className="p-2.5 font-bold text-right">演练</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row: ConditionCleavageRow) => (
                <tr key={row.id} className="border-b border-slate-100 hover:bg-indigo-50/40 transition-colors">
                  <td className="p-2.5 font-bold text-slate-900">{row.functionalGroup}</td>
                  <td className="p-2.5">
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 font-semibold">
                      {row.condition}
                    </span>
                  </td>
                  <td className="p-2.5 text-rose-700 font-medium">{row.cleavageSite}</td>
                  <td className="p-2.5">
                    <div className="font-semibold text-slate-800">{row.productSummary}</div>
                    <div className="font-mono text-[11px] text-indigo-800 bg-indigo-50/70 px-1.5 py-0.5 rounded border border-indigo-100 mt-1">
                      {row.equation}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{row.trapNote}</div>
                  </td>
                  <td className="p-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => onJumpToMechanism(row.mechanismIndex, row.conditionMode)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white font-bold transition-colors whitespace-nowrap"
                    >
                      定位动画 <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col gap-2 shrink-0">
        <div className="text-xs font-bold text-slate-800 border-b border-slate-100 pb-1.5">
          限定条件同分异构体 · 基团组合与对称定位速查
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {ISOMER_COMBINATION_CHEATSHEET.map((item) => (
            <div key={item.title} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs flex flex-col gap-1">
              <div className="font-bold text-indigo-900">{item.title}</div>
              <div className="text-slate-700 leading-relaxed">{item.rule}</div>
              <div className="text-[11px] text-slate-500 bg-white p-1.5 rounded border border-slate-100">
                {item.example}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
