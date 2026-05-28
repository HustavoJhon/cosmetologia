export interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  author?: string;
  tags?: string[];
}

const SITE_NAME = 'Cosmetología Premium';
const SITE_URL = 'https://cosmetologia-premium.com';
const DEFAULT_DESC = 'Centro de cosmetología profesional con tratamientos faciales, corporales y maquillaje de alta gama. Experiencia premium en cuidado estético en CDMX.';
const DEFAULT_IMG = '/images/og-default.jpg';

export function generateSEO(props: SEOProps) {
  const title = props.title ? `${props.title} | ${SITE_NAME}` : `${SITE_NAME} | Centro de Cosmetología Profesional`;
  const description = props.description || DEFAULT_DESC;
  const image = props.image || DEFAULT_IMG;

  return {
    title,
    description,
    canonical: props.canonical || SITE_URL,
    openGraph: {
      type: props.type || 'website',
      locale: 'es_MX',
      siteName: SITE_NAME,
      title,
      description,
      url: props.canonical || SITE_URL,
      images: [{ url: image, width: 1200, height: 630 }],
      ...(props.publishedTime && { article: { publishedTime: props.publishedTime, authors: [props.author || SITE_NAME], tags: props.tags } }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      image,
    },
  };
}

export function generateSchemaBusiness() {
  return {
    '@context': 'https://schema.org',
    '@type': ['HealthAndBeautyBusiness', 'LocalBusiness'],
    name: SITE_NAME,
    description: DEFAULT_DESC,
    url: SITE_URL,
    telephone: '+525512345678',
    email: 'info@cosmetologiapremium.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Presidente Masaryk 123',
      addressLocality: 'Col. Polanco',
      addressRegion: 'CDMX',
      postalCode: '11560',
      addressCountry: 'MX',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 19.4326,
      longitude: -99.1332,
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '20:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '18:00' },
    ],
    image: DEFAULT_IMG,
    priceRange: '$$$',
    sameAs: ['https://instagram.com/cosmetologiapremium', 'https://facebook.com/cosmetologiapremium'],
  };
}
