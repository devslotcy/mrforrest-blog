/**
 * JSON-LD Structured Data Components for SEO
 */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mhforrest.com';

// Website Schema - for homepage
export function WebsiteJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'MH Forrest',
    description: 'Personal portal of MH Forrest. A structured map of domains and a growing library of long-form thinking on systems, strategy, AI, and execution.',
    url: siteUrl,
    author: {
      '@type': 'Person',
      name: 'MH Forrest',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/thinking?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// Person Schema - for about page or global
export function PersonJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'MH Forrest',
    url: siteUrl,
    sameAs: [
      // Add social profiles when available
      // 'https://twitter.com/mhforrest',
      // 'https://linkedin.com/in/mhforrest',
    ],
    jobTitle: 'Strategic Consultant & Systems Designer',
    knowsAbout: [
      'Strategic Thinking',
      'Systems Design',
      'Artificial Intelligence',
      'Technology',
      'Entrepreneurship',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// Breadcrumb Schema
interface BreadcrumbItem {
  name: string;
  href: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.href}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
