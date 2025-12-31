import { Helmet } from 'react-helmet-async'
import { canonicalUrl } from './canonical'

type Props = {
  title?: string
  description?: string
  path?: string
}

export const Head = ({ title, description, path = '/' }: Props) => (
  <Helmet>
    {title ? <title>{title}</title> : null}
    {description ? <meta name="description" content={description} /> : null}
    <link rel="canonical" href={canonicalUrl(path)} />
  </Helmet>
)
