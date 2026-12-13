import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { projects, experiences } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/resume`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/explore`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/mithibai-journey`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/rmc-journey`, changeFrequency: 'monthly', priority: 0.6 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects
    .filter((project) => project.slug)
    .map((project) => ({
      url: `${SITE_URL}/project/${project.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  const experienceRoutes: MetadataRoute.Sitemap = experiences.map((experience) => ({
    url: `${SITE_URL}/experience/${experience.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...experienceRoutes];
}
