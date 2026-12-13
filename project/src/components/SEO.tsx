import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  schema?: object;
  noIndex?: boolean;
}

const SITE_NAME = 'هتل باغ سرهنگ بابل';
const DEFAULT_IMAGE = '/images/hotel/eghamat-14.jpg';
const SITE_URL = 'https://baghesarhang.ir';

export default function SEO({
  title,
  description,
  canonical,
  ogImage = DEFAULT_IMAGE,
  ogType = 'website',
  schema,
  noIndex = false,
}: SEOProps) {
  const fullTitle = title
    ? title.includes('هتل باغ سرهنگ')
      ? title
      : `${title} | ${SITE_NAME}`
    : SITE_NAME;
  const fullUrl = canonical ? new URL(canonical, `${SITE_URL}/`).toString() : `${SITE_URL}/`;
  const imageUrl = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta name="robots" content={noIndex ? 'noindex, follow' : 'index, follow'} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="fa_IR" />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={imageUrl} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={imageUrl} />

      {/* Schema.org JSON-LD */}
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
}

export function buildHotelSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: 'هتل باغ سرهنگ بابل',
    description:
      'هتلی اقتصادی در دل فضای جنگلی بابل با تمرکز بر تمیزی، رفتار خوب و موقعیت مکانی عالی',
    url: SITE_URL,
    telephone: '+989112106640',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'روستای درونکلا شرقی، بابل کنار، ابتدای مسیر ورودی پارک جنگلی بزچفت',
      addressLocality: 'بابل',
      addressRegion: 'مازندران',
      addressCountry: 'IR',
    },
    checkinTime: '14:00',
    checkoutTime: '12:00',
    numberOfRooms: 9,
    amenityFeature: [
      'پارکینگ',
      'رستوران',
      'لابی',
      'پذیرش ۲۴ ساعته',
      'چایخانه سنتی',
      'لاندری',
      'صبحانه',
    ].map((name) => ({
      '@type': 'LocationFeatureSpecification',
      name,
      value: true,
    })),
    image: `${SITE_URL}/images/hotel/eghamat-14.jpg`,
    sameAs: ['https://www.instagram.com/baghesarhang'],
  };
}

export function buildRoomSchema(room: {
  name: string;
  description: string;
  capacity: number;
  images: string[];
  slug: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HotelRoom',
    name: `${room.name} - هتل باغ سرهنگ بابل`,
    description: room.description,
    image: room.images.map((img) =>
      img.startsWith('http') ? img : `${SITE_URL}${img}`
    ),
    url: `${SITE_URL}/rooms/${room.slug}`,
    occupancy: {
      '@type': 'QuantitativeValue',
      maxValue: room.capacity,
    },
    containedInPlace: {
      '@type': 'Hotel',
      name: 'هتل باغ سرهنگ بابل',
      url: SITE_URL,
    },
  };
}

export function buildArticleSchema(article: {
  title: string;
  excerpt: string;
  date: string;
  slug: string;
  image: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Organization',
      name: 'هتل باغ سرهنگ بابل',
    },
    publisher: {
      '@type': 'Organization',
      name: 'هتل باغ سرهنگ بابل',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
    image: article.image.startsWith('http')
      ? article.image
      : `${SITE_URL}${article.image}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/magazine/${article.slug}`,
    },
  };
}

export function buildFAQSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
