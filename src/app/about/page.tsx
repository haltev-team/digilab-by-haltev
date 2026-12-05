import type { Metadata } from 'next';
import { getServerLang, OG_LOCALE, PAGE_META } from '../../i18n/metadata';
import React from 'react';
import { AboutPage } from '../../components/AboutPage';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  const meta = PAGE_META.about[lang];
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: '/about' },
    openGraph: {
      title: `${meta.title} | Digilab by Haltev`,
      description: meta.description,
      url: '/about',
      locale: OG_LOCALE[lang],
      images: ['/images/about_studio_workspace_1795856884483.jpg'],
    },
  };
}

export default function AboutRoutePage() {
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Digilab by Haltev',
    description:
      'IT training and technology consulting company in Jakarta that also designs, builds, and redesigns apps and websites.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <AboutPage />
    </>
  );
}
