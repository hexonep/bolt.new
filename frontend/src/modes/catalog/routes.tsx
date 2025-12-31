import { HomeComposer } from '../../layout-engine/HomeComposer'
import { homeConfig } from './home'
import { ModeHeader } from './ui'

export const CatalogLanding = () => (
  <div className="grid gap-6">
    <ModeHeader />
    <HomeComposer config={homeConfig} />
  </div>
)
