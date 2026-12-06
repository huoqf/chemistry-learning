import React, { useEffect, useRef } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

interface KatexFormulaProps {
  formula: string
  mode?: 'inline' | 'block'
  bare?: boolean
  className?: string
}

export const KatexFormula: React.FC<KatexFormulaProps> = ({
  formula,
  mode = 'inline',
  bare = false,
  className = '',
}) => {
  const spanRef = useRef<HTMLSpanElement>(null)
  const divRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = mode === 'block' ? divRef.current : spanRef.current
    if (!el || !formula) return

    try {
      katex.render(formula, el, {
        throwOnError: false,
        displayMode: mode === 'block',
      })
    } catch {
      el.textContent = formula
    }
  }, [formula, mode])

  const isBlock = mode === 'block'
  const wrapClass = bare ? '' : 'katex-wrap '

  if (isBlock) {
    return (
      <div
        ref={divRef}
        className={`${wrapClass}my-1 px-1 py-0.5 rounded-sm w-full max-w-full text-left text-sm select-text ${className}`}
      />
    )
  }

  const inlineSizeClass = bare ? '' : 'text-sm '

  return (
    <span
      ref={spanRef}
      className={`${wrapClass}inline-block align-middle mx-1 my-0.5 max-w-full ${inlineSizeClass}select-text ${className}`}
    />
  )
}
