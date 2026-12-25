import { Helmet } from '@dr.pogodin/react-helmet';
import { type ReactElement } from 'react';
import { ScrollRestoration } from 'react-router';

import HomepageSameAsJsonLd from '@/components/HomepageSameAsJsonLd';
import SiteFX from '@/components/three-d/SiteFX';
import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import Website from '@/layouts/Website';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';

/**
 * Root layout component that wraps all pages with consistent header and footer.
 *
 * To customize the header or footer, directly edit the Header.tsx and Footer.tsx
 * files in the layouts/parts directory.
 *
 * Site-wide <title> and <meta> live in the <Helmet> below. Individual pages can
 * override them by rendering their own <Helmet> — last-mounted wins.
 */
interface RootLayoutProps {
  children: ReactElement;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);

  return (
    <Website className="relative isolate">
      <Helmet>
        <title>{siteMeta.name}</title>
        <meta name="description" content={siteMeta.summary} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteMeta.name} />
        <meta property="og:title" content={siteMeta.name} />
        <meta property="og:description" content={siteMeta.summary} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:secure_url" content={ogImage} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta property="og:image:alt" content={`${siteMeta.name} profile`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={siteMeta.name} />
        <meta name="twitter:description" content={siteMeta.summary} />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:image:alt" content={`${siteMeta.name} profile`} />
        <link rel="image_src" href={ogImage} />
      </Helmet>
      <HomepageSameAsJsonLd />
      <ScrollRestoration />
      <SiteFX />
      <Header />
      {children}
      <Footer />
    </Website>
  );
}
