import { HomeConfig } from '../../layout-engine/HomeComposer'

export const homeConfig: HomeConfig = {
  blocks: [
    { type: 'hero', title: 'onepage hero' },
    { type: 'valueGrid', items: ['onepage value A', 'onepage value B', 'onepage value C'] },
    { type: 'featured', title: 'onepage featured' },
    { type: 'stats' },
    { type: 'testimonial', title: 'onepage stories' },
    { type: 'cta', title: 'Join onepage' },
    { type: 'gallery' },
    { type: 'faq' },
    { type: 'brandStrip' },
    { type: 'newsletter' },
    { type: 'steps' },
    { type: 'footer' }
  ]
}
