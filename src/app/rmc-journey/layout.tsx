import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'RMC College Journey',
  description: "Prince Sherathiya's BSc in Information Technology journey at RMC College (2022–2025).",
  alternates: { canonical: `${SITE_URL}/rmc-journey` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/rmc-journey`,
    title: 'RMC College Journey | Prince Sherathiya',
    description: "Prince Sherathiya's BSc in Information Technology journey at RMC College (2022–2025).",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
