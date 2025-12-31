import { HomeConfig } from '../../layout-engine/HomeComposer'

export const homeConfig: HomeConfig = {
  blocks: [
    { type: 'hero', title: 'restaurant hero' },
    { type: 'valueGrid', items: ['restaurant value A', 'restaurant value B', 'restaurant value C'] },
    { type: 'featured', title: 'restaurant featured' },
    { type: 'stats' },
    { type: 'testimonial', title: 'restaurant stories' },
    { type: 'cta', title: 'Join restaurant' },
    { type: 'gallery' },
    { type: 'faq' },
    { type: 'brandStrip' },
    { type: 'newsletter' },
    { type: 'steps' },
    { type: 'footer' }
  ]
}
