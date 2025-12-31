import { ReactNode } from 'react'
import clsx from 'clsx'

type Props = {
  children: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export const Title = ({ children, size = 'md' }: Props) => (
  <h2
    className={clsx('font-semibold', {
      'text-lg': size === 'sm',
      'text-2xl': size === 'md',
      'text-3xl': size === 'lg'
    })}
  >
    {children}
  </h2>
)
