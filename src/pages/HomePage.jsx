import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CountUpMetric,
  InteractiveTiltCard,
  MagneticButton,
  MaskedTextReveal,
  ParallaxFrame,
  Reveal,
} from '../components/MotionPrimitives';
import { LeadershipSection } from '../components/LeadershipSection';
import { PortfolioShowcaseSlider } from '../components/PortfolioShowcaseSlider';
import { ProcessSection } from '../components/ProcessSection';
import { ProjectLightboxModal } from '../components/ProjectLightboxModal';
import { useRouter } from '../context/RouterContext';
import {
  TAQNEX_BRAND,
  VERIFIED_PROJECTS,
  WHY_CHOOSE_TAQNEX,
} from '../data/taqnex';

export function HomePage() {
  const { navigate } = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);
  const featuredProjects = VERIFIED_PROJECTS.filter((p) => p.featuredOnHome);

  return (
    <div>
      {/* 1. FOUNDER-FOCUSED HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F7F9FC] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[560px] w-[560px] rounded-full bg-[#0E5AF2]/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full bg-[#183574]/6 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Left Copy */}
            <div className="lg:col-span-6 space-y-7">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#475569]"
              >
                <span className="font-semibold text-[#183574]">Taqnex Digital Agency</span>
                <span aria-hidden="true">·</span>
                <span>USA, UK, Europe &amp; Global Markets</span>
              </motion.div>

              <MaskedTextReveal immediate delay={0.05}>
                <h1
                  className="font-display font-bold tracking-tight text-[#0A1836] text-balance leading-[1.08]"
                  style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.85rem)' }}
                >
                  Turning Digital Ideas Into{' '}
                  <span className="taqnex-gradient-light">Powerful Business Growth.</span>
                </h1>
              </MaskedTextReveal>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-xl text-[16px] sm:text-[17px] leading-[1.7] text-[#334155]"
              >
                At Taqnex, we combine technology, creativity, and data-driven strategies to help
                businesses build stronger digital experiences and achieve measurable growth.
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <MagneticButton
                  onClick={() => navigate('/contact')}
                  className="group inline-flex items-center gap-2.5 rounded-lg bg-[#183574] px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#0E5AF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5AF2] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Let&apos;s Discuss Your Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => navigate('/projects')}
                  className="group inline-flex items-center gap-2 rounded-lg border border-[#0A1836]/18 bg-white px-6 py-3.5 text-[14.5px] font-semibold text-[#0A1836] transition-colors duration-200 hover:border-[#183574] hover:bg-[#EFF4FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E5AF2] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Our Work</span>
                  <ArrowUpRight className="h-4 w-4 text-[#0B4EDB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
              </motion.div>

              <motion.a
                href="#company-stats"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="inline-flex items-center gap-2.5 pt-4 text-[13px] font-medium text-[#475569] hover:text-[#183574] transition-colors"
              >
                <motion.span
                  animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#0A1836]/16 bg-white"
                >
                  <ArrowDown className="h-3.5 w-3.5 text-[#0B4EDB]" />
                </motion.span>
                <span>Scroll to explore Taqnex</span>
              </motion.a>
            </div>

            {/* Hero Right: Parallax Editorial Founder Portrait */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative"
            >
              <ParallaxFrame offset={28}>
                <div className="relative mx-auto max-w-[520px] lg:ml-auto lg:mr-0">
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -top-5 -right-5 h-full w-full rounded-2xl border border-[#183574]/15 bg-gradient-to-br from-[#183574]/6 to-[#0E5AF2]/10"
                  />

                  <div
                    aria-hidden="true"
                    className="hidden sm:flex animate-float-slow absolute -top-4 -right-3 z-20 items-center gap-3 rounded-xl border border-[#0A1836]/10 bg-white/95 backdrop-blur-md px-4 py-3 shadow-lg shadow-[#0A1836]/8"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFF4FF] text-[#183574]">
                      <ShieldCheck className="h-4.5 w-4.5 text-[#0B4EDB]" />
                    </div>
                    <div>
                      <div className="text-[11px] font-medium text-[#475569]">
                        Core Disciplines
                      </div>
                      <div className="font-display text-[13px] font-semibold text-[#0A1836]">
                        Web Engineering &amp; Marketing
                      </div>
                    </div>
                  </div>

                  <div
                    data-cursor="explore"
                    className="group relative z-10 overflow-hidden rounded-2xl border border-[#0A1836]/14 bg-[#0B2048] shadow-xl shadow-[#0A1836]/12"
                  >
                    <div className="aspect-[4/5] w-full max-h-[560px] overflow-hidden bg-[#0B2048]">
                      <img
                        src={TAQNEX_BRAND.founder.portrait}
                        alt={`${TAQNEX_BRAND.founder.name}, ${TAQNEX_BRAND.founder.role} at Taqnex`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05122B]/96 via-[#05122B]/80 to-transparent p-5 sm:p-6 text-white">
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <div>
                          <p className="text-[12.5px] font-semibold text-[#93C5FD]">
                            {TAQNEX_BRAND.founder.role}
                          </p>
                          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                            {TAQNEX_BRAND.founder.name}
                          </h2>
                        </div>
                        <span className="text-[12px] font-medium text-[#DCE6F5]">
                          Taqnex Leadership
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </ParallaxFrame>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. VERIFIED COMPANY STATISTICS ROW */}
      <section
        id="company-stats"
        className="bg-white border-y border-[#0A1836]/10 py-10 sm:py-12"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#0A1836]/10">
            {TAQNEX_BRAND.stats.map((stat, idx) => (
              <Reveal
                key={stat.id}
                delay={idx * 0.08}
                className="md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <div className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#183574] tabular-nums">
                  <CountUpMetric
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="mt-1.5 font-display text-[16px] font-semibold text-[#0A1836]">
                  {stat.label}
                </div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#475569]">
                  {stat.context}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR LEADERSHIP / MEET OUR FOUNDERS */}
      <LeadershipSection />

      {/* 4. COMPANY INTRODUCTION — "Your Partner in Digital Sales Growth." */}
      <section className="bg-white py-20 lg:py-28 border-t border-[#0A1836]/10 overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <ParallaxFrame offset={24} className="h-full">
                <div className="group h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#0A1836]/10 bg-[#EFF1F5]">
                  <img
                    src={TAQNEX_BRAND.generatedVisuals.studio}
                    alt="Taqnex international digital strategy and engineering studio"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </ParallaxFrame>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                  About Taqnex
                </p>
                <MaskedTextReveal delay={0.05}>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836] text-balance leading-[1.14]">
                    Your Partner in{' '}
                    <span className="taqnex-gradient-light">Digital Sales Growth.</span>
                  </h2>
                </MaskedTextReveal>
              </div>

              <p className="text-[16px] leading-relaxed text-[#334155]">
                At Taqnex, we help businesses transform ideas into high-performing digital assets
                that drive measurable results. With over 8+ years of experience serving clients
                globally, we have delivered 500+ successful projects that have helped partners
                increase sales by up to 300% within the first year of working with us.
              </p>

              <p className="text-[15.5px] leading-relaxed text-[#334155]">
                We are more than a website development vendor—we operate as a long-term growth
                partner combining custom web engineering, e-commerce platforms, and SEO-driven
                digital marketing so international brands attract qualified customers and grow
                revenue predictably.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/about-us')}
                  className="group inline-flex items-center gap-2 font-display text-[15px] font-semibold text-[#183574] transition-colors hover:text-[#0E5AF2] cursor-pointer"
                >
                  Read Our Full Story
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. OUR CORE SERVICES — EXACTLY TWO PROMINENT INTERACTIVE SERVICE CARDS */}
      <section className="bg-[#F7F9FC] py-20 lg:py-28 border-t border-[#0A1836]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12">
            <div className="max-w-2xl space-y-2.5">
              <Reveal>
                <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                  Our Core Services
                </p>
              </Reveal>
              <MaskedTextReveal>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#0A1836] text-balance leading-[1.14]">
                  Two Integrated Pillars Built to Work Together
                </h2>
              </MaskedTextReveal>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#334155]">
              Every capability we offer serves one of two core disciplines—connecting technical
              product quality directly with measurable customer acquisition.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Service Card 01 — Marketing */}
            <Reveal delay={0.05}>
              <InteractiveTiltCard className="group rounded-2xl border border-[#0A1836]/10 bg-white overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#0A1836]/10 flex flex-col">
                <div
                  data-cursor="explore"
                  onClick={() => navigate('/services/marketing')}
                  className="aspect-[16/9] w-full overflow-hidden bg-[#EFF1F5] border-b border-[#0A1836]/8 cursor-pointer"
                >
                  <img
                    src={TAQNEX_BRAND.generatedVisuals.marketing}
                    alt="Taqnex Digital Marketing and Growth Architecture"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-9 space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0B4EDB] tabular-nums">
                      <span className="font-mono">01</span>
                      <span aria-hidden="true">—</span>
                      <span>Digital Growth &amp; Acquisition</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0A1836]">
                      Marketing
                    </h3>
                    <p className="text-[15.5px] leading-relaxed text-[#334155]">
                      Improve online visibility, reach high-intent international audiences, attract
                      qualified leads, and maximize ROI through Search Engine Optimization, Google
                      Ads, Meta advertising, and full-funnel conversion optimization.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-medium text-[#475569]">
                      <span>SEO Strategy</span>
                      <span aria-hidden="true">·</span>
                      <span>Google Ads</span>
                      <span aria-hidden="true">·</span>
                      <span>Meta Campaigns</span>
                      <span aria-hidden="true">·</span>
                      <span>Lead Generation</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <MagneticButton
                      onClick={() => navigate('/services/marketing')}
                      className="inline-flex items-center gap-2.5 rounded-lg bg-[#183574] px-5 py-3 text-[14px] font-semibold text-white transition-colors duration-200 group-hover:bg-[#0E5AF2] cursor-pointer"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </MagneticButton>
                  </div>
                </div>
              </InteractiveTiltCard>
            </Reveal>

            {/* Service Card 02 — Web Development */}
            <Reveal delay={0.12}>
              <InteractiveTiltCard className="group rounded-2xl border border-[#0A1836]/10 bg-white overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#0A1836]/10 flex flex-col">
                <div
                  data-cursor="explore"
                  onClick={() => navigate('/services/web-development')}
                  className="aspect-[16/9] w-full overflow-hidden bg-[#EFF1F5] border-b border-[#0A1836]/8 cursor-pointer"
                >
                  <img
                    src={TAQNEX_BRAND.generatedVisuals.webEngineering}
                    alt="Taqnex Web Development and Software Architecture"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-9 space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0B4EDB] tabular-nums">
                      <span className="font-mono">02</span>
                      <span aria-hidden="true">—</span>
                      <span>Platforms &amp; Engineering</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0A1836]">
                      Web Development
                    </h3>
                    <p className="text-[15.5px] leading-relaxed text-[#334155]">
                      Create modern, responsive, scalable, secure, and high-performance websites
                      and custom digital platforms—spanning full-stack applications, WordPress &amp;
                      CMS, Shopify stores, and conversion-focused UI/UX design.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-medium text-[#475569]">
                      <span>Custom Web</span>
                      <span aria-hidden="true">·</span>
                      <span>Full-Stack</span>
                      <span aria-hidden="true">·</span>
                      <span>WordPress &amp; Shopify</span>
                      <span aria-hidden="true">·</span>
                      <span>UI/UX Design</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <MagneticButton
                      onClick={() => navigate('/services/web-development')}
                      className="inline-flex items-center gap-2.5 rounded-lg bg-[#183574] px-5 py-3 text-[14px] font-semibold text-white transition-colors duration-200 group-hover:bg-[#0E5AF2] cursor-pointer"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </MagneticButton>
                  </div>
                </div>
              </InteractiveTiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. OUR VISION & MISSION */}
      <section className="bg-[#05122B] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-12 space-y-2.5">
            <Reveal>
              <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
                Purpose &amp; Direction
              </p>
            </Reveal>
            <MaskedTextReveal>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                Our Vision &amp; Mission
              </h2>
            </MaskedTextReveal>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal delay={0.06}>
              <div className="h-full rounded-2xl border border-white/14 bg-[#0B2048] p-7 sm:p-10 flex flex-col justify-between space-y-6 transition-colors duration-200 hover:border-white/25">
                <div className="space-y-4">
                  <div className="font-mono text-[13px] font-medium text-[#7CC0FF]">
                    01 · Our Mission
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Verified Company Mission
                  </h3>
                  <p className="text-[16.5px] leading-[1.7] text-[#E2E8F0]">
                    &ldquo;{TAQNEX_BRAND.mission}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-white/12 text-[13px] text-[#A8B9D4]">
                  Source: Official Taqnex About Us statement
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="h-full rounded-2xl border border-dashed border-[#7CC0FF]/45 bg-[#081736] p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="font-mono text-[13px] font-medium text-[#7CC0FF]">
                    02 · Our Vision
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Founder&apos;s Vision Statement
                  </h3>
                  <p className="text-[16px] leading-[1.7] text-[#DCE6F5]">
                    {TAQNEX_BRAND.visionPlaceholderNote}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/12 text-[13px] text-[#A8B9D4]">
                  Dedicated editorial block awaiting official Founder statement
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. OUR WORKING PROCESS (INTERACTIVE SLIDING STAGE SHOWCASE) */}
      <ProcessSection />

      {/* 8. HORIZONTAL SCROLLING PORTFOLIO SHOWCASE SLIDER */}
      <PortfolioShowcaseSlider
        projects={featuredProjects}
        onSelectProject={setSelectedProject}
        headerAction={
          <MagneticButton
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-2 rounded-lg border border-[#0A1836]/18 bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0A1836] transition-colors hover:border-[#183574] hover:bg-[#EFF4FF] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4 text-[#0B4EDB]" />
          </MagneticButton>
        }
      />

      {/* 9. WHY CHOOSE TAQNEX */}
      <section className="bg-white py-20 lg:py-28 border-t border-[#0A1836]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-5">
              <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                Why Choose Taqnex
              </p>
              <MaskedTextReveal>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836] text-balance leading-[1.14]">
                  Built for Businesses That Value Measurable Execution
                </h2>
              </MaskedTextReveal>
              <p className="text-[15.5px] leading-relaxed text-[#334155]">
                We stand out by combining creative craft, technical reliability, and international
                commercial clarity so your digital infrastructure looks credible and performs
                consistently.
              </p>
              <div className="pt-2">
                <MagneticButton
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#183574] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0E5AF2] cursor-pointer"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-[#0A1836]/10 border-y border-[#0A1836]/10">
              {WHY_CHOOSE_TAQNEX.map((item, idx) => (
                <Reveal key={item.number} delay={idx * 0.05} className="py-6 sm:py-7">
                  <div className="group flex items-start gap-5 transition-transform duration-200 hover:translate-x-1">
                    <span className="font-mono text-[13px] font-semibold text-[#0B4EDB] tabular-nums pt-1">
                      {item.number}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-semibold text-[#0A1836] flex items-center gap-2">
                        <span>{item.title}</span>
                        <CheckCircle2 className="h-4 w-4 text-[#183574] shrink-0" />
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#334155]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL HOMEPAGE CTA */}
      <section className="bg-[#071A3E] text-white py-20 lg:py-24 border-t border-white/12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 rounded-2xl border border-white/14 bg-gradient-to-br from-[#0B2048] to-[#05122B] p-8 sm:p-12 lg:p-14">
            <div className="max-w-2xl space-y-4">
              <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
                Start Your Next Chapter
              </p>
              <MaskedTextReveal>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-white text-balance leading-[1.12]">
                  Ready to Take Your Business to the{' '}
                  <span className="taqnex-gradient-dark">Next Level?</span>
                </h2>
              </MaskedTextReveal>
              <p className="text-[16px] leading-relaxed text-[#DCE6F5]">
                Share your goals with our Web Development and Marketing specialists. Whether you are
                expanding in the USA, UK, Europe, or globally, we will map a clear path forward.
              </p>
            </div>

            <div className="shrink-0">
              <MagneticButton
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#0E5AF2] px-7 py-4 text-[15px] font-semibold text-white shadow-lg shadow-[#0E5AF2]/25 transition-colors duration-150 hover:bg-[#2563EB] whitespace-nowrap cursor-pointer"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <ProjectLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
