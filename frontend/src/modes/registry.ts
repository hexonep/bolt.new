import { homeConfig as ecommerceHome } from './ecommerce/home'
import { homeConfig as corporateHome } from './corporate/home'
import { homeConfig as realestateHome } from './realestate/home'
import { homeConfig as saasHome } from './saas/home'
import { homeConfig as blogHome } from './blog/home'
import { homeConfig as onepageHome } from './onepage/home'
import { homeConfig as catalogHome } from './catalog/home'
import { homeConfig as healthcareHome } from './healthcare/home'
import { homeConfig as educationHome } from './education/home'
import { homeConfig as restaurantHome } from './restaurant/home'
import { EcommerceLanding } from './ecommerce/routes'
import { CorporateLanding } from './corporate/routes'
import { RealestateLanding } from './realestate/routes'
import { SaasLanding } from './saas/routes'
import { BlogLanding } from './blog/routes'
import { OnepageLanding } from './onepage/routes'
import { CatalogLanding } from './catalog/routes'
import { HealthcareLanding } from './healthcare/routes'
import { EducationLanding } from './education/routes'
import { RestaurantLanding } from './restaurant/routes'

export const modeRegistry = {
  ecommerce: { home: ecommerceHome, landing: EcommerceLanding },
  corporate: { home: corporateHome, landing: CorporateLanding },
  realestate: { home: realestateHome, landing: RealestateLanding },
  saas: { home: saasHome, landing: SaasLanding },
  blog: { home: blogHome, landing: BlogLanding },
  onepage: { home: onepageHome, landing: OnepageLanding },
  catalog: { home: catalogHome, landing: CatalogLanding },
  healthcare: { home: healthcareHome, landing: HealthcareLanding },
  education: { home: educationHome, landing: EducationLanding },
  restaurant: { home: restaurantHome, landing: RestaurantLanding }
}
