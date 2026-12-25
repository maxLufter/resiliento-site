import Link from 'next/link';
import { toolCatalog, type ToolSlug } from '@/lib/tool-catalog';
import { ToolIcon } from './ToolIcon';

export type SpotlightSlug = ToolSlug | 'fit-analyzer' | 'resiliento-hybrid-tracker';

type SpotlightItem = {
  slug: SpotlightSlug;
  href: string;
  title: string;
  description: string;
  tag: string;
  watch?: boolean;
};

const EXTRA_SPOTLIGHT_ITEMS: Record<'fit-analyzer' | 'resiliento-hybrid-tracker', SpotlightItem> = {
  'fit-analyzer': {
    slug: 'fit-analyzer',
    href: '/tools/fit-analyzer',
    title: 'FIT Workout Analyzer & Strava Card',
    description: 'Drop a Garmin Connect .zip or .fit file in your browser to inspect splits and generate a 4:5 or 9:16 Strava PNG card.',
    tag: 'Saved activity analysis',
  },
  'resiliento-hybrid-tracker': {
    slug: 'resiliento-hybrid-tracker',
    href: '/hyrox-tracker',
    title: 'HYROX & Hybrid Tracker',
    description: 'Free standalone Garmin Connect IQ watch app with official weights, Roxzone splits, and Concept2 PM5 BLE.',
    tag: 'Garmin watch app · v1.3.4',
    watch: true,
  },
};

function resolveSpotlightItem(slug: SpotlightSlug): SpotlightItem {
  if (slug === 'fit-analyzer' || slug === 'resiliento-hybrid-tracker') {
    return EXTRA_SPOTLIGHT_ITEMS[slug];
  }
  const tool = toolCatalog.find(t => t.slug === slug)!;
  return { ...tool, href: `/tools/${tool.slug}` };
}

export function ToolsSpotlight({ slugs = ['hyrox-pace-calculator', 'fit-analyzer', 'race-nutrition-calculator'] }: { slugs?: SpotlightSlug[] }) {
  return <section className="border-b border-border py-16 sm:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
        <div><p className="text-xs font-mono text-brand uppercase tracking-widest mb-3">Free to use. No signup.</p>
          <h2 className="text-3xl sm:text-4xl text-white font-bold tracking-tight">Plan your next session or race.</h2></div>
        <Link href="/tools" className="text-sm text-brand hover:underline underline-offset-4">All training tools</Link>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {slugs.map(resolveSpotlightItem).map(tool => <Link key={tool.slug} href={tool.href} className={`group rounded-xl border border-border bg-surface/50 p-6 transition-colors ${tool.watch ? 'hover:border-[#FFED00]/60' : 'hover:border-brand/60'}`}>
          <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border ${tool.watch ? 'border-[#FFED00]/25 bg-[#FFED00]/10 text-[#FFED00]' : 'border-brand/20 bg-brand/10 text-brand'}`}><ToolIcon slug={tool.slug} /></div>
          <span className={`text-sm ${tool.watch ? 'text-[#FFED00]' : 'text-brand'}`}>{tool.tag}</span>
          <h3 className={`mt-4 mb-3 text-xl font-bold text-white transition-colors ${tool.watch ? 'group-hover:text-[#FFED00]' : 'group-hover:text-brand'}`}>{tool.title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{tool.description}</p>
          <span className={`mt-6 inline-block text-sm ${tool.watch ? 'text-[#FFED00]' : 'text-brand'}`}>Open tool</span>
        </Link>)}
      </div>
    </div>
  </section>;
}
