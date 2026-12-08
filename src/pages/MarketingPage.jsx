import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Globe2,
  Search,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  MagneticButton,
  MaskedTextReveal,
  ParallaxFrame,
  Reveal,
} from '../components/MotionPrimitives';
import { PortfolioShowcaseSlider } from '../components/PortfolioShowcaseSlider';
import { ProjectLightboxModal } from '../components/ProjectLightboxModal';
import { useRouter } from '../context/RouterContext';
import { MARKETING_PROJECTS, TAQNEX_BRAND } from '../data/taqnex';

const CHANNEL_VIEWS = {
  seo: {
    label: 'Search Engine Optimization',
    focus: 'Organic Search Visibility & Technical Ranking Architecture',
    objective:
      'Capture high-intent international searches through clean site architecture, on-page relevance, and authoritative off-page signals.',
    pillars: [
      'Technical crawl, schema & Core Web Vitals alignment',
      'Commercial keyword mapping & search intent clustering',
      'On-page optimization, internal linking & local SEO',
    ],
    cadence: 'Continuous indexing audits & monthly ranking progression',
  },
  google: {
    label: 'Google Ads & Paid Search',
    focus: 'High-Intent Demand Capture Across Target Markets',
    objective:
      'Position your offer in front of decision-makers actively searching for your products or services in the USA, UK, Europe, and global hubs.',
    pillars: [
      'Granular keyword segmentation & negative-match hygiene',
      'Dedicated conversion-aligned landing experiences',
      'Bid efficiency, quality score & cost-per-acquisition control',
    ],
    cadence: 'Weekly search-term refinement & budget pacing',
  },
  meta: {
    label: 'Meta Ads & Social Campaigns',
    focus: 'Audience Discovery & Creative Retargeting',
    objective:
      'Build sustained brand recall and direct response demand across Facebook and Instagram using structured audience cohorts.',
    pillars: [
      'Full-funnel creative testing (awareness to retargeting)',
      'Pixel, Conversion API & event attribution hygiene',
      'Lookalike and interest-cohort scaling for e-commerce & B2B',
    ],
    cadence: 'Bi-weekly creative refresh & ROAS evaluation',
  },
  leads: {
    label: 'Lead Generation & CRO',
    focus: 'Turning Qualified Traffic Into Sales Conversations',
    objective:
      'Remove friction between ad click and inquiry submission with clear messaging, trust proof, and analytics verification.',
    pillars: [
      'Landing page structure & offer positioning',
      'Form optimization & multi-step qualification flows',
      'End-to-end GA4 & CRM conversion tracking',
    ],
    cadence: 'Ongoing funnel diagnostics & split-testing cycles',
  },
};

const MARKETING_FAQS = [
  {
    q: 'How does Taqnex approach digital marketing for international businesses?',
    a: 'We start by aligning on your target geographies—such as the USA, UK, or European markets—competitive positioning, and unit economics. From there, we combine technical SEO, Google Ads, and Meta campaigns into one cohesive acquisition system.',
  },
  {
    q: 'Can Marketing and Web Development work together under one team?',
    a: 'Yes. Because Taqnex integrates both Web Development and Marketing, landing pages, tracking pixels, page speed, and technical SEO foundations are engineered directly alongside your ad campaigns.',
  },
  {
    q: 'Do you guarantee specific ad return or ranking positions?',
    a: 'No responsible agency can promise fixed rankings or guaranteed returns in advance. Instead, we implement disciplined tracking, transparent reporting, and continuous optimization focused on qualified leads and measurable ROI.',
  },
  {
    q: 'What reporting and visibility do clients receive?',
    a: 'Every engagement includes structured tracking across search rankings, campaign spend, qualified inquiries, and conversion paths so you always understand how marketing contributes to business growth.',
  },
];

