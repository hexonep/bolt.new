import { HomeConfig } from '../../layout-engine/HomeComposer'

export const homeConfig: HomeConfig = {
  blocks: [
    { type: 'hero', title: 'corporate hero' },
    { type: 'valueGrid', items: ['corporate value A', 'corporate value B', 'corporate value C'] },
    { type: 'featured', title: 'corporate featured' },
    { type: 'stats' },
    { type: 'testimonial', title: 'corporate stories' },
    { type: 'cta', title: 'Join corporate' },
    { type: 'gallery' },
    { type: 'faq' },
    { type: 'brandStrip' },
    { type: 'newsletter' },
    { type: 'steps' },
    { type: 'footer' }
  ]
}
