/**
 * @file src/features/gaokaoFinale/shared/ExamFigureGallery.tsx
 * @description 原卷配图画廊（工艺流程图、装置图、曲线图、有机结构式），支持点击放大预览。
 */

import { useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import type { ExamFigure } from '@/types/gaokaoFinale'

interface ExamFigureGalleryProps {
  readonly figures?: readonly ExamFigure[]
  readonly className?: string
}

function resolveFigureUrl(src: string): string {
  const base = import.meta.env.BASE_URL || './'
  const cleanSrc = src.replace(/^\/+/, '')
  return `${base.endsWith('/') ? base : `${base}/`}${cleanSrc}`
}

export function ExamFigureGallery({ figures, className = '' }: ExamFigureGalleryProps) {
  const [zoomed, setZoomed] = useState<ExamFigure | null>(null)

  if (!figures || figures.length === 0) return null

  return (
    <>
      <div className={`grid gap-3 ${figures.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'} ${className}`}>
        {figures.map((fig) => {
          const url = resolveFigureUrl(fig.src)
          return (
            <figure
              key={fig.src}
              className="group relative overflow-hidden rounded-xl border border-neutral-200 bg-white p-3"
            >
              <button
                type="button"
                onClick={() => setZoomed(fig)}
                className="relative block w-full cursor-zoom-in text-left"
                aria-label={`放大查看 ${fig.alt}`}
              >
                <img
                  src={url}
                  alt={fig.alt}
                  loading="lazy"
                  className="mx-auto max-h-80 w-auto max-w-full rounded-lg object-contain"
                />
                <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white/90 px-2 py-1 text-[length:var(--finale-meta-size)] font-medium text-neutral-700 opacity-85 shadow-sm transition group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                  放大
                </span>
              </button>
              {fig.caption && (
                <figcaption className="mt-2 text-center text-[length:var(--finale-meta-size)] text-neutral-600">
                  {fig.caption}
                </figcaption>
              )}
            </figure>
          )
        })}
      </div>

      {zoomed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/75 p-4"
          onClick={() => setZoomed(null)}
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.alt}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-auto rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomed(null)}
              className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100"
              aria-label="关闭预览"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={resolveFigureUrl(zoomed.src)}
              alt={zoomed.alt}
              className="mx-auto max-h-[78vh] w-auto max-w-full object-contain"
            />
            {zoomed.caption && (
              <p className="mt-3 text-center text-sm font-medium text-neutral-700">
                {zoomed.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
