import { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase';

const baseUrl = process.env.FRONTEND_URL || 'https://www.plater.live';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fetch restaurants from Supabase
  const { data: restaurants, error } = await supabase
    .from('Restaurant')
    .select('publicId, updatedAt')
    .eq('isActive', true);

  if (error) {
    console.error('Sitemap fetch error:', error);
  }

  const restaurantUrls = (restaurants || []).map((r) => ({
    url: `${baseUrl}/r/${r.publicId}`,
    lastModified: new Date(r.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  // Static routes
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/pages/about`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pages/contact`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pages/careers`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pages/pricing`, // Assuming pricing page exists or will be added
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
  ];

  return [...staticRoutes, ...restaurantUrls];
}
