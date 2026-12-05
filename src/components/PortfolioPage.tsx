'use client';

import Link from 'next/link';
import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/siteConfig';
import { localizeProjects } from '../i18n/content';
import { useLanguage } from '../i18n/LanguageProvider';
import { filterProjects } from '../utils/portfolioFilters';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

/** Categories whose project modal shows the swipeable live-website cards. */
const WEBSITE_SHOWCASE_CATEGORIES: PortfolioCategory[] = ['Web Platform', 'UI/UX Design'];

/** Only categories that have at least one project get a filter tab. */
const CATEGORIES: ('All' | PortfolioCategory)[] = [
  'All',
  ...Array.from(new Set(PORTFOLIO_PROJECTS.map((project) => project.category))),
];

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PortfolioCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const { lang, t: dict } = useLanguage();
  const t = dict.portfolio;

  const projects = useMemo(() => localizeProjects(PORTFOLIO_PROJECTS, lang), [lang]);
  const filtered = useMemo(
    () => filterProjects(projects, selectedCategory, searchQuery),
    [projects, selectedCategory, searchQuery],
  );
  const selectedProject: PortfolioProject | null =
    projects.find((p) => p.id === selectedProjectId) ?? null;

  return (
    <div className="bg-white">
      <section className="pt-12 pb-12 bg-gradient-to-b from-[#EFF6FF]/60 to-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h1
            className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A] tracking-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] max-w-2xl leading-relaxed mb-8">
            {t.body}
          </p>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label={t.filterLabel}
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#0066FF] text-white shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {category === 'All' ? t.all : dict.categories[category]}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="portfolio-search" className="sr-only">
                {t.searchLabel}
              </label>
              <input
                id="portfolio-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPh}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0066FF]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAFBFD]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center">
              <p className="font-display font-bold text-lg text-[#0F172A] mb-2">
                {t.emptyTitle}
              </p>
              <p className="text-sm text-[#475569] mb-5">
                {t.emptyBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#0066FF] text-white text-sm font-semibold cursor-pointer"
              >
                {t.reset}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={(p) => setSelectedProjectId(p.id)}
                />
              ))}
            </div>
          )}

          <div className="mt-16 rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display font-bold text-2xl text-[#0F172A] mb-2">
                {t.ctaTitle}
              </h2>
              <p className="text-sm text-[#475569]">
                {t.ctaBody}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-sm whitespace-nowrap shrink-0"
            >
              <span>{t.ctaButton}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        showWebsites={
          selectedProject !== null && WEBSITE_SHOWCASE_CATEGORIES.includes(selectedProject.category)
        }
      />
    </div>
  );
}
