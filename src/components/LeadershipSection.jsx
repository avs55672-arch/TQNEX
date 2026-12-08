import { useState } from 'react';
import { UserRound } from 'lucide-react';
import { TAQNEX_BRAND } from '../data/taqnex';
import { MaskedTextReveal, Reveal } from './MotionPrimitives';

function LeaderPortraitFrame({ leader }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPortrait = Boolean(leader.portrait) && !imgFailed;

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#05122B]">
      {showPortrait ? (
        <img
          src={leader.portrait}
          alt={`${leader.name}, ${leader.designation} at Taqnex`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05] will-change-transform"
        />
      ) : (
        /* Dedicated Studio Placeholder Until Official Photograph Is Supplied */
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D2554] via-[#071A3E] to-[#05122B] p-6 text-center transition-transform duration-700 ease-out group-hover:scale-[1.03] will-change-transform">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_34%,rgba(124,192,255,0.20),transparent_62%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:28px_28px]"
          />

          <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/18 bg-white/[0.07] backdrop-blur-md shadow-inner transition-all duration-300 group-hover:border-[#7CC0FF]/50 group-hover:bg-white/[0.12]">
            <span className="font-display text-2xl font-bold tracking-tight text-white">
              {leader.initials}
            </span>
          </div>

          <div className="relative mt-5 inline-flex items-center gap-2 text-[12px] font-medium text-[#DCE6F5]">
            <UserRound className="h-3.5 w-3.5 text-[#7CC0FF]" />
            <span>Portrait Placeholder</span>
          </div>
          <p className="relative mt-1 max-w-[220px] text-[11.5px] leading-relaxed text-[#A8B9D4]">
            Official photograph forthcoming
          </p>
        </div>
      )}

      {/* Subtle Bottom Scrim + Frosted Glassmorphism Executive Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#05122B]/70 via-[#05122B]/25 to-transparent"
      />
      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#05122B]/65 px-3.5 py-2 backdrop-blur-md transition-colors duration-300 group-hover:border-[#7CC0FF]/40 group-hover:bg-[#05122B]/78">
        <span className="font-mono text-[11.5px] font-medium text-[#93C5FD] tabular-nums">
          {leader.index}
        </span>
        <span className="truncate text-[11.5px] font-medium text-[#E2E8F0]">
          {leader.hierarchyLevel}
        </span>
      </div>
    </div>
  );
}

export function LeadershipSection() {
  return (
    <section
      aria-labelledby="leadership-heading"
      className="relative overflow-hidden bg-[#F7F9FC] py-20 lg:py-28 border-t border-[#0A1836]/10"
    >
      {/* Subtle Ambient Brand Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-[#0E5AF2]/[0.05] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12">
          <div className="max-w-2xl space-y-2.5">
            <Reveal>
              <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                Our Leadership · Meet Our Founders
              </p>
            </Reveal>
            <MaskedTextReveal delay={0.05}>
              <h2
                id="leadership-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#0A1836] text-balance leading-[1.12]"
              >
                Leadership Guided by{' '}
                <span className="taqnex-gradient-light">Accountability &amp; Vision</span>
              </h2>
            </MaskedTextReveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[15px] leading-relaxed text-[#334155]">
              Taqnex is led by its founding executive team—uniting technology, operational
              discipline, and data-driven growth strategy for international partners.
            </p>
          </Reveal>
        </div>

        {/* Balanced 3-Column Founders Showcase */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {TAQNEX_BRAND.leadership.map((leader, idx) => (
            <Reveal key={leader.id} delay={idx * 0.09} className="h-full">
              <article className="group h-full flex flex-col overflow-hidden rounded-2xl border border-[#0A1836]/10 bg-white/90 backdrop-blur-md shadow-[0_14px_38px_-18px_rgba(10,24,54,0.16)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0E5AF2]/35 hover:shadow-[0_26px_58px_-18px_rgba(14,90,242,0.22)]">
                {/* Portrait Frame */}
                <LeaderPortraitFrame leader={leader} />

                {/* Crisp Editorial Profile Plate */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 lg:p-7 bg-white/95">
                  <div className="space-y-2">
                    <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                      {leader.designation}
                    </p>
                    <h3 className="font-display text-xl sm:text-[21px] lg:text-[23px] font-semibold tracking-tight text-[#0A1836] transition-colors duration-200 group-hover:text-[#183574]">
                      {leader.name}
                    </h3>
                    <p className="pt-1 text-[14px] leading-relaxed text-[#334155]">
                      {leader.roleSummary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 pt-3.5 border-t border-[#0A1836]/10 text-[12.5px] font-medium text-[#475569]">
                    <span>Taqnex Leadership</span>
                    <span className="font-mono text-[11.5px] text-[#0B4EDB] opacity-75 transition-opacity duration-200 group-hover:opacity-100">
                      {leader.designation}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Preserved Verified Leadership Statement & Editorial Biography Slot */}
        <Reveal delay={0.14} className="mt-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch rounded-2xl border border-[#0A1836]/10 bg-white/90 backdrop-blur-md p-6 sm:p-9 shadow-[0_10px_30px_-18px_rgba(10,24,54,0.12)]">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
              <div className="text-[12.5px] font-semibold text-[#0B4EDB]">
                Leadership Commitment · {TAQNEX_BRAND.founder.name}
              </div>
              <blockquote className="font-display text-lg sm:text-xl font-medium leading-relaxed text-[#0A1836]">
                &ldquo;{TAQNEX_BRAND.founder.verifiedStatement}&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center rounded-xl border border-dashed border-[#183574]/30 bg-[#F7F9FC] p-5">
              <div className="text-[12.5px] font-semibold text-[#183574]">
                Official Biography Space
              </div>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#475569]">
                {TAQNEX_BRAND.founder.biographyPlaceholderNote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
