import { HomeConfig } from '../../layout-engine/HomeComposer'

export const homeConfig: HomeConfig = {
  blocks: [
    { type: 'hero', title: 'realestate hero' },
    { type: 'valueGrid', items: ['realestate value A', 'realestate value B', 'realestate value C'] },
    { type: 'featured', title: 'realestate featured' },
    { type: 'stats' },
    { type: 'testimonial', title: 'realestate stories' },
    { type: 'cta', title: 'Join realestate' },
    { type: 'gallery' },
    { type: 'faq' },
    { type: 'brandStrip' },
    { type: 'newsletter' },
    { type: 'steps' },
    { type: 'footer' }
  ]
}
