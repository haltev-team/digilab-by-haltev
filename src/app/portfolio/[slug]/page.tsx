import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import React from 'react';
import { CaseStudyPage } from '../../../components/CaseStudyPage';
import { PORTFOLIO_PROJECTS } from '../../../data/siteConfig';
import { localizeProject } from '../../../i18n/content';
import { getServerLang, OG_LOCALE } from '../../../i18n/metadata';

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getServerLang();
  const base = PORTFOLIO_PROJECTS.find((item) => item.slug === slug);

  if (!base) {
    return { title: lang === 'id' ? 'Proyek tidak ditemukan' : 'Project not found' };
  }
  const project = localizeProject(base, lang);

  return {
    title: project.title,
    description: project.overview.slice(0, 158),
    alternates: {
      canonical: `/portfolio/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${project.clientName} | Digilab by Haltev`,
      description: project.subtitle,
      url: `/portfolio/${project.slug}`,
      locale: OG_LOCALE[lang],
      images: project.image ? [{ url: project.image, alt: project.title }] : undefined,
    },
  };
}

export default async function CaseStudyRoutePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const caseStudyJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: project.subtitle,
    description: project.overview,
    datePublished: project.year,
    creator: {
      '@type': 'Organization',
      name: 'Digilab by Haltev',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />
      <CaseStudyPage slug={project.slug} />
    </>
  );
}
