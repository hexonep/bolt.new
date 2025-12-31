import { create } from 'zustand'

export type ModeKey =
  | 'ecommerce'
  | 'corporate'
  | 'realestate'
  | 'saas'
  | 'blog'
  | 'onepage'
  | 'catalog'
  | 'healthcare'
  | 'education'
  | 'restaurant'

export type SiteConfig = {
  mode: ModeKey
  presetId: string
  navModel: string
}

type State = {
  siteConfig: SiteConfig | null
  setSiteConfig: (config: SiteConfig) => void
}

export const useAppStore = create<State>((set) => ({
  siteConfig: null,
  setSiteConfig: (config) => set({ siteConfig: config })
}))
