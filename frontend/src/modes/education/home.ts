import { HomeConfig } from '../../layout-engine/HomeComposer'

export const homeConfig: HomeConfig = {
  blocks: [
    { type: 'hero', title: 'education hero' },
    { type: 'valueGrid', items: ['education value A', 'education value B', 'education value C'] },
    { type: 'featured', title: 'education featured' },
    { type: 'stats' },
    { type: 'testimonial', title: 'education stories' },
    { type: 'cta', title: 'Join education' },
    { type: 'gallery' },
    { type: 'faq' },
    { type: 'brandStrip' },
    { type: 'newsletter' },
    { type: 'steps' },
    { type: 'footer' }
  ]
}
