// Single source of truth for the site's public URL.
// Defaults to the verified live deployment. When a custom domain is
// connected and serving this site, set NEXT_PUBLIC_SITE_URL to it
// (e.g. https://princesherathiya.com) in the hosting environment and
// redeploy — canonical, Open Graph, sitemap and robots all follow.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://princebuilds.vercel.app'
).replace(/\/$/, '');
