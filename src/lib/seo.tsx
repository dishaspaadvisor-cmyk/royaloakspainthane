import { useEffect } from 'react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { SITE_CONFIG } from '../data/siteConfig';

export interface PageSEOProps {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
  image?: string;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageSEO({ title, description, path, noindex = false, ogType = 'website', image }: PageSEOProps) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonical = `${SITE_CONFIG.primaryDomain}${cleanPath === '/' ? '' : cleanPath}`;
    const resolvedImage = image
      ? `${SITE_CONFIG.primaryDomain}${image}`
      : `${SITE_CONFIG.primaryDomain}${SITE_CONFIG.images.hero}`;

    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setCanonicalLink(canonical);

    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonical);
    setMetaTag('property', 'og:image', resolvedImage);
    setMetaTag('property', 'og:site_name', SITE_CONFIG.brandName);
    setMetaTag('property', 'og:locale', SITE_CONFIG.defaultLocale);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', resolvedImage);
  }, [title, description, path, noindex, ogType, image]);
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BUSINESS_INFO.name,
    url: SITE_CONFIG.primaryDomain,
    email: BUSINESS_INFO.contact.email,
    telephone: BUSINESS_INFO.contact.primaryPhone,
    sameAs: [...SITE_CONFIG.legacyDomains],
  };
}

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'DaySpa',
    name: BUSINESS_INFO.name,
    url: SITE_CONFIG.primaryDomain,
    telephone: BUSINESS_INFO.contact.primaryPhone,
    email: BUSINESS_INFO.contact.email,
    hasMap: BUSINESS_INFO.maps.googleMapsSearchUrl,
    sameAs: [BUSINESS_INFO.maps.googleMapsSearchUrl, ...SITE_CONFIG.legacyDomains],
    image: `${SITE_CONFIG.primaryDomain}${SITE_CONFIG.images.hero}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${BUSINESS_INFO.primaryAddress.line1}, ${BUSINESS_INFO.primaryAddress.landmark}`,
      addressLocality: 'Thane',
      addressRegion: 'Maharashtra',
      postalCode: BUSINESS_INFO.primaryAddress.postalCode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_INFO.maps.coordinates.latitude,
      longitude: BUSINESS_INFO.maps.coordinates.longitude,
    },
    openingHours: BUSINESS_INFO.hours.schemaHours,
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Private Enclosed Treatment Suites', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'In-Suite Warm Showers', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Sanitized Private Jacuzzi Suite', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Fresh Single-Guest Linens', value: true },
    ],
    areaServed: [
      'Thane West',
      'Manpada',
      'Dhokali',
      'Ghodbunder Road',
      'Majiwada',
      'Kapurbawdi',
      'Hiranandani Estate',
      'Waghbil',
      'Kasarvadavali',
      'Kolshet',
      'Panch Pakhadi',
    ],
  };
}

export function buildServiceCatalogSchema(items: { name: string; slug: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Royal Oak Spa Thane Treatments',
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: `${SITE_CONFIG.primaryDomain}/services/${item.slug}`,
    })),
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.primaryDomain}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  slug: string;
  category: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: params.category,
    name: params.name,
    description: params.description,
    url: `${SITE_CONFIG.primaryDomain}/services/${params.slug}`,
    provider: {
      '@type': 'DaySpa',
      name: BUSINESS_INFO.name,
      url: SITE_CONFIG.primaryDomain,
    },
    areaServed: {
      '@type': 'City',
      name: 'Thane',
    },
  };
}

export function buildFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
