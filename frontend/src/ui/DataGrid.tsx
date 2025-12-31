import { ReactNode } from 'react'
import clsx from 'clsx'

export type Column = {
  key: string
  label: string
}

export type DataGridProps = {
  columns: Column[]
  rows: Record<string, ReactNode>[]
  className?: string
}

export const DataGrid = ({ columns, rows, className }: DataGridProps) => (
  <div className={clsx('overflow-hidden rounded-xl border border-muted bg-white', className)}>
    <div className="grid border-b border-muted bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
      {columns.map((col) => (
        <div key={col.key} className="px-3 py-2">
          {col.label}
        </div>
      ))}
    </div>
    <div className="divide-y divide-muted">
      {rows.map((row, index) => (
        <div key={index} className="grid text-sm" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
          {columns.map((col) => (
            <div key={col.key} className="px-3 py-2">
              {row[col.key]}
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
)
