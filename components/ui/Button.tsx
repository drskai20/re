import * as React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'ghost'
  className?: string
}

export const Button: React.FC<ButtonProps> = ({ variant = 'default', className, ...props }) => {
  const baseStyles = 'rounded-lg px-4 py-2 font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none'
  const variants = {
    default: 'bg-indigo-600 text-white hover:bg-indigo-500',
    ghost: 'bg-white/10 text-white hover:bg-white/20',
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className || ''}`} {...props} />
  )
}
