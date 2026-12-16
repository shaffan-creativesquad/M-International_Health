// Site-wide settings for M Global Health, Inc.
export const DOMAIN = 'https://minternationalhealthinc.com'
export const INSTAGRAM = 'https://www.instagram.com/m.international.health.inc'

export const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'M Global Health, Inc.',
  alternateName: 'M Global Health, Inc.',
  url: DOMAIN + '/',
  logo: DOMAIN + '/assets/img/logo-mark.svg',
  description:
    'Private concierge in China — Business, Lifestyle and Health. Curated business connections, premium lifestyle experiences and world-class healthcare, all arranged with a dedicated bilingual team.',
  sameAs: [INSTAGRAM],
}

export function pushDataLayer(obj) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(obj)
}

// Opens the cookie banner from anywhere (footer and privacy policy links).
export function openCookieSettings(e) {
  if (e) e.preventDefault()
  window.dispatchEvent(new Event('open-cookie-settings'))
}
