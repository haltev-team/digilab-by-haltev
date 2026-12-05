import type { Metadata } from 'next';
import { getServerLang, OG_LOCALE, PAGE_META } from '../../i18n/metadata';
import React from 'react';
import { ServicesPage } from '../../components/ServicesPage';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  const meta = PAGE_META.services[lang];
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: '/services' },
    openGraph: {
      title: `${meta.title} | Digilab by Haltev`,
      description: meta.description,
      url: '/services',
      locale: OG_LOCALE[lang],
    },
  };
}

export default function ServicesRoutePage() {
  return <ServicesPage />;
}
