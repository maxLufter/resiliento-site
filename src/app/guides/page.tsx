import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { GuideIcon } from '@/components/GuideIcons';
import { guidesCatalog } from '@/lib/guides';
import { BreadcrumbJsonLd } from '@/components/StructuredData';
import { ToolsSpotlight } from '@/components/ToolsSpotlight';

const url = 'https://resiliento.app/guides';
const title = 'HYROX, Garmin & Hybrid Training Guides';
const description =
  'Step-by-step field guides with real screenshots, official HYROX weight charts, Garmin race setup checklists, and Strava Hybrid Racing workflows.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/guides' },
  openGraph: {
    title,
    description,
    url,
    type: 'website',
    images: ['/hybrid-tracker/hero-banner.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/hybrid-tracker/hero-banner.jpg'],
  },
};

export default function GuidesHubPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: guidesCatalog.length,
      itemListElement: guidesCatalog.map((guide, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: guide.title,
        url: `${url}/${guide.slug}`,
      })),
    },
  };

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, '\\u003c') }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: 'https://resiliento.app' },
          { name: 'Guides', url },
        ]}
      />

      <section className="relative overflow-hidden border-b border-border bg-black px-5 pb-16 pt-36 sm:px-8 sm:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-brand/[0.06] blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-6 h-px w-full max-w-md bg-gradient-to-r from-brand/60 via-white/10 to-transparent" />
          <div className="mb-5 flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-brand">
              <GuideIcon name="book-index" size={15} />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-brand">
              Field guides · Reference charts
            </span>
          </div>
          <h1 className="max-w-3xl font-montserrat text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Practical training <span className="text-brand">guides.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            No filler. Step-by-step setup guides, official race reference charts, and post-workout workflows built directly around our free training tools.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-[#030505] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
          {guidesCatalog.map((guide, index) => {
            const isYellow = guide.highlight === 'yellow';
            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-[#070a09] transition-all duration-300 hover:-translate-y-0.5 ${
                  isYellow ? 'hover:border-[#FFED00]/50' : 'hover:border-brand/50'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                    isYellow
                      ? 'bg-gradient-to-r from-[#FFED00] via-[#FFED00]/50 to-transparent'
                      : 'bg-gradient-to-r from-brand via-brand/50 to-transparent'
                  }`}
                />
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-black">
                  <Image
                    src={guide.image}
                    alt={guide.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070a09]/85 via-transparent to-transparent" />
                  <span
                    className={`absolute bottom-3 left-4 rounded border px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.2em] backdrop-blur-sm ${
                      isYellow
                        ? 'border-[#FFED00]/35 bg-black/75 text-[#FFED00]'
                        : 'border-brand/35 bg-black/75 text-brand'
                    }`}
                  >
                    0{index + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        isYellow
                          ? 'border-[#FFED00]/30 bg-[#FFED00]/10 text-[#FFED00]'
                          : 'border-brand/30 bg-brand/10 text-brand'
                      }`}
                    >
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums text-slate-400">
                      <GuideIcon name="chronograph" size={13} />
                      {guide.readTime}
                    </span>
                  </div>

                  <h2
                    className={`font-montserrat text-xl font-bold leading-snug text-white transition-colors sm:text-2xl ${
                      isYellow ? 'group-hover:text-[#FFED00]' : 'group-hover:text-brand'
                    }`}
                  >
                    {guide.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400 sm:text-base">
                    {guide.description}
                  </p>
                  <div
                    className={`mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider ${
                      isYellow ? 'text-[#FFED00]' : 'text-brand'
                    }`}
                  >
                    Read guide
                    <GuideIcon
                      name="arrow-ne"
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <ToolsSpotlight slugs={['hyrox-pace-calculator', 'fit-analyzer', 'resiliento-hybrid-tracker']} />
    </div>
  );
}
