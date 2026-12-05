'use client';

import Link from 'next/link';
import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { localizeSite, localizeStats } from '../i18n/content';
import { useLanguage } from '../i18n/LanguageProvider';
import { TeamCarousel } from './TeamCarousel';

export function AboutPage() {
  const { lang, t } = useLanguage();
  const IMPACT_STATS = localizeStats(lang);
  const site = localizeSite(lang);
  const PRINCIPLES = t.about.principles.map((item, index) => ({
    ...item,
    number: `0${index + 1}.`,
  }));

  return (
    <div className="bg-white">
      <section className="pt-12 pb-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-sm font-semibold text-[#0066FF] mb-3">{t.about.eyebrow}</p>
            <h1
              className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A] tracking-tight leading-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              {t.about.title}
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              {t.about.body}
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg aspect-[16/9] max-h-[500px] w-full bg-slate-100">
            <img
              src="/images/about_studio_workspace_1795856884483.jpg"
              alt={t.about.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-10 border-t border-slate-100">
            {IMPACT_STATS.slice(0, 4).map((stat) => (
              <div key={stat.id}>
                <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#0066FF] tabular-nums">
                  {stat.value}
                </p>
                <p className="font-display font-bold text-sm text-[#0F172A] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FAFBFD] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] tracking-tight mb-10">
            {t.about.principlesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PRINCIPLES.map((item) => (
              <div key={item.number} className="rounded-2xl bg-white border border-slate-200 p-7">
                <p className="font-mono text-sm font-semibold text-[#0066FF] tabular-nums mb-3">
                  {item.number}
                </p>
                <h3 className="font-display font-bold text-xl text-[#0F172A] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <TeamCarousel />

          <div className="rounded-2xl bg-[#EFF6FF] border border-[#0066FF]/15 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-white text-[#0066FF] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-[#0F172A]">
                  {site.hqTitle}
                </h3>
                <p className="text-sm text-[#334155]">
                  {SITE_CONFIG.contact.addressLine1} {SITE_CONFIG.contact.addressLine2}{' '}
                  {SITE_CONFIG.contact.addressLine3}
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-sm whitespace-nowrap shrink-0"
            >
              <span>{t.about.visit}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
