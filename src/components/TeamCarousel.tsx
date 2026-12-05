'use client';

import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TEAM_MEMBERS, TeamGroup } from '../data/siteConfig';
import { localizeTeamMember } from '../i18n/content';
import { useLanguage } from '../i18n/LanguageProvider';

/** Minimum horizontal drag (px) that counts as a swipe. */
const SWIPE_DISTANCE = 50;

export function TeamCarousel() {
  const { lang, t } = useLanguage();
  const [active, setActive] = useState(0);
  const dragStart = useRef<number | null>(null);

  const slides: { group: TeamGroup; title: string }[] = [
    { group: 'leadership', title: t.about.leadershipTitle },
    { group: 'engineering', title: t.about.engineeringTitle },
  ];
  const members = TEAM_MEMBERS.map((m) => localizeTeamMember(m, lang));

  const goTo = (index: number) => setActive(Math.max(0, Math.min(slides.length - 1, index)));

  const endDrag = (x: number) => {
    if (dragStart.current === null) return;
    const delta = x - dragStart.current;
    dragStart.current = null;
    if (Math.abs(delta) >= SWIPE_DISTANCE) goTo(active + (delta < 0 ? 1 : -1));
  };

  const arrowClass =
    'flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0F172A] transition hover:border-[#0066FF] hover:text-[#0066FF] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer';

  return (
    <div className="mb-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div role="tablist" className="flex flex-wrap items-center gap-x-8 gap-y-2">
          {slides.map((slide, index) => (
            <h2 key={slide.group} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={active === index}
                onClick={() => goTo(index)}
                className={`font-display font-extrabold text-2xl sm:text-3xl tracking-tight pb-2 border-b-4 transition-colors cursor-pointer ${
                  active === index
                    ? 'text-[#0F172A] border-[#0066FF]'
                    : 'text-slate-400 border-transparent hover:text-[#334155]'
                }`}
              >
                {slide.title}
              </button>
            </h2>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={t.about.prevTeam}
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            className={arrowClass}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={t.about.nextTeam}
            onClick={() => goTo(active + 1)}
            disabled={active === slides.length - 1}
            className={arrowClass}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        className="overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
        onPointerDown={(e) => {
          dragStart.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerUp={(e) => endDrag(e.clientX)}
        onPointerCancel={() => {
          dragStart.current = null;
        }}
      >
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.group}
              role="tabpanel"
              aria-label={slide.title}
              inert={active !== index}
              className="w-full shrink-0 grid grid-cols-1 md:grid-cols-3 gap-7 content-start"
            >
              {members
                .filter((member) => member.group === slide.group)
                .map((member) => (
                  <div
                    key={member.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 flex items-start gap-4"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] text-[#0066FF] font-display font-bold text-lg flex items-center justify-center shrink-0">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#0F172A]">{member.name}</h3>
                      <p className="text-xs font-semibold text-[#0066FF] mb-2">{member.role}</p>
                      {member.experience && (
                        <p className="text-xs text-[#475569] leading-relaxed">{member.experience}</p>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
