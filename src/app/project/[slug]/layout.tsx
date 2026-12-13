import type { Metadata } from 'next';
import { projects } from '@/lib/data';
import { SITE_URL } from '@/lib/site';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Project not found' };
  const url = `${SITE_URL}/project/${project.slug}`;
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: `${project.title} | Prince Sherathiya`,
      description: project.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Prince Sherathiya`,
      description: project.description,
    },
  };
}

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
