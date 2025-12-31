import { ReactNode } from 'react'
import clsx from 'clsx'

type Props = {
  children?: ReactNode
  className?: string
}

export const Card = ({ children, className }: Props) => (
  <div className={clsx('rounded-lg border border-muted bg-white/80 p-3 shadow-sm', className)}>{children}</div>
)
