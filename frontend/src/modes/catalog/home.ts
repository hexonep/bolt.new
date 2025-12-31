import { HomeConfig } from '../../layout-engine/HomeComposer'

export const homeConfig: HomeConfig = {
  blocks: [
    { type: 'hero', title: 'catalog hero' },
    { type: 'valueGrid', items: ['catalog value A', 'catalog value B', 'catalog value C'] },
    { type: 'featured', title: 'catalog featured' },
    { type: 'stats' },
    { type: 'testimonial', title: 'catalog stories' },
    { type: 'cta', title: 'Join catalog' },
    { type: 'gallery' },
    { type: 'faq' },
    { type: 'brandStrip' },
    { type: 'newsletter' },
    { type: 'steps' },
    { type: 'footer' }
  ]
}
