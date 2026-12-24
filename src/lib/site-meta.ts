export interface SiteMeta {
  name: string;
  summary: string;
  /** Path under public/ used for JSON-LD logo / profile image. */
  profileImage: string;
  /** Path under public/ used for Open Graph / WhatsApp / Twitter previews. */
  ogImage: string;
  ogImageWidth: number;
  ogImageHeight: number;
}

export const siteMeta: SiteMeta = {
  name: 'AI Simplified',
  summary:
    'AI Simplified by Succhu makes artificial intelligence simple, practical, and accessible for everyone.',
  profileImage: '/profile.jpg',
  ogImage: '/og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
};

/** Absolute URL for a public/ asset, based on the live site origin when available. */
export function absoluteSiteAssetUrl(path: string, siteOrigin?: string): string {
  const asset = path.startsWith('/') ? path : `/${path}`;
  const origin = (siteOrigin || import.meta.env.VITE_PUBLIC_URL || '').replace(/\/$/, '');
  if (/^https?:\/\//i.test(origin)) {
    return `${origin}${asset}`;
  }
  return asset;
}

/** Absolute URL for the site profile / JSON-LD image. */
export function siteProfileImageUrl(siteOrigin?: string): string {
  return absoluteSiteAssetUrl(siteMeta.profileImage, siteOrigin);
}

/** Absolute URL for WhatsApp / Open Graph / Twitter share previews. */
export function siteOgImageUrl(siteOrigin?: string): string {
  return absoluteSiteAssetUrl(siteMeta.ogImage, siteOrigin);
}
