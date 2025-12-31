import { HomeConfig } from '../../layout-engine/HomeComposer'

export const homeConfig: HomeConfig = {
  blocks: [
    { type: 'hero', title: 'saas hero' },
    { type: 'valueGrid', items: ['saas value A', 'saas value B', 'saas value C'] },
    { type: 'featured', title: 'saas featured' },
    { type: 'stats' },
    { type: 'testimonial', title: 'saas stories' },
    { type: 'cta', title: 'Join saas' },
    { type: 'gallery' },
    { type: 'faq' },
    { type: 'brandStrip' },
    { type: 'newsletter' },
    { type: 'steps' },
    { type: 'footer' }
  ]
}
