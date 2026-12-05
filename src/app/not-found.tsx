'use client';

import Link from 'next/link';
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageProvider';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="bg-[#F7FAFF] py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-5 text-center sm:px-8">
        <p className="font-mono text-sm font-bold text-[#0066FF]">404</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
          {t.notFound.title}
        </h1>
        <p className="mt-4 text-base leading-7 text-[#475569]">{t.notFound.body}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0066FF] px-6 py-3 text-sm font-bold text-white hover:bg-[#0052CC]"
          >
            {t.notFound.home} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-[#0F172A] hover:border-[#0066FF] hover:text-[#0066FF]"
          >
            {t.notFound.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}
