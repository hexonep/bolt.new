import { ReactNode, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api, setApiConfig } from '../../core/api/client'
import { useAppStore } from '../../core/state/store'
import { findPreset } from '../../design-presets/registry'

const applyPreset = (cssVars: Record<string, string>) => {
  const root = document.documentElement
  Object.entries(cssVars).forEach(([key, value]) => {
    root.style.setProperty(key, value)
  })
}

type Props = {
  children: ReactNode
}

type SiteConfigResponse = {
  mode: string
  preset_id: string
  nav_model: string
  nonce?: string
}

export const ConfigProvider = ({ children }: Props) => {
  const setSiteConfig = useAppStore((state) => state.setSiteConfig)
  const { data } = useQuery({
    queryKey: ['site-config'],
    queryFn: () => api.get<SiteConfigResponse>('/os/v1/site-config')
  })

  useEffect(() => {
    if (!data) return
    setSiteConfig({
      mode: data.mode as any,
      presetId: data.preset_id,
      navModel: data.nav_model
    })
    if (data.nonce) {
      setApiConfig({ nonce: data.nonce })
    }
    const preset = findPreset(data.mode, data.preset_id)
    if (preset) {
      applyPreset(preset.cssVars)
    }
  }, [data, setSiteConfig])

  return children
}
