'use client';

import Link from 'next/link';
import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { PORTFOLIO_PROJECTS, SERVICES } from '../data/siteConfig';
import { localizeProject } from '../i18n/content';
import { useLanguage } from '../i18n/LanguageProvider';

export function CaseStudyPage({ slug }: { slug: string }) {
  const { lang, t: dict } = useLanguage();
  const t = dict.project;
  const base = PORTFOLIO_PROJECTS.find((item) => item.slug === slug);
  if (!base) return null;
  const project = localizeProject(base, lang);

  const linkedService = SERVICES.find((s) => s.slug === project.serviceSlug);
  const contactHref = linkedService
    ? `/contact?service=${encodeURIComponent(linkedService.title)}`
    : '/contact';

  return (
    <article className="bg-white py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
        <div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066FF] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.back}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B] mb-3">
            <span className="text-[#0066FF] font-semibold">{project.clientName}</span>
            <span aria-hidden="true">·</span>
            <span>{project.industry}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <h1
            className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A] tracking-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">{project.overview}</p>
        </div>

        {project.image && (
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg aspect-[16/9] bg-slate-100">
            <img
              src={project.image}
              alt={`${project.title} ${t.showcase}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="rounded-2xl bg-[#EFF6FF] border border-[#0066FF]/15 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0066FF] uppercase tracking-wider">
            {t.impact}
          </span>
          <span className="font-display font-bold text-xl text-[#0F172A] tabular-nums">
            {project.impactMetric}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display font-bold text-lg text-[#0F172A] mb-2">{t.challenge}</h2>
            <p className="text-sm text-[#475569] leading-relaxed">{project.challenge}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display font-bold text-lg text-[#0F172A] mb-2">{t.solution}</h2>
            <p className="text-sm text-[#475569] leading-relaxed">{project.solution}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FAFBFD] border border-slate-200 p-7">
          <h2 className="font-display font-bold text-lg text-[#0F172A] mb-4">{t.outcomes}</h2>
          <ul className="space-y-3">
            {project.outcomes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#334155]">
                <CheckCircle2 className="w-4 h-4 text-[#0066FF] mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#64748B]">
              <span className="font-semibold text-[#0F172A] mr-2">{t.techStack}</span>
              <span>{project.techStack.join(' · ')}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-[#0066FF] text-sm font-semibold text-[#0F172A] hover:text-[#0066FF] transition-colors whitespace-nowrap"
              >
                <span>{t.visitLive}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <Link
              href={contactHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-sm whitespace-nowrap"
            >
              <span>{t.buildSimilar}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
