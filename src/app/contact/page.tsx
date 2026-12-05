import type { Metadata } from 'next';
import { getServerLang, OG_LOCALE, PAGE_META } from '../../i18n/metadata';
import React from 'react';
import { ContactPage } from '../../components/ContactPage';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  const meta = PAGE_META.contact[lang];
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: '/contact' },
    openGraph: {
      title: `${meta.title} | Digilab by Haltev`,
      description: meta.description,
      url: '/contact',
      locale: OG_LOCALE[lang],
    },
  };
}

export default async function ContactRoutePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Digilab by Haltev',
    description: 'Consultation inquiry form and Jakarta Selatan office contact details.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactPage preselectedService={params?.service} />
    </>
  );
}
