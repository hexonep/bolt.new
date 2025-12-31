import { useQuery } from '@tanstack/react-query'
import { HomeComposer, HomeConfig } from '../layout-engine/HomeComposer'
import { useAppStore } from '../core/state/store'
import { api } from '../core/api/client'
import { modeRegistry } from './registry'
import { Head } from '../seo/Head'
import { NavShell } from '../layout-engine/NavModels'

export type ContentResponse = {
  blocks?: HomeConfig['blocks']
  meta?: { title?: string; description?: string }
}

const mapConfig = (config: HomeConfig, apiConfig?: ContentResponse) => ({
  blocks: apiConfig?.blocks && apiConfig.blocks.length > 0 ? apiConfig.blocks : config.blocks
})

const ModeHome = () => {
  const siteConfig = useAppStore((state) => state.siteConfig)
  const mode = siteConfig?.mode || 'ecommerce'
  const { data } = useQuery({
    queryKey: ['content', mode],
    queryFn: () => api.get<ContentResponse>(`/os/v1/content?mode=${mode}`)
  })
  const config = modeRegistry[mode]?.home
  const resolved = config ? mapConfig(config, data) : { blocks: [] }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 p-6">
      <Head title={data?.meta?.title} description={data?.meta?.description} path="/" />
      <NavShell>
        <HomeComposer config={resolved} />
      </NavShell>
    </div>
  )
}

export default ModeHome
