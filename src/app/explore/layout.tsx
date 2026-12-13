import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Explore — Projects, Services & Experience',
  description: "Browse Prince Sherathiya's projects, services, experience, hackathons and journey: backend systems, workflow automation and practical AI tools.",
  alternates: { canonical: `${SITE_URL}/explore` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/explore`,
    title: 'Explore — Projects, Services & Experience | Prince Sherathiya',
    description: "Browse Prince Sherathiya's projects, services, experience, hackathons and journey: backend systems, workflow automation and practical AI tools.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
