'use client';

import React, { useState } from 'react';
import { Globe, Smartphone, TabletSmartphone } from 'lucide-react';
import { PlatformType, PortfolioProject } from '../data/siteConfig';
import { useLanguage } from '../i18n/LanguageProvider';

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}

function PlatformIcon({ platform }: { platform: PlatformType }) {
  const { t } = useLanguage();
  if (platform === 'android') {
    return (
      <span title={t.project.platformAndroid} className="inline-flex items-center text-emerald-600">
        <Smartphone className="w-4 h-4" />
      </span>
    );
  }
  if (platform === 'ios') {
    return (
      <span title={t.project.platformIos} className="inline-flex items-center text-slate-700">
        <TabletSmartphone className="w-4 h-4" />
      </span>
    );
  }
  return (
    <span title={t.project.platformWeb} className="inline-flex items-center text-[#0066FF]">
      <Globe className="w-4 h-4" />
    </span>
  );
}

function CustomUiVisual({
  title,
  clientName,
  subtitle,
  liveUrl,
}: {
  title: string;
  clientName?: string;
  subtitle?: string;
  liveUrl?: string;
}) {
  const { t } = useLanguage();
  const host = liveUrl ? liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#FFF4E6] via-[#FDE7CC] to-[#F6C99A] p-5 flex items-center justify-center">
      <div className="w-full rounded-xl bg-white shadow-lg overflow-hidden border border-black/5">
        <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 border-b border-slate-100">
          <span className="w-2 h-2 rounded-full bg-red-300" />
          <span className="w-2 h-2 rounded-full bg-amber-300" />
          <span className="w-2 h-2 rounded-full bg-emerald-300" />
          <span className="ml-2 flex-1 truncate rounded bg-white px-2 py-0.5 text-[10px] font-mono text-slate-400 border border-slate-100">
            {host}
          </span>
        </div>
        <div className="px-4 py-5 text-center">
          <p className="font-display font-extrabold text-lg text-[#7A3E12]">{clientName ?? title}</p>
          <p className="mt-1 text-[11px] text-[#9A5B2B] line-clamp-2">{subtitle}</p>
          <span className="mt-3 inline-block rounded-full bg-[#7A3E12] px-3 py-1 text-[10px] font-semibold text-white">
            {t.project.orderNow}
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className={`group text-left bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#0066FF]/30 transition-all duration-200 overflow-hidden flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]`}
    >
      <div className="p-3 pb-0">
        <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 relative">
          {project.image && !imgError ? (
            <img
              src={project.image}
              alt={`${project.title} — ${project.clientName} ${t.project.caseStudyAlt}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
          ) : (
            <CustomUiVisual
              title={project.title}
              clientName={project.clientName}
              subtitle={project.subtitle}
              liveUrl={project.liveUrl}
            />
          )}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-2.5">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#EFF6FF] text-[#0066FF] font-display font-bold text-[10px]">
              {project.clientName.slice(0, 2).toUpperCase()}
            </span>
            <span className="text-xs font-bold tracking-tight text-[#475569]">
              {project.clientName}
            </span>
          </div>

          <h3 className="font-display font-bold text-lg text-[#0F172A] group-hover:text-[#0066FF] transition-colors leading-snug">
            {project.title}
          </h3>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1 text-xs text-[#64748B]">
          <span className="truncate">{project.tags.join(' · ')}</span>
          <div className="flex items-center gap-2 shrink-0">
            {project.platforms.map((platform) => (
              <PlatformIcon key={platform} platform={platform} />
            ))}
          </div>
        </div>
      </div>
    </button>
  );
}
