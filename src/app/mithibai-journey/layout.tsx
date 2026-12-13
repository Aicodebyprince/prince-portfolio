import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Mithibai College Journey',
  description: "Prince Sherathiya's MSc in Computer Science journey at Mithibai College (2025–2027).",
  alternates: { canonical: `${SITE_URL}/mithibai-journey` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/mithibai-journey`,
    title: 'Mithibai College Journey | Prince Sherathiya',
    description: "Prince Sherathiya's MSc in Computer Science journey at Mithibai College (2025–2027).",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