export function MarketingPage() {
  const { navigate } = useRouter();
  const [activeChannel, setActiveChannel] = useState('seo');
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const currentView = CHANNEL_VIEWS[activeChannel];

  return (
    <div>
      {/* 1. MARKETING HERO SECTION */}
      <section className="relative bg-[#05122B] text-white py-20 lg:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-[460px] w-[460px] rounded-full bg-[#0E5AF2]/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
              01 · Service — Marketing
            </p>
            <MaskedTextReveal immediate>
              <h1
                className="font-display font-bold tracking-tight text-white text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}
              >
                Data-Driven Marketing Built for{' '}
                <span className="taqnex-gradient-dark">Measurable International Growth</span>
              </h1>
            </MaskedTextReveal>
            <p className="text-[16.5px] leading-relaxed text-[#DCE6F5]">
              Taqnex helps businesses expand online visibility, reach high-intent audiences,
              attract qualified prospects, and convert demand through integrated SEO, Google Ads,
              Meta campaigns, and conversion optimization.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                onClick={() => navigate('/contact', { preselectedService: 'Marketing' })}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0E5AF2] px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
              >
                <span>Plan Your Marketing Strategy</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                onClick={() => navigate('/projects')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span>View Client Work</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ParallaxFrame offset={24}>
              <div className="group overflow-hidden rounded-2xl border border-white/15 bg-[#0B2048] shadow-2xl">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={TAQNEX_BRAND.generatedVisuals.marketing}
                    alt="Taqnex strategic marketing growth architecture"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="border-t border-white/10 px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#DCE6F5]">
                  <span>SEO · Google Ads · Meta Campaigns · Lead Generation</span>
                  <span className="font-mono text-[#7CC0FF]">Full-Funnel Acquisition</span>
                </div>
              </div>
            </ParallaxFrame>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION TO TAQNEX MARKETING */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#0A1836]/8">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
              Introduction to Taqnex Marketing
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836] text-balance">
              Visibility Without Commercial Intent Does Not Grow Revenue
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7 space-y-5 text-[16px] leading-relaxed text-[#334155]">
            <p>
              International markets are crowded with generic campaigns that chase vanity clicks.
              At Taqnex, our marketing practice is built around commercial intent: connecting your
              brand with buyers actively evaluating solutions across search and social channels.
            </p>
            <p>
              By pairing technical website readiness with disciplined media buying and analytics,
              every marketing capability works as one unified pipeline—from first search impression
              to qualified inquiry or e-commerce purchase.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3–7. CORE MARKETING CAPABILITIES */}
      <section className="bg-[#F7F9FC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl pb-12">
            <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
              Marketing Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836]">
              Integrated Channels Designed to Compound Together
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Globe2,
                num: '01',
                title: 'Marketing Strategy',
                body: 'Audience segmentation, competitive positioning, offer messaging, and channel allocation tailored to the USA, UK, European, and global markets.',
              },
              {
                icon: Search,
                num: '02',
                title: 'Search Engine Optimization',
                body: 'Technical site audits, on-page optimization, content structure, off-page authority, and local SEO engineered to rank higher on Google.',
              },
              {
                icon: Target,
                num: '03',
                title: 'Google Ads & Paid Advertising',
                body: 'Search, Shopping, and performance campaigns structured around high-intent keywords, tight negative lists, and conversion-focused landing pages.',
              },
              {
                icon: TrendingUp,
                num: '04',
                title: 'Meta Ads & Social Campaigns',
                body: 'Full-funnel Facebook and Instagram advertising combining creative testing, retargeting sequences, and Conversion API event tracking.',
              },
              {
                icon: BarChart3,
                num: '05',
                title: 'Lead Generation',
                body: 'Structured B2B and D2C acquisition funnels that reduce friction, qualify prospect intent, and route inquiries directly to your sales team.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.num}
                  delay={idx * 0.05}
                  className={idx === 0 ? 'lg:col-span-2' : ''}
                >
                  <div className="h-full rounded-2xl border border-[#0A1836]/10 bg-white p-7 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[13px] font-medium text-[#0B4EDB]">{item.num}</span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFF4FF] text-[#183574]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#0A1836]">
                      {item.title}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed text-[#334155]">{item.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. DATA-DRIVEN PERFORMANCE OPTIMIZATION — INTERACTIVE WORKFLOW VIEW */}
      <section className="bg-white py-20 lg:py-24 border-t border-[#0A1836]/8">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                Data-Driven Performance Optimization
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A1836]">
                Interactive Channel Architecture
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] text-[#334155]">
              Inspect how Taqnex structures measurement, optimization cadence, and execution across
              each marketing discipline.
            </p>
          </Reveal>

          <div className="rounded-2xl border border-[#0A1836]/12 bg-[#F7F9FC] p-4 sm:p-8">
            <div className="flex flex-wrap gap-2 pb-6 border-b border-[#0A1836]/10">
              {Object.keys(CHANNEL_VIEWS).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveChannel(key)}
                  className={`rounded-lg px-4 py-2.5 text-[13.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeChannel === key
                      ? 'bg-[#183574] text-white shadow-xs'
                      : 'bg-white text-[#334155] border border-[#0A1836]/12 hover:text-[#0A1836]'
                  }`}
                >
                  {CHANNEL_VIEWS[key].label}
                </button>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="text-[12.5px] font-semibold text-[#0B4EDB]">
                  {currentView.label}
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#0A1836]">
                  {currentView.focus}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#334155]">
                  {currentView.objective}
                </p>
                <div className="pt-2 space-y-2.5">
                  {currentView.pillars.map((pillar) => (
                    <div key={pillar} className="flex items-start gap-2.5 text-[14.5px] text-[#0A1836]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B4EDB]" />
                      <span>{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[#0A1836]/10 bg-white p-6 space-y-5">
                <div className="text-[12.5px] font-semibold text-[#475569]">
                  Execution Framework Preview
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-[13px] font-medium text-[#0A1836] mb-1.5">
                      <span>Audience &amp; Intent Alignment</span>
                      <span className="font-mono text-[#0B4EDB]">Stage 01</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#EFF1F5] overflow-hidden">
                      <div className="h-full w-4/5 rounded-full bg-[#183574]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[13px] font-medium text-[#0A1836] mb-1.5">
                      <span>Tracking &amp; Attribution Verification</span>
                      <span className="font-mono text-[#0B4EDB]">Stage 02</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#EFF1F5] overflow-hidden">
                      <div className="h-full w-11/12 rounded-full bg-[#0E5AF2]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[13px] font-medium text-[#0A1836] mb-1.5">
                      <span>Iterative Creative &amp; Funnel Testing</span>
                      <span className="font-mono text-[#0B4EDB]">Stage 03</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#EFF1F5] overflow-hidden">
                      <div className="h-full w-3/4 rounded-full bg-[#183574]" />
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-[#0A1836]/8 text-[13px] text-[#334155]">
                  <span className="font-semibold text-[#0A1836]">Optimization Cadence: </span>
                  {currentView.cadence}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARKETING PORTFOLIO SHOWCASE */}
      {MARKETING_PROJECTS.length > 0 ? (
        <PortfolioShowcaseSlider
          projects={MARKETING_PROJECTS}
          eyebrow="Marketing Portfolio"
          title="Campaigns & Growth Systems Delivered by Taqnex"
          onSelectProject={setSelectedProject}
          headerAction={
            <MagneticButton
              onClick={() => navigate('/projects', { portfolioTrack: 'Marketing' })}
              className="inline-flex items-center gap-2 rounded-lg border border-[#0A1836]/18 bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0A1836] transition-colors hover:border-[#183574] hover:bg-[#EFF4FF] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>All Marketing Projects</span>
              <ArrowRight className="h-4 w-4 text-[#0B4EDB]" />
            </MagneticButton>
          }
        />
      ) : (
        <section className="bg-[#F7F9FC] py-16 lg:py-20 border-t border-[#0A1836]/8">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl border border-dashed border-[#183574]/30 bg-white p-7 sm:p-10">
              <div className="max-w-2xl space-y-2">
                <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">
                  Marketing Portfolio
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A1836]">
                  Marketing Case Studies Section Ready
                </h2>
                <p className="text-[15px] leading-relaxed text-[#334155]">
                  Client SEO, Google Ads, Meta campaigns, and lead generation projects added to the
                  Marketing portfolio will display directly in this showcase.
                </p>
              </div>
              <MagneticButton
                onClick={() => navigate('/contact', { preselectedService: 'Marketing' })}
                className="inline-flex items-center gap-2 rounded-lg bg-[#183574] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#0E5AF2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Case Studies</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </Reveal>
          </div>
        </section>
      )}

      {/* 9 & 10. MARKETING PROCESS & WHY CHOOSE TAQNEX FOR MARKETING */}
      <section className="bg-[#05122B] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
              Marketing Process
            </p>
            <h2 className="font-display text-3xl font-semibold text-white">
              Structured Execution From Audit to Scale
            </h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {[
                ['01', 'Market & Funnel Audit', 'Review historical analytics, competitor positioning, and landing conversion gaps.'],
                ['02', 'Channel & Tracking Setup', 'Configure clean conversion events across GA4, Google Ads, and Meta before launch.'],
                ['03', 'Campaign Launch & Testing', 'Deploy search and social campaigns with disciplined audience and creative isolation.'],
                ['04', 'Continuous ROI Scaling', 'Reallocate budget toward high-converting segments while improving landing conversion rates.'],
              ].map(([num, title, desc]) => (
                <div key={num} className="py-4 flex gap-4">
                  <span className="font-mono text-[13px] text-[#7CC0FF] pt-0.5">{num}</span>
                  <div>
                    <h3 className="font-display text-[17px] font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-[14px] text-[#DCE6F5]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
            <p className="text-[13px] font-semibold tracking-wide text-[#7CC0FF]">
              Why Choose Taqnex for Marketing
            </p>
            <h2 className="font-display text-3xl font-semibold text-white">
              Marketing Backed by Engineering Control
            </h2>
            <div className="space-y-4">
              {[
                'Direct collaboration between marketers and web engineers—no delays fixing slow landing pages or broken tracking.',
                'Commercial focus across USA, UK, and international buyer expectations.',
                'SEO built directly into site structure rather than treated as an afterthought.',
                'Transparent measurement tied to real inquiries and sales rather than vanity impressions.',
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#0B2048] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#7CC0FF]" />
                  <p className="text-[14.5px] leading-relaxed text-[#DCE6F5]">{point}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center pb-10">
            <p className="text-[13px] font-semibold tracking-wide text-[#0B4EDB]">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0A1836]">
              Frequently Asked Questions About Taqnex Marketing
            </h2>
          </Reveal>

          <div className="divide-y divide-[#0A1836]/10 border-y border-[#0A1836]/10">
            {MARKETING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-2 text-left cursor-pointer"
                  >
                    <span className="font-display text-[17px] font-semibold text-[#0A1836]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#183574] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pt-2 pb-2 text-[15px] leading-relaxed text-[#334155]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. CONTACT CTA */}
      <section className="bg-[#071A3E] text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Ready to Accelerate Qualified Demand?
            </h2>
            <p className="text-[15px] text-[#DCE6F5]">
              Speak with Taqnex about SEO, Google Ads, Meta campaigns, and conversion strategy.
            </p>
          </div>
          <MagneticButton
            onClick={() => navigate('/contact', { preselectedService: 'Marketing' })}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0E5AF2] px-6 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request Marketing Proposal</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>

      <ProjectLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
