import { ReactNode } from 'react'
import clsx from 'clsx'

type Props = {
  children?: ReactNode
  className?: string
}

export const Section = ({ children, className }: Props) => (
  <section className={clsx('rounded-xl bg-white/70 p-5 shadow-sm', className)}>{children}</section>
)
