import { HomeConfig } from '../../layout-engine/HomeComposer'

export const homeConfig: HomeConfig = {
  blocks: [
    { type: 'hero', title: 'ecommerce hero' },
    { type: 'valueGrid', items: ['ecommerce value A', 'ecommerce value B', 'ecommerce value C'] },
    { type: 'featured', title: 'ecommerce featured' },
    { type: 'stats' },
    { type: 'testimonial', title: 'ecommerce stories' },
    { type: 'cta', title: 'Join ecommerce' },
    { type: 'gallery' },
    { type: 'faq' },
    { type: 'brandStrip' },
    { type: 'newsletter' },
    { type: 'steps' },
    { type: 'footer' }
  ]
}
