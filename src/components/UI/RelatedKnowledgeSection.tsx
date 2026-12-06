import React from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, ArrowRight } from 'lucide-react'
import { getKnowledgeNode } from '@/data/knowledgeTree'
import type { KnowledgeNode } from '@/data/types'

export interface RelatedKnowledgeSectionProps {
  /** 关联知识点 ID 列表 */
  knowledgeIds?: string[]
  /** 已解析的知识点对象列表（优先于 knowledgeIds） */
  nodes?: KnowledgeNode[]
  /** 区块标题（默认：'关联教材知识节点'） */
  title?: string
  /** 右侧辅助说明文案（如 '直达微观场景'） */
  subtitle?: string
  /** 自定义外层容器样式 */
  className?: string
}

/**
 * 统一的右屏「关联教材知识节点」导航区块。
 * - 自动跳转至对应动画 `/animation/:id`（无动画时回退首页 `/`）
 * - 使用 break-words 自然换行，禁止 .truncate 裁断标题
 */
export const RelatedKnowledgeSection: React.FC<RelatedKnowledgeSectionProps> = ({
  knowledgeIds,
  nodes,
  title = '关联教材知识节点',
  subtitle,
  className = '',
}) => {
  const navigate = useNavigate()

  const resolvedItems: Array<{ id: string; node?: KnowledgeNode }> = nodes
    ? nodes.map((node) => ({ id: node.id, node }))
    : (knowledgeIds ?? []).map((id) => ({ id, node: getKnowledgeNode(id) }))

  if (resolvedItems.length === 0) return null

  return (
    <div
      className={`w-full min-w-0 p-3 bg-white rounded-xl border border-slate-200 flex flex-col gap-2 shadow-2xs ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-100">
        <h4 className="font-bold text-slate-800 text-xs flex items-center gap-1.5 min-w-0">
          <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
          <span className="break-words">{title}</span>
        </h4>
        {subtitle && (
          <span className="text-xs text-indigo-600 font-medium shrink-0">{subtitle}</span>
        )}
      </div>

      <div className="flex flex-col gap-1.5 w-full min-w-0">
        {resolvedItems.map(({ id, node }) => {
          const animId = node?.animationIds?.[0]
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                if (animId) {
                  navigate(`/animation/${animId}`)
                } else {
                  navigate('/')
                }
              }}
              className="w-full min-w-0 p-2 rounded-lg bg-indigo-50/50 hover:bg-indigo-100/70 border border-indigo-100 text-xs flex items-center justify-between gap-2 text-indigo-950 transition-colors text-left group cursor-pointer"
            >
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-semibold text-indigo-950 group-hover:text-indigo-700 break-words leading-snug">
                  {node ? node.title : id}
                </span>
                {node && (
                  <span className="text-[11px] text-slate-500 break-words mt-0.5">
                    {node.chapter} · {node.module}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0 text-[11px] font-medium text-indigo-600">
                <span>{animId ? '动画' : '目录'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-indigo-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
