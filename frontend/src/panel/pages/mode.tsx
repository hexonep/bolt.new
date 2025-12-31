import { modeRegistry } from '../../modes/registry'

const ModePage = () => (
  <div className="grid gap-4">
    <div className="text-lg font-semibold">Active Mode</div>
    <div className="grid gap-3 md:grid-cols-2">
      {Object.keys(modeRegistry).map((mode) => (
        <div key={mode} className="rounded-xl border border-muted bg-white p-4">
          <div className="text-sm text-muted-foreground">{mode}</div>
          <div className="mt-2 flex gap-2">
            <button className="rounded-lg border border-muted px-3 py-2 text-sm">Activate</button>
            <button className="rounded-lg border border-muted px-3 py-2 text-sm">Configure</button>
          </div>
        </div>
      ))}
    </div>
  </div>
)

export default ModePage
