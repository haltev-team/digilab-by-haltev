'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/siteConfig';
import { localizeProjects } from '../i18n/content';
import { useLanguage } from '../i18n/LanguageProvider';

/** Projects that have a live website we built. */
export const LIVE_WEBSITES = PORTFOLIO_PROJECTS.filter((project) => Boolean(project.liveUrl));

/** Shown when a project has no screenshot (e.g. Roti Tulus only has a logo). */
const FALLBACK_LOGOS: Record<string, string> = {
  'roti-tulus-bakery-landing-page': 'https://roti-tulus.vercel.app/logo-roti-tulus.webp',
};

function hostOf(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

interface WebsiteCarouselProps {
  /** Project currently open in the modal; its website (if any) is shown first. */
  currentProject?: PortfolioProject;
}

export function WebsiteCarousel({ currentProject }: WebsiteCarouselProps) {
  const { lang, t: dict } = useLanguage();
  const t = dict.websites;
  const liveWebsites = localizeProjects(LIVE_WEBSITES, lang);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const websites = currentProject?.liveUrl
    ? [currentProject, ...liveWebsites.filter((p) => p.id !== currentProject.id)]
    : liveWebsites;

  const updateButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < track.scrollWidth - track.clientWidth - 4);
  }, []);

  useEffect(() => {
    updateButtons();
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);
    return () => {
      track.removeEventListener('scroll', updateButtons);
      window.removeEventListener('resize', updateButtons);
    };
  }, [updateButtons]);

  const slide = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 16 : track.clientWidth;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  if (websites.length === 0) return null;

  const arrowClass =
    'flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] transition hover:border-[#0066FF] hover:text-[#0066FF] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer';

  return (
    <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-4 sm:p-5">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-sm font-bold text-[#0F172A]">{t.heading}</h3>
          <p className="mt-1 text-xs text-[#64748B]">{t.sub}</p>
        </div>
        {(canPrev || canNext) && (
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" aria-label={t.prev} onClick={() => slide(-1)} disabled={!canPrev} className={arrowClass}>
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button type="button" aria-label={t.next} onClick={() => slide(1)} disabled={!canNext} className={arrowClass}>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {websites.map((site) => {
          const logo = FALLBACK_LOGOS[site.slug];
          return (
            <a
              key={site.id}
              href={site.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group snap-start shrink-0 w-[78%] sm:w-[calc((100%-1rem)/2)] overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-[#0066FF]/40 hover:shadow-lg"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                {site.image ? (
                  <img
                    src={site.image}
                    alt={`${site.clientName} website`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FFF4E6] via-[#FDE7CC] to-[#F6C99A]">
                    {logo ? (
                      <img
                        src={logo}
                        alt={`${site.clientName} logo`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-20 w-20 object-contain drop-shadow-md"
                      />
                    ) : (
                      <span className="font-display text-lg font-extrabold text-[#7A3E12]">{site.clientName}</span>
                    )}
                  </div>
                )}
              </div>
              <div className="p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0066FF]">{site.industry}</p>
                <p className="mt-1 font-display text-sm font-bold text-[#0F172A] group-hover:text-[#0066FF]">
                  {site.clientName}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-[#64748B]">{site.subtitle}</p>
                <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF]">
                  {t.visit} <ExternalLink className="h-3.5 w-3.5" />
                </span>
                {site.liveUrl && (
                  <span className="mt-0.5 block truncate font-mono text-[10px] text-[#94A3B8]">
                    {hostOf(site.liveUrl)}
                  </span>
                )}
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
