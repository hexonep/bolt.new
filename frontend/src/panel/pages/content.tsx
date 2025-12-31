import { useState } from 'react'
import { DataGrid } from '../../ui'
import { Drawer } from '../../ui/Drawer'

const rows = [
  { id: '1', title: 'Homepage', status: 'Published', updated: '2m ago' },
  { id: '2', title: 'Landing A', status: 'Draft', updated: '10m ago' },
  { id: '3', title: 'Promo', status: 'Scheduled', updated: '1h ago' }
]

const ContentPage = () => {
  const [selected, setSelected] = useState(rows[0])
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <input className="rounded-lg border border-muted bg-white px-3 py-2 text-sm" placeholder="Filter content" />
          <select className="rounded-lg border border-muted bg-white px-3 py-2 text-sm">
            <option>Saved View: Default</option>
            <option>Saved View: Drafts</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button className="rounded-lg border border-muted px-3 py-2 text-sm">Bulk Actions</button>
          <button className="rounded-lg bg-accent px-3 py-2 text-sm text-white">New Content</button>
        </div>
      </div>
      <DataGrid
        columns={[
          { key: 'title', label: 'Title' },
          { key: 'status', label: 'Status' },
          { key: 'updated', label: 'Updated' }
        ]}
        rows={rows.map((row) => ({
          title: (
            <button
              className="text-left text-accent"
              onClick={() => {
                setSelected(row)
                setDrawerOpen(true)
              }}
            >
              {row.title}
            </button>
          ),
          status: row.status,
          updated: row.updated
        }))}
      />
      <Drawer title="Content Details" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <div className="grid gap-3">
          <div className="text-sm text-muted-foreground">Editing</div>
          <div className="text-lg font-semibold">{selected.title}</div>
          <textarea className="h-24 rounded-lg border border-muted bg-white px-3 py-2 text-sm" placeholder="Edit content" />
          <button className="rounded-lg bg-accent px-3 py-2 text-sm text-white">Save</button>
        </div>
      </Drawer>
    </div>
  )
}

export default ContentPage
