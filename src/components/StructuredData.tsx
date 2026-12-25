export const OrganizationJsonLd = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "RESILIENTO",
    "url": "https://resiliento.app",
    "logo": "https://resiliento.app/favicon.svg",
    "sameAs": [
      // Add social links if available, e.g., "https://twitter.com/resiliento"
    ]
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

export const WebSiteJsonLd = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "RESILIENTO",
    "alternateName": ["Resiliento", "RESILIENTO App"],
    "url": "https://resiliento.app/",
    "description": "The adaptive training app for modern athletes. Unifying triathlon, running, HYROX, strength, mobility, and recovery into one dynamic system."
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

export const SoftwareApplicationJsonLd = ({
  sport,
  specificDescription,
  name,
  url,
}: {
  sport?: string;
  specificDescription?: string;
  name?: string;
  url?: string;
}) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": name || (sport ? `RESILIENTO | ${sport}` : "RESILIENTO Adaptive Training Planner"),
    "applicationCategory": "HealthAndFitnessApplication",
    "operatingSystem": "Web",
    "url": url || (sport ? `https://resiliento.app/${sport.toLowerCase()}` : "https://resiliento.app"),
    "description": specificDescription || "The adaptive training planner for hybrid athletes.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "availability": "https://schema.org/PreOrder"
    }
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

export const FAQJsonLd = ({ faqs }: { faqs: { question: string; answer: string }[] }) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

export const ArticleJsonLd = ({
  headline,
  description,
  url,
  image,
  datePublished,
  dateModified,
}: {
  headline: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified?: string;
}) => {
  const absoluteImage = image.startsWith("http") ? image : `https://resiliento.app${image}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": headline,
    "description": description,
    "url": url,
    "image": [absoluteImage],
    "datePublished": datePublished,
    "dateModified": dateModified || datePublished,
    "mainEntityOfPage": { "@type": "WebPage", "@id": url },
    "author": {
      "@type": "Organization",
      "name": "RESILIENTO",
      "url": "https://resiliento.app",
    },
    "publisher": {
      "@type": "Organization",
      "name": "RESILIENTO",
      "url": "https://resiliento.app",
      "logo": {
        "@type": "ImageObject",
        "url": "https://resiliento.app/favicon.svg",
      },
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
};

export const BreadcrumbJsonLd = ({ items }: { items: { name: string; url: string }[] }) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};
