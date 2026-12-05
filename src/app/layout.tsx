import type { Metadata } from 'next';
import React from 'react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { SERVICES, SITE_CONFIG } from '../data/siteConfig';
import { LanguageProvider } from '../i18n/LanguageProvider';
import { getServerLang, OG_LOCALE, PAGE_META } from '../i18n/metadata';
import './globals.css';

const baseUrl = process.env.APP_URL || 'http://localhost:3000';

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  const meta = PAGE_META.site[lang];
  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: meta.title,
      template: '%s | Digilab by Haltev',
    },
    description: meta.description,
    keywords: [
      'Digilab by Haltev',
      'software house Indonesia',
      'software engineering Jakarta',
      'mobile app development Indonesia',
      'web platform development',
      'UI/UX product design',
      'IT training Indonesia',
      'technology consulting',
      'application redesign',
      'enterprise AI solutions',
    ],
    authors: [{ name: 'Digilab by Haltev' }],
    creator: 'Digilab by Haltev',
    publisher: 'Digilab by Haltev',
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[lang],
      alternateLocale: [OG_LOCALE[lang === 'en' ? 'id' : 'en']],
      url: '/',
      siteName: 'Digilab by Haltev',
      title: meta.title,
      description: meta.description,
      images: [
        {
          url: '/images/hero_engineering_team_1795856883382.jpg',
          width: 1200,
          height: 900,
          alt: 'Digilab by Haltev',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: ['/images/hero_engineering_team_1795856883382.jpg'],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getServerLang();

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_CONFIG.brandName,
    url: baseUrl,
    logo: `${baseUrl}${SITE_CONFIG.logoSrc}`,
    image: `${baseUrl}/images/hero_engineering_team_1795856883382.jpg`,
    description: SITE_CONFIG.heroDescription,
    telephone: SITE_CONFIG.contact.phoneDisplay,
    email: SITE_CONFIG.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${SITE_CONFIG.contact.addressLine1} ${SITE_CONFIG.contact.addressLine2}`,
      addressLocality: 'Jakarta Selatan',
      addressRegion: 'DKI Jakarta',
      postalCode: '12730',
      addressCountry: 'ID',
    },
    areaServed: 'ID',
    sameAs: [
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.medium,
    ],
    makesOffer: SERVICES.map((svc) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: svc.title,
        description: svc.summary,
      },
    })),
  };

  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#14171A] antialiased selection:bg-[#0066FF]/15 selection:text-[#0066FF]">
        <LanguageProvider initialLang={lang}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
