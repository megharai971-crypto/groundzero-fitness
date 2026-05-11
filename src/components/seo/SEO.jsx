import { Helmet } from 'react-helmet-async'
import { GYM, SITE_URL } from '../../constants'

export default function SEO({
  title,
  description,
  path = '',
  image = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
}) {
  const fullTitle = title ? `${title} | ${GYM.fullName}` : `${GYM.fullName} — Guwahati`
  const desc =
    description ||
    `${GYM.fullName} in ${GYM.city}, ${GYM.state}. Elite coaching, premium equipment, and a high-energy community focused on strength, discipline, and transformation.`
  const url = `${SITE_URL}${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}
