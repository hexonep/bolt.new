import { HomeConfig } from '../../layout-engine/HomeComposer'

export const homeConfig: HomeConfig = {
  blocks: [
    { type: 'hero', title: 'blog hero' },
    { type: 'valueGrid', items: ['blog value A', 'blog value B', 'blog value C'] },
    { type: 'featured', title: 'blog featured' },
    { type: 'stats' },
    { type: 'testimonial', title: 'blog stories' },
    { type: 'cta', title: 'Join blog' },
    { type: 'gallery' },
    { type: 'faq' },
    { type: 'brandStrip' },
    { type: 'newsletter' },
    { type: 'steps' },
    { type: 'footer' }
  ]
}
