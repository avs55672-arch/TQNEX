import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  CountUpMetric,
  MagneticButton,
  MaskedTextReveal,
  ParallaxFrame,
  Reveal,
} from '../components/MotionPrimitives';
import { LeadershipSection } from '../components/LeadershipSection';
import { ProcessSection } from '../components/ProcessSection';
import { useRouter } from '../context/RouterContext';
import { CLIENT_INDUSTRIES, TAQNEX_BRAND, WHY_CHOOSE_TAQNEX } from '../data/taqnex';

const WEB_CAPABILITIES = [
  {
    title: 'Custom Web Development',
    description: 'Fast-loading, mobile-friendly websites engineered for SEO and high conversion.',
  },
  {
    title: 'Full-Stack Web Engineering',
    description:
      'Front-end and back-end architecture built with modern frameworks including React, Node.js, and Laravel.',
  },
  {
    title: 'WordPress & CMS Development',
    description:
      'Maintainable content architectures with bespoke themes, custom plugins, and clean editorial workflows.',
  },
  {
    title: 'Shopify & E-Commerce Development',
    description:
      'High-conversion online storefronts featuring secure payment gateways and structured product merchandising.',
  },
  {
    title: 'UI/UX Design & Mobile Applications',
    description:
      'User-centered interfaces alongside scalable iOS, Android, and enterprise software solutions.',
  },
];

