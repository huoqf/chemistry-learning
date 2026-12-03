import React from 'react'
import { BIOMOLECULE_TESTS } from '../constants'
import { OrganicChemEquation } from './OrganicChemEquation'
import { FlaskConical, AlertTriangle } from 'lucide-react'

const CATEGORY_LABEL: Record<'sugar' | 'protein' | 'lipid', string> = {
  sugar: '糖类鉴别',
  protein: '蛋白质鉴别',
  lipid: '油脂鉴别',
}

export const OrganicBiomoleculeView: React.FC = () => {
  return (
    <div className="space-y-4 text-xs text-slate-800">
      <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-pink-100 text-pink-700">
              <FlaskConical className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-bold text-slate-900 text-sm md:text-base">
                新高考必考：糖类、油脂与蛋白质特征鉴别矩阵
              </h3>
              <p className="text-xs text-slate-500">
                还原糖/蔗糖水解中和、淀粉水解三态检验、蛋白质显色与盐析/变性、油脂皂化
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-pink-700 bg-pink-50 px-2.5 py-1 rounded-full border border-pink-200">
            必修二 + 选必三必考
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {BIOMOLECULE_TESTS.map((item) => (
            <div
              key={item.id}
              className="p-3.5 bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-200 shadow-2xs space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{item.name}</h4>
                  <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 shrink-0">
                    {CATEGORY_LABEL[item.category]}
                  </span>
                </div>

                <div className="text-[11.5px] text-slate-600">
                  <strong>代表物：</strong> {item.representatives}
                </div>

                <div className="p-2 bg-white rounded-lg border border-slate-100 space-y-1 text-[11.5px]">
                  <div>
                    <strong className="text-emerald-800">鉴别试剂：</strong>
                    {item.testReagents.join(' / ')}
                  </div>
                  <div>
                    <strong className="text-indigo-800">特征现象：</strong>
                    {item.phenomenon}
                  </div>
                  <div>
                    <strong className="text-slate-800">关键操作：</strong>
                    {item.keyOperation}
                  </div>
                </div>

                {item.equation && (
                  <OrganicChemEquation equation={item.equation} label="代表反应方程式" />
                )}
              </div>

              <div className="p-2 bg-rose-50/70 rounded-lg border border-rose-100 flex items-start gap-1.5 text-[11.5px] text-rose-950 leading-relaxed">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <strong>易错陷阱：</strong> {item.examTraps}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 淀粉水解程度三态检验速查表 */}
      <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-2">
        <div className="font-bold text-slate-900 text-sm">
          淀粉水解程度“双份取样”三态判据速查表
        </div>
        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full table-fixed text-left border-collapse divide-y divide-slate-200 text-xs">
            <thead className="bg-slate-50 font-bold text-slate-700">
              <tr>
                <th className="w-[22%] py-2 px-3">水解程度</th>
                <th className="w-[34%] py-2 px-3">份①：直接加碘水</th>
                <th className="w-[44%] py-2 px-3">份②：先加 NaOH 中和至碱性 + 银氨/新制 Cu(OH)₂ 加热</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-2 px-3 font-bold text-slate-900">尚未水解</td>
                <td className="py-2 px-3">溶液变蓝（有淀粉）</td>
                <td className="py-2 px-3">无银镜 / 无砖红色沉淀（无葡萄糖）</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-bold text-amber-800">部分水解</td>
                <td className="py-2 px-3">溶液变蓝（仍有淀粉）</td>
                <td className="py-2 px-3">产生银镜 / 砖红色沉淀（已生成葡萄糖）</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-bold text-emerald-800">完全水解</td>
                <td className="py-2 px-3">溶液不变蓝（无淀粉）</td>
                <td className="py-2 px-3">产生银镜 / 砖红色沉淀（全部转化为葡萄糖）</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
