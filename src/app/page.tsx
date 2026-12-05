import type { Metadata } from 'next';
import { getServerLang, OG_LOCALE, PAGE_META } from '../i18n/metadata';
import React from 'react';
import { HomePage } from '../components/HomePage';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  const meta = PAGE_META.home[lang];
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical: '/' },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: '/',
      locale: OG_LOCALE[lang],
    },
  };
}

export default function Page() {
  return <HomePage />;
}
