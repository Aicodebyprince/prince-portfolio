
import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Sora } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import ScrollProgress from '@/components/scroll-progress';
import { TransitionProvider } from '@/context/transition-context';
import TransitionScreen from '@/components/transition-screen';

const BASE_URL = SITE_URL;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#04060a',
  colorScheme: 'dark',
};

// Self-hosted via next/font (no render-blocking Google Fonts request).
// Variable names match the --font-body / --font-code custom properties
// already referenced in globals.css, which were previously undefined.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});
const sora = Sora({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-code',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Prince Sherathiya — Backend Engineer / Founder',
    template: '%s | Prince Sherathiya',
  },
  description:
    'Prince Sherathiya is a backend and full-stack software engineer and founder of WebTurnerAI. He builds operational dashboards, workflow automation systems, practical AI tools, and backend APIs for real business operations.',
  keywords: [
    'Prince Sherathiya',
    'WebTurnerAI',
    'backend engineer',
    'full-stack developer',
    'workflow automation',
    'operational dashboards',
    'AI tools developer',
    'Next.js developer',
    'software engineer portfolio',
    'Mumbai software engineer',
  ],
  authors: [{ name: 'Prince Sherathiya', url: BASE_URL }],
  creator: 'Prince Sherathiya',
  publisher: 'Prince Sherathiya',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'Prince Sherathiya — WebTurnerAI',
    title: 'Prince Sherathiya — Backend Engineer / Founder',
    description:
      'Backend systems, workflow automation, operational dashboards, and practical AI tools. Founder of WebTurnerAI.',
    images: [
      {
        url: `${BASE_URL}/p1.png`,
        width: 1870,
        height: 892,
        alt: 'Prince Sherathiya — Backend Engineer / Founder',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prince Sherathiya — Backend Engineer / Founder',
    description:
      'Backend systems, workflow automation, dashboards, and AI tools. Founder of WebTurnerAI.',
    images: [`${BASE_URL}/p1.png`],
    creator: '@princesherathiya',
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Prince Sherathiya',
    url: BASE_URL,
    image: `${BASE_URL}/images/Prince%20sherathiya.png`,
    sameAs: [
      'https://www.linkedin.com/in/princesherathiya/',
      'https://github.com/Aicodebyprince',
    ],
    jobTitle: 'Software Engineer & Founder',
    worksFor: {
      '@type': 'Organization',
      name: 'WebTurnerAI',
      url: 'https://webturnerai.tech',
    },
    description:
      'Backend and full-stack engineer specializing in workflow automation, operational dashboards, and practical AI tools.',
    knowsAbout: [
      'Backend Systems',
      'REST APIs',
      'Workflow Automation',
      'Operational Dashboards',
      'AI Tools',
      'Next.js',
      'Python',
      'Firebase',
    ],
  };

  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable} ${sora.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body text-white bg-black">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <TransitionProvider>
          <ScrollProgress />
          <TransitionScreen />
          <main id="main-content">{children}</main>
          <Toaster />
        </TransitionProvider>
      </body>
    </html>
  );
}
