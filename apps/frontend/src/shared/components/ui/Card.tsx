import { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'sm' | 'md' | 'lg'
}

const paddingMap = { sm: 'p-3', md: 'p-5', lg: 'p-8' }

export function Card({ children, className = '', padding = 'md', ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-white shadow-sm border border-gray-100 ${paddingMap[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
