import { HomeConfig } from '../../layout-engine/HomeComposer'

export const homeConfig: HomeConfig = {
  blocks: [
    { type: 'hero', title: 'healthcare hero' },
    { type: 'valueGrid', items: ['healthcare value A', 'healthcare value B', 'healthcare value C'] },
    { type: 'featured', title: 'healthcare featured' },
    { type: 'stats' },
    { type: 'testimonial', title: 'healthcare stories' },
    { type: 'cta', title: 'Join healthcare' },
    { type: 'gallery' },
    { type: 'faq' },
    { type: 'brandStrip' },
    { type: 'newsletter' },
    { type: 'steps' },
    { type: 'footer' }
  ]
}
