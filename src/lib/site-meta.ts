export interface SiteMeta {
  name: string;
  summary: string;
  /** Path under public/ used for OG/Twitter/JSON-LD profile image. */
  profileImage: string;
}

export const siteMeta: SiteMeta = {
  name: 'AI Simplified',
  summary:
    'AI Simplified by Succhu makes artificial intelligence simple, practical, and accessible for everyone.',
  profileImage: '/profile.jpg',
};

/** Absolute URL for the site profile / social preview image. */
export function siteProfileImageUrl(siteOrigin?: string): string {
  const origin = (siteOrigin || import.meta.env.VITE_PUBLIC_URL || '').replace(/\/$/, '');
  if (/^https?:\/\//i.test(origin)) {
    return `${origin}${siteMeta.profileImage}`;
  }
  return siteMeta.profileImage;
}
