import type { Metadata } from 'next';
import { experiences } from '@/lib/data';
import { SITE_URL } from '@/lib/site';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const experience = experiences.find((e) => e.slug === slug);
  if (!experience) return { title: 'Experience not found' };
  const title = `${experience.role} at ${experience.company}`;
  const description = experience.achievements[0];
  const url = `${SITE_URL}/experience/${experience.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title: `${title} | Prince Sherathiya`, description },
    twitter: { card: 'summary_large_image', title: `${title} | Prince Sherathiya`, description },
  };
}

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
