import React from 'react'
import { ChemicalFormula } from '@/components/UI'
import { formatIonUnicode } from '../utils/ionDisplay'

interface IonFormulaProps {
  id: string
  className?: string
}

/** 语义化 HTML 上下标离子符号组件 */
export const IonFormula: React.FC<IonFormulaProps> = ({ id, className = '' }) => {
  return <ChemicalFormula formula={formatIonUnicode(id)} className={className} />
}
