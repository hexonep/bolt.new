import { presetRegistry } from '../../design-presets/registry'
import { useAppStore } from '../../core/state/store'

const PresetsPage = () => {
  const config = useAppStore((state) => state.siteConfig)
  const mode = config?.mode || 'ecommerce'
  const presets = presetRegistry[mode]

  return (
    <div className="grid gap-4">
      <div className="text-lg font-semibold">Preset Library</div>
      <div className="grid gap-3 md:grid-cols-2">
        {presets.map((preset) => (
          <div key={preset.id} className="rounded-xl border border-muted bg-white p-4">
            <div className="text-sm text-muted-foreground">{preset.id}</div>
            <div className="text-lg font-semibold">{preset.name}</div>
            <div className="mt-2 text-xs text-muted-foreground">Nav model: {preset.navModel}</div>
            <button className="mt-3 rounded-lg border border-muted px-3 py-2 text-sm">Apply</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PresetsPage
