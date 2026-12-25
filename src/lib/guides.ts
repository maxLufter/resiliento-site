export type GuideEntry = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  published: string;
  image: string;
  imageAlt: string;
  highlight?: 'yellow' | 'brand';
};

export const guidesCatalog: GuideEntry[] = [
  {
    slug: 'how-to-track-hyrox-on-garmin',
    title: 'How to Track a HYROX Race on a Garmin Watch',
    description:
      'Compare native manual laps, Garmin Connect custom workouts, and dedicated Connect IQ tracking — with exact settings for Sled Push, Roxzone, and Concept2 PM5.',
    category: 'Garmin & Watch Setup',
    readTime: '6 min read',
    published: '2026-12-25',
    image: '/hybrid-tracker/hero-banner.jpg',
    imageAlt: 'Garmin watch displaying live HYROX stage telemetry beside an athlete rowing',
    highlight: 'yellow',
  },
  {
    slug: 'how-to-log-hyrox-on-strava',
    title: 'How to Log HYROX on Strava (Hybrid Racing & Split Cards)',
    description:
      'Switch Garmin uploads to Strava Hybrid Racing, export your original .zip from Garmin Connect Web, avoid duplicate FIT errors, and generate a clean split card.',
    category: 'Strava & FIT Analysis',
    readTime: '5 min read',
    published: '2026-12-25',
    image: '/hybrid-tracker/card-05-stats.png',
    imageAlt: 'Post-workout watch analytics and Strava share card workflow',
    highlight: 'brand',
  },
  {
    slug: 'hyrox-weights-and-pacing-chart',
    title: 'HYROX Weights by Division & Realistic Pacing Splits',
    description:
      'Official Singles and Doubles station weights for all 7 divisions plus 1:05, 1:15, and 1:30 pacing breakdowns across 8 × 1 km runs, 8 stations, and Roxzone.',
    category: 'Race Pacing & Rules',
    readTime: '6 min read',
    published: '2026-12-25',
    image: '/hybrid-tracker/card-03-race.png',
    imageAlt: 'Garmin race setup card showing HYROX division weights and Roxzone options',
    highlight: 'yellow',
  },
  {
    slug: 'hyrox-world-triathlon',
    title: 'HYROX & World Triathlon: The Olympic Pathway & Hybrid Crossover',
    description:
      'What the World Triathlon and HYROX partnership means for future Olympic ambitions, the Ultimate/Fast/Ultra formats, and why pro triathletes and marathoners are crossing into hybrid racing.',
    category: 'Hybrid Racing · Governance',
    readTime: '7 min read',
    published: '2026-12-25',
    image: '/media/brand/hero-4sport.jpg',
    imageAlt: 'Athletes training across swim, bike, run, and hybrid strength',
    highlight: 'brand',
  },
];
