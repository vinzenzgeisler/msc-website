import { Helmet } from 'react-helmet-async';
import { SEO } from '@/components/layout/SEO';
import { useLanguage } from '@/i18n/LanguageContext';
import { SITE_URL } from '@/lib/seo';
import { WRAPPED_PATH, wrappedConfig } from '@/features/wrapped-2026/config';
import { wrappedCopy } from '@/features/wrapped-2026/content';
import { WrappedExperience } from '@/features/wrapped-2026/WrappedExperience';
import NotFound from './NotFound';

const OG_IMAGE = `${SITE_URL}/wrapped/2026/og.jpg`;
const PAGE_URL = `${SITE_URL}${WRAPPED_PATH}`;
const SITE_NAME = 'MSC Oberlausitzer Dreiländereck e.V.';

/** Gleicher Inhalt wie in scripts/generate-static-social-pages.mjs. */
const articleSchema = (description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'MSC Wrapped 2026',
  description,
  image: [OG_IMAGE],
  datePublished: '2026-12-23',
  mainEntityOfPage: PAGE_URL,
  author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
});

export default function Wrapped2026Page() {
  const { locale } = useLanguage();
  const { seo } = wrappedCopy[locale];
  if (!wrappedConfig.enabled) return <NotFound />;
  return (
    <>
      <SEO title={seo.title} description={seo.description} canonicalPath={WRAPPED_PATH} ogType="article" structuredData={articleSchema(seo.description)} />
      {/* Überschreibt das Vereinslogo, das SEO sonst als Vorschaubild setzt. */}
      <Helmet>
        <meta property="og:title" content="MSC Wrapped 2026" />
        <meta name="twitter:title" content="MSC Wrapped 2026" />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:secure_url" content={OG_IMAGE} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={seo.description} />
        <meta name="twitter:image" content={OG_IMAGE} />
        <meta name="twitter:image:alt" content={seo.description} />
      </Helmet>
      <WrappedExperience />
    </>
  );
}
