import { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  const today = '2026-11-04';
  const toolsUpdate = '2026-11-05';
  const releaseDate = '2026-12-25';
  const staticDate = '2025-12-01';

  return [
    { url: 'https://resiliento.app/tools/fit-analyzer', lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://resiliento.app/guides', lastModified: releaseDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: 'https://resiliento.app/guides/how-to-track-hyrox-on-garmin', lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://resiliento.app/guides/how-to-log-hyrox-on-strava', lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://resiliento.app/guides/hyrox-weights-and-pacing-chart', lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://resiliento.app/guides/hyrox-world-triathlon', lastModified: releaseDate, changeFrequency: 'monthly', priority: 0.7 },
    {
      url: 'https://resiliento.app',
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://resiliento.app/ai-training-coach',
      lastModified: '2026-12-18',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://resiliento.app/season-planner',
      lastModified: '2026-12-18',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://resiliento.app/waitlist',
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://resiliento.app/hybrid-training-engine',
      lastModified: releaseDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://resiliento.app/adaptive-training-planner',
      lastModified: releaseDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://resiliento.app/mobility-for-hybrid-athletes',
      lastModified: releaseDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://resiliento.app/hyrox',
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://resiliento.app/triathlon',
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://resiliento.app/running',
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: 'https://resiliento.app/impressum',
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: 'https://resiliento.app/privacy',
      lastModified: today,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: 'https://resiliento.app/hyrox-tracker',
      lastModified: releaseDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://resiliento.app/tools',
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://resiliento.app/tools/triathlon-pace-predictor',
      lastModified: toolsUpdate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://resiliento.app/tools/tss-estimator',
      lastModified: toolsUpdate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://resiliento.app/tools/hybrid-split-builder',
      lastModified: toolsUpdate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://resiliento.app/tools/hyrox-pace-calculator',
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://resiliento.app/tools/optimal-tyre-pressure',
      lastModified: toolsUpdate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://resiliento.app/tools/running-pace-calculator',
      lastModified: toolsUpdate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://resiliento.app/tools/triathlon-checklist',
      lastModified: toolsUpdate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://resiliento.app/tools/race-nutrition-calculator',
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://resiliento.app/tools/hr-zones-calculator',
      lastModified: releaseDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]
}
