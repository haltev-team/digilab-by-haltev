import type { Metadata } from 'next';
import { getServerLang, OG_LOCALE, PAGE_META } from '../../i18n/metadata';
import React from 'react';
import { PortfolioPage } from '../../components/PortfolioPage';
import { PORTFOLIO_PROJECTS } from '../../data/siteConfig';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  const meta = PAGE_META.portfolio[lang];
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: '/portfolio' },
    openGraph: {
      title: `${meta.title} | Digilab by Haltev`,
      description: meta.description,
      url: '/portfolio',
      locale: OG_LOCALE[lang],
    },
  };
}

export default function PortfolioRoutePage() {
  const portfolioJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Digilab by Haltev Portfolio & Case Studies',
    description: 'Projects by Digilab by Haltev across training, fintech, healthcare, logistics, retail, and small businesses.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: PORTFOLIO_PROJECTS.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        url: `/portfolio/${project.slug}`,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioJsonLd) }}
      />
      <PortfolioPage />
    </>
  );
}
