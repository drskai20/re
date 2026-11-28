import * as React from 'react'

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  className?: string
}

export const Label: React.FC<LabelProps> = ({ className, ...props }) => {
  return (
    <label className={`px-2 py-1.5 text-sm font-medium text-indigo-200 ${className || ''}`} {...props} />
  )
}
