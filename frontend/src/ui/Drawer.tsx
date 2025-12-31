import { ReactNode } from 'react'
import clsx from 'clsx'

type Props = {
  title: string
  open: boolean
  onClose: () => void
  children: ReactNode
}

export const Drawer = ({ title, open, onClose, children }: Props) => (
  <div className={clsx('fixed inset-y-0 right-0 z-40 w-full max-w-md bg-white shadow-xl transition', open ? 'translate-x-0' : 'translate-x-full')}>
    <div className="flex items-center justify-between border-b border-muted px-4 py-3">
      <h3 className="text-lg font-semibold">{title}</h3>
      <button onClick={onClose} className="rounded-lg border border-muted px-3 py-1 text-sm">
        Close
      </button>
    </div>
    <div className="p-4">{children}</div>
  </div>
)
