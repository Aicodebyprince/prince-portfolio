import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Resume of Prince Sherathiya — software engineer and founder of WebTurnerAI, focused on backend systems, workflow automation, operational dashboards and practical AI tools.',
  alternates: { canonical: `${SITE_URL}/resume` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/resume`,
    title: 'Resume | Prince Sherathiya',
    description: 'Resume of Prince Sherathiya — software engineer and founder of WebTurnerAI, focused on backend systems, workflow automation, operational dashboards and practical AI tools.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
