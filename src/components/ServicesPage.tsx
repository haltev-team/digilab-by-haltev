'use client';

import Link from 'next/link';
import React from 'react';
import { ArrowRight, Check, ChevronRight, Code2, Layers3, Lightbulb, Rocket, ShieldCheck } from 'lucide-react';
import { localizeServices } from '../i18n/content';
import { useLanguage } from '../i18n/LanguageProvider';
import { ServiceIcon } from './Illustrations';

const PRINCIPLE_ICONS = [Lightbulb, Layers3, Code2, Rocket];

export function ServicesPage() {
  const { lang, t } = useLanguage();
  const SERVICES = localizeServices(lang);
  const principles = t.services.principles.map((item, index) => ({
    ...item,
    icon: PRINCIPLE_ICONS[index],
  }));

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#F7FAFF]">
        <div aria-hidden="true" className="absolute -right-28 -top-36 -z-10 h-[28rem] w-[28rem] rounded-full border-[64px] border-[#E5EFFF]" />
        <div aria-hidden="true" className="absolute right-[18%] bottom-[-9rem] -z-10 h-64 w-64 rounded-full bg-[#DCEBFF]/70 blur-3xl" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#CFE0FF] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0066FF] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#0066FF]" />
              {t.services.eyebrow}
            </div>
            <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.7rem]">
              {t.services.titleStart} <span className="text-[#0066FF]">{t.services.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#475569] sm:text-lg">
              {t.services.body}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0066FF] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0066FF]/20 transition hover:-translate-y-0.5 hover:bg-[#0052CC]">
                {t.services.discuss} <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#our-services" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-[#0F172A] transition hover:border-[#0066FF] hover:text-[#0066FF]">
                {t.services.explore} <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="rounded-[1.75rem] border border-white bg-white p-3 shadow-[0_24px_70px_-30px_rgba(15,23,42,0.3)]">
              <img
                src="/images/hero_engineering_team_1795856883382.jpg"
                alt={t.services.imageAlt}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div className="flex items-center gap-3 px-3 py-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0066FF]">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-display text-sm font-extrabold text-[#0F172A]">{t.services.badgeTitle}</p>
                  <p className="mt-1 text-xs text-[#64748B]">{t.services.badgeSub}</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[#DCEAFF] bg-white px-5 py-4 shadow-xl sm:block">
              <p className="font-display text-2xl font-extrabold text-[#0066FF]">{t.services.floatTitle}</p>
              <p className="mt-1 text-xs font-semibold text-[#64748B]">{t.services.floatSub}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="our-services" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0066FF]">{t.services.capEyebrow}</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              {t.services.capTitle}
            </h2>
            <p className="mt-4 text-base leading-7 text-[#64748B]">
              {t.services.capBody}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {SERVICES.map((service, index) => (
              <article key={service.slug} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#B9D7FF] hover:shadow-[0_18px_45px_-25px_rgba(0,82,204,0.3)] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF6FF] transition group-hover:bg-[#DCEAFF]">
                    <ServiceIcon slug={service.slug} className="h-10 w-10" />
                  </div>
                  <span className="font-mono text-sm font-bold text-[#94A3B8]">0{index + 1}</span>
                </div>
                <h3 className="mt-7 font-display text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[#64748B]">{service.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5 rounded-lg bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#475569]">
                      <Check className="h-3.5 w-3.5 text-[#0066FF]" /> {item}
                    </span>
                  ))}
                </div>
                <Link href={`/services/${service.slug}`} className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-extrabold text-[#0066FF] transition group-hover:gap-3">
                  {t.services.exploreService} <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="border-y border-slate-100 bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0066FF]">{t.services.howEyebrow}</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                {t.services.howTitle}
              </h2>
              <p className="mt-5 max-w-lg text-base leading-8 text-[#64748B]">
                {t.services.howBody}
              </p>
              <Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-[#0066FF] hover:text-[#0052CC]">
                {t.services.startConversation} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {principles.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border border-slate-200/80 bg-white p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0066FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#94A3B8]">0{index + 1}</span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-extrabold text-[#0F172A]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#64748B]">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#063B78] px-7 py-12 text-center sm:px-12 sm:py-16">
          <div aria-hidden="true" className="absolute -right-16 -top-28 h-72 w-72 rounded-full border-[45px] border-white/10" />
          <div aria-hidden="true" className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[#0066FF]/40 blur-2xl" />
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#9CCBFF]">{t.services.ctaEyebrow}</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.services.ctaTitle}
            </h2>
            <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
              {t.services.ctaBody}
            </p>
            <Link href="/contact" className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#06458D] transition hover:-translate-y-0.5 hover:bg-[#EAF3FF]">
              {t.services.ctaButton} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