const MARKETING_CAPABILITIES = [
  {
    title: 'Search Engine Optimization (SEO)',
    description:
      'On-page, technical, off-page, and local search strategies built to improve visibility and first-page rankings.',
  },
  {
    title: 'Digital Marketing & Paid Media',
    description:
      'Data-driven acquisition campaigns across Google Ads, Facebook, and Instagram tuned for qualified international demand.',
  },
  {
    title: 'Lead Generation & Funnel Optimization',
    description:
      'Structured landing experiences and analytics tracking designed to convert traffic into measurable revenue.',
  },
  {
    title: 'AI-Assisted Workflow & Campaign Efficiency',
    description:
      'Smart automation and customer touchpoint systems supporting faster inquiry handling and campaign responsiveness.',
  },
];

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div>
      {/* 1. ABOUT HERO */}
      <section className="bg-[#05122B] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
              About Taqnex · {TAQNEX_BRAND.location}
            </p>
            <MaskedTextReveal immediate>
              <h1
                className="font-display font-bold tracking-tight text-white text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                Your Partner in{' '}
                <span className="taqnex-gradient-dark">Digital Sales Growth</span>
              </h1>
            </MaskedTextReveal>
            <p className="text-[16.5px] leading-relaxed text-[#DCE6F5]">
              We combine engineering depth, UI/UX craft, and data-driven marketing to help
              international businesses turn digital ideas into measurable commercial assets.
            </p>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#0A1836]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">Who We Are</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836] text-balance">
                Transforming Ideas Into High-Performing Digital Assets
              </h2>
              <p className="text-[16px] leading-relaxed text-[#334155]">
                At Taqnex, we help businesses transform ideas into high-performing digital assets
                that produce measurable results. With 8+ years of experience serving clients
                globally, we have delivered 500+ successful projects that have helped partners
                increase sales by up to 300% within the first year of working with us.
              </p>
              <p className="text-[15.5px] leading-relaxed text-[#334155]">
                We are more than a development agency—we act as a long-term growth partner, uniting
                custom software and web engineering, e-commerce storefronts, and SEO-driven digital
                marketing to help businesses attract more customers, improve search visibility, and
                grow revenue.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 rounded-2xl border border-[#0A1836]/10 bg-[#F7F9FC] p-7">
                {TAQNEX_BRAND.stats.map((stat) => (
                  <div key={stat.id} className="space-y-1.5">
                    <div className="font-display text-3xl font-bold text-[#183574] tabular-nums">
                      <CountUpMetric
                        target={stat.value}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                      />
                    </div>
                    <div className="font-display text-[14.5px] font-semibold text-[#0A1836]">
                      {stat.label}
                    </div>
                    <p className="text-[12.5px] leading-relaxed text-[#475569]">{stat.context}</p>
                  </div>
                ))}
              </div>
              <ParallaxFrame offset={20} className="mt-6">
                <div className="group overflow-hidden rounded-2xl border border-[#0A1836]/10 aspect-[16/9]">
                  <img
                    src={TAQNEX_BRAND.generatedVisuals.studio}
                    alt="Taqnex collaborative studio environment"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </ParallaxFrame>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. OUR LEADERSHIP / MEET OUR FOUNDERS */}
      <LeadershipSection />

      {/* 4. EMPOWERING BUSINESSES WITH INNOVATIVE DIGITAL SOLUTIONS */}
      <section className="bg-white py-20 lg:py-24 border-t border-[#0A1836]/10 overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                Our Philosophy
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836] text-balance leading-[1.14]">
                Empowering Businesses with Innovative Digital Solutions
              </h2>
              <p className="text-[16px] leading-relaxed text-[#334155]">
                We believe technology should work for you, not against you. That is why our team
                focuses on delivering scalable, secure, and high-performance solutions tailored to
                your unique business requirements.
              </p>
              <p className="text-[15.5px] leading-relaxed text-[#334155]">
                Whether you need custom web engineering, a high-converting e-commerce store, or
                structured digital marketing campaigns, our objective remains clear: strengthen your
                digital presence, improve customer experience, and drive sustainable sales growth.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <ParallaxFrame offset={22}>
                <div className="group overflow-hidden rounded-2xl border border-[#0A1836]/12 bg-[#EFF1F5] aspect-[4/3] shadow-lg shadow-[#0A1836]/8">
                  <img
                    src={TAQNEX_BRAND.generatedVisuals.philosophy}
                    alt="Taqnex engineering and digital design philosophy studio"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </ParallaxFrame>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. OUR EXPERTISE — ORGANIZED INTO WEB DEVELOPMENT & MARKETING */}
      <section className="bg-[#F7F9FC] py-20 lg:py-24 border-t border-[#0A1836]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl pb-12">
            <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
              Our Expertise
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836] text-balance">
              Multidisciplinary Execution Under Two Core Service Pillars
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#334155]">
              Our diverse team of full-stack developers, UI/UX designers, and digital marketing
              specialists collaborates under one roof across two focused service areas.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl border border-[#0A1836]/10 bg-white p-7 sm:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[#0A1836]/10 pb-4">
                    <div>
                      <span className="font-mono text-[12.5px] font-semibold text-[#0B4EDB]">
                        01
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-[#0A1836]">
                        Web Development
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/services/web-development')}
                      className="text-[13.5px] font-semibold text-[#183574] hover:text-[#0E5AF2] inline-flex items-center gap-1 cursor-pointer"
                    >
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="space-y-5">
                    {WEB_CAPABILITIES.map((cap) => (
                      <div key={cap.title}>
                        <h4 className="font-display text-[16px] font-semibold text-[#0A1836]">
                          {cap.title}
                        </h4>
                        <p className="mt-1 text-[14px] leading-relaxed text-[#334155]">
                          {cap.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="h-full rounded-2xl border border-[#0A1836]/10 bg-white p-7 sm:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[#0A1836]/10 pb-4">
                    <div>
                      <span className="font-mono text-[12.5px] font-semibold text-[#0B4EDB]">
                        02
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-[#0A1836]">
                        Marketing
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/services/marketing')}
                      className="text-[13.5px] font-semibold text-[#183574] hover:text-[#0E5AF2] inline-flex items-center gap-1 cursor-pointer"
                    >
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="space-y-5">
                    {MARKETING_CAPABILITIES.map((cap) => (
                      <div key={cap.title}>
                        <h4 className="font-display text-[16px] font-semibold text-[#0A1836]">
                          {cap.title}
                        </h4>
                        <p className="mt-1 text-[14px] leading-relaxed text-[#334155]">
                          {cap.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. WHY BUSINESSES TRUST TAQNEX */}
      <section className="bg-white py-20 lg:py-24 border-t border-[#0A1836]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl pb-10">
            <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
              Why Businesses Trust Taqnex
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836]">
              Built on Transparency, Performance, and Long-Term Commitment
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_TAQNEX.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 0.05}>
                <div className="h-full rounded-xl border border-[#0A1836]/10 bg-[#F7F9FC] p-6 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12.5px] font-semibold text-[#0B4EDB]">
                      {item.number}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#183574]" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0A1836]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#334155]">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR CLIENTS AND INDUSTRIES */}
      <section className="bg-[#F7F9FC] py-20 lg:py-24 border-t border-[#0A1836]/10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl pb-10">
            <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
              Our Clients &amp; Industries
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836]">
              Experience Across Startups, SMBs, and Enterprises
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#334155]">
              Our client relationships are built on trust, transparency, and measurable success
              across five core industry sectors.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CLIENT_INDUSTRIES.map((ind, idx) => (
              <Reveal key={ind.name} delay={idx * 0.05}>
                <div className="h-full rounded-xl border border-[#0A1836]/10 bg-white p-6 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-[#183574]">{ind.name}</h3>
                  <p className="text-[13.5px] leading-relaxed text-[#334155]">{ind.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8 & 9. OUR VISION & OUR MISSION */}
      <section className="bg-[#05122B] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-dashed border-[#7CC0FF]/45 bg-[#081736] p-8 sm:p-10 space-y-4">
              <div className="font-mono text-[13px] font-medium text-[#7CC0FF]">
                01 · Our Vision
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Founder&apos;s Vision Statement
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#DCE6F5]">
                {TAQNEX_BRAND.visionPlaceholderNote}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-white/14 bg-[#0B2048] p-8 sm:p-10 space-y-4">
              <div className="font-mono text-[13px] font-medium text-[#7CC0FF]">
                02 · Our Mission
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Verified Company Mission
              </h2>
              <p className="text-[16px] leading-relaxed text-[#E2E8F0]">
                &ldquo;{TAQNEX_BRAND.mission}&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. OUR WORKING PROCESS */}
      <ProcessSection />

      {/* 11. CONTACT CTA */}
      <section className="bg-[#071A3E] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Discuss Your Digital Roadmap With Taqnex
            </h2>
            <p className="text-[15px] text-[#DCE6F5]">
              Connect with our team for Web Development or Digital Marketing tailored to your market.
            </p>
          </div>
          <MagneticButton
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0E5AF2] px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Get A Quote</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
