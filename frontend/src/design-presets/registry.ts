import { Preset } from './schemas'

const navModels = [
  'megaTop',
  'leftRail',
  'bottomTabsNative',
  'searchFirst',
  'editorial',
  'mapSplit',
  'hubSpoke'
]

const blockSets = [
  ['hero', 'valueGrid', 'featured', 'testimonial', 'cta', 'gallery', 'stats', 'faq', 'steps', 'brandStrip', 'newsletter', 'footer'],
  ['heroSplit', 'story', 'serviceTiles', 'caseStudies', 'metrics', 'timeline', 'team', 'press', 'cta', 'map', 'faq', 'footer'],
  ['heroVideo', 'highlights', 'productGrid', 'collections', 'promo', 'testimonial', 'pricing', 'cta', 'newsletter', 'ugc', 'faq', 'footer'],
  ['heroCentered', 'offers', 'menu', 'chef', 'reservation', 'ambience', 'reviews', 'events', 'map', 'cta', 'newsletter', 'footer'],
  ['heroStack', 'search', 'listing', 'map', 'comparison', 'neighborhood', 'guides', 'agents', 'cta', 'newsletter', 'faq', 'footer']
]

const createPreset = (mode: string, index: number): Preset => {
  const navModel = navModels[index % navModels.length]
  const palette = [
    ['220 25% 97%', '222 18% 14%', '247 66% 58%', '220 13% 92%'],
    ['30 35% 95%', '18 20% 18%', '12 75% 46%', '18 25% 90%'],
    ['200 40% 96%', '210 30% 16%', '190 80% 44%', '210 26% 90%'],
    ['260 20% 96%', '260 20% 12%', '310 70% 56%', '270 16% 90%'],
    ['120 20% 96%', '140 14% 16%', '110 60% 40%', '130 20% 90%'],
    ['15 35% 96%', '10 20% 14%', '5 70% 52%', '12 22% 90%'],
    ['45 30% 96%', '40 20% 16%', '35 75% 48%', '40 25% 90%'],
    ['195 30% 96%', '200 20% 16%', '205 70% 50%', '200 24% 90%'],
    ['280 30% 96%', '280 22% 16%', '275 70% 50%', '280 24% 90%'],
    ['330 30% 96%', '330 20% 16%', '320 70% 50%', '330 24% 90%']
  ]
  const [surface, foreground, accent, muted] = palette[index % palette.length]
  return {
    id: `${mode}-${index + 1}`,
    name: `${mode} preset ${index + 1}`,
    mode,
    navModel,
    tokens: {
      spacing: `space-${index + 1}`,
      typography: `type-${index + 1}`,
      layout: `layout-${index + 1}`,
      nav: navModel,
      motion: `motion-${(index % 5) + 1}`,
      density: `density-${(index % 3) + 1}`,
      surface: `surface-${(index % 4) + 1}`
    },
    recipes: {
      button: `button-${(index % 5) + 1}`,
      card: `card-${(index % 5) + 1}`,
      list: `list-${(index % 5) + 1}`
    },
    homeLayout: {
      blocks: blockSets[index % blockSets.length]
    },
    cssVars: {
      '--surface': surface,
      '--foreground': foreground,
      '--accent': accent,
      '--muted': muted,
      '--radius-xl': `${20 + index}px`,
      '--radius-lg': `${12 + index}px`,
      '--density': `${1 + (index % 3) * 0.1}`,
      '--nav-model': navModel
    }
  }
}

const modeKeys = [
  'ecommerce',
  'corporate',
  'realestate',
  'saas',
  'blog',
  'onepage',
  'catalog',
  'healthcare',
  'education',
  'restaurant'
]

export const presetRegistry: Record<string, Preset[]> = Object.fromEntries(
  modeKeys.map((mode) => [
    mode,
    Array.from({ length: 10 }, (_, index) => createPreset(mode, index))
  ])
)

export const findPreset = (mode: string, presetId: string) => {
  const presets = presetRegistry[mode] || []
  return presets.find((preset) => preset.id === presetId) || presets[0]
}
