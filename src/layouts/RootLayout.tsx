import { Helmet } from '@dr.pogodin/react-helmet';
import { type ReactElement } from 'react';
import { ScrollRestoration } from 'react-router';

import HomepageSameAsJsonLd from '@/components/HomepageSameAsJsonLd';
import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import Website from '@/layouts/Website';
import { siteMeta, siteProfileImageUrl } from '@/lib/site-meta';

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
  const profileImage = siteProfileImageUrl();

  return (
    <Website>
      <Helmet>
        <title>{siteMeta.name}</title>
        <meta name="description" content={siteMeta.summary} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteMeta.name} />
        <meta property="og:title" content={siteMeta.name} />
        <meta property="og:description" content={siteMeta.summary} />
        <meta property="og:image" content={profileImage} />
        <meta property="og:image:alt" content={`${siteMeta.name} profile`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={siteMeta.name} />
        <meta name="twitter:description" content={siteMeta.summary} />
        <meta name="twitter:image" content={profileImage} />
        <meta name="twitter:image:alt" content={`${siteMeta.name} profile`} />
        <link rel="image_src" href={profileImage} />
      </Helmet>
      <HomepageSameAsJsonLd />
      <ScrollRestoration />
      <Header />
      {children}
      <Footer />
    </Website>
  );
}
