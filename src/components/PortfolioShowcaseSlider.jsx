import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Eye } from 'lucide-react';
import gsap from 'gsap';
import { MagneticButton, MaskedTextReveal, Reveal } from './MotionPrimitives';

export function PortfolioShowcaseSlider({
  projects,
  eyebrow = 'Selected Portfolio',
  title = 'Recent Digital Platforms Delivered by Taqnex',
  onSelectProject,
  headerAction,
}) {
  const trackRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const updateActiveFromScroll = useCallback(() => {
    if (isAnimatingRef.current) return;
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children);
    if (!cards.length) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (maxScroll > 0 && track.scrollLeft >= maxScroll - 4) {
      setActiveIndex(cards.length - 1);
      return;
    }

    const trackAnchor = track.scrollLeft + track.clientWidth * 0.22;
    let closestIdx = 0;
    let minDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - trackAnchor);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => updateActiveFromScroll();
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, [updateActiveFromScroll]);

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      gsap.killTweensOf(trackRef.current);
      trackRef.current.scrollLeft = 0;
    }
    isAnimatingRef.current = false;
  }, [projects]);

  const scrollToSlide = (idx) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(projects.length - 1, idx));
    const cards = Array.from(track.children);
    const card = cards[clamped];
    if (!card) return;

    const direction = clamped >= activeIndex ? 1 : -1;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const targetLeft = Math.min(maxScroll, card.offsetLeft);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setActiveIndex(clamped);

    if (reducedMotion) {
      track.scrollLeft = targetLeft;
      return;
    }

    isAnimatingRef.current = true;
    gsap.killTweensOf(track);
    gsap.killTweensOf(cards);

    // Smooth horizontal track glide without scroll-snap interference
    gsap.to(track, {
      scrollLeft: targetLeft,
      duration: 0.72,
      ease: 'power3.inOut',
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });

    // Interactive directional momentum across visible cards
    gsap.fromTo(
      cards,
      {
        x: direction * 26,
        scale: 0.985,
      },
      {
        x: 0,
        scale: 1,
        duration: 0.68,
        ease: 'power3.out',
        stagger: {
          each: 0.045,
          from: direction > 0 ? 'start' : 'end',
        },
        clearProps: 'transform',
      },
    );

    // Subtle media depth focus on the target card
    const targetImg = card.querySelector('img');
    if (targetImg) {
      gsap.killTweensOf(targetImg);
      gsap.fromTo(
        targetImg,
        { scale: 1.07 },
        {
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      );
    }
  };

  const handlePointerDown = (e) => {
    const track = trackRef.current;
    if (!track) return;
    if (e.target.closest('button, a')) return;
    gsap.killTweensOf(track);
    isAnimatingRef.current = false;
    setIsDragging(true);
    dragState.current = {
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging || !trackRef.current) return;
    const delta = e.clientX - dragState.current.startX;
    if (Math.abs(delta) > 6) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - delta * 1.15;
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const progressRatio = projects.length > 1 ? ((activeIndex + 1) / projects.length) * 100 : 100;

  return (
    <section className="bg-[#F7F9FC] py-20 lg:py-28 border-t border-[#0D1B3F]/10 overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
          <div className="max-w-2xl space-y-2.5">
            <Reveal>
              <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">{eyebrow}</p>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#0A1836] text-balance leading-[1.14]">
                {title}
              </h2>
            </MaskedTextReveal>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <MagneticButton
                ariaLabel="Previous project slide"
                disabled={activeIndex === 0}
                onClick={() => scrollToSlide(activeIndex - 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#0D1B3F]/14 bg-white text-[#0A1836] transition-all duration-200 hover:border-[#183574] hover:bg-[#183574] hover:text-white active:scale-95 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                ariaLabel="Next project slide"
                disabled={activeIndex >= projects.length - 1}
                onClick={() => scrollToSlide(activeIndex + 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#0D1B3F]/14 bg-white text-[#0A1836] transition-all duration-200 hover:border-[#183574] hover:bg-[#183574] hover:text-white active:scale-95 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
            {headerAction}
          </div>
        </div>
      </div>

      {/* Horizontal Showcase Track */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          ref={trackRef}
          data-cursor="drag"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`relative no-scrollbar flex gap-6 lg:gap-8 overflow-x-auto pb-5 pt-1 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {projects.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={project.id}
                data-cursor="view"
                onClick={() => {
                  if (!dragState.current.moved) onSelectProject(project);
                }}
                className={`group shrink-0 w-[86vw] sm:w-[440px] lg:w-[540px] rounded-2xl border bg-white overflow-hidden transition-all duration-500 ease-out flex flex-col cursor-pointer will-change-transform ${
                  isActive
                    ? 'border-[#0B4EDB]/35 shadow-xl shadow-[#0A1836]/10'
                    : 'border-[#0D1B3F]/10 hover:border-[#183574]/25 hover:shadow-xl hover:shadow-[#0D1B3F]/10'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFF1F5] border-b border-[#0D1B3F]/8">
                  <img
                    src={project.image}
                    alt={`${project.title} project showcase`}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] will-change-transform"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05122B]/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    aria-label={`Preview ${project.title}`}
                    className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-[#05122B]/90 backdrop-blur-sm px-3.5 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#0E5AF2] cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-3 text-[12.5px] font-medium text-[#475569]">
                      <div className="flex items-center gap-2">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.serviceLine}</span>
                      </div>
                      <span className="font-mono text-[12px] font-semibold text-[#0B4EDB] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0A1836]">
                      {project.title}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed text-[#334155]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#0D1B3F]/10">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#183574] hover:text-[#0E5AF2] transition-colors cursor-pointer"
                    >
                      View Project
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>

                    {project.pdfUrl ? (
                      <a
                        href={project.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#475569] hover:text-[#0A1836] transition-colors"
                      >
                        <span>Case Study PDF</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#475569] hover:text-[#0A1836] transition-colors"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-[12.5px] font-medium text-[#475569]">
                        {project.discipline} Showcase
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Slider Progress & Quick-Step Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-5">
          <div className="h-[3px] flex-1 min-w-[160px] bg-[#0D1B3F]/12 overflow-hidden rounded-full">
            <div
              className="h-full bg-[#0E5AF2] transition-all duration-500 ease-out rounded-full"
              style={{ width: `${progressRatio}%` }}
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5" role="tablist" aria-label="Slide selector">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Go to ${p.title}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-6 bg-[#0E5AF2]'
                      : 'w-2 bg-[#0A1836]/20 hover:bg-[#0A1836]/45'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2 font-mono text-[12.5px] text-[#475569] tabular-nums">
              <span className="font-semibold text-[#0A1836]">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span>/</span>
              <span>{String(projects.length).padStart(2, '0')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
