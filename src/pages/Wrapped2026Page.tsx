import { Helmet } from 'react-helmet-async';
import { SEO } from '@/components/layout/SEO';
import { useLanguage } from '@/i18n/LanguageContext';
import { SITE_URL } from '@/lib/seo';
import { WRAPPED_PATH, wrappedConfig } from '@/features/wrapped-2026/config';
import { wrappedCopy } from '@/features/wrapped-2026/content';
import { WrappedExperience } from '@/features/wrapped-2026/WrappedExperience';
import NotFound from './NotFound';

const OG_IMAGE = `${SITE_URL}/wrapped/2026/og.jpg`;

export default function Wrapped2026Page() {
  const { locale } = useLanguage();
  const { seo } = wrappedCopy[locale];
  if (!wrappedConfig.enabled) return <NotFound />;
  return (
    <>
      <SEO title={seo.title} description={seo.description} canonicalPath={WRAPPED_PATH} ogType="article" />
      {/* Überschreibt das Vereinslogo, das SEO sonst als Vorschaubild setzt. */}
      <Helmet>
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
